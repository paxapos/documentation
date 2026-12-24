# Cómo armar el catálogo de lo que comprás (Mercaderías)

<div id="mercaderias"></div>

> **¿Dónde está en el sistema?:** Menú principal → **Compras y pagos** → **Mercaderías** (debajo del título **Catálogo**)
> **¿Quién lo usa?:** Quien compra, encargados de depósito y administradores

> 🎯 **¿Para qué sirve esto?**
> Una mercadería es algo que le comprás a un proveedor, tal como te lo vende. Por ejemplo: *Harina 0000 x 25 kg* o *Coca Cola pack x 6*.
> Acá cargás cómo lo comprás y cómo lo contás en el depósito, para que el stock y los costos den bien.

> ⚡ **Nota:** el nombre **Mercadería** depende de cómo lo llame tu organización. Puede decir **Insumo** o **Ítem**. El menú y los botones usan ese nombre.

---

## 🔑 Antes de empezar

<div id="antes-de-empezar"></div>

- Tu usuario tiene que tener el permiso **Compras** (módulo Operaciones) con la acción **Gestionar el catálogo de mercaderías**, en [Permisos por Rol](/user-guide/permisos-por-rol).
- El grupo **Catálogo** del menú aparece si tu organización compra con órdenes de compra o con solicitudes. Si solo cargás gastos, lo prendés desde [Mis pendientes](/user-guide/mis-pendientes#paso-3-mostra-los-pasos-que-tu-comercio-no-usa) → **Ver todos los pasos de compras**.
- Conviene tener cargado el proveedor. Mirá [Proveedores](/user-guide/proveedores).

---

## 📍 Paso 1: Entrá a la pantalla

<div id="paso-1-entra-a-la-pantalla"></div>

![Pantalla Mercaderías con el botón Nuevo Mercadería, el botón de ayuda, Descargar Excel, el recuadro de búsqueda y la lista](images/manual/50-compras/59-02-pantalla-mercaderias.png)

1. En el menú de la izquierda, tocá **Compras y pagos**.
2. Tocá **Mercaderías**. Está debajo del título **Catálogo**.

   ![Menú Compras y pagos con la opción Mercaderías resaltada, debajo del título Catálogo de compras](images/manual/50-compras/59-01-menu-mercaderias.png)

Arriba dice **Mercaderías** y, al lado: *Todo lo que se compra: ingredientes e insumos con sus costos*. A la derecha tenés:

- **?**: muestra una explicación corta de la pantalla.
- **Descargar Excel**: baja la lista a una planilla.
- **Nuevo Mercadería**: carga una mercadería nueva (Paso 3).

Abajo está la lista. Las columnas son **Nombre Compra**, **Producto**, **UM Compra**, **Costo Unitario**, **Últ. Compra**, **Desperdicio**, **UM Stock**, **Stock × UM**, **Proveedor**, **IVA** y **Rubro**.

> 💡 **Consejo útil:** hacé clic en una celda de la lista (por ejemplo, el costo) para cambiarla al instante. El precio va por la unidad de **compra**: si comprás el maple de 30 huevos, poné el precio del maple.

---

## 🔎 Paso 2: Buscá una mercadería

<div id="paso-2-busca-una-mercaderia"></div>

![Recuadro de búsqueda con Harina 0000 escrito, proveedores, rubros y el botón Buscar](images/manual/50-compras/56-04-panel-busqueda.png)

En el recuadro de búsqueda tenés:

- **Buscar por nombre...**: escribí parte del nombre. Por ejemplo: *Harina 0000*.
- **Todos los proveedores**: mostrá solo lo que le comprás a un proveedor.
- **Todos los rubros**: mostrá solo un rubro. Por ejemplo: *Almacén*.
- **Buscar**: el botón azul, que aplica la búsqueda.

1. Completá lo que necesites y tocá **Buscar**.
2. La lista muestra solo las que coinciden.

---

## ➕ Paso 3: Cargá una mercadería nueva

<div id="paso-3-carga-una-mercaderia-nueva"></div>

1. Tocá el botón azul **Nuevo Mercadería**, arriba a la derecha.
2. Se abre **Crear Nuevo Mercadería**. Tiene cuatro partes.

![Formulario, primera parte: PASO 1 Información Básica y PASO 2 Unidades, completos con Harina 0000 x 25 kg](images/manual/50-compras/56-40-formulario-parte-1.png)

**PASO 1 · Información Básica** (obligatoria):

- **Producto**: el producto que es. Por ejemplo: *Harina 0000*. Si no existe, se crea.
- **Nombre de Compra**: cómo aparece en la factura del proveedor. Por ejemplo: *Harina 0000 x 25 kg*.
- **Código de Barras**: es opcional.
- **Rubro / Categoría**: el grupo. Por ejemplo: *Almacén*.

**PASO 2 · Unidades** (cómo lo comprás y cómo lo contás):

- **Comprás por**: cómo te lo factura el proveedor. Por ejemplo: *Bolsa*.
- **Contás por**: cómo lo contás en el depósito y en las recetas. Por ejemplo: *Kilo*.
- **Equivalencia**: cuántas unidades de stock trae cada unidad de compra. Por ejemplo: *25*, porque *1 Bolsa = 25 Kilo*. Abajo PaxaPOS te lo muestra escrito, para que lo revises.

![Formulario, segunda parte: PASO 3 Costos e impuestos, Proveedor habitual y los botones Cancelar y Guardar Mercadería](images/manual/50-compras/56-41-formulario-parte-2.png)

**PASO 3 · Costos e impuestos**:

- **Porcentaje de Desperdicio**: cuánto se pierde al usarlo. Por ejemplo: *2*.
- **IVA de Compra**: el IVA que te cobra el proveedor. Por ejemplo: *IVA 21%*.

**Proveedor habitual** (opcional): tocá **Mostrar/Ocultar** y elegí en **Proveedor por Defecto** a quién se lo comprás siempre. Se usa para armar la orden de compra y para agrupar las [Solicitudes de compra](/user-guide/solicitudes-de-compra).

El recuadro **¿Cuántos mercaderías puedo crear?** explica cuándo conviene una sola mercadería por producto y cuándo varias (por marca, proveedor o presentación).

3. Tocá el botón azul **Guardar Mercadería**, abajo a la derecha. Si te arrepentiste, tocá **Cancelar**: no se guarda nada.

---

## ✏️ Paso 4: Mirá o cambiá una mercadería

<div id="paso-4-mira-o-cambia-una-mercaderia"></div>

![Los cuatro botones de un renglón: ojo, hojita, lápiz y tacho](images/manual/50-compras/59-05-botones-del-renglon.png)

A la derecha de cada renglón hay cuatro botones:

- El ojo 👁️ abre el detalle completo de la mercadería.
- La hojita 🌿 abre la ficha del producto. Mirá [Maestro de Productos](/user-guide/maestro-de-productos).
- El lápiz ✏️ abre una ventana para cambiar los datos. Cambiá lo que necesites y tocá **Guardar Mercadería**.
- El tacho 🗑️ borra la mercadería. PaxaPOS te pregunta si estás seguro.

> ⚠️ **Atención:** si borrás una mercadería que ya compraste, desaparece de las próximas órdenes de compra.

---

## 🔗 Paso 5: Vinculá los ítems de facturas (Ítems por vincular)

<div id="items-por-vincular"></div>

Cuando cargás la factura de un proveedor con foto, la IA lee cada renglón. Si un renglón no coincide con ninguna mercadería, queda **por vincular**. Desde una factura nunca se crea una mercadería sola.

1. En el menú, debajo de **Catálogo**, tocá **Ítems por vincular**. El número al lado son los renglones que esperan.
2. Los renglones están agrupados por proveedor. Cada uno muestra **Decía la factura**, **Cantidad**, **Importe** y **Gasto** (tocalo para ver la factura).
3. En **Resolver**, buscá la mercadería en **Buscar mercadería…** y tocá **Vincular**.
4. Si no era mercadería, tocá **No es mercadería** y elegí qué era: **Servicio**, **Activo / bien de uso**, **Impuesto o cargo** u **Otro**.

Si no hay nada, dice **No hay ítems pendientes de vincular.**

![Pantalla Ítems por vincular con el aviso verde No hay ítems pendientes de vincular](images/manual/50-compras/59-03-items-por-vincular.png)

> 💡 **Consejo útil:** si la mercadería no existe todavía, creala en esta pantalla (Paso 3) y después volvé a vincularla.

---

## 🏷️ Paso 6: Poneles rubro a las que no tienen (Mercaderías sin rubro)

<div id="mercaderias-sin-rubro"></div>

1. En el menú, debajo de **Catálogo**, tocá **Mercaderías sin rubro**.
2. Arriba dice cuántas quedan. Se abre una mercadería por vez.

   ![Pantalla Mercaderías sin rubro con el cartel Quedan, el formulario con Unidad De Medida, Rubro y Default Proveedor y el botón Guardar](images/manual/50-compras/59-04-mercaderias-sin-rubro.png)

3. Elegí el rubro y, si querés, la unidad y el proveedor habitual.
4. Tocá **Guardar**. Pasa a la siguiente.

Cuando no queda ninguna, dice **No hay Mercaderias para Asignar Rubro**.

---

## ⚠️ Resolución de Inconvenientes

<div id="resolucion-de-inconvenientes"></div>

| Problema | Causa más frecuente | Solución recomendada |
|---|---|---|
| **El stock sube 25 veces más (o menos) de lo que compré** | La **Equivalencia** está mal. | Tocá el lápiz y revisá **Comprás por**, **Contás por** y **Equivalencia**. |
| **La receta usa gramos y la mercadería está en kilos** | La unidad de **Contás por** no coincide con la receta. | Usá la misma unidad en la mercadería y en la receta. |
| **El costo sale en $0** | Todavía no la compraste. | Cargá una orden de compra o hacé clic en el costo y escribilo. |
| **No aparece el grupo Catálogo en el menú** | Tu organización no compra con órdenes ni con solicitudes, o no tenés el permiso. | Prendelo con **Ver todos los pasos de compras** en [Mis pendientes](/user-guide/mis-pendientes#paso-3-mostra-los-pasos-que-tu-comercio-no-usa), o pedile el permiso al dueño. |
| **Una factura cargada no sumó stock en un renglón** | Ese renglón quedó en **Ítems por vincular**. | Vinculalo a su mercadería (Paso 5). |
