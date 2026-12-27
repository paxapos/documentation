# 🏛️ Trámite en ARCA (con clave fiscal)

<div id="tramite-en-arca"></div>

Para usar la facturación electrónica en PaxaPOS, primero tenés que hacer un trámite en el sitio de ARCA (ex AFIP). Se hace una sola vez y son **2 pasos**: primero [vinculás tu CUIT con PaxaPOS](#paso-1-vincular) y después [creás el punto de venta](#paso-2-crear-punto-de-venta). Hacelos en ese orden.

<div id="arca-facturacion"></div>

> 🔑 **Antes de empezar:** necesitás tu **clave fiscal nivel 3** de ARCA. Todas las fotos de esta página son del sitio de ARCA, no de PaxaPOS.

<div class="paso-grande">

## PASO 1 — Vincular tu CUIT con PaxaPOS

<div id="paso-1-vincular"></div>
<div id="habilitar-servicio"></div>

Autorizás a PaxaPOS a hacer la facturación electrónica en tu nombre.

</div>

**Lo que vas a hacer:** [Entrar a ARCA](#ingreso-arca) → [Crear la relación](#crear-relacion) → [Elegir el servicio](#elegir-servicio) → [Buscar al representante](#asignar-representante) → [Confirmar](#confirmar-relacion)

### Entrá a ARCA

<div id="ingreso-arca"></div>

🔹 Entrá a https://auth.afip.gob.ar/contribuyente/. También podés entrar desde www.afip.gob.ar, con el botón de acceso con clave fiscal.

![Ingreso a ARCA con clave fiscal: el campo CUIT/CUIL marcado y el botón Siguiente](images/afip/1-Ingreso-clave-fiscal.webp)

🔹 Escribí tu **CUIT** y tocá **Siguiente**. Después escribí tu clave y tocá **Ingresar**.

🔹 Abrí **Administrador de relaciones**. En algunas cuentas se llama "Administrador de Relaciones de Clave Fiscal".

![Menú principal de ARCA con el botón Administrador de relaciones marcado](images/afip/2-Menu-administrador-relaciones.webp)

🔹 Si tenés más de un CUIT, ARCA te pide que elijas uno. Elegí el CUIT con el que vas a facturar.

### Creá la relación

<div id="crear-relacion"></div>

🔹 Tocá **Nueva Relación**, el botón del medio. No toques "Adherir Servicio": ese se usa recién en el Paso 2.

![Administrador de Relaciones con el botón Nueva Relación marcado](images/afip/3-Boton-nueva-relacion.webp)

🔹 Revisá que en **Representado** figure el CUIT con el que vas a facturar.

🔹 En el renglón **Servicio**, tocá **Buscar**.

![Pantalla Incorporar nueva Relación con el botón Buscar en el renglón Servicio](images/afip/4-Servicios.webp)

### Elegí el servicio Facturación Electrónica

<div id="elegir-servicio"></div>

🔹 Tocá **ARCA** y después **WebServices**. No toques "Servicios Interactivos": ese se usa recién en el Paso 2.

![Menú ARCA desplegado con la opción WebServices marcada](images/afip/5-Menu-webservices.webp)

🔹 En la lista, elegí **Facturación Electrónica**. Es la que sirve para las facturas A, B, C y M.

Si hacés otro tipo de factura, el servicio es otro:

- **Facturas de exportación:** elegí **Facturación electrónica de exportación**.
- **Facturas T de turismo:** elegí **Web Service Comprobantes T**.

> 💡 Si hacés más de un tipo de factura (por ejemplo A y de exportación), terminá esta relación y después repetí desde [Creá la relación](#crear-relacion) con el otro servicio.

### Buscá al representante

<div id="asignar-representante"></div>

🔹 En el renglón **Representante**, tocá **Buscar**.

![Pantalla Incorporar nueva Relación con el botón Buscar en el renglón Representante](images/afip/6-Buscar-representante.webp)

🔹 Escribí este CUIT, sin guiones, y tocá **Buscar**: `20303683268`

![CUIT del representante escrito, con el nombre Vilar Alejandro Ernesto al lado](images/afip/7-Representante-cuit.webp)

🔹 Revisá que al lado aparezca **VILAR ALEJANDRO ERNESTO**, el representante de PaxaPOS. Si aparece otro nombre, volvé a escribir el CUIT.

🔹 Tocá **Confirmar**.

> ⚠️ **No te asustes con el cartel rojo.** ARCA avisa que no tenés "Computadores Fiscales" y más abajo muestra una "Advertencia del Sistema". Ignorá los dos y seguí.

### Confirmá la relación

<div id="confirmar-relacion"></div>

🔹 Revisá que en **Representante** diga **VILAR ALEJANDRO ERNESTO** y tocá **Confirmar** otra vez.

![Relación completa, con el servicio Facturación Electrónica, el representante y el botón Confirmar](images/afip/8-Confirmar-representante.webp)

> ✅ **Terminaste el Paso 1:** tu CUIT ya está vinculado con PaxaPOS. Todavía no podés facturar, falta el **[Paso 2 →](#paso-2-crear-punto-de-venta)**

<div class="paso-grande">

## PASO 2 — Crear el punto de venta

<div id="paso-2-crear-punto-de-venta"></div>
<div id="crear-punto-venta"></div>

Creás el punto de venta que PaxaPOS va a usar para hacer tus facturas.

</div>

**Lo que vas a hacer:** [Activar el servicio](#adherir-servicio) → [Volver a entrar a ARCA](#reingresar-arca) → [Agregar el punto de venta](#crear-pvd) → [Elegir el Sistema correcto](#elegir-sistema) → [Aceptar y revisar](#confirmar-pvd)

### Activá el servicio de puntos de venta

<div id="adherir-servicio"></div>

🔹 Volvé a **Administrador de relaciones**.

![Menú principal de ARCA con el botón Administrador de relaciones marcado](images/afip/2-Menu-administrador-relaciones.webp)

🔹 Tocá **Adherir Servicio**, el primer botón. Esta vez no es "Nueva Relación".

![Administrador de Relaciones con el botón Adherir Servicio marcado](images/afip/3-Boton-adherir-servicio.webp)

🔹 Tocá **ARCA** y después **Servicios Interactivos**. Esta vez no es "WebServices".

![Menú ARCA desplegado con la opción Servicios Interactivos marcada](images/afip/5-Menu-servicios-interactivos.webp)

🔹 En la lista, elegí **Administración de puntos de venta y domicilios**.

![Lista de Servicios Interactivos con Administración de puntos de venta y domicilios marcado](images/afip/10-Lista-administracion-pdv.webp)

🔹 Tocá **Confirmar**.

### Salí y volvé a entrar a ARCA

<div id="reingresar-arca"></div>

🔹 Cerrá la sesión de ARCA y volvé a entrar en https://auth.afip.gob.ar/contribuyente/. Si no salís, el servicio nuevo no aparece.

![Ingreso a ARCA con clave fiscal: el campo CUIT/CUIL marcado y el botón Siguiente](images/afip/1-Ingreso-clave-fiscal.webp)

🔹 En el buscador, escribí **Administración de puntos de venta y domicilios** y abrí el resultado.

![Buscador de ARCA con el servicio Administración de puntos de venta y domicilios](images/afip/9-Administrar-relaciones.webp)

🔹 Tocá el nombre de tu empresa.

![Pantalla Seleccione la Empresa a representar](images/afip/11-Elegir-empresa.webp)

🔹 Entrá a **A/B/M de puntos de venta / emisión**.

![Menú Principal con el botón A/B/M de puntos de venta / emisión](images/afip/12-Menu-abm-pdv.webp)

🔹 Si aparece un cartel, tocá **Cerrar**.

### Agregá el punto de venta

<div id="crear-pvd"></div>

🔹 Tocá **Agregar…**, debajo de la lista. Se abre un formulario.

![Lista de puntos de venta con el botón Agregar abajo](images/afip/13-Boton-agregar-pdv.webp)

🔹 Completá estos datos, pero **todavía no toques Aceptar**:

- **Número:** uno que no uses en otro punto de venta. Por ejemplo: _3_.
- **Nombre Fantasía:** un nombre para reconocerlo. Por ejemplo: _Factura Electrónica_.
- **Nuevo domicilio:** el domicilio fiscal de ese punto de venta.
- **Sistema:** es el dato más importante. Está explicado acá abajo.

### Elegí el Sistema correcto

<div id="elegir-sistema"></div>

> 🛑 **Frená acá: este es el error más común.** Con otro Sistema, PaxaPOS no puede facturar. Y después no se puede cambiar: hay que crear otro punto de venta.

🔹 Abrí la lista **Sistema** y elegí la opción que te corresponde:

| Tu caso                              | Elegí exactamente esta opción                           |
| ------------------------------------ | ------------------------------------------------------- |
| Sos **Responsable Inscripto**        | ✅ **RECE para aplicativo y web services**              |
| Sos **Monotributista**               | ✅ **Factura Electrónica - Monotributo - Web Services** |
| Hacés **facturas de exportación**    | ✅ **Comprobantes de Exportación - Web Services**       |

> 💡 **Para saber si elegiste bien:** la opción correcta termina en **web services**. Si no dice **web services**, no es.

❌ **No elijas** ninguna que diga **Factura en Línea** ni **Bonos Fiscales**. Tienen nombres muy parecidos, pero no funcionan con PaxaPOS. "Factura en Línea" es para hacer las facturas a mano en la página de ARCA.

![Formulario Alta de Punto de Venta con el campo Sistema marcado en rojo y el cartel No la dejes así](images/afip/14-Formulario-sistema.webp)
_La opción que se ve en esta foto **no** es la correcta. Cambiala por la de la tabla._

¿Tu caso no está en la tabla? Consultá a tu contador antes de crear el punto de venta.

### Aceptá y revisá

<div id="confirmar-pvd"></div>

🔹 Antes de aceptar, leé otra vez el campo **Sistema**: tiene que decir **web services**.

🔹 Tocá **Aceptar**.

🔹 ARCA te da un PDF con el alta. Guardalo y anotá el **número** del punto de venta: los vas a necesitar.

> ✅ **¡Terminaste los 2 pasos en ARCA!** Ahora **[cargá el punto de venta en PaxaPOS →](/user-guide/puntos-de-venta-pdv)**

### ¿Ya lo creaste con otro Sistema?

<div id="sistema-equivocado"></div>

Tiene arreglo. El Sistema no se puede cambiar, así que hay que crear otro punto de venta. El Paso 1 no hace falta repetirlo.

🔹 Volvé a [Agregá el punto de venta](#crear-pvd) y usá un **número distinto**.

🔹 Esta vez, elegí el Sistema de [la tabla](#elegir-sistema).

🔹 En PaxaPOS, [cargá el número](/user-guide/puntos-de-venta-pdv) **nuevo**, no el anterior.

---

## 🚨 Problemas comunes

<div id="problemas-comunes"></div>

- **"No tengo clave fiscal nivel 3"** → Primero tenés que tramitarla en ARCA.
- **"No me aparece el servicio"** → Revisá en qué lista estás. En el Paso 1 se busca en [WebServices](#elegir-servicio). En el Paso 2, en [Servicios Interactivos](#adherir-servicio).
- **"Me da error al buscar al representante"** → Copiá el CUIT tal cual está en [Buscá al representante](#asignar-representante), sin guiones ni espacios.
- **"Hice todo y no puedo facturar"** → Revisá el Sistema del punto de venta en el PDF de ARCA. Si no dice **web services**, mirá [¿Ya lo creaste con otro Sistema?](#sistema-equivocado)

### ¿Necesitás ayuda?

<div id="necesitas-ayuda"></div>

- **Dudas fiscales** (tu condición, qué facturas hacés): consultá a tu contador.
- **Dudas con estos pasos o con PaxaPOS:** consultá a soporte.
- **Problemas con la página o la clave fiscal:** consultá a ARCA.
