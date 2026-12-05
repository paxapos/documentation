# No imprime las comandas o la cuenta (pero sí la factura)

<div id="no-imprime-comandas-ni-remitos"></div>

> **¿Qué te pasa?:** la factura sale, pero **las comandas** (los pedidos a cocina o barra) o **la cuenta** (el remito) no salen.
> **¿Quién lo puede revisar?:** cualquier persona (Pasos 1 y 2) y un administrador (Pasos 3 y 4).

**Buena noticia:** si la factura sale, **PaxaPOS y Fiscalberry andan**. El problema suele estar en **la comandera** o en **a qué impresora va cada cosa**.

> 💡 **Comandera:** la impresora chiquita de papel finito que imprime los pedidos en la cocina o la barra.

---

## ✅ Paso 1: ¿No sale ninguna comanda, o solo algunas?

<div id="paso-1-ninguna-o-algunas"></div>

- **No sale ninguna:** seguí con el Paso 2.
- **Salen algunas y otras no** (por ejemplo, salen las bebidas pero no la comida): andá al Paso 3.
- **Salen las comandas pero no la cuenta:** andá al Paso 4.

---

## ✅ Paso 2: Revisá la comandera

<div id="paso-2-revisa-la-comandera"></div>

Muchos locales tienen **una impresora para la factura** y **otra para las comandas**. Si la factura sale, la que falla es la otra.

1. Andá hasta la comandera (en la cocina o en la barra).
2. Revisá que esté **prendida**, con **papel** y con la **tapa bien cerrada**.
3. Revisá sus cables como dice [No imprime nada](/user-guide/no-imprime-nada#paso-3-usb-o-red).

> 💡 Si tenés **dos comanderas** (cocina y barra), fijate cuál de las dos falla. Casi siempre es **una sola**.

---

## ✅ Paso 3: Revisá la impresora del producto (administrador)

<div id="paso-3-impresora-del-producto"></div>

Cada producto tiene elegida **por qué impresora sale su comanda**. Si un producto no tiene ninguna tildada, **su comanda no sale**.

![Recuadro PASO 3 Configuración Operativa con ¿Dónde se imprime la comanda?](images/manual/40-productos/41-84-seccion-paso-3-impresoras.png)

1. Andá a **Productos** → **Menú**.
2. Buscá el producto que no sale y tocá el **lápiz**.
3. En **¿Dónde se imprime la comanda?**, tildá la impresora correcta (por ejemplo, *Cocina* o *Barra*).
4. Guardá.

> 💡 Si son muchos productos que no salen, puede que sea **toda una categoría** que se cargó sin impresora. Avisale a soporte.

Más detalle: [Menú de Productos](/user-guide/menu).

---

## ✅ Paso 4: Si no sale la cuenta (el remito) (administrador)

<div id="paso-4-no-sale-la-cuenta"></div>

1. Primero probá a mano: en la mesa cerrada, en la sección **🖨️ Remito**, tocá **Imprimir**.
2. Si así sale, el problema es que **no está configurado para salir solo** al cerrar la mesa.
3. Andá a **Configuración** → **Perfiles de Impresión** y mirá el perfil con el **tilde verde**:
   - Columna **Remito**: si tiene **—** (guion), no tiene impresora. Tocá el **lápiz** y elegí una en **Remitos / Comandas**.
   - Columna **Al cerrar mesa**: para que salga sola la cuenta, tiene que decir **Imprime Remito**.
4. Tocá **Guardar Cambios**.

![Pantalla Perfiles de Impresión con la tabla de perfiles](images/manual/110-configuracion/122-01-pantalla-perfiles.png)

Más detalle: [Perfiles de Impresión](/user-guide/perfiles-de-impresion).

---

## 📱 ¿Sigue sin salir? Escribí a soporte con esto

<div id="escribi-a-soporte"></div>

- [ ] El **nombre del producto** (o productos) que no sale.
- [ ] Foto de **atrás de la comandera** (cables y luces).
- [ ] Captura de **los logs de Fiscalberry**.

👉 [Cómo mandar fotos y capturas a soporte](/user-guide/como-mandar-fotos-a-soporte)

📱 **Soporte por WhatsApp**: <a href="{{WHATSAPP_URL}}?" target="_blank">{{WHATSAPP_DISPLAY}}</a>
