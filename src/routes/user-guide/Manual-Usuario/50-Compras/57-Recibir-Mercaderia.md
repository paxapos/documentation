# Cómo recibir la mercadería que trajo el proveedor (Recibir mercadería)

<div id="recibir-mercaderia"></div>

> **¿Dónde está en el sistema?:** Menú principal → **Compras y pagos** → **Recibir mercadería** (debajo del título **Comprar**)
> **¿Quién lo usa?:** Quien recibe al proveedor: cocina, depósito, encargados

> 🎯 **¿Para qué sirve esto?**
> Llegó el proveedor con el pedido. Acá ves las órdenes de compra que esperan mercadería y confirmás qué llegó.
> Lo que recibís entra al stock. Lo que falta queda anotado para comprarlo de nuevo.

---

## 🔑 Antes de empezar

<div id="antes-de-empezar"></div>

- Tu usuario tiene que tener el permiso **Compras** (módulo Operaciones) con la acción **Recibir mercadería**, en [Permisos por Rol](/user-guide/permisos-por-rol). El rol **Compras: encargado (pide y recibe)** ya lo trae.
- La pantalla existe solo si tu organización recibe la mercadería a mano. Si la da por recibida sola (al autorizar la orden o al cargar el gasto), o si no lleva stock, no hace falta recibir nada.
- Quien recibe no ve los precios de la orden.

---

## 📍 Paso 1: Entrá a la pantalla

<div id="paso-1-entra-a-la-pantalla"></div>

1. En el menú de la izquierda, tocá **Compras y pagos**.
2. Tocá **Recibir mercadería**. Está debajo del título **Comprar**. El número al lado son las órdenes que esperan mercadería.

   ![Menú Compras y pagos con la opción Recibir mercadería resaltada, debajo del título Comprar](images/manual/50-compras/57-01-menu-recibir-mercaderia.png)

También llegás con **Ver** en la tarjeta **Mercadería por recibir** de [Mis pendientes](/user-guide/mis-pendientes), o con el botón **Recibir** de una orden en [Órdenes de compra](/user-guide/ordenes-de-compra).

Si no hay nada, dice **No hay mercadería esperando**.

---

## 📋 Paso 2: Elegí la orden que llegó

<div id="paso-2-elegi-la-orden-que-llego"></div>

![Pantalla Recibir mercadería con una orden de compra esperando y el botón verde Recibir](images/manual/50-compras/57-02-pantalla-recibir-mercaderia.png)

Arriba dice cuántas órdenes esperan mercadería. Las más atrasadas van primero.

Cada orden muestra:

- El número de la orden y el proveedor.
- Cuándo tenía que llegar. Por ejemplo: **Tiene que llegar hoy**, **Tiene que llegar mañana** o **Tenía que llegar el 26/11 (hace 3 días)**. Si está atrasada, sale en rojo con la etiqueta **Atrasada**.
- Cuántos renglones tiene.

1. Buscá la orden del proveedor que llegó.
2. Tocá el botón verde **Recibir**.

   ![Orden de compra por recibir, con el proveedor y el botón verde Recibir](images/manual/50-compras/57-03-orden-por-recibir.png)

---

## 📦 Paso 3: Confirmá lo que llegó

<div id="paso-3-confirma-lo-que-llego"></div>

![Pantalla de recepción de la orden, con la pregunta ¿Llegó todo lo pedido?, el renglón con su cantidad y el botón Llegó algo que no estaba en la orden](images/manual/50-compras/57-04-pantalla-recepcion.png)

Se abre la orden con lo que se pidió, renglón por renglón. Si el proveedor ya avisó que entregó, arriba dice **El proveedor marcó la orden como entregada.** y las cantidades vienen cargadas con lo que informó.

### Si llegó todo

<div id="si-llego-todo"></div>

1. En **¿Llegó todo lo pedido?**, tocá el botón verde **Sí, llegó todo**.

   ![Botón verde Sí, llegó todo](images/manual/50-compras/57-05-boton-si-llego-todo.png)

2. Aparece el aviso **Recibimos la orden de compra** … **llegó todo lo pedido.**

### Si llegó otra cantidad

<div id="si-llego-otra-cantidad"></div>

1. En cada renglón ves lo que se pidió. Por ejemplo: **Pedido: 4 Bolsa**.
2. En **Llegó**, poné cuánto llegó. Usá **−** y **+** para bajar o subir de a uno.

   ![Renglón con lo pedido, el campo Llegó con los botones menos y más, el aviso de lo que falta y los enlaces Agregar una nota y El precio cambió](images/manual/50-compras/57-06-renglon-llego.png)

3. En el renglón también tenés:
   - **Agregar una nota**: por ejemplo, *llegó con un golpe*.
   - **El precio cambió**: si te lo dejan, corregís el precio total del renglón.
4. Tocá **Guardar recepción**, abajo.

   ![Botones Guardar recepción y Guardar y cargar el gasto](images/manual/50-compras/57-08-botones-guardar.png)

> 💡 **Consejo útil:** si la orden ya se había recibido en parte, el renglón dice **Ya habías recibido** … **; ahora llegaron…**. Poné solo lo que llegó ahora.

### Si falta mercadería

<div id="si-falta-mercaderia"></div>

Si ponés menos de lo pedido, aparece el recuadro **Falta mercadería**:

![Recuadro naranja Falta mercadería que avisa que lo que falte queda anotado como solicitud de compra](images/manual/50-compras/57-07-falta-mercaderia.png)

- Lo que falte queda anotado como solicitud de compra. En cada renglón podés destildar **Anotar lo que falta como solicitud de compra**.
- **Avisarle al proveedor lo que faltó**: viene tildado. Destildalo si no querés que le llegue el aviso.

Lo anotado aparece en [Solicitudes de compra](/user-guide/solicitudes-de-compra), para pedirlo de nuevo.

### Si llegó algo que no estaba en la orden

<div id="si-llego-algo-que-no-estaba-en-la-orden"></div>

1. Tocá **Llegó algo que no estaba en la orden**.
2. Elegí qué llegó y cuánto. Para sumar otra cosa, tocá **Otro ítem**.
3. Queda anotado en esta orden.

> ⚡ **Nota:** si el proveedor ya confirmó la orden por su link, dice **El proveedor ya confirmó esta orden: se recibe lo que llegó, pero no se le pueden sumar ítems.**

### Si llegó otro día

<div id="si-llego-otro-dia"></div>

Tocá **Cambiar la fecha de recepción** y elegí en **Fecha Recepción** el día en que llegó.

---

## 🧾 Paso 4: Cargá el gasto del proveedor (si te toca)

<div id="paso-4-carga-el-gasto-del-proveedor-si-te-toca"></div>

Recibir la mercadería no carga la factura del proveedor. Es otro paso.

- Si podés cargar gastos y la orden todavía no tiene, al lado de **Guardar recepción** está **Guardar y cargar el gasto**. Guarda la recepción y abre [Cargar gasto](/user-guide/cargar-gasto) con el proveedor de la orden.
- Si la orden ya estaba recibida, abajo aparece el recuadro con **Cargar el gasto** y **Volver a las órdenes de compra**.

> ⚠️ **Atención:** acá **recibís** la factura de un proveedor, no la **emitís**. Para facturarle a un cliente, mirá [Salón de Ventas](/user-guide/salon-de-ventas#paso-8-emiti-la-factura).

---

## ⚠️ Resolución de Inconvenientes

<div id="resolucion-de-inconvenientes"></div>

| Problema | Causa más frecuente | Solución recomendada |
|---|---|---|
| **No aparece Recibir mercadería en el menú** | Tu organización da por recibida la mercadería sola, o tu usuario no tiene la acción **Recibir mercadería**. | Si te toca recibir, pedile al dueño el permiso en [Permisos por Rol](/user-guide/permisos-por-rol). |
| **Me lleva a Mis pendientes con un aviso** | Tu organización no recibe la mercadería a mano. El aviso explica cómo la da por recibida. | No hace falta recibirla. |
| **No encuentro la orden en la lista** | Todavía no se autorizó, ya se recibió o es de un centro de costo que no ves. | Buscala en [Órdenes de compra](/user-guide/ordenes-de-compra). |
| **"La OC se recepcionó, pero hubo un problema ingresando el stock"** | La recepción se guardó, pero falló la carga al stock. | Revisá el stock de esa mercadería en [Stock de Mercaderías](/user-guide/stock-mercaderias). |
| **El stock subió 25 veces más (o menos) de lo que llegó** | La equivalencia entre la unidad de compra y la de stock está mal. | Revisá **Comprás por**, **Contás por** y **Equivalencia** en [Mercaderías](/user-guide/mercaderias). |
