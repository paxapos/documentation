# Cómo armar la orden de compra con lo que pidieron (Solicitudes de compra)

<div id="solicitudes-de-compra"></div>

> **¿Dónde está en el sistema?:** Menú principal → **Compras y pagos** → **Solicitudes de compra** (debajo del título **Comprar**)
> **¿Quién lo usa?:** Quien compra: el encargado de compras, el dueño o el administrador

> 🎯 **¿Para qué sirve esto?**
> Acá ves todo lo que pidieron los demás y todavía no está en una orden de compra.
> Tildás lo que vas a comprar y armás la orden con un solo botón. Lo que no se va a comprar, lo descartás con el motivo.

---

## 🔑 Antes de empezar

<div id="antes-de-empezar"></div>

- Tu usuario tiene que tener el permiso **Compras** (módulo Operaciones) con la acción **Crear orden de compra**, en [Permisos por Rol](/user-guide/permisos-por-rol). El rol **Compras: arma y envía órdenes** ya lo trae.
- La entrada aparece en el menú si tu organización usa solicitudes de compra. Las solicitudes se cargan en [Solicitar una compra](/user-guide/solicitar-una-compra).
- Si tu usuario solo ve sus centros de costo, arriba dice **Mostrando solo lo que pidieron en tus centros de costo.**

---

## 📍 Paso 1: Entrá a la pantalla

<div id="paso-1-entra-a-la-pantalla"></div>

![Menú Compras y pagos con la opción Solicitudes de compra resaltada, debajo del título Comprar](images/manual/50-compras/53-01-menu-solicitudes-de-compra.png)

1. En el menú de la izquierda, tocá **Compras y pagos**.
2. Tocá **Solicitudes de compra**. Está debajo del título **Comprar**.

También llegás desde [Órdenes de compra](/user-guide/ordenes-de-compra): arriba de la lista hay dos pestañas, **Órdenes** y **Solicitudes**.

Si no hay nada pendiente, la pantalla dice **No hay nada para comprar: todo lo que se pidió ya está en una orden.**

---

## 📋 Paso 2: Mirá lo que pidieron

<div id="paso-2-mira-lo-que-pidieron"></div>

![Pantalla Solicitudes de compra con las pestañas Órdenes y Solicitudes y la lista de pedidos agrupada, con casillas y el botón No comprar en cada renglón](images/manual/50-compras/53-02-pantalla-solicitudes-de-compra.png)

Las solicitudes están agrupadas por proveedor. Es el proveedor habitual de cada mercadería. Lo que no tiene proveedor habitual va al final, en **Sin proveedor sugerido**.

Cada renglón muestra:

- **Qué**: la mercadería. Tocá el nombre para corregir sus datos.
- **Cuánto**: la cantidad y la unidad. Tocala para cambiar la cantidad.
- **Para cuándo**: el día en que la necesitan. Si ya pasó, sale en rojo.
- **Lo pidió**: quién la pidió y cuándo.
- **Nota**: la aclaración de quien la pidió.

---

## 🛒 Paso 3: Armá la orden con lo que tildaste

<div id="paso-3-arma-la-orden-con-lo-que-tildaste"></div>

1. Tildá la casilla de cada cosa que vas a comprar. La casilla del título del grupo tilda todo lo de ese proveedor.

   ![Renglón de una solicitud con su casilla tildada y el botón No comprar a la derecha](images/manual/50-compras/53-03-solicitud-tildada.png)

2. Tocá **Armar orden con los seleccionados**. Está arriba y también abajo de la lista.

   ![Botón azul Armar orden con los seleccionados, con un 1 que indica cuántas solicitudes están tildadas](images/manual/50-compras/53-04-boton-armar-orden.png)

3. Se abre [Nueva orden de compra](/user-guide/nueva-orden-de-compra) con los renglones ya cargados y el proveedor sugerido.
4. Si alguien pidió para un día, la fecha de **Para cuándo** de la orden viene con la más próxima.
5. Revisá la orden, completá los precios y guardala.

> ⚠️ **Atención:** todo lo que tildaste va en **una sola** orden, aunque sea de distintos proveedores. En ese caso aparece el aviso **Elegiste solicitudes de** … **proveedores y van todas en esta orden**. Si querés una orden por proveedor, tildá de a un grupo por vez.

Cuando la orden se guarda, esas solicitudes salen de esta lista. Quien las pidió ve en **Mis solicitudes** en qué orden quedaron.

---

## 🚫 Paso 4: Descartá lo que no se va a comprar

<div id="paso-4-descarta-lo-que-no-se-va-a-comprar"></div>

1. Tocá **No comprar**, a la derecha del renglón.

   ![Botón No comprar, a la derecha de un renglón](images/manual/50-compras/53-05-boton-no-comprar.png)

2. Se abre la ventana **No se va a comprar**. En **¿Por qué no se compra?**, escribí el motivo. Por ejemplo: *ya hay de sobra*.

   ![Ventana No se va a comprar con el campo ¿Por qué no se compra? completo y los botones Cancelar y No se va a comprar](images/manual/50-compras/53-06-ventana-no-se-va-a-comprar.png)

3. Tocá el botón rojo **No se va a comprar**. Si te arrepentiste, tocá **Cancelar**.
4. Aparece el aviso **Listo. Quien la pidió va a ver que no se compra, y por qué.**

> 💡 **Consejo útil:** el motivo es obligatorio. Quien pidió lo lee en **Mis solicitudes** y no tiene que preguntarte.

---

## ⚠️ Resolución de Inconvenientes

<div id="resolucion-de-inconvenientes"></div>

| Problema | Causa más frecuente | Solución recomendada |
|---|---|---|
| **No aparece Solicitudes de compra en el menú** | La organización no usa solicitudes, o tu usuario no puede crear órdenes de compra. | Entrá por la pestaña **Solicitudes** de [Órdenes de compra](/user-guide/ordenes-de-compra), o pedile al dueño el permiso. |
| **No veo las casillas ni el botón Armar orden** | Tu usuario no tiene la acción **Crear orden de compra**. | Pedile al dueño que la active en [Permisos por Rol](/user-guide/permisos-por-rol). |
| **El botón Armar orden con los seleccionados está gris** | No tildaste nada. | Tildá al menos un renglón. |
| **Una solicitud está en "Sin proveedor sugerido"** | La mercadería no tiene proveedor habitual. | Elegí el proveedor en la orden, o cargalo en [Mercaderías](/user-guide/mercaderias). |
| **Falta una solicitud que alguien hizo** | Ya está en una orden, o es de un centro de costo que no ves. | Buscala en [Órdenes de compra](/user-guide/ordenes-de-compra). |
