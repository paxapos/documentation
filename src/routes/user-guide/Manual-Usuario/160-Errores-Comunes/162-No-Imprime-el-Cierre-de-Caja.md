# No imprime el cierre de caja

<div id="no-imprime-el-cierre-de-caja"></div>

> **¿Qué te pasa?:** salen las comandas, sale la cuenta, sale la factura… pero cuando cerrás la caja **no sale el papel del cierre**.
> **¿Quién lo puede revisar?:** un usuario **administrador** (los cambios en la caja solo los ve un administrador).

**Buena noticia:** si lo demás imprime, **la impresora y los cables están bien**. **No toques ningún cable.**

**¿Por qué pasa?** El cierre de caja **no usa la misma configuración** que las comandas o la cuenta. Cada caja tiene **su propia impresora para el cierre**. Si la caja no tiene una impresora elegida, o tiene una equivocada, el sistema cierra la caja igual pero **no imprime nada**.

---

## ✅ Paso 1: Entrá al Listado de Cajas

<div id="paso-1-entra-al-listado-de-cajas"></div>

![Menú lateral con el grupo Finanzas marcado en rojo](images/manual/70-finanzas/73-00a-menu-grupo-finanzas.png)

1. En el menú de la izquierda, tocá **Finanzas**.

![Opción Listado de Cajas marcada en rojo, debajo del título Caja](images/manual/70-finanzas/73-00b-menu-opcion-listado-de-cajas.png)

2. Debajo del título **CAJA**, tocá **Listado de Cajas**.

---

## ✅ Paso 2: Mirá la columna "Imprime cierre"

<div id="paso-2-mira-la-columna-imprime-cierre"></div>

![Pantalla Listado de Cajas con las columnas de cada caja](images/manual/70-finanzas/73-01-pantalla-listado-de-cajas.png)

Cada renglón es una caja. Buscá **la caja donde cobrás** y mirá la columna **Imprime cierre**:

<!-- FOTO: 162-01-columna-imprime-cierre (listado de cajas con la columna Imprime cierre marcada en rojo: una caja con impresora y otra vacía) -->

- **Si está vacía:** ese es el problema. Seguí con el Paso 3.
- **Si tiene una impresora:** fijate que sea **la misma impresora por la que te salen la cuenta o las comandas**. Si es otra, seguí con el Paso 3 y cambiala.

---

## ✅ Paso 3: Elegí la impresora de la caja

<div id="paso-3-elegi-la-impresora-de-la-caja"></div>

![Botones de una caja: un más azul, un lápiz azul y un tacho rojo](images/manual/70-finanzas/73-04-barra-de-iconos-del-renglon.png)

1. A la derecha de tu caja, tocá el **lápiz ✏️**. **No toques el tacho rojo**: ese borra la caja.

![Formulario Editar caja con los datos de la caja y el botón Guardar](images/manual/70-finanzas/73-05-formulario-editar-caja.png)

2. Buscá el casillero **Printer**.
3. Si dice **No imprimir Cierre de Arqueo**, abrí la lista y elegí **la impresora que sí te imprime** (por ejemplo, *Caja* o *Comandera*).

<!-- FOTO: 162-02-campo-printer-vacio (casillero Printer con "No imprimir Cierre de Arqueo", marcado con una cruz roja) -->
<!-- FOTO: 162-03-campo-printer-ok (casillero Printer con la impresora elegida, marcado con un tilde verde, y flecha al botón Guardar) -->

4. Tocá el botón azul **Guardar**.
5. En el listado, la columna **Imprime cierre** ahora muestra la impresora.

> 💡 Si tenés **varias cajas** (por ejemplo, *Caja Salón* y *Caja Barra*), hacé esto **en cada una**.

---

## ✅ Paso 4: Probá imprimiendo el último cierre

<div id="paso-4-proba-imprimiendo-el-ultimo-cierre"></div>

No hace falta esperar al próximo cierre. Podés volver a imprimir el que no salió:

1. Andá a **Finanzas** → **Arqueos de Caja**.
2. En **Historial de Arqueos Cerrados**, entrá al último cierre de tu caja.
3. Tocá **Acciones** → **Imprimir**.

![Lista Acciones abierta con Editar, Cambiar creador, Cerrar, Imprimir y Borrar](images/manual/70-finanzas/71-11-menu-acciones.png)

4. Si aparece **Enviado**, tiene que salir el papel.

| Mensaje que aparece | Qué quiere decir |
|---|---|
| ✅ **Enviado** — *El arqueo se envió a la impresora correctamente* | Se mandó bien. Si igual no sale papel, mirá el Paso 5. |
| ⚠️ **No se pudo enviar a imprimir. Verifique que la caja tenga una impresora configurada.** | La caja sigue sin impresora. Volvé al Paso 3. |
| ❌ Un error que habla de que la impresora **no tiene un Fiscalberry asignado** | La impresora elegida no está conectada a ningún Fiscalberry. Mirá el Paso 5. |

> 💡 Al cerrar la caja también puede aparecer arriba el aviso **"El arqueo se cerró, pero no se pudo mandar a imprimir"**. La caja **sí quedó cerrada**: solo faltó el papel. Arreglá la impresora y reimprimilo con este paso.

---

## 🔌 Paso 5: Si tu impresora está conectada por USB, leé esto

<div id="paso-5-si-tu-impresora-es-usb"></div>

Una impresora **USB** está "atada" a **una sola computadora**: la que tiene el cable enchufado y **Fiscalberry abierto**.

Revisá estas tres cosas:

- [ ] En la caja (Paso 3) elegiste **la misma impresora** por la que salen la cuenta o las comandas, **no otra con un nombre parecido**.
- [ ] La computadora que tiene la impresora enchufada está **prendida** y con **Fiscalberry abierto** en el momento de cerrar la caja.
- [ ] Si tenés **más de una computadora** con Fiscalberry, la impresora elegida tiene que ser la de **la computadora donde está enchufado el cable USB**.

Para ver a qué computadora está atada cada impresora:

1. Andá a **Configuración** → **Impresoras**.
2. En la tarjeta de la impresora, mirá **Paxaprinter**: ese es el Fiscalberry (la computadora) que la maneja.

<!-- FOTO: 162-04-tarjeta-impresora-paxaprinter (tarjeta de una impresora en Configuración → Impresoras, con el dato Paxaprinter marcado en rojo) -->

> ⚠️ Si en **Paxaprinter** aparece una computadora vieja, una que ya no usás o dice *no encontrada (eliminada)*, ese es el problema. **No lo cambies vos**: escribí a soporte con una foto de esa tarjeta.

Más detalle: [Impresoras](/user-guide/impresoras) · [Listado de Cajas](/user-guide/listado-de-cajas)

---

## 📱 ¿Sigue sin salir? Escribí a soporte con esto

<div id="escribi-a-soporte"></div>

- [ ] Captura del **Listado de Cajas**, donde se vea la columna **Imprime cierre**.
- [ ] Captura del **mensaje que apareció** al tocar **Imprimir** (Paso 4).
- [ ] Captura de **los logs de Fiscalberry**, sacada **justo después** de intentar imprimir el cierre.
- [ ] Si la impresora es **USB** o **red**, y **cuántas computadoras** usás.

👉 [Cómo mandar fotos y capturas a soporte](/user-guide/como-mandar-fotos-a-soporte)

📱 **Soporte por WhatsApp**: <a href="{{WHATSAPP_URL}}?" target="_blank">{{WHATSAPP_DISPLAY}}</a>
