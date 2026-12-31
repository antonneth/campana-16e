# Campaña 16D–4F · El Arte de la Guerra Aplicado al Estudio (Fase 2)

Aplicación web táctica 100 % local (**React + TypeScript + Vite + Tailwind CSS + Lucide Icons + KaTeX + Web Audio API**) con persistencia completa en `localStorage` e importación/exportación retrocompatible mediante `.json`.

## Ejecución Rápida

```bash
cd arte-guerra-estudio
npm install && npm run dev
```

## Novedades de la Fase 2

1. **Vista Hoy: Jornada de 8 Horas (4 Bloques de 2h) + Recompensa de Ajedrez**
   - 4 bloques diarios editables (`09:00–11:00`, `11:30–13:30`, `15:30–17:30`, `18:00–20:00`; en Medio Día `4h` solo operan Bloques 3 y 4).
   - Banner rotativo diario con **Los 5 Factores de Sun Tzu** y **Altar de Propósito y Ambición** colapsable.
   - **Tarjeta Recompensa de Ajedrez**: candado que se desbloquea con animación y fanfarria Web Audio al completar las misiones del día (+ registro manual en huecos libres).

2. **Mapa de Campaña Mensual (16 Dic 2026 – 4 Feb 2027)**
   - Cuadrícula mensual espaciada con pestañas (**Diciembre 2026**, **Enero 2027**, **Febrero 2027**) y **Panel Lateral de Detalle Diario**.
   - Badges de carga (`8h`, `4h`, `OFF` tachado), chips por asignatura (`MAT`, `ORG`, `TTP`, `INO`, `BIO`, `CRIS`, `ANA`), alertas de **DOBLE COMBATE** (`18 ene` y `20 ene`), bordes diferenciados para **1ª CONV** (ámbar) y **2ª CONV OBJETIVO** (oro/carmesí), y excepciones precargadas (*Descansos 21 y 31 dic*, *Sagrada Familia 7 ene*).

3. **Motor de Prioridades y Modos Especializados para las 7 Asignaturas**
   - **Matemáticas (`MAT`)**: Mínimo 1 bloque diario hasta el 1 feb (2 bloques/día tras el 18 ene) + *Briefing de Base* obligatorio.
   - **Química Orgánica I (`ORG`)**: Fuerte presencia hasta el 13 ene; después *En espera / Reserva 1 feb* reactivable en 1 clic + *Tarjeta de Reacciones Clave*.
   - **Termodinámica y Fenómenos de Transporte (`TTP`)**: **Modo DUAL** (*Frente Teórico Libro* con checklist y notas LaTeX + *Frente Práctico 5-7-15*) hasta el 15 ene.
   - **Química Inorgánica I (`INO`)**: Modo Mixto con refuerzo del 14 al 17 ene.
   - **Biología (`BIO`)**: **Modo Chill (sin cronómetro agresivo de 15m)**, vista serena de lectura y resúmenes (*Leído / Resumido / Dominado*) con 2–3 bloques/semana solo hasta el 18 ene (**0 bloques después**).
   - **Cristalografía (`CRIS`)**: *Fábrica de Patrones* resaltando siempre `examPattern` en tarjeta dorada rumbo al **Objetivo 10** (11 ene y 3 feb).
   - **Química Analítica (`ANA`)**: **0 bloques** en diciembre y 1ª mitad de enero; sprints concentrados (`16–19 ene` y `31 ene–4 feb`) con botón flotante **Abrir Formulario Oficial** y filtro **Solo Ejercicios Clave**.

4. **Doctrina Sun Tzu & Altar de Propósito y Ambición**
   - Los **5 Factores Fundamentales** con citas exactas precargadas, conexión a los módulos de la app y cuaderno de notas propias.
   - **Altar de dos niveles**: Principio Rector (**Jesucristo** con monograma dorado SVG *Chi-Rho* / *IHS* o imagen subida desde PC) + Vitrina de Metas de Élite (**ESERP**, **CUNEF**, **ACM** — media 9–10) con editor de metas y subida de logos PNG/SVG.

5. **Arsenal JSON Retrocompatible**
   - Compatible con boletines Fase 1 y campos extendidos opcionales: `"formulaSheet"`, `"bookChapters"` e `"isKeyExercise"`.
