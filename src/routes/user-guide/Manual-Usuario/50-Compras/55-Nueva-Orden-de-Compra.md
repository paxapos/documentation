# Cómo pedirle mercadería a un proveedor (Nueva orden de compra)

<div id="nueva-orden-de-compra"></div>

> **¿Dónde está en el sistema?:** Menú principal → **Compras y pagos** → **Órdenes de compra** (debajo del título **Comprar**) → botón **Nueva orden de compra**
> **¿Quién lo usa?:** Quien compra, encargados, administración y dueños

> 🎯 **¿Para qué sirve esto?**
> Una orden de compra es el pedido que le hacés a un proveedor: qué mercadería, cuánta y a qué precio.
> Queda guardada para controlar después si llegó todo y si la factura del proveedor coincide.

---

## 🔑 Antes de empezar

<div id="antes-de-empezar"></div>

- Tu usuario tiene que tener el permiso **Compras** (módulo Operaciones) con la acción **Crear orden de compra**, en [Permisos por Rol](/user-guide/permisos-por-rol). El rol **Compras: arma y envía órdenes** ya lo trae.
- Conviene tener cargados el proveedor y la mercadería. Mirá [Proveedores](/user-guide/proveedores) y [Mercaderías](/user-guide/mercaderias).
- Si alguien ya pidió lo que vas a comprar, armá la orden desde [Solicitudes de compra](/user-guide/solicitudes-de-compra): los renglones vienen cargados.
- Desde PaxaPOS 3.18 ya no está en el menú **Crear orden de compra**: es el botón **Nueva orden de compra** de la lista.

---

## 📍 Paso 1: Entrá a la pantalla

<div id="paso-1-entra-a-la-pantalla"></div>

1. En el menú de la izquierda, tocá **Compras y pagos**.
2. Tocá **Órdenes de compra**. Está debajo del título **Comprar**.
3. Tocá el botón azul **Nueva orden de compra**, arriba a la derecha.

   ![Botón azul Nueva orden de compra, arriba a la derecha de la lista de órdenes](images/manual/50-compras/55-01-boton-nueva-orden-de-compra.png)

También llegás con el botón **Hacer un pedido** de la ficha de un proveedor. Mirá [Proveedores](/user-guide/proveedores#paso-5-mira-la-ficha-del-proveedor). Ahí el proveedor ya viene elegido.

Arriba dice **Nueva orden de compra**.

![Pantalla Nueva orden de compra con el campo Proveedor, la sección Qué se compra con su primer renglón, Para cuándo y Centro de costo](images/manual/50-compras/55-02-pantalla-nueva-orden-de-compra.png)

---

## 🏢 Paso 2: Elegí el proveedor

<div id="paso-2-elegi-el-proveedor"></div>

![Campo Proveedor con un proveedor elegido y sus datos debajo: teléfono, email, CUIT y rubros](images/manual/50-compras/55-03-campo-proveedor.png)

1. En **Proveedor**, escribí parte del nombre o el CUIT.
2. Tocalo en la lista que aparece. Abajo se ven sus datos.

> ⚠️ **Atención:** elegí siempre el proveedor de la lista. Si escribís un nombre que no está, PaxaPOS crea un proveedor nuevo.

---

## 📦 Paso 3: Cargá qué se compra

<div id="paso-3-carga-que-se-compra"></div>

![Sección Qué se compra con un renglón cargado: Qué se pide, Mercadería, Cantidad, U.M., Precio Total s/Imp. y Observación](images/manual/50-compras/55-04-que-se-compra.png)

En **Qué se compra**, cada renglón es una cosa que pedís. De izquierda a derecha:

- **Qué se pide**: dejá **Mercadería**. Si es un servicio (un abono) o un equipo (un horno), elegí **Servicio** o **Bien de uso**. Esos no entran al catálogo ni al stock.
- **Mercadería**: escribí el nombre y tocala en la lista. Por ejemplo: *Harina 0000 x 25 kg*. Lo de este proveedor aparece primero.
- **Cantidad**: cuántas pedís. Por ejemplo: *4*.
- **U.M.**: la unidad en que la pedís. Por ejemplo: *Bolsa*.
- **Precio Total s/Imp.**: el total de ese renglón, sin impuestos. Por ejemplo: *48000*. Si tu organización carga los precios con IVA, dice **Precio Total (IVA incl.)**.
- **Observación**: una aclaración, si hace falta.

Para sumar otra cosa, tocá **Agregar otro mercadería** (el botón dice el nombre que usa tu organización).

Debajo de los renglones ves el total de la orden. Mientras no hay ningún precio, dice **Sin precio en la orden**.

> 💡 **Consejo útil:** el IVA de cada renglón está escondido. Tocá **Mostrar impuestos (IVA)** para verlo y elegirlo.

### La sugerencia de la IA

<div id="la-sugerencia-de-la-ia"></div>

Al elegir una mercadería puede aparecer el recuadro **Sugerencia IA**, con el **Stock actual**, el **Consumo/día**, los **Días de stock** y la **Cant. sugerida**. Tocá **Aplicar** para usar esa cantidad, o la **i** para ver cómo se calculó.

---

## 🗓️ Paso 4: Completá lo demás

<div id="paso-4-completa-lo-demas"></div>

- **Para cuándo**: el día en que necesitás recibir la orden. El proveedor lo ve en su link.
- **Centro de costo**: aparece si tu organización usa centros de costo. A veces es obligatorio.
- **Nota**: algo que el proveedor tenga que saber. Por ejemplo: *Entregar antes de las 11*.

En **Más opciones**, plegado, tenés:

- **Recepción de esta orden**: si esta orden necesita que alguien reciba la mercadería, o no. Por defecto, **Como lo tiene el comercio**.
- **Compartir por WhatsApp o copiar la orden**: si el proveedor tiene teléfono, abre WhatsApp con la orden escrita. Si no, la copia para que la pegues.

---

## 💾 Paso 5: Guardá la orden

<div id="paso-5-guarda-la-orden"></div>

![Botones Cancelar y Guardar y pedir autorización, con la línea que explica que la orden queda esperando autorización](images/manual/50-compras/55-05-boton-guardar.png)

El botón azul de abajo a la derecha dice qué va a pasar. Debajo tiene una línea que lo explica. Según tu organización, dice:

- **Guardar orden**: queda guardada. La mandás después desde su detalle.
- **Guardar y enviar al proveedor**: se guarda y le llega al proveedor. Al lado tenés **Guardar orden**, para guardarla sin mandarla.
- **Guardar y pedir autorización**: queda esperando que alguien la autorice. Todavía no se le manda al proveedor. Mirá [Para autorizar](/user-guide/para-autorizar).

1. Revisá los renglones y el total.
2. Tocá el botón azul. Si te arrepentiste, tocá **Cancelar**, abajo a la izquierda.
3. Aparece el aviso **Se guardó la orden** (o **Se guardó la orden y quedó esperando autorización**).

> ⚠️ **Atención:** **Guardar y enviar al proveedor** le manda la orden de verdad. Revisala antes.

### Si escribiste una mercadería nueva

<div id="si-escribiste-una-mercaderia-nueva"></div>

Si escribiste un nombre que no existe, antes de guardar se abre la ventana **Se van a crear mercaderías nuevas en el catálogo**, con los nombres nuevos:

- Si es algo que comprás para el stock o para una receta, tocá **Sí, crearlas**. Se crea la mercadería y se guarda la orden.
- Si es un equipo o un servicio, tocá **Es un servicio** o **Es un bien de uso** al lado del nombre. Se pide en esta misma orden y no entra al catálogo.
- Si te equivocaste de nombre, tocá **Cancelar** y corregí el renglón.

---

## ⚠️ Resolución de Inconvenientes

<div id="resolucion-de-inconvenientes"></div>

| Problema | Causa más frecuente | Solución recomendada |
|---|---|---|
| **Se creó un proveedor repetido** | Escribiste el nombre y no lo elegiste de la lista. | Juntalos en [Proveedores](/user-guide/proveedores#paso-6-junta-dos-proveedores-repetidos-unificar) con **Unificar**. |
| **No aparece la mercadería al escribir** | No está cargada, o tiene otro nombre. | Buscala en [Mercaderías](/user-guide/mercaderias) o cargala nueva. |
| **"La orden necesita autorización: quedó guardada esperando que alguien la autorice"** | Tu organización pide autorizar las órdenes, o la orden supera el monto que se autoriza solo. | Esperá la autorización. Mirá [Para autorizar](/user-guide/para-autorizar). |
| **"No tenés permiso para enviar órdenes al proveedor: quedó guardada, sin enviar"** | Tu usuario puede crear órdenes pero no enviarlas. | Pedile a quien envía que la mande desde [Órdenes de compra](/user-guide/ordenes-de-compra). |
| **El total no coincide con la factura** | El precio del renglón se cargó por unidad y no el total. | En **Precio Total s/Imp.** va el total del renglón, no el precio unitario. |
