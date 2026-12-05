# Imprime en la impresora equivocada

<div id="imprime-en-la-impresora-equivocada"></div>

> **¿Qué te pasa?:** el papel sale, pero **en otro lado**. Por ejemplo: la comida sale en la barra, la cuenta sale en la cocina, o un mozo imprime en una impresora y otro mozo en otra.
> **¿Quién lo puede revisar?:** un usuario **administrador**.

En PaxaPOS **cada cosa elige su impresora por separado**:

| Qué se imprime | Dónde se elige la impresora |
|---|---|
| **Comanda** (pedido a cocina o barra) | En cada **producto** |
| **Cuenta (remito)** y **factura** | En el **perfil de impresión** |
| **Cierre de caja** | En la **caja** |

Buscá en la tabla qué sale mal y seguí el paso que corresponde.

---

## ✅ Si una comanda sale en la impresora equivocada

<div id="comanda-equivocada"></div>

Ejemplo: la hamburguesa sale en la **barra** en vez de la **cocina**.

![Recuadro PASO 3 Configuración Operativa con ¿Dónde se imprime la comanda?](images/manual/40-productos/41-84-seccion-paso-3-impresoras.png)

1. Andá a **Productos** → **Menú**.
2. Buscá ese producto y tocá el **lápiz**.
3. En **¿Dónde se imprime la comanda?**, **destildá** la impresora equivocada y **tildá** la correcta.
4. Guardá.

> 💡 Si **todos** los productos salen en **todas** las comanderas, fijate en **Configuración** → **Impresión** → **Comportamiento al imprimir** que **Imprimir todos los productos por todas las comanderas** esté en **No**. Ver [Configuración general](/user-guide/configuracion-general#impresion).

---

## ✅ Si la cuenta o la factura salen en la impresora equivocada

<div id="cuenta-o-factura-equivocada"></div>

Pasa cuando una computadora, un celular o un mozo **usa otro perfil de impresión**.

![Pantalla Perfiles de Impresión con el perfil activo y la tabla de perfiles](images/manual/110-configuracion/122-01-pantalla-perfiles.png)

1. **Desde el equipo que imprime mal**, andá a **Configuración** → **Perfiles de Impresión**.
2. Mirá arriba el cuadro **Perfil activo en este terminal**. Dice qué perfil usa ese equipo y por qué.
3. Si dice **Override de sesión**, tocá **Quitar override de sesión**.
4. Si el perfil es el correcto, tocá su **lápiz** y revisá qué impresora tiene en **Impresora Fiscal** y en **Remitos / Comandas**.

Más detalle: [Perfiles de Impresión](/user-guide/perfiles-de-impresion).

---

## ✅ Si el cierre de caja sale en la impresora equivocada

<div id="cierre-equivocado"></div>

1. Andá a **Finanzas** → **Listado de Cajas**.
2. Tocá el **lápiz** de tu caja.
3. En **Printer**, elegí la impresora correcta y tocá **Guardar**.

Más detalle: [No imprime el cierre de caja](/user-guide/no-imprime-el-cierre-de-caja#paso-3-elegi-la-impresora-de-la-caja).

---

## 📱 ¿Sigue igual? Escribí a soporte con esto

<div id="escribi-a-soporte"></div>

- [ ] **Qué** sale mal (comanda, cuenta, factura o cierre) y **en qué impresora** sale.
- [ ] **Desde qué equipo o mozo** pasa.
- [ ] Captura de la pantalla **Perfiles de Impresión** sacada desde ese equipo.

👉 [Cómo mandar fotos y capturas a soporte](/user-guide/como-mandar-fotos-a-soporte)

📱 **Soporte por WhatsApp**: <a href="{{WHATSAPP_URL}}?" target="_blank">{{WHATSAPP_DISPLAY}}</a>
