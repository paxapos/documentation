# Cómo autorizar o rechazar una orden de compra (Para autorizar)

<div id="para-autorizar"></div>

> **¿Dónde está en el sistema?:** Menú principal → **Compras y pagos** → **Órdenes de compra** (debajo del título **Comprar**) → botón **Para autorizar**
> **¿Quién lo usa?:** Dueños, encargados y quien autoriza las compras (por ejemplo, el rol **Compras: autoriza órdenes y pagos**)

> 🎯 **¿Para qué sirve esto?**
> Si tu organización pide autorizar las compras, cada orden de compra nueva espera acá antes de ir al proveedor.
> Ves lo que hace falta para decidir sin abrirla: el importe, el proveedor, quién la pidió y qué se compra. La **autorizás** o la **rechazás**.

---

## 🔑 Antes de empezar

<div id="antes-de-empezar"></div>

- Tu usuario tiene que tener el permiso **Compras** (módulo Operaciones) con la acción **Autorizar orden de compra**, en [Permisos por Rol](/user-guide/permisos-por-rol). Para rechazar hace falta **Rechazar orden de compra**.
- La organización tiene que tener prendido el control de autorizar las órdenes de compra.
- Desde PaxaPOS 3.18 esta pantalla reemplaza a **Órdenes a aprobar**, que estaba en el menú **Compras**.

---

## 📍 Paso 1: Entrá a la pantalla

<div id="paso-1-entra-a-la-pantalla"></div>

![Pantalla Para autorizar con las pestañas Órdenes de compra y Pagos y una orden con los botones Autorizar, Rechazar y Ver la orden](images/manual/50-compras/56-02-pantalla-para-autorizar.png)

1. En el menú de la izquierda, tocá **Compras y pagos**.
2. Tocá **Órdenes de compra**. Está debajo del título **Comprar**. El número al lado son las órdenes que esperan autorización.
3. Tocá el botón **Para autorizar**, arriba a la derecha.

   ![Botón Para autorizar, con un ícono de tilde](images/manual/50-compras/56-01-boton-para-autorizar.png)

También llegás con **Ver** en la tarjeta **Órdenes para autorizar** de [Mis pendientes](/user-guide/mis-pendientes).

Arriba dice **Para autorizar**. Debajo hay dos pestañas: **Órdenes de compra**, con la cantidad, y **Pagos**, si también autorizás pagos. **Pagos** abre la pestaña **Pagos a autorizar** de [Pagos hechos](/user-guide/pagos-hechos).

Si no hay nada, dice **No hay órdenes para autorizar** y **Todas las órdenes de compra ya están revisadas.**

---

## 👁️ Paso 2: Revisá cada orden

<div id="paso-2-revisa-cada-orden"></div>

![Recuadro de una orden de compra con el proveedor, quién la pidió, el importe, el renglón y los botones Autorizar, Rechazar y Ver la orden](images/manual/50-compras/56-03-orden-para-autorizar.png)

Cada orden es un recuadro con:

- El título, por ejemplo **Orden de compra 1234**. Puede llevar la etiqueta **Urgente** o **Prioridad alta**.
- El proveedor y, abajo, **La pidió** … **para** … **el** …: quién la pidió, para qué centro de costo y cuándo.
- El importe, en grande, a la derecha. Si no tiene precio, dice **Sin precio en la orden**.
- Los renglones, con el precio de cada uno. Si algo subió contra la última compra a ese proveedor, al lado aparece, por ejemplo, **+15 %**.

Arriba de los renglones pueden aparecer avisos:

- En rojo, **Supera el presupuesto**: la orden es más cara que lo presupuestado.
- En amarillo, una mercadería que **subió** desde la última compra a este proveedor.

1. Leé los datos y los avisos.
2. Si necesitás más detalle, tocá **Ver la orden**.

---

## ✅ Paso 3: Autorizá la orden

<div id="paso-3-autoriza-la-orden"></div>

1. Tocá el botón azul **Autorizar**.

   ![Botón azul Autorizar](images/manual/50-compras/56-04-boton-autorizar.png)

2. PaxaPOS te pregunta, por ejemplo, **¿Autorizar la Orden de compra 1234 por $ 48.000?** Tocá **Aceptar**.
3. Aparece el aviso **Orden de compra N°** … **aprobada correctamente**. Si tu organización envía las órdenes al autorizarlas, el aviso también lo dice.

   ![Aviso verde de orden de compra aprobada correctamente y la pantalla con el mensaje No hay órdenes para autorizar](images/manual/50-compras/56-06-aviso-orden-autorizada.png)

4. La orden sale de esta lista. Ya se le puede mandar al proveedor desde [Órdenes de compra](/user-guide/ordenes-de-compra).

> ⚡ **Nota:** si la orden la preparaste vos y tu organización pide que la autorice otra persona, en lugar del botón dice **La preparaste vos: la tiene que autorizar otra persona.**

### Autorizar varias juntas

<div id="autorizar-varias-juntas"></div>

Si tu organización fijó un monto, arriba aparece **Las órdenes chicas se pueden autorizar juntas.** Son las de menos de ese monto.

1. Tildá **Autorizar junto con otras** en cada orden chica. O tocá **Tildar todas las chicas**.
2. Tocá **Autorizar las tildadas**.

---

## ❌ Paso 4: Rechazá la orden

<div id="paso-4-rechaza-la-orden"></div>

1. Tocá **Rechazar**, a la derecha de la orden.
2. Se abre el campo **Motivo del rechazo (lo lee quien preparó la orden)**. Escribí por qué. Por ejemplo: *El precio subió: pedir otro presupuesto*.

   ![Campo Motivo del rechazo vacío, con el botón rojo Rechazar la orden y el enlace No rechazar](images/manual/50-compras/56-05-formulario-rechazo.png)

3. Tocá el botón rojo **Rechazar la orden**. Si te arrepentiste, tocá **No rechazar**.
4. Aparece el aviso **Orden de compra N°** … **rechazada**.

> ⚠️ **Atención:** una orden rechazada no se puede mandar al proveedor. Si hace falta, hay que cargar una nueva.

---

## ⚠️ Resolución de Inconvenientes

<div id="resolucion-de-inconvenientes"></div>

| Problema | Causa más frecuente | Solución recomendada |
|---|---|---|
| **No aparece el botón Para autorizar** | La organización no pide autorizar las órdenes, o tu usuario no tiene permiso. | Pedile al dueño que revise la configuración y tus permisos en [Permisos por Rol](/user-guide/permisos-por-rol). |
| **No veo el botón Autorizar** | La orden la preparaste vos, o tu usuario no tiene la acción **Autorizar orden de compra**. | Pedile a otra persona que la autorice. |
| **"Escribí el motivo del rechazo"** | Tocaste **Rechazar la orden** sin escribir el motivo. | Escribí el motivo y volvé a tocar el botón. |
| **"No se pudo aprobar: la OC no está en estado pendiente"** | Otra persona ya la autorizó o la rechazó. | Buscala en [Órdenes de compra](/user-guide/ordenes-de-compra). |
| **La orden no aparece en la lista** | Ya la autorizaron o la rechazaron, o es de un centro de costo que no ves. | Buscala en [Órdenes de compra](/user-guide/ordenes-de-compra). |
