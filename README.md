# El Titicaca que heredaremos

Scrollytelling interactivo sobre la contaminación de las 9 cuencas peruanas del Lago Titicaca, basado en datos reales de monitoreo ANA 2013–2025 con proyecciones al 2050.

**Elaborado por:** El Comercio Medialab  
**Fuente de datos:** Autoridad Nacional del Agua (ANA) — Autoridad Administrativa del Agua XIV Titicaca  
**Estándar de referencia:** ECA para agua D.S. 004-2017-MINAM  
**Laboratorio:** SGS DEL PERÚ S.A.C. (acreditado INACAL–DA)

---

## Instalación y ejecución

```bash
npm install
npm run dev
```

Abre `http://localhost:5173` en el navegador.

## Stack tecnológico

- React 18 + TypeScript
- TanStack Router v1
- Framer Motion v11
- Tailwind CSS v4
- Vite v6
- Tipografía: Cormorant Garamond (Google Fonts)

## Estructura del proyecto

```
src/
├── data/
│   └── titicaca.ts          # Datos de cuencas + lógica de proyección
├── components/titicaca/
│   ├── Scrollytelling.tsx   # Narrativa y capítulos
│   ├── TiticacaMap.tsx      # Mapa SVG interactivo
│   └── Tooltip.tsx          # Tooltip por cuenca
├── routes/
│   ├── __root.tsx
│   └── index.tsx
├── main.tsx
└── styles.css
```

## Fuentes de datos

Los datos provienen de los informes técnicos de monitoreo de calidad de agua superficial de la ANA:

| Informe | Cuenca | Año |
|---------|--------|-----|
| IT-0031-2024-ANA-AAA.TIT/RWAA | Huancané | 2024 |
| IT-0030-2025-ANA-AAA.TIT/RWAA | Huancané | 2025 |
| IT-0051-2025-ANA-AAA.TIT/RWAA | Llallimayo | 2025 |
| IT-0029-2025-ANA-AAA.TIT/RWAA | Ilpa | 2025 |
| IT-0042-2025-ANA-AAA.TIT/RWAA | Azángaro | 2025 |
| IT-0045-2025-ANA-AAA.TIT/RWAA | Ilave | 2025 |
| IT-0044-2025-ANA-AAA.TIT/RWAA | Coata | 2025 |
| D.S. Nº114-2024-PCM | Emergencia hídrica Puno | 2024 |

Las proyecciones 2026–2050 son escenarios cualitativos modelados con fines narrativos — no son predicciones exactas de concentración.
