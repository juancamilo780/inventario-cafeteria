# Inventario — Cafetería (Frontend)
**Stack:** React + Vite + TypeScript + TailwindCSS  
**Branding:** Stanley Black & Decker (amarillo #FFCC00 / negro #000000)
## Novedades
- Nueva columna **Cant. fija** (stock objetivo) editable desde el formulario.
- Botón **👁️ Historial** por producto: ver ingresos/salidas con fecha, delta y stock antes/después.
- Se retiró el botón “Reponer +5 en alertas” del header.
## Características
- Agregar, editar y eliminar productos.
- Ajustes rápidos por fila: `-1`, `+1` o escribir `12` / `-12` y presionar **Enter** (o **Aplicar**).
- Alertas automáticas de bajo inventario (`stock ≤ min`).
- Búsqueda, filtro por categoría y opción “Mostrar solo bajo stock”.
- Persistencia local con `localStorage`. Historial almacenado aparte.
## Ejecutar
```bash
npm i
npm run dev
```
