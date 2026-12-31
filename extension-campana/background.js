// Campaña 16E · Pestaña Fijada
// - Garantiza siempre UNA pestaña fijada con la campaña.
// - Si la cierras, se crea otra al instante (si cierras la ventana entera, abre una nueva maximizada).
// - Si la pestaña se queda fijada pero la mueves a otra web, vuelve a la campaña.

const APP_URL = "http://localhost:4173/";
const PATTERNS = ["http://localhost:4173/*", "http://127.0.0.1:4173/*"];
let ensuring = false;

async function findCampaignTabs() {
  return chrome.tabs.query({ url: PATTERNS });
}

async function ensureCampaignTab() {
  if (ensuring) return;
  ensuring = true;
  try {
    const tabs = await findCampaignTabs();

    if (tabs.length > 0) {
      // Deja una sola, fijada y activa; cierra duplicados.
      const [main, ...extras] = tabs;
      if (!main.pinned) await chrome.tabs.update(main.id, { pinned: true });
      for (const t of extras) {
        try { await chrome.tabs.remove(t.id); } catch (_) {}
      }
      return;
    }

    // No existe: crearla.
    const wins = await chrome.windows.getAll({ windowTypes: ["normal"] });
    if (wins.length === 0) {
      const w = await chrome.windows.create({
        url: APP_URL,
        state: "maximized",
        focused: true,
      });
      const tab = w.tabs && w.tabs[0];
      if (tab) await chrome.tabs.update(tab.id, { pinned: true });
    } else {
      const win = wins.find((w) => w.focused) || wins[0];
      const tab = await chrome.tabs.create({
        windowId: win.id,
        url: APP_URL,
        pinned: true,
        active: true,
      });
      await chrome.windows.update(win.id, { state: "maximized", focused: true });
      return tab;
    }
  } catch (e) {
    console.warn("ensureCampaignTab", e);
  } finally {
    ensuring = false;
  }
}

// Al cerrar cualquier pestaña, comprueba que sigue existiendo la de la campaña.
chrome.tabs.onRemoved.addListener(() => {
  setTimeout(ensureCampaignTab, 150);
});

// Si la pestaña de la campaña se desfija o navega a otra web, se corrige.
chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  if (changeInfo.pinned === false) {
    const tabs = await findCampaignTabs();
    if (tabs.some((t) => t.id === tabId)) {
      try { await chrome.tabs.update(tabId, { pinned: true }); } catch (_) {}
    }
  }
});

chrome.windows.onRemoved.addListener(() => {
  setTimeout(ensureCampaignTab, 300);
});

chrome.runtime.onStartup.addListener(ensureCampaignTab);
chrome.runtime.onInstalled.addListener(ensureCampaignTab);

// Red de seguridad: revisa cada 30 s por si el service worker se durmió.
chrome.alarms.create("ensure-campaign", { periodInMinutes: 0.5 });
chrome.alarms.onAlarm.addListener((a) => {
  if (a.name === "ensure-campaign") ensureCampaignTab();
});

ensureCampaignTab();
