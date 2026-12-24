# Cómo seguir cada pedido a un proveedor (Órdenes de compra)

<div id="ordenes-de-compra"></div>

> **¿Dónde está en el sistema?:** Menú principal → **Compras y pagos** → **Órdenes de compra** (debajo del título **Comprar**)
> **¿Quién lo usa?:** Quien compra, encargados, administración y dueños

> 🎯 **¿Para qué sirve esto?**
> Acá están todas las órdenes de compra: lo que le pediste a cada proveedor.
> Cada orden te dice en qué paso está y qué sigue: autorizarla, mandarla, recibirla, cargar el gasto o pagarla.

---

## 🔑 Antes de empezar

<div id="antes-de-empezar"></div>

- Tu usuario tiene que tener el permiso **Compras** (módulo Operaciones), en [Permisos por Rol](/user-guide/permisos-por-rol).
- Para hacer una orden nueva, mirá [Nueva orden de compra](/user-guide/nueva-orden-de-compra).
- La factura del proveedor se carga como un gasto. Eso es **recibir** una factura, no **emitirla**. Para facturarle a tu cliente, mirá [Salón de Ventas](/user-guide/salon-de-ventas#paso-8-emiti-la-factura).

---

## 📍 Paso 1: Entrá a la pantalla

<div id="paso-1-entra-a-la-pantalla"></div>

![Menú Compras y pagos con la opción Órdenes de compra resaltada, debajo del título Comprar](images/manual/50-compras/54-01-menu-ordenes-de-compra.png)

1. En el menú de la izquierda, tocá **Compras y pagos**.
2. Tocá **Órdenes de compra**. Está debajo del título **Comprar**. El número al lado son las órdenes que esperan autorización.

Arriba a la derecha tenés estos botones (cada uno aparece si tu usuario lo puede usar):

- **Solicitar una compra**: anota algo que falta. Mirá [Solicitar una compra](/user-guide/solicitar-una-compra).
- **Nueva orden de compra**: el botón azul. Abre [Nueva orden de compra](/user-guide/nueva-orden-de-compra).
- **Para autorizar**: las órdenes que esperan autorización, con su cantidad. Mirá [Para autorizar](/user-guide/para-autorizar).

Debajo del título están las pestañas **Órdenes** y **Solicitudes**. **Solicitudes** abre [Solicitudes de compra](/user-guide/solicitudes-de-compra).

![Pantalla Órdenes de compra con los botones Solicitar una compra, Nueva orden de compra y Para autorizar, las pestañas Órdenes y Solicitudes y el recuadro ¿Cómo venimos?](images/manual/50-compras/54-02-pantalla-ordenes-de-compra.png)

---

## 📊 Paso 2: Mirá cómo vienen las compras

<div id="paso-2-mira-como-vienen-las-compras"></div>

![Recuadro ¿Cómo venimos? con los números Por autorizar, Falta el gasto, Falta recibir, Falta pagar y Pagadas (últimos 30 días)](images/manual/50-compras/54-03-como-venimos.png)

Arriba de la lista está el recuadro **¿Cómo venimos?**. Al lado del título dice cuántas órdenes están abiertas y por cuánta plata. Por ejemplo: *12 abiertas · $ 1.250.000*.

Cada número cuenta órdenes según lo que les falta. Tocalo y la lista de abajo muestra solo esas:

- **Por autorizar**: esperan que alguien las autorice.
- **Para enviar**: autorizadas, sin mandar al proveedor.
- **Falta el gasto**: todavía no tienen cargada la factura del proveedor. Si alguna espera hace más de 30 días, abajo aparece un aviso en rojo.
- **Falta recibir**: falta confirmar que llegó la mercadería.
- **Falta pagar**: tienen un gasto con plata sin pagar. Si alguno está vencido, abajo aparece un aviso en rojo.
- **Pagadas (últimos 30 días)**: las que terminaste de pagar en el último mes.

Debajo dice cuántas órdenes se cerraron en los últimos 30 días.

Con un número tocado, arriba de la lista dice **Mostrando** y el nombre del filtro. Tocá **Ver todas** para sacarlo.

> 💡 **Consejo útil:** los números que ves dependen de cómo trabaja tu organización. Por ejemplo, **Falta recibir** aparece solo si recibís la mercadería a mano. Si usás centros de costo, a la derecha podés elegir el **Área**.

---

## 🔎 Paso 3: Buscá una orden

<div id="paso-3-busca-una-orden"></div>

![Buscador de órdenes con el botón Buscar y los Más filtros desplegados: estado, solo con un problema, necesita mi aprobación, fechas y Centro de Costo](images/manual/50-compras/54-04-buscador.png)

1. En el buscador, escribí el proveedor, el número de la orden o el número de la factura. Por ejemplo: *Distribuidora Ejemplo*.
2. Tocá **Buscar**.

Para buscar con más detalle, tocá **Más filtros**:

- **Todos los estados**: elegí un estado. Por ejemplo: *Enviada al Proveedor* o *Pagada*.
- **Solo con un problema o cambios a revisar**.
- **Necesita mi aprobación**: aparece si podés autorizar órdenes.
- **Desde** y **Hasta**: las fechas en que se crearon.
- **Centro de Costo**: si tu organización los usa.

> 💡 **Consejo útil:** si tu organización trabaja con RAFAM, el número principal de la orden es el **N° de RAFAM**. El número de PaxaPOS queda al lado, como referencia.

---

## 🚦 Paso 4: Entendé cada renglón

<div id="paso-4-entende-cada-renglon"></div>

![Renglón de una orden con su número, la fila de puntos de Estado, el proveedor, el importe, la columna Gasto, el resumen y el botón Cargar gasto con la flechita de más acciones](images/manual/50-compras/54-05-renglon-de-la-orden.png)

La lista tiene estas columnas: **OC N°**, **Estado**, **Proveedor**, la fecha, el importe, **Gasto**, **Resumen** y **Qué sigue**. En el celular se ven solo el número, el proveedor y **Qué sigue**.

### Estado

<div id="estado"></div>

Es una fila de puntos, uno por paso: **OC**, **Enviado**, **Recibido**, **Facturado** y **Pagado**. Cada punto se pinta cuando ese paso se hizo.

Al lado puede aparecer una etiqueta:

- **Por autorizar** (naranja): espera autorización.
- **Rechazada** (roja): no se autorizó.
- **Cambios a re-aprobar**: el proveedor cambió algo que ya estaba autorizado.
- **Problema con la orden** o **Revisar factura** (rojas): hay algo para revisar. Tocala para verlo.
- **Cerrada**: la orden terminó.
- **Falta la factura**: la mercadería llegó y falta cargar el gasto del proveedor.

### Gasto

<div id="gasto"></div>

Dice **Sin gasto** si todavía no cargaste la factura del proveedor. Si tiene, dice cuántos gastos tiene y, si ya se pagó todo, **Pagado**.

### Qué sigue

<div id="que-sigue"></div>

Es el botón con el paso que falta. Puede decir **Autorizar**, **Enviar**, **Elegir proveedor**, **Recibir**, **Cargar gasto**, **Pagar**, **Ver los cambios**, **Responder**, **Revisar** o **Ver**.

1. Tocá el botón para hacer ese paso.
2. Por ejemplo, **Recibir** abre [Recibir mercadería](/user-guide/recibir-mercaderia#paso-3-confirma-lo-que-llego) para esa orden, y **Cargar gasto** abre [Cargar gasto](/user-guide/cargar-gasto) con el proveedor de la orden.

Si el proveedor ya abrió la orden, al lado aparece un ojo 👁️. Si se la mandaste y todavía no la vio, aparece un avioncito.

---

## ⚙️ Paso 5: Usá el botón de más acciones

<div id="paso-5-usa-el-boton-de-mas-acciones"></div>

![Menú de más acciones de una orden con Ver OC, Editar, Imprimir, Cargar el gasto, Enviar a proveedor, Unificar con otra OC, Avisar un problema, Cerrar orden y Eliminar OC](images/manual/50-compras/54-06-menu-mas-acciones.png)

1. Tocá la flechita **▾** a la derecha de la orden.
2. Se abre una lista. Ves solo lo que tu usuario puede hacer:
   - **Ver OC**: abre la orden completa (Paso 6).
   - **Editar** e **Imprimir**.
   - **Cargar el gasto** y **Cargar el gasto con foto**: cargan la factura del proveedor desde esta orden. Si ya tiene un gasto, ves cada gasto y **Cargar otro gasto de esta orden**.
   - **Enviar a proveedor** o **Reenviar a proveedor**.
   - **Unificar con otra OC**: junta dos órdenes del mismo proveedor en una.
   - **Avisar un problema**: anota que algo salió mal. Si ya hay uno, dice **Marcar resuelto**.
   - **Cerrar orden**: la cierra aunque falte algo (ver abajo).
   - **Eliminar OC**: la borra.

> ⚠️ **Atención:** **Eliminar OC** no se puede deshacer. Usalo solo si estás seguro.

### Avisar un problema

<div id="avisar-un-problema"></div>

1. Tocá **Avisar un problema**.
2. Escribí qué pasó. Por ejemplo: *llegaron dos bolsas rotas*.
3. Tocá **Avisar el problema**. Si te arrepentiste, tocá **Cancelar**.

La orden queda marcada con **Problema con la orden** hasta que alguien toque **Marcar resuelto**.

### Cerrar una orden

<div id="cerrar-una-orden"></div>

Cerrá una orden cuando ya no esperás nada más de ella, aunque falte recibir o facturar algo.

1. Tocá **Cerrar orden**.
2. Se abre una ventana que explica qué pasa. Si todavía hay plata sin pagar, también te dice cuánto.
3. Tocá **Cerrar orden** para confirmar. Si te arrepentís, tocá **Cancelar**.

Al cerrarla:

- El proveedor ya no puede subir facturas nuevas por su link. Las notas de crédito sí.
- Lo que ya se debe no desaparece. La orden sigue en **Falta pagar** y podés pagarla igual.
- Si hace falta, la podés abrir de nuevo: en el detalle de la orden, tocá **Más ▾** y después **Reabrir la orden**.

> 💡 **Consejo útil:** si la orden ya tiene su gasto y está pagada (y recibida, si tu organización recibe a mano), se cierra sola.

---

## 📄 Paso 6: Mirá la orden completa

<div id="paso-6-mira-la-orden-completa"></div>

![Pantalla de una orden de compra con el proveedor y el estado, los botones Copiar link para el proveedor y Más, el recuadro de lo que falta y la lista Lo que se compró](images/manual/50-compras/54-07-pantalla-ver-orden.png)

1. Tocá el número de la orden, o **▾** → **Ver OC**.
2. Arriba ves el proveedor y el estado. El recuadro **Qué sigue** te dice qué falta y tiene el botón para hacerlo. Por ejemplo: **Autorizar**, **Enviar al proveedor**, **Confirmar lo que llegó**, **Cargar el gasto** o **Pagar**.

   ![Recuadro celeste del detalle de la orden que dice Falta el gasto, con el botón Cargar el gasto](images/manual/50-compras/54-08-que-sigue.png)

3. Arriba a la derecha está el botón **Más ▾**, con el resto de las acciones:

   ![Menú Más del detalle de la orden con Editar la orden, Imprimir, Guía para el proveedor, Avisar un problema, Cargar el gasto, Pagar un anticipo, Cerrar orden y Eliminar la orden](images/manual/50-compras/54-09-menu-mas-del-detalle.png)

   - **Editar la orden** e **Imprimir**.
   - **Enviar por mail** (o **Volver a enviar por mail**), **Enviar por WhatsApp** y **Guía para el proveedor**.
   - **Autorizar y enviar al proveedor**: si espera autorización y podés hacer las dos cosas.
   - **Dividir la orden en dos**, **Avisar un problema**, **Cargar el gasto** y **Cargar un gasto con foto**.
   - **Pagar un anticipo**, **Rechazar esta compra** y **Devolver mercadería**, cuando corresponden.
   - **Esta orden no necesita recepción** (o **necesita**): cambia, solo para esta orden, si hay que recibir la mercadería.
   - **Cerrar orden** o **Reabrir la orden**, y **Eliminar la orden**.

### Link para el proveedor

<div id="link-para-el-proveedor"></div>

![Botón Copiar link para el proveedor](images/manual/50-compras/54-10-boton-copiar-link.png)

- Al lado de **Más ▾** está el botón **Copiar link para el proveedor**. Copia el link de un toque y avisa **Link copiado**. No aparece si la orden todavía no se autorizó.
- Con ese link el proveedor ve la orden. Cuando la mercadería ya llegó y falta la factura, ve **Recibida · falta tu factura** y el botón **Subir factura**.
- Cuando la sube, te llega un aviso en la campanita 🔔 del encabezado. Tocalo para abrir la orden. El aviso les llega a quienes pueden cargar gastos. Si la factura te llegó por otro lado, cargala vos en [Cargar gasto](/user-guide/cargar-gasto).

---

## ⚠️ Resolución de Inconvenientes

<div id="resolucion-de-inconvenientes"></div>

| Problema | Causa más frecuente | Solución recomendada |
|---|---|---|
| **No puedo mandar la orden** | Espera autorización o fue rechazada. Una orden así no se envía. | Revisala en [Para autorizar](/user-guide/para-autorizar). |
| **No aparece Órdenes de compra en el menú** | La organización no hizo órdenes en los últimos 12 meses y no usa la autorización. | Hacé la primera desde [Mis pendientes](/user-guide/mis-pendientes#paso-3-mostra-los-pasos-que-tu-comercio-no-usa) → **Ver todos los pasos de compras**. |
| **La columna Estado no muestra todos los pasos** | Tu organización no usa ese paso. Por ejemplo, no recibe la mercadería a mano. | Es normal. Los pasos que no usás no se muestran. |
| **No encuentro una orden** | Hay un número de **¿Cómo venimos?** tocado o un filtro puesto. | Tocá **Ver todas** o **Quitar filtro** y buscá de nuevo. |
| **Dice "Falta la factura" y el proveedor ya la mandó** | Todavía nadie cargó el gasto. | Tocá **Cargar gasto** en **Qué sigue**. Mirá [Cargar gasto](/user-guide/cargar-gasto). |
