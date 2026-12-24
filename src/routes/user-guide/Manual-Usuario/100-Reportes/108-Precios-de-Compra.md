# Cuánto pagaste cada cosa que compraste (Precios de compra)

<div id="precios-de-compra"></div>

> **¿Dónde está en el sistema?:** Menú principal → **Reportes** → **Precios de compra** (debajo del título **Gastos y Compras**)
> **¿Quién lo usa?:** Quien compra, encargados de costos, administración y dueños

> 🎯 **¿Para qué sirve esto?**
> Acá ves lo que se pagó en cada compra, renglón por renglón: qué, a quién, cuándo y a qué precio.
> Te sirve para ver cómo cambió el precio de una mercadería o a quién se la compraste más barata.

---

## 🔑 Antes de empezar

<div id="antes-de-empezar"></div>

- Tu usuario tiene que tener el permiso de **contabilidad** del módulo Finanzas, en [Permisos por Rol](/user-guide/permisos-por-rol).
- Desde PaxaPOS 3.18 este reporte reemplaza a **Historial de compras**, que estaba en el menú **Compras**.
- Si tu usuario ve solo algunos centros de costo, el reporte muestra solo las compras de esos centros.

---

## 📍 Paso 1: Entrá a la pantalla

<div id="paso-1-entra-a-la-pantalla"></div>

![Menú Reportes con la opción Precios de compra resaltada debajo del título Gastos y Compras](images/manual/100-reportes/108-01-menu-precios-de-compra.png)

![Pantalla Precios de compra con el buscador, Desde, Hasta, Más filtros y la tabla de renglones comprados](images/manual/100-reportes/108-02-pantalla-precios-de-compra.png)

1. En el menú de la izquierda, tocá **Reportes**.
2. Tocá **Precios de compra**. Está debajo del título **Gastos y Compras**.

Arriba dice **Precios de compra** y, al lado: *Lo que se pagó en cada compra.*

---

## 🔎 Paso 2: Buscá lo que querés ver

<div id="paso-2-busca-lo-que-queres-ver"></div>

![Buscador con Desde, Hasta, el botón Buscar y Más filtros abierto con las listas Mercadería y Proveedor](images/manual/100-reportes/108-03-buscador.png)

- **Buscar por mercadería, proveedor o número de orden**: escribí, por ejemplo, *Harina* o el número de una orden de compra.
- **Desde** y **Hasta**: el período de las compras.
- **Más filtros**: abre dos listas más, **Mercadería** (por defecto, **Todas**) y **Proveedor** (por defecto, **Todos**).

1. Completá lo que necesites.
2. Tocá **Buscar**.
3. Arriba de la tabla ves cuántos renglones encontró. Por ejemplo: **12 renglones comprados**.
4. Para volver a ver todo, tocá **Quitar filtros**.

---

## 📊 Paso 3: Leé la tabla

<div id="paso-3-lee-la-tabla"></div>

![Tabla con las columnas Fecha, Proveedor, Mercadería, Orden, Cantidad, Precio de compra y Costo unitario](images/manual/100-reportes/108-04-tabla.png)

Cada renglón es una cosa comprada. Las columnas son:

| Columna | Qué muestra |
|---|---|
| **Fecha** | El día de la compra. |
| **Proveedor** | A quién se la compraste. |
| **Mercadería** | Qué compraste. Tocala para ver la mercadería. Si fue un servicio o un bien de uso, lo dice al lado. |
| **Orden** | La orden de compra. Tocala para abrirla. Si no hubo orden, dice **Cargado a mano**. |
| **Cantidad** | Cuánto compraste, en la unidad de compra. |
| **Precio de compra** | Lo que pagaste por ese renglón. Si la orden no tenía precio, dice **Sin precio**. |
| **Costo unitario** | Cuánto te salió cada unidad. Por ejemplo: *$ 1.200 x Kilo*. |

La lista muestra 25 renglones por página. Abajo están las páginas.

> 💡 **Consejo útil:** para ver cómo cambió el precio de una sola cosa, elegila en **Más filtros** → **Mercadería** y mirá la columna **Costo unitario**.

---

## ⚠️ Resolución de Inconvenientes

<div id="resolucion-de-inconvenientes"></div>

| Problema | Causa más frecuente | Solución recomendada |
|---|---|---|
| **"No hay compras con esos filtros."** | El período o la búsqueda no coinciden con ninguna compra. | Tocá **Quitar filtros** o ampliá **Desde** y **Hasta**. |
| **"Todavía no hay compras."** | No se cargó ninguna compra. | Cargá una en [Nueva orden de compra](/user-guide/nueva-orden-de-compra) o en [Cargar gasto](/user-guide/cargar-gasto). |
| **No aparece Precios de compra en Reportes** | Tu usuario no tiene el permiso de **contabilidad**. | Pedile al dueño que lo habilite en [Permisos por Rol](/user-guide/permisos-por-rol). |
| **Dice Sin precio** | La orden de compra se guardó sin precio. | Abrila desde la columna **Orden** y completá el precio, o cargá el gasto del proveedor. |
| **Faltan compras de otro local** | Tu usuario ve solo algunos centros de costo. | Pedile a quien tenga acceso a todos que lo revise. |
| **Quiero el total comprado de cada mercadería** | Este reporte muestra renglón por renglón. | Mirá [Compras por Mercadería](/user-guide/compras-por-mercaderia). |
