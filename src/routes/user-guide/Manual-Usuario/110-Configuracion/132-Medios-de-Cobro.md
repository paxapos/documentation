# Medios de cobro

<div id="medios-de-cobro"></div>

> **¿Dónde está en el sistema?:** Menú principal → **Configuración** → **Medios de cobro** (debajo del título **Tablas del Sistema**)
> **¿Quién lo usa?:** Administradores y Encargados de Finanzas

> 🎯 **¿Para qué sirve esto?**
> Acá elegís con qué medios cobra tu cajero a mano: efectivo, tarjetas, transferencia, cheques o vouchers.
> También definís cuáles se pueden usar para pagar a proveedores.
> Los pagos por QR, link o SmartPOS no se cargan acá: se registran solos.

---

## 🔑 Antes de empezar

<div id="antes-de-empezar"></div>

- Tu usuario necesita el permiso de configurar **Cobros**. Fijate en [Permisos por Rol](/user-guide/permisos-por-rol).
- Esta pantalla **guarda sola**. Apenas tildás una casilla o cambiás un dato de un renglón, queda guardado.
- Por eso, tocá con cuidado: el cambio vale en la caja desde ese momento.
- Aunque se llama **Medios de cobro**, también es la lista de medios con los que le pagás a un proveedor. Son los que aparecen en **¿Cómo se paga?** de [Pagar](/user-guide/pagar) y en **¿Cómo lo pagaste?** de [Cargar gasto](/user-guide/cargar-gasto).

---

## 📍 Paso 1: Entrá a la pantalla

<div id="paso-1-entra-a-la-pantalla"></div>

![Menú lateral con el grupo Configuración marcado en rojo](images/manual/110-configuracion/132-00a-menu-grupo-configuracion.png)

1. En el menú de la izquierda, tocá **Configuración**.

![Opción Medios de cobro marcada en rojo dentro del grupo Configuración](images/manual/110-configuracion/132-00b-menu-opcion-medios-de-cobro.png)

2. Tocá **Medios de cobro**. Está debajo del título **TABLAS DEL SISTEMA**.

---

## 💳 Paso 2: Mirá la pestaña "Para cobrar"

<div id="paso-2-mira-la-pestana-para-cobrar"></div>

![Pantalla Medios de cobro con la pestaña Para cobrar y todos los renglones agrupados](images/manual/110-configuracion/132-01-pestana-para-cobrar.png)

Se abre en **Para cobrar**. Muestra los medios que el cajero elige al cobrar. Van agrupados: *Tarjetas de crédito*, *Tarjetas de débito*, *Transferencias*, *Plataformas* y *Otros*.

Cada renglón tiene estas columnas:

- **Activo**: si está tildada, el cajero ve este medio al cobrar. Si la destildás, deja de aparecer.
- **Ícono**: el dibujito que se ve en la caja. Lo elige el sistema según **¿Qué es?**.
- **Nombre**: cómo lo ve el cajero. Podés cambiarlo. Por ejemplo: *Tarjeta Visa*.
- **¿Qué es?**: qué tipo de medio es. Por ejemplo: *Visa crédito* o *Transferencia*. Sirve para los informes.
- **Abre cajón**: si está tildada, el cajón de dinero se abre al cobrar con este medio. También decide si el medio va a la caja (mirá la columna siguiente).
- **Va a la caja**: si el cobro entra al arqueo y pide caja abierta. Viene en **Como el cajón**: va a la caja si el medio abre el cajón. Mirá [Qué medios van a la caja](#que-medios-van-a-la-caja).
- **Fiscal**: si está tildada, la factura sale directo al cobrar con este medio.
- **Proveedores**: si está tildada, también lo podés usar para pagar a proveedores.
- **Engranaje**: abre **Más opciones** (Paso 5).
- **Papelera**: borra el medio. Se ve gris apagada cuando no se puede borrar.

> ⚠️ **Atención:** cada casilla y cada lista se guardan al instante. Cambiar **Abre cajón**, **Va a la caja** o **Fiscal** cambia cómo se cobra de verdad.

> 💡 **Consejo útil:** si un renglón dice *Sin clasificar: elegí qué es*, abrí la lista **¿Qué es?** y elegí una opción.

---

## 💰 Qué medios van a la caja

<div id="que-medios-van-a-la-caja"></div>

![Columnas Abre cajón y Va a la caja con la explicación arriba: Efectivo en Sí, Tarjeta Amex en Como el cajón (sí) y Tarjeta Visa en No](images/manual/110-configuracion/132-01c-columnas-abre-cajon-y-va-a-la-caja.png)

Un medio que **va a la caja** entra al arqueo, y para cobrar con él el cajero necesita la caja abierta. Un medio que no va se cobra igual, aunque la caja esté cerrada, y en el cierre aparece aparte.

La lista **Va a la caja** tiene tres opciones:

- **Como el cajón (sí)** o **Como el cajón (no)**: es la opción de siempre. Si el medio abre el cajón, va a la caja; si no, no. Lo que dice entre paréntesis cambia solo cuando tildás o destildás **Abre cajón**.
- **Sí**: va a la caja aunque no abra el cajón.
- **No**: no va a la caja aunque abra el cajón.

Elegí **Sí** o **No** solo cuando ese medio es una excepción. Por ejemplo, una transferencia no va a la caja: con dejar **Abre cajón** destildado alcanza.

Hay dos medios que no se pueden cambiar, y por eso la lista se ve gris:

- **Efectivo** siempre va a la caja.
- Los cobros por **QR, link o SmartPOS** nunca van, porque el cajero no toca la plata.

> 💡 **Consejo útil:** si una tarjeta o una transferencia te pide la caja abierta, fijate si tiene tildado **Abre cajón**. Destildalo: deja de abrir el cajón y de ir a la caja.

---

## 🏦 Paso 3: Mirá la pestaña "Para pagar proveedores"

<div id="paso-3-mira-la-pestana-para-pagar-proveedores"></div>

![Pestaña Para pagar proveedores con solo los medios que tienen tildada la casilla Proveedores](images/manual/110-configuracion/132-02-pestana-para-pagar-proveedores.png)

1. Tocá la pestaña **Para pagar proveedores**.
2. Ves solo los medios con la casilla **Proveedores** tildada.
3. Las columnas **Abre cajón**, **Va a la caja** y **Fiscal** no aparecen: acá no se usan.
4. Para volver, tocá **Para cobrar**.

Cambiar de pestaña solo filtra lo que ves. No guarda nada.

---

## ➕ Paso 4: Agregá un medio personalizado

<div id="paso-4-agrega-un-medio-personalizado"></div>

![Pantalla con el botón Agregar medio personalizado marcado en rojo abajo de la tabla](images/manual/110-configuracion/132-03-donde-esta-boton-agregar-medio-personalizado.png)

1. En la pestaña **Para cobrar**, tocá **Agregar medio personalizado**, abajo de la tabla.
2. Aparece un renglón nuevo al final.

![Tabla con un renglón nuevo al final: Prueba Manual, Efectivo y los botones Guardar y Cancelar](images/manual/110-configuracion/132-04-renglon-nuevo-completo.png)

3. Escribí el **Nombre**. Por ejemplo: *Voucher Empresa X*.
4. Elegí **¿Qué es?**. Por ejemplo: *Voucher / Vale*.
5. Tildá las casillas que necesites: **Abre cajón**, **Fiscal**, **Proveedores**. Dejá **Va a la caja** en **Como el cajón**, salvo que el medio sea una excepción.
6. Tocá **Guardar** para crearlo. Se recarga la pantalla y el medio queda en su grupo.
7. Si te arrepentís, tocá **Cancelar**. El renglón desaparece y no se crea nada.

> 💡 **Consejo útil:** si el cajero no ve el medio nuevo, revisá que la casilla **Activo** esté tildada.

---

## ⚙️ Paso 5: Abrí "Más opciones"

<div id="paso-5-abri-mas-opciones"></div>

1. Buscá el renglón del medio. A la derecha de cada renglón está el botón azul con la ruedita (el engranaje).
2. Tocalo. Se abre una pantalla con más datos de ese medio.

![Pantalla Editando Tarjeta Amex con Nombre, Imagen propia, Propinas, Días hasta acreditación, Comisión y los botones Actualizar y Volver](images/manual/110-configuracion/132-05-formulario-mas-opciones.png)

- **Nombre**: el nombre del medio.
- **Imagen propia (opcional)**: subí una imagen si querés reemplazar el ícono del catálogo. Se ve en la caja, en esta pantalla y en los arqueos.
- **Propinas**: tildala si este medio se puede usar para cobrar propinas.
- **Días hasta acreditación**: cuántos días tarda en llegarte la plata. Por ejemplo: *2*.
- **Comisión (%)**: lo que te descuenta el banco o la plataforma. Por ejemplo: *3,5*.
- **Actualizar**: guarda los cambios.
- **Volver a Medios de cobro**: vuelve a la tabla sin guardar.

---

## 🗑️ Borrar un medio

<div id="borrar-un-medio"></div>

> ⚠️ **Atención:** borrar no se puede deshacer.

- La papelera solo funciona en medios sin cobros registrados.
- Efectivo nunca se puede borrar.
- Si el medio ya se usó, la papelera queda apagada. Al apoyar el mouse te dice cuántos cobros tiene. Destildá **Activo** en su lugar.
- Para borrar, tocá la papelera una vez. Cambia a **¿Seguro?**. Tocala de nuevo dentro de 4 segundos.

---

## 💙 MercadoPago: se conecta una vez, en la cuenta de facturación

<div id="mercadopago-se-conecta-una-vez-en-la-cuenta-de-facturacion"></div>

> ⚡ **¿Para quién está pensado?** Para el **Dueño** de la organización. Solo el Dueño conecta, desconecta y confirma cuentas de MercadoPago. Los demás usuarios solo eligen, en cada sucursal, con cuál cobrar.

La plata de los cobros por QR, link de pago y terminal Point va a **una cuenta de MercadoPago**. Para que nadie cambie a dónde va el dinero sin que te enteres, esa cuenta **se conecta una sola vez, en la cuenta de facturación**, y no desde cada sucursal. Después, cada sucursal elige con cuál cobrar.

### 📍 Conectá una cuenta de MercadoPago

<div id="conecta-una-cuenta-de-mercadopago"></div>

![Cuenta de facturación con el cuadro MercadoPago para cobrar, todavía sin cuentas, y el botón Conectar MercadoPago](images/manual/110-configuracion/132-10-mp-en-cuenta-de-facturacion.png)

1. En el menú, tocá **Cuenta de facturación**.
2. Buscá el cuadro **MercadoPago para cobrar**. Si todavía no conectaste ninguna cuenta, dice _Todavía no conectaste ninguna cuenta de MercadoPago a esta cuenta_.
3. Tocá **Conectar MercadoPago**. Si no ves el botón, tu usuario no es Dueño (mirá **No veo el botón Conectar MercadoPago** en "Resolución de Inconvenientes").

![Pantalla Conectar MercadoPago con la pregunta Qué sucursales van a cobrar con esta cuenta y tres sucursales tildadas](images/manual/110-configuracion/132-11-elegir-sucursales.png)

4. En **¿Qué sucursales van a cobrar con esta cuenta?** dejá tildadas las sucursales que van a cobrar con ella y destildá las demás. Viene todo tildado.
5. Tocá **Seguir a MercadoPago**. Te llevamos a MercadoPago a autorizar. **Iniciá sesión con la cuenta que va a recibir la plata**: la del titular de tu organización.
6. Al volver, la cuenta queda conectada y las sucursales que elegiste ya cobran con ella.

> ⚠️ **Atención:** la plata de las ventas de esas sucursales va a ir a la cuenta de MercadoPago que autorices. Verificá con qué usuario entraste a MercadoPago antes de aceptar.

### ❓ ¿Y si el titular no coincide con mi organización?

<div id="y-si-el-titular-no-coincide-con-mi-comercio"></div>

Al volver de MercadoPago, comparamos el CUIT del titular de esa cuenta con el CUIT de tu organización.

- **Si coincide:** la cuenta se conecta sola y queda **Verificada**.
- **Si no coincide, o MercadoPago no informó el CUIT:** no te bloqueamos, pero te pedimos que confirmes. Se abre la pantalla **Confirmá la cuenta de MercadoPago**. Dice, por ejemplo: _Esta cuenta de MercadoPago está a nombre de Julio Ferrari, CUIT 20-12345678-6, y no coincide con el CUIT de tu organización. La plata de tus ventas va a ir a esa cuenta._ Si MercadoPago no informó el CUIT, dice en cambio: _MercadoPago no nos informó el CUIT del titular de esta cuenta (…). La plata de tus ventas va a ir a esa cuenta._ Abajo muestra las sucursales que van a cobrar con ella.

1. Leé el nombre y el CUIT. Fijate que sea la cuenta que querías conectar.
2. Si es correcta, tildá **Entiendo y quiero cobrar con esta cuenta** y tocá **Conectar esta cuenta**. Queda **Confirmada por el dueño**.
3. Si no la reconocés, tocá **Cancelar**. No se conecta nada y no se guarda ningún dato de esa cuenta.

> 💡 **Consejo útil:** es normal que no coincida si cobrás con la cuenta personal del dueño en vez de la de la sociedad. Si es tu caso y es lo que querés, confirmala.

### 🏷️ Qué significa cada estado

<div id="que-significa-cada-estado"></div>

![Cuadro MercadoPago para cobrar con dos cuentas, una Verificada y otra Confirmada por el dueño, y el historial de cambios abierto](images/manual/110-configuracion/132-13-cuenta-conectada-con-estado.png)

Cada cuenta conectada es un renglón con **Titular**, **CUIT / DNI**, **Usuario de MercadoPago**, **Estado**, **Conectada por** (quién y cuándo) y **Se usa en** (qué sucursales cobran con ella). El **Estado** puede ser:

| Estado                      | Qué significa                                                                                                                                                                                                                                                                                           |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Verificada**              | El CUIT del titular de MercadoPago coincide con el de tu organización.                                                                                                                                                                                                                                      |
| **Confirmada por el dueño** | El CUIT no coincidía y el Dueño confirmó a mano que quiere cobrar con esa cuenta.                                                                                                                                                                                                                       |
| **Sin verificar**           | Es una cuenta que ya cobraba antes de este sistema y todavía nadie confirmó que es del titular. Sigue cobrando igual en la sucursal donde ya estaba, pero **no aparece como opción para otras sucursales** hasta que un Dueño la confirme. Arriba aparece un aviso amarillo con el botón **Confirmar**. |
| **Cargada por PaxaPOS**     | La cargó el equipo de PaxaPOS. No pasó por la autorización de MercadoPago.                                                                                                                                                                                                                              |

Para confirmar una cuenta **Sin verificar**, el Dueño toca **Confirmar** en el aviso amarillo (_La cuenta de MercadoPago de … todavía no está verificada_). Se abre la pantalla **Confirmá la cuenta de MercadoPago**, que muestra el titular y el CUIT o DNI (o avisa que _MercadoPago no nos informó el CUIT del titular de esta cuenta_) y recuerda que _la plata de tus ventas va a ir a esa cuenta_. Si es la tuya, tildá **Entiendo y quiero cobrar con esta cuenta** y tocá **Confirmar**. Con **Volver** no se cambia nada.

Debajo de la tabla, tocá **Historial de cambios** para ver todo lo que pasó: quién conectó, asignó o quitó una cuenta, y cuándo.

### 🏪 Elegí la cuenta en cada sucursal

<div id="elegi-la-cuenta-en-cada-sucursal"></div>

![Pantalla MercadoPago de la sucursal con la lista Cuenta de MercadoPago para cobrar en esta sucursal y el botón Guardar elección](images/manual/110-configuracion/132-14-selector-en-la-sucursal.png)

Desde la sucursal **no se conecta ni se carga ninguna cuenta**: solo se elige entre las que el Dueño ya aprobó para tu cuenta de facturación. Hace falta el permiso de configurar **Cobros**.

1. Entrá a **Configuración** → **Cobros**. En la pantalla **Procesador por canal**, tocá **Mercado Pago**.
2. En **Cuenta de MercadoPago para cobrar en esta sucursal**, abrí la lista y elegí la cuenta. Arriba ves con cuál cobrás hoy: _Cobrás con MercadoPago de: …_.
3. Tocá **Guardar elección**.

A veces, en lugar de _Cobrás con MercadoPago de: …_ ves un aviso amarillo:

- _Esta sucursal no tiene credenciales activas de esa cuenta. Elegila de nuevo o pedile al dueño que la reconecte._ Elegí la cuenta otra vez y tocá **Guardar elección**. Si el aviso sigue, el Dueño tiene que reconectarla en **Cuenta de facturación**.
- _Las credenciales guardadas en esta sucursal son de otra cuenta de MercadoPago. Avisale al dueño._ Avisale al Dueño para que revise y reconecte la cuenta correcta.

**Para dejar de cobrar con MercadoPago en esa sucursal**, elegí **No cobrar con MercadoPago** y tocá **Guardar elección**. La cuenta sigue conectada: solo esa sucursal deja de usarla.

Si la cuenta que necesitás no está en la lista, tocá **Conectar otra cuenta**. Te lleva a la cuenta de facturación, donde el Dueño la conecta.

### 🔔 Por qué te llega un aviso

<div id="por-que-te-llega-un-aviso"></div>

![Aviso en la campanita: Don Julio Recoleta ahora cobra con el MercadoPago de Julio Ferrari](images/manual/110-configuracion/132-15-aviso-campanita.png)

Cada vez que se **conecta** o **desconecta** una cuenta, o una sucursal **pasa a cobrar con ella** o **deja de hacerlo**, avisamos:

- En la **campanita** de cada sucursal de la cuenta, a **todos los Dueños** y a los responsables de la cuenta de facturación.
- Por **mail** a la dirección de facturación de la cuenta.

Es a propósito: si alguien cambia a dónde va la plata, **todos los dueños lo ven**. El aviso dice quién hizo el cambio y, si el CUIT no coincide con el de tu organización, lo marca con _No coincide con el CUIT de tu organización_.

### 🚫 Desconectá una cuenta que no reconocés

<div id="desconecta-una-cuenta-que-no-reconoces"></div>

1. En **Cuenta de facturación**, en el cuadro **MercadoPago para cobrar**, tocá **Desconectar** en el renglón de esa cuenta.
2. Se abre **Desconectar MercadoPago**. Revisá la lista _Estas sucursales dejan de cobrar con MercadoPago_.
3. Tildá **Entiendo y quiero desconectar esta cuenta** y tocá **Desconectar**. Con **Volver** no se cambia nada.

Las sucursales de la lista dejan de cobrar con MercadoPago hasta que el Dueño conecte otra cuenta y las asigne.

> ⚠️ **Atención:** si te llegó un aviso por una cuenta que no conocés, o por un cambio que nadie de tu equipo hizo, desconectala enseguida y cambiá la contraseña de tu MercadoPago. En **Historial de cambios** ves quién la conectó.

---

## ⚠️ Resolución de Inconvenientes

<div id="resolucion-de-inconvenientes"></div>

| Problema | Causa más frecuente | Solución recomendada |
|---|---|---|
| El cajero no ve el medio al cobrar. | La casilla **Activo** está destildada. | Tildá **Activo** en el renglón del medio. |
| El medio no aparece en **Para pagar proveedores**. | La casilla **Proveedores** está destildada. | Tildá **Proveedores** en la pestaña **Para cobrar**. |
| Un renglón dice *Sin clasificar: elegí qué es*. | Al medio le falta el tipo. | Elegí una opción en **¿Qué es?**. |
| La papelera está apagada. | El medio ya tiene cobros, o es Efectivo. | Destildá **Activo** para que no se use más. |
| Una tarjeta o una transferencia pide la caja abierta, o aparece en el arqueo. | El medio tiene tildado **Abre cajón** y **Va a la caja** está en **Como el cajón (sí)**. | Destildá **Abre cajón**. Si el medio tiene que abrir el cajón igual, elegí **No** en **Va a la caja**. |
| Un medio no va a la caja aunque tiene tildado **Abre cajón**. | Alguien eligió **No** en **Va a la caja**. | Volvé a elegir **Como el cajón** en **Va a la caja**. |
| Aparece un mensaje rojo y el renglón se pinta de rojo. | No se pudo guardar el cambio. | Revisá el nombre y la conexión, y probá de nuevo. |
| No veo **Medios de cobro** en el menú. | Tu usuario no tiene permiso. | Pedile a un administrador el permiso en [Permisos por Rol](/user-guide/permisos-por-rol). |
| **No me deja conectar MercadoPago desde la sucursal.** | Desde la sucursal solo se elige una cuenta ya conectada. Conectar y desconectar es del **Dueño**, en **Cuenta de facturación**. | Pedile al Dueño que toque **Conectar MercadoPago** en **Cuenta de facturación**. Después elegí la cuenta en la sucursal con **Guardar elección**. |
| **Mi cuenta figura _Sin verificar_.** | Es una cuenta que ya cobraba antes y todavía no se confirmó que es del titular. Sigue cobrando en su sucursal, pero no aparece como opción para otras sucursales hasta que un Dueño la confirme. | El Dueño entra a **Cuenta de facturación**, toca **Confirmar** en el aviso amarillo, revisa el titular y el CUIT, tilda **Entiendo y quiero cobrar con esta cuenta** y toca **Confirmar**. Si no la reconocés, tocá **Desconectar**. |
| **No veo el botón Conectar MercadoPago en Cuenta de facturación.** | Solo el Dueño ve el botón. | Pedile al Dueño que conecte la cuenta, o pedí que te asignen el rol de Dueño. |
