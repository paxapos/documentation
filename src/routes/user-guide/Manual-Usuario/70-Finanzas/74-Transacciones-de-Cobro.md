# Cobros: buscá un cobro y mirá quién lo cobró

<div id="transacciones-de-cobro"></div>

> **¿Dónde está en el sistema?:** Menú principal → **Finanzas** → **Cobros** (debajo del título **Ingresos y Cobros**)
> **¿Quién lo usa?:** Cajeros, encargados, dueños y contadores

> 🎯 **¿Para qué sirve esto?**
> Acá ves los cobros de la organización, uno por renglón. Buscás por fecha, número de mesa o nombre del cliente, ves quién cobró y con qué, y exportás lo que filtraste a una planilla.

---

## 🔑 Antes de empezar

<div id="antes-de-empezar"></div>

- Para abrir los cobros, tu usuario tiene que poder ver **Configuración de Cobros** (módulo Sistema) o **Contabilidad / Gastos** (módulo Finanzas), en [Permisos por Rol](/user-guide/permisos-por-rol).
- Para ver **Cobros** en el menú necesitás **Configuración de Cobros** y además poder entrar a la sección **Finanzas** (con permiso de arqueos, contabilidad o AFIP).
- Si no tenés el permiso del menú pero sí el de **Contabilidad / Gastos**, podés entrar con el botón **Ver estos cobros** de una caja o de una mesa.
- Para corregir el medio de un cobro, también necesitás el permiso de cajero para cambiar el medio de pago.

---

## 📍 Paso 1: Entrá a la pantalla

<div id="paso-1-entra-a-la-pantalla"></div>

![Menú lateral con el grupo Finanzas marcado en rojo](images/manual/70-finanzas/74-00a-menu-grupo-finanzas.png)

1. En el menú de la izquierda, tocá **Finanzas**.
2. Tocá **Cobros**. Está debajo del título **INGRESOS Y COBROS**.

Se abre la pantalla **Cobros** con los cobros de los **Últimos 7 días**. Arriba están los botones de período y los filtros. Abajo, un renglón por cada cobro. Las columnas dicen:

- **Fecha**: cuándo se cobró.
- **Arqueo**: en qué caja quedó. Tocá el número para abrirla.
- **Mesa**: el número de mesa. Tocalo para verla.
- **Medio**: con qué pagó el cliente. Por ejemplo: *Tarjeta Amex*.
- **Monto**: cuánto se cobró.
- **Estado**: por ejemplo, **Aprobado**.
- **Creado por**: quién cargó el cobro (un usuario, un mozo, o automático si lo hizo el sistema).
- **Acciones**: el **ojo** 👁 abre el detalle. El **lápiz** ✏️ corrige el medio y aparece solo en algunos cobros (Paso 5).

La lista muestra hasta 50 cobros por página. Tocá el título de una columna para ordenar por ella.

---

## 🔎 Paso 2: Buscá un cobro

<div id="paso-2-busca-un-cobro"></div>

Arriba hay cuatro botones de período: **Hoy**, **Ayer**, **Últimos 7 días** y **Este mes**. Al tocar uno, los demás filtros que hayas puesto se mantienen.

En el panel de filtros tenés:

- **Las dos fechas** (desde y hasta): elegí un período particular. Si las completás, mandan estas fechas y no los botones de período.
- **Todos los estados**: mostrá solo un estado, o **Anulados o cancelados**. Esos cobros no aparecen en la lista común si fueron borrados, así que buscalos acá.
- **Mesa o cliente**: escribí el **número de mesa**, o al menos **3 letras** del nombre del cliente.
- **Todos los instrumentos**, **Todos los procesadores**, **Todos los canales** y **Todos los tipos de pago**: filtros por medio de pago.
- **Monto desde** y **Monto hasta**: buscá cobros entre dos importes.
- **Filtrar**: aplica lo que completaste.
- **Limpiar**: borra los filtros y vuelve a los **Últimos 7 días**.

Por ejemplo, para saber si la mesa 12 pagó esta semana: escribí **12** en **Mesa o cliente**, tocá **Filtrar** y mirá el **Medio** y el **Estado**.

---

## 📤 Paso 3: Exportá lo que filtraste

<div id="paso-3-exporta-lo-que-filtraste"></div>

1. Elegí el período y los filtros, y tocá **Filtrar**.
2. Tocá **Exportar XLSX**, a la derecha de los botones del panel.

Se descarga una planilla con esos cobros: fecha, mesa, cliente, medio, procesador, monto, moneda, estado, número de arqueo y quién cobró.

Cada archivo admite hasta 5000 cobros. Si hay más, el sistema te avisa: acotá las fechas y exportá de nuevo.

---

## 👁 Paso 4: Abrí el detalle de un cobro

<div id="paso-4-abri-el-detalle-de-un-cobro"></div>

1. Tocá el **ojo** 👁 del cobro que querés ver.

Se abre la pantalla **Cobro**. Arriba hay una línea de resumen con el monto, la mesa, el estado, el medio y la fecha. Debajo dice **Cobró:** y el nombre. Si el cobro se anuló o se canceló, se suma **Anulado por** o **Cancelado por**, con el nombre y el motivo.

Más abajo:

- **Información General** y **Detalles de Monto**: números del cobro, fechas e importes.
- **Método de Pago**: procesador, canal e instrumento.
- **Relaciones**: la mesa, la caja (arqueo) y quién cargó el cobro.
- **Rastro de cambios**: aparece si el cobro tuvo cambios (anulación, cancelación, aprobación, cambio de medio o de caja), con quién y cuándo.
- **Datos técnicos**: para soporte. Solo lo ve quien puede configurar los cobros.

Desde **Relaciones** podés abrir la mesa o la caja (más en [Arqueos de Caja](/user-guide/arqueos-de-caja)). Para **reimprimir el ticket**, abrí la mesa y tocá **Imprimir Ticket**. Para regresar, tocá **Volver al listado**.

---

## ✏️ Paso 5: Corregí con qué pagó el cliente

<div id="paso-5-corregi-con-que-pago-el-cliente"></div>

Sirve cuando se cargó mal el medio. Por ejemplo, se anotó *Tarjeta Amex* y pagó con *Tarjeta Visa*.

Solo se puede corregir un cobro **cargado a mano**, que no esté anulado ni cancelado, y cuya caja **sigue abierta** (o que todavía no tenga caja). Los cobros de Mercado Pago, QR o link de pago no se tocan: los fijó el procesador.

1. Si el cobro se puede corregir, en la lista ves un **lápiz** ✏️ al lado del ojo, en **Acciones**. Tocalo.
2. También podés abrir el detalle y tocar el botón naranja **Corregir el medio**, arriba a la derecha.
3. Se abre la pantalla **Corregir el medio de cobro**.

![Pantalla completa con los datos del cobro, la lista de medios y los botones Corregir el medio y Cancelar](images/manual/70-finanzas/74-11-formulario-corregir-el-medio.png)

- **Cobro a corregir**: repasá la fecha, el monto, la mesa, el medio actual y la caja.
- **¿Con qué pagó realmente?**: elegí el medio correcto. El que ya tiene está en gris y no se puede elegir.
- **Corregir el medio**: el botón azul que confirma el cambio.
- **Cancelar**: sale sin cambiar nada.

> ⚠️ **Atención:** al tocar **Corregir el medio** el cobro queda con el medio nuevo. El cambio se anota en el detalle, en **Rastro de cambios**, y cambia lo que se espera en la caja. Verificá bien antes de confirmar.

4. Elegí el medio correcto.
5. Tocá **Corregir el medio** para guardar, o **Cancelar** para salir.

Si el cobro no se puede corregir, ves un aviso amarillo y solo el botón **Volver**.

---

## ⚠️ ¿Qué hacer si algo no sale bien?

<div id="que-hacer-si-algo-no-sale-bien"></div>

| Problema | Causa más frecuente | Solución recomendada |
|---|---|---|
| No veo **Cobros** en el menú. | Te falta un permiso, o la organización no usa salón, caja rápida ni reservas. | Pedile a un administrador que revise tus permisos. |
| Dice que no tenés permiso para ver los cobros. | Tu rol no puede ver **Configuración de Cobros** ni **Contabilidad / Gastos**. | Pedile el permiso a un administrador. |
| La lista sale vacía. | No hubo cobros en el período, o los filtros no coinciden. | Tocá **Limpiar**, o probá **Este mes**. |
| No encuentro un cobro anulado. | La lista común no muestra los borrados. | En el estado elegí **Anulados o cancelados**. |
| No veo el lápiz en un cobro. | Es electrónico, está anulado o cancelado, su caja está cerrada, o te falta el permiso. | Solo se corrigen cobros manuales con la caja abierta. |
| La pantalla dice que no se puede cambiar el medio. | El cobro es electrónico o su caja ya se cerró. | Pedile ayuda a soporte si el dato está mal. |
| Busco **Reimprimir** y no está. | Esta pantalla no imprime. | Abrí la mesa y tocá **Imprimir Ticket**, o usá [Histórico de Mesas](/user-guide/historico-de-mesas). |
