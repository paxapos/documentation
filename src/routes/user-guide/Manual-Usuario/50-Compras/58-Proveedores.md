# Cómo cargar y buscar a tus proveedores (Proveedores)

<div id="proveedores"></div>

> **¿Dónde está en el sistema?:** Menú principal → **Compras y pagos** → **Proveedores** (debajo del título **Consultar**)
> **¿Quién lo usa?:** Quien compra, administración, contadores y dueños

> 🎯 **¿Para qué sirve esto?**
> Es la agenda de las empresas y personas que te venden. Por ejemplo: la distribuidora de bebidas o la carnicería.
> Con cada proveedor guardás su CUIT, su contacto y su cuenta. En su ficha ves lo que le compraste y lo que le debés.

---

## 🔑 Antes de empezar

<div id="antes-de-empezar"></div>

- Tu usuario tiene que tener el permiso **Proveedores** (módulo Finanzas), en [Permisos por Rol](/user-guide/permisos-por-rol). Para ver lo que le debés y sus gastos hacen falta las acciones **ver_deudas** y **ver_gastos**.
- Desde PaxaPOS 3.18 **Proveedores** está en **Compras y pagos**, debajo del título **Consultar**. Antes estaba en el menú **Compras** → **Catálogo**.

---

## 📍 Paso 1: Entrá a la pantalla

<div id="paso-1-entra-a-la-pantalla"></div>

![Pantalla Proveedores con el botón verde Nuevo Proveedor, el recuadro de búsqueda y la lista con los botones Ver proveedor y la flechita](images/manual/50-compras/58-02-pantalla-proveedores.png)

1. En el menú de la izquierda, tocá **Compras y pagos**.
2. Tocá **Proveedores**. Está debajo del título **Consultar**.

   ![Menú Compras y pagos con la opción Proveedores resaltada, debajo del título Consultar](images/manual/50-compras/58-01-menu-proveedores.png)

Arriba dice **Proveedores**. A la derecha está el botón verde **Nuevo Proveedor**. Si tu comercio usa **Mi red**, también ves **Buscar proveedores en PaxaPos**.

Abajo está la lista con el **Rubro**, el **Nombre**, la **Conexión**, el **CUIT**, el **Correo Electrónico**, el **Teléfono**, el **Domicilio** y cuándo se **Creó**.

La columna **Conexión** dice si el proveedor está en tu red: **En mi red**, **Solicitud enviada** o **No está en mi red**. Un proveedor en tu red te manda facturas y pagos por el sistema, sin cargarlos a mano.

---

## 🔎 Paso 2: Buscá un proveedor

<div id="paso-2-busca-un-proveedor"></div>

![Recuadro de búsqueda con Ejemplo escrito, la casilla Nombres Duplicados y los botones Unificar y Buscar](images/manual/50-compras/58-04-panel-busqueda.png)

En el recuadro de búsqueda tenés:

- **Buscar Proveedor**: escribí parte del nombre o del CUIT. Por ejemplo: *Ejemplo*.
- **Nombres Duplicados**: marcala para ver solo los proveedores cargados dos veces.
- **En mi red**: marcala para ver solo los que están en tu red. Aparece si usás **Mi red**.
- **Unificar**: el botón blanco. Junta dos proveedores repetidos (Paso 6).
- **Buscar**: el botón azul. Aplica la búsqueda.

1. Escribí lo que buscás y tocá **Buscar**.
2. La lista muestra solo los que coinciden.

---

## ➕ Paso 3: Cargá un proveedor nuevo

<div id="paso-3-carga-un-proveedor-nuevo"></div>

1. Tocá el botón verde **Nuevo Proveedor**, arriba a la derecha.

   ![Botón verde Nuevo Proveedor](images/manual/50-compras/58-03-boton-nuevo-proveedor.png)

2. Se abre el formulario. Tiene cinco recuadros.

### Información del Proveedor

<div id="informacion-del-proveedor"></div>

![Recuadro Información del Proveedor completo con los datos de Distribuidora Ejemplo SRL](images/manual/50-compras/58-67-formulario-datos.png)

- **Razón Social**: el nombre legal, como sale en la factura. Por ejemplo: *Distribuidora Ejemplo SRL*.
- **Nombre / Fantasía**: el nombre con el que lo conocés.
- **Email** y **Teléfono**: sirven para mandarle las órdenes de compra por mail o por WhatsApp.
- **Tipo Doc.** y **Número**: dejá **CUIT** y escribí el número, sin guiones.
- **Condición IVA**: cómo factura. Por ejemplo: *Responsable Inscripto* o *Monotributista*.
- **Nº de inscripción IIBB**: es opcional. Si lo dejás vacío, en las retenciones se usa el CUIT.
- **Domicilio**, **Localidad** y **Provincia**: dónde está.
- **CBU** y **Alias CBU**: la cuenta donde le pagás. El CBU tiene 22 números.

### Rubros y Percepciones e Impuestos en Facturas

<div id="rubros-y-percepciones"></div>

![Recuadros Rubros y Percepciones e Impuestos en Facturas, con los botones Todos y Ninguno](images/manual/50-compras/58-68-formulario-rubros-e-impuestos.png)

- **Rubros**: marcá qué te vende. Por ejemplo: *Almacén* o *Bebidas*.
- **Percepciones e Impuestos en Facturas**: marcá los impuestos que este proveedor suele cobrarte en la factura. **Todos** los marca de una vez y **Ninguno** los desmarca.

### Documentación y Retenciones a Practicar

<div id="documentacion-y-retenciones"></div>

![Recuadros Documentación y Retenciones a Practicar, con el botón azul Guardar Proveedor abajo](images/manual/50-compras/58-69-formulario-documentacion-y-retenciones.png)

- **Documentación**: tocá **Agregar documento** para guardar un contrato o una constancia.
- **Retenciones a Practicar**: marcá las retenciones que le hacés al pagarle. Al lado podés poner una alícuota propia. Si no sabés cuáles, preguntale a tu contador.

3. Tocá el botón azul **Guardar Proveedor**, abajo de todo.
4. El proveedor aparece en la lista.

---

## ✏️ Paso 4: Cambiá los datos de un proveedor

<div id="paso-4-cambia-los-datos-de-un-proveedor"></div>

A la derecha de cada proveedor hay dos botones: **Ver proveedor** abre su ficha (Paso 5), y la flechita **▾** abre más opciones.

1. Tocá la flechita **▾** al lado de **Ver proveedor**.

![Menú abierto con las opciones Editar y Borrar](images/manual/50-compras/58-53-menu-mas-opciones.png)

2. Se abre una lista:
   - **Editar**: abre el formulario con los datos del proveedor.
   - **Borrar**: borra el proveedor. PaxaPOS te pregunta si estás seguro.
3. Tocá **Editar**, cambiá lo que necesites y tocá **Guardar Proveedor**.

> ⚠️ **Atención:** **Borrar** no se puede deshacer. Si el proveedor tiene compras o facturas, conviene no borrarlo.

---

## 👁️ Paso 5: Mirá la ficha del proveedor

<div id="paso-5-mira-la-ficha-del-proveedor"></div>

![Pantalla Detalles del Proveedor con los botones Editar Proveedor, Borrar Proveedor y Hacer un pedido, los datos del proveedor y las tarjetas de resumen](images/manual/50-compras/58-05-ficha-del-proveedor.png)

1. Tocá **Ver proveedor**, a la derecha del proveedor.
2. Se abre **Detalles del Proveedor**, con su nombre, su CUIT y sus datos.

Arriba a la derecha tenés:

- **Hacer un pedido**: abre [Nueva orden de compra](/user-guide/nueva-orden-de-compra) con este proveedor ya elegido. Aparece si podés crear órdenes de compra.
- **Editar Proveedor** y **Borrar Proveedor** (PaxaPOS te pregunta antes de borrar).

### Las tarjetas

<div id="las-tarjetas"></div>

![Tarjetas Cuenta corriente, Gastos, Compras y Recepción de la ficha del proveedor](images/manual/50-compras/58-09-tarjetas.png)

Según lo que tu usuario puede ver del proveedor (su deuda, sus gastos), aparecen estas tarjetas:

- **Cuenta corriente**: cuánto le debés y cuántos comprobantes tienen saldo.
- **Gastos**: cuánto te facturó y cuántos gastos tiene cargados.
- **Compras**: cuánto le compraste, en cuántas órdenes y renglones.
- **Recepción**: a qué hora suele llegar y cuándo recibiste mercadería de él por última vez.

Abajo están **Lo más comprado**, **Señales operativas** (la última orden, la última factura, lo vencido y el próximo vencimiento) y **Tipos de factura usados**.

### Las pestañas

<div id="las-pestanas"></div>

![Pestañas de la ficha: Órdenes de compra, Tabla historica de gastos del proveedor, Cuenta corriente, Lista de precios, Lista publicada y Lo que compartimos](images/manual/50-compras/58-06-pestanas.png)

- **Órdenes de compra**: lo que le pediste, renglón por renglón.
- **Tabla historica de gastos del proveedor**: sus facturas, cargadas como gastos.
- **Cuenta corriente**: facturas y pagos, con el saldo.
- **Lista de precios**: el último precio de cada cosa que le comprás.
- **Lista publicada** y **Lo que compartimos**: lo que el proveedor comparte con vos si está en tu red.

### La cuenta corriente

<div id="la-cuenta-corriente"></div>

![Pestaña Cuenta corriente con las tarjetas Saldo a pagar, Vencido, Próximos 7 días y Saldo a favor, los filtros Año y Mostrar y el enlace Volver a Lista de Proveedores](images/manual/50-compras/58-07-cuenta-corriente.png)

1. Tocá la pestaña **Cuenta corriente**.
2. Arriba ves **Saldo a pagar**, **Vencido**, **Próximos 7 días** y **Saldo a favor**. Cuentan siempre todos los años.
3. En **Año**, la lista arranca en el año actual. Elegí otro año, o **Todos**.
4. En **Mostrar**, por defecto ves **Con saldo pendiente**. Elegí **Todos los comprobantes (también los pagados)** para ver también lo que ya pagaste.
5. Si hay deuda de otros años, aparece un aviso. Por ejemplo: **Hay $ 50.000,00 de otros años**. Tocá **ver todos** para verla.
6. **Exportar a Excel** baja los comprobantes que estás viendo.

Para volver, tocá **Volver a Lista de Proveedores**, abajo de todo.

---

## 🔗 Paso 6: Juntá dos proveedores repetidos (Unificar)

<div id="paso-6-junta-dos-proveedores-repetidos-unificar"></div>

![Pantalla Unificar proveedores con los campos Proveedor a eliminar y Proveedor destino y el botón azul Unificar](images/manual/50-compras/58-08-pantalla-unificar.png)

> ⚠️ **Atención:** **Unificar** borra un proveedor y pasa todo lo suyo al otro. No se puede deshacer.

1. Tocá **Unificar**, en el recuadro de búsqueda (Paso 2).
2. En **Proveedor a eliminar**, elegí el que está repetido.
3. En **Proveedor destino**, elegí el que queda.
4. Revisá bien los dos y tocá el botón azul **Unificar**.

Para unificar hace falta la acción **unificar** del permiso **Proveedores**.

---

## ⚠️ Resolución de Inconvenientes

<div id="resolucion-de-inconvenientes"></div>

| Problema | Causa más frecuente | Solución recomendada |
|---|---|---|
| **No encuentro un proveedor** | Está cargado con otro nombre. | Buscalo por el CUIT o por parte de la razón social. |
| **El mismo proveedor aparece dos veces** | Se cargó dos veces con nombres parecidos. | Marcá **Nombres Duplicados**, buscá y juntalos con **Unificar**. |
| **No le puedo mandar la orden de compra por mail** | El proveedor no tiene **Email** cargado. | Editalo y completá el **Email**. |
| **En la ficha no veo la deuda ni las compras** | Tu usuario no tiene **ver_deudas** o **ver_gastos** en **Proveedores**. | Pedile al dueño que los habilite en [Permisos por Rol](/user-guide/permisos-por-rol). |
| **Las retenciones no se calculan al pagar** | No marcaste la retención en el proveedor. | Editalo y marcá la retención en **Retenciones a Practicar**. |
| **Quiero ver cuánto le debo a cada proveedor** | Esta lista no muestra saldos. | Mirá [Deuda con proveedores](/user-guide/deuda-con-proveedores). |
