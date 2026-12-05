# No imprime la factura (pero sí las comandas y la cuenta)

<div id="no-imprime-la-factura"></div>

> **¿Qué te pasa?:** las comandas salen, la cuenta (el remito) sale, pero **la factura no sale en papel**.
> **¿Quién lo puede revisar?:** el cajero (Pasos 1 y 2) y un administrador (Paso 3).

**Buena noticia:** si las comandas salen, **los cables y Fiscalberry andan bien**. El problema está en la factura.

> 💡 **Remito y factura no son lo mismo.** El **remito** es la cuenta para el cliente y dice *"Documento no válido como factura"*. La **factura** es el comprobante oficial de ARCA (ex AFIP).

---

## ✅ Paso 1: ¿Tocaste "Emitir" o "Imprimir"?

<div id="paso-1-emitir-o-imprimir"></div>

En la mesa cerrada, en la parte **🧾 Factura Fiscal**, hay **dos botones** que parecen iguales pero **no hacen lo mismo**:

<!-- FOTO: 163-01-seccion-factura-fiscal (sección Factura Fiscal de la mesa, con flecha en Emitir y flecha en Imprimir, cada una con su explicación) -->

| Botón | Qué hace |
|---|---|
| **Emitir** | Hace la factura en ARCA, pero **NO la imprime**. |
| **Imprimir** | Hace la factura **y además la imprime**. |

👉 Si tocaste **Emitir**, la factura **está hecha**, solo que no se imprimió. Eso no es un error.

---

## ✅ Paso 2: ¿Apareció algún cartel de error?

<div id="paso-2-aparecio-un-error"></div>

Si al facturar aparece un **cartel rojo** o un **mensaje de error**:

1. **No lo cierres todavía.**
2. **Sacale una captura de pantalla** (cómo: [Cómo mandar fotos y capturas a soporte](/user-guide/como-mandar-fotos-a-soporte#captura-de-pantalla)).
3. Leé lo que dice. Muchas veces es un dato del cliente:
   - Para hacer una **Factura A**, el cliente tiene que tener **Condición IVA: Responsable Inscripto** y su **CUIT** bien cargado.
   - Si el CUIT está mal escrito, ARCA rechaza la factura.

> ⚠️ **No hagas la factura otra vez "por las dudas".** Si la primera se hizo, vas a tener dos facturas y una se tiene que anular con una **Nota de Crédito**. Antes, fijate en **Finanzas** → **Historial de Facturas** si ya está hecha.

---

## ✅ Paso 3: ¿Tu perfil de impresión tiene impresora para la factura? (administrador)

<div id="paso-3-perfil-de-impresion"></div>

PaxaPOS usa un **perfil de impresión**: una lista que dice qué impresora imprime cada cosa (la factura, el remito, el cajón). Si en tu perfil **la factura no tiene impresora**, la cuenta sale pero la factura no.

![Menú lateral con la opción Perfiles de Impresión marcada en rojo](images/manual/110-configuracion/122-00b-menu-opcion-perfiles-de-impresion.png)

1. Andá a **Configuración** → debajo del título **Impresoras** → **Perfiles de Impresión**.

![Pantalla Perfiles de Impresión con la tabla de perfiles](images/manual/110-configuracion/122-01-pantalla-perfiles.png)

2. Buscá el perfil con el **tilde verde** (es el que se usa en esa computadora).
3. Mirá la columna **Fiscal**:
   - Si dice **—** (un guion), **no tiene impresora para la factura**.
   - Tocá el **lápiz**, elegí la impresora en **Impresora Fiscal** y tocá **Guardar Cambios**.
4. Mirá también la columna **Al cerrar mesa**:
   - **Imprime Remito**: al cerrar sale la cuenta. La factura la hacés aparte con **Imprimir** (Paso 1).
   - **Directo Fiscal**: al cerrar sale directamente la factura.
   - **Nada**: al cerrar no sale nada solo.

> 💡 Si en un mozo o en una computadora sale y en otra no, es porque **usan perfiles distintos**. Mirá el cuadro **Perfil activo en este terminal** en esa misma pantalla. Más detalle: [Perfiles de Impresión](/user-guide/perfiles-de-impresion).

---

## ✅ Paso 4: Si tenés una impresora fiscal aparte

<div id="paso-4-impresora-fiscal-aparte"></div>

Algunos comercios tienen una **impresora fiscal**: una máquina distinta a la comandera, sólo para facturas.

<!-- FOTO: 163-02-impresora-fiscal (foto de una impresora fiscal, distinta de la comandera) -->

- ¿Está **prendida**? ¿Tiene **papel**?
- ¿Muestra alguna **luz de error** o un mensaje en su pantallita? Sacale una foto.
- Revisá su cable igual que en [No imprime nada](/user-guide/no-imprime-nada#paso-3-usb-o-red).

---

## 📱 ¿Sigue sin salir? Escribí a soporte con esto

<div id="escribi-a-soporte"></div>

- [ ] Captura del **cartel de error** (si apareció).
- [ ] Qué botón tocaste: **Emitir** o **Imprimir**.
- [ ] Captura de la pantalla **Perfiles de Impresión**.
- [ ] Captura de **los logs de Fiscalberry**.

👉 [Cómo mandar fotos y capturas a soporte](/user-guide/como-mandar-fotos-a-soporte)

📱 **Soporte por WhatsApp**: <a href="{{WHATSAPP_URL}}?" target="_blank">{{WHATSAPP_DISPLAY}}</a>
