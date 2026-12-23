# Panel de gestión | Demo de portafolio

Demostración pública, con datos sintéticos, inspirada en el proyecto de gestión empresarial de Dulce Fuga. **No es una copia del entorno privado** ni está conectada a Odoo, proveedores o plataformas de entrega.

[Abrir demo en GitHub Pages](https://camilapalmerinlopez-blip.github.io/panel-gestion-demo/)

## Qué demuestra

- Panel de indicadores y lista de pedidos.
- Registro de pedidos con validación, actualización de existencias y alertas de stock.
- Cálculo de venta, comisión, costo directo y contribución estimada en centavos.
- Separación de la lógica de negocio y la interfaz, pruebas unitarias con Node.js.
- Interfaz adaptable a móvil, navegación por teclado y mensajes accesibles.

Los datos solo se conservan en memoria mientras está abierta la página. Los importes son ficticios y no reflejan costos reales. No se solicitan credenciales ni datos personales.

## Ejecutar

No necesita dependencias ni compilación. En la raíz del repositorio:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Abre http://127.0.0.1:8000. Usa `python3` si es el nombre de tu ejecutable. Para ejecutar las pruebas con Node.js 20 o superior:

```bash
node --test test/model.test.mjs
```

## Arquitectura

| Archivo | Función |
| --- | --- |
| `index.html` | Interfaz semántica |
| `style.css` | Diseño adaptable |
| `src/model.mjs` | Validación, actualizaciones inmutables y cálculos |
| `src/app.mjs` | Controlador de la interfaz y estado temporal |
| `test/model.test.mjs` | Casos de prueba de la lógica de negocio |

## Alcance del proyecto original

El proyecto interno contempla catálogo, pedidos, inventario, gastos e indicadores de gestión. El trabajo con Odoo y documentación en Logseq forma parte de la experiencia de digitalización, pero no se incluyen conectores, datos internos ni configuraciones de producción en esta demostración. No es un producto comercial listo para producción.
