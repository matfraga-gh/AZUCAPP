/* ===== BUILD 2026-12-31-HQ | ULTIMA | El reporte de Estadísticas pasa a ser ÚNICO: "Armar reporte" abre directamente el Reporte de subcuentas e insumos (el que pidió Paula). Se quitó el otro botón (reporte por cuenta/matriz); su código queda inactivo. Incluye HP | NUEVO Reporte de subcuentas e insumos (Paula): en Estadísticas → Gestión de estadísticas → "Reporte de subcuentas e insumos". Lista detallada (Excel .xlsx) con columnas Subcuenta · Insumo · Local · Proveedor · Razón social · Fecha de emisión · Tipo de comprobante · Número de comprobante · Neto. Una fila por subcuenta de cada comprobante (y por insumo cuando el comprobante se cargó con insumos); el neto es la parte prorrateada a cada subcuenta/insumo. Filtros: subcuenta, insumo, local y rango de fechas (por fecha de emisión). Diseño con título/encabezados/total y montos numéricos. No requiere SQL. Incluye HO | Carga de comprobante: la distribución ahora es por el NETO (Paula). Al cargar un comprobante, la distribución (local + cuenta + monto) se prellena, autocompleta y controla contra el NETO (sin IVA), no contra el total con IVA. El indicador pasa a decir "Distribuido / Neto" y queda en rojo si no coincide con el neto. Así lo que se distribuye es lo mismo que impacta en el Panel de Resultados (que siempre trabaja por neto). Los comprobantes viejos distribuidos por el total siguen cuadrando igual (el Panel ya reparte el neto en proporción). No requiere SQL. Incluye HN | NUEVO Reportes personalizados (Paula) + Excel con diseño: en Estadísticas → Gestión de estadísticas → "Armar reporte", Paula arma un Excel eligiendo período (desde/hasta mes), locales, capítulos y nivel de detalle (capítulo / cuenta / subcuenta), con disposición "un mes por columna" (evolución) o "un local por columna" (comparación). Trae subtotales por capítulo y total general. Usa la MISMA fuente que el Panel (planilla hasta 11/2026, comprobantes + movimientos conciliados desde 12/2026). Además, se cambió la librería de Excel a una que permite ESTILOS (con fallback a la anterior) y se creó un formato básico común (título, encabezados con fondo, filas de total resaltadas, números con separador de miles): por ahora aplicado al reporte nuevo; los demás Excel se migran en próximas tandas. Nota: las transferencias internas entre Depósito y locales no se netean en este reporte, así que el consolidado puede diferir del Panel en ese punto. No requiere SQL. Incluye HM | Cierre: subtotales por medio de pago (Silvina): en el formulario de cierre (Nuevo/Editar) ahora cada sección muestra su SUBTOTAL que se actualiza al tipear: "Subtotal efectivo" (suma de billetes), "Subtotal moneda extranjera (en $)" (USD+EUR+BRL convertidos) y "Subtotal electrónicos" (tarjeta + transferencia). El total bruto sigue abajo como siempre. No requiere SQL. Incluye HL | Pedido en el local correcto (Matías/Yuli): cuando un usuario tiene VARIOS locales asignados, el formulario de Nuevo pedido ahora (1) resalta el selector de Local en naranja con la leyenda "verificá que sea el correcto", y (2) al "Enviar pedido" pide confirmar el local ("Vas a enviar este pedido para X, ¿es correcto?"). Antes el pedido tomaba por defecto el primer local del usuario y, si no se cambiaba, quedaba en el equivocado (le pasó a Yuli: cargó para Trapiche y quedó en Azafrán). Además se dejó a Yuli asignada solo a Trapiche. No requiere SQL. Incluye HK | Borrar insumos duplicados (Sole): (1) el inventario ahora OCULTA los insumos inactivos/borrados (antes, aunque borraras un duplicado, seguía apareciendo en el inventario del Depósito porque tenía un conteo cargado). (2) El botón "Borrar" de un insumo (Administración → Insumos) ahora también desactiva el artículo del Maestro enlazado (si ningún otro insumo activo lo usa), así desaparece del Stock, las transferencias y el inventario, no solo del listado. Resultado: borrar un duplicado lo saca de TODOS lados. Se desactivó el duplicado "AEROSOL DE AMBIENTE" (quedó el bueno, "DESODORANTE DE AMBIENTES"). No requiere SQL. Incluye HJ | ARREGLO DE RAÍZ del stock, automático (Sole/Matías): el inventario ahora CALCULA ingresos y egresos AL VUELO desde el libro de movimientos reales, en vez de leer un número guardado que se iba desajustando. Cada vez que se abre el inventario, el disponible = último conteo + entradas desde ese conteo (transferencias recibidas + facturas de compra) − salidas desde ese conteo (transferencias enviadas desde el Depósito + notas de crédito). Como no hay un número guardado que mantener, el stock NO se puede volver a descuadrar, aunque una transferencia vieja no se haya descontado en su momento. Además, si un local recibió algo y no tenía la fila de inventario creada (ej. aceite de girasol en Azafrán), se crea sola al mostrarse. Ya no hace falta ningún botón de "recalcular": es automático. No requiere SQL. Incluye HI (reemplazado) + HH | NUEVO reporte en Depósito Central (Sole): nueva solapa "Reporte" donde elegís un insumo (o todos), un local (o todos) y un mes, y te dice cuánto recibió cada local del Depósito Central en ese período (sumado de las transferencias), con el detalle de qué transferencias lo componen. Ej: "cuánto ojo de bife recibió Azafrán en diciembre". No requiere SQL. Incluye HG | Fixes Paula: (1) NOTA DE CRÉDITO con insumos: ahora DESCUENTA stock (egreso), antes lo sumaba. Una factura de compra suma stock; una NC es una devolución/salida, así que descuenta. (2) Importar movimientos del banco: el arreglo anterior usaba la columna equivocada para evitar duplicados (la restricción real es por razón social + huella, no solo huella); ahora usa la correcta, así que al re-subir un extracto ignora los que ya estaban en vez de cortar con error. No requiere SQL. Incluye HF | Planilla de Resultados (Paula): la planilla ahora lleva una columna "ID" al final y al subirla se mapea por ese ID de cuenta, no por el nombre del rubro. Esto arregla el problema de que noviembre "no tomaba bien los números": el plan de cuentas tiene duplicadas las subcuentas (vieja en minúscula + nueva en MAYÚSCULA) y, al comparar por nombre ignorando mayúsculas, "Alimentos" y "ALIMENTOS" colisionaban y los montos caían en la cuenta equivocada (o duplicados). Ahora: (1) por ID si la planilla es nueva; (2) de fallback, por nombre EXACTO respetando mayúsculas, así hasta las planillas viejas dejan de colisionar; (3) nombres ambiguos sin ID no se cargan (antes se cargaban mal). No cambies las columnas "Rubro" ni "ID". No requiere SQL. Incluye HE | Revisión de código (Matías): (1) FIX Academia: al tocar un quiz no pasaba nada porque la función no estaba expuesta en window (mismo bug que tenía el buscador); ahora abre. (2) Transferencias: si al generar una transferencia falla la actualización de inventario, ahora AVISA con un error en pantalla (antes fallaba en silencio, que es lo que dejó stock sin descontar). No requiere SQL. Incluye HD | FIX Conciliación (Paula): subir movimientos del banco ya no corta con error de "duplicado" (API 409 / mov_banc_hash_uq). Causa: una razón social con más de 1000 movimientos ya importados (Frayep/Credicoop tiene 1106) hacía que el chequeo de duplicados viera solo los primeros 1000; los movimientos más viejos no se reconocían como repetidos, se reinsertaban y chocaban con la huella única global. Ahora la importación deja que la base misma ignore los que ya existen (upsert por hash, ignore-duplicates) y además el chequeo previo trae TODOS los movimientos de esa razón/fuente. Resultado: se importan solo los nuevos y nunca corta con error. No requiere SQL. Incluye HC | Stock: EGRESOS como columna propia (Sole). Las salidas del Depósito Central (transferencias) ahora se suman a "Egresos" (siempre positivo), antes restaban de "Ingresos" dejándolo en negativo. La tarjeta del inventario muestra Saldo inicial · Ingresos · Egresos · Disponible (= saldo + ingresos − egresos), y al contar muestra la "Dif." (lo contado vs lo disponible: negativo = falta/merma). El valorizado del DC usa el disponible. REQUIERE correr stock_egresos.sql (agrega la columna egresos y corrige los ingresos que quedaron negativos). Incluye HB | FIX REAL del buscador de insumos (Mi Stock e Inventario del Depósito Central): la función que filtra no estaba expuesta en window, así que el campo (que corre en ámbito global por ser un oninput) nunca la encontraba y no refiltraba. Ahora sí filtra. Incluye HA | Fixes Sole/Paula: (1) Buscador de insumos (Mi Stock e Inventario del Depósito Central): ahora lee el texto directo del campo tecleado, para que filtre siempre (antes, con la versión cacheada, tomaba la caja equivocada). (2) Detalle de la Orden de Pago: el modal ahora SCROLLEA, así se ven los medios de pago aunque la OP tenga muchos comprobantes. (3) Inventario: el campo para corregir/cargar el stock quedó más claro ("Stock real: contar o corregir"). Para EDITAR el stock de un insumo: poné el número real en ese campo y "Guardar conteo". No requiere SQL. Incluye GZ | Fixes Paula: (1) Deshacer una conciliación ahora vuelve TODO a su estado natural: el medio de pago queda realmente pendiente (se resetea importe_conciliado a 0, antes quedaba "tildado" y no reaparecía como pendiente) y, si el movimiento había dado de baja un cheque emitido, el cheque vuelve a figurar como no debitado. (2) Excel de facturas por pagar: las Notas de Crédito ahora salen en NEGATIVO (neto, IVA, total). (3) Carga de comprobante con "Carga de insumos" tildado: ya NO se completa la distribución manual; se arma sola con la subcuenta de cada insumo (en el local del depósito que recibe). No requiere SQL. Incluye GY | Stock/Transferencias: el precio por UNIDAD/envase ahora, si no está cargado el costo del envase, se calcula como costo por unidad base × cantidad por envase (ej: crema $10.360/lt × 5 lt = $51.800 el balde), en vez de mostrar el costo por litro. Requiere que el insumo tenga bien la "cantidad por envase". Incluye GX | Control (Paula): NO se permite conciliar una OP con un movimiento del banco si el CHEQUE usado como medio de pago todavía no venció (su vencimiento es posterior a la fecha del movimiento), aunque los importes coincidan. Aplica al matcheo automático (lo saltea) y al manual (avisa y no concilia, salvo que la OP tenga otro medio no-cheque que cubra). También los cheques emitidos del backlog solo se dan de baja si ya vencieron. No requiere SQL. Incluye GW | FIX: el buscador de insumos del Inventario del Depósito Central no filtraba (había dos cajas con el mismo id —Mi Stock y DC— y tomaba la equivocada). Ahora el buscador deriva su contenedor del propio campo y filtra bien en ambos. Incluye GV | Fixes Paula: (1) El reporte por período (filtro de fechas + Exportar Excel) ahora está TAMBIÉN en la solapa "Pendientes" de Conciliación, igual que en Conciliados. (2) Mis Finanzas -> Compromisos: los medios de pago parcialmente conciliados ahora muestran solo el SALDO que falta (y desaparecen al completarse), y cada CHEQUE emitido tiene un botón "✓ pagado" para marcarlo como debitado y sacarlo de los compromisos (caso de cheques conciliados por otra vía que seguían figurando vencidos). No requiere SQL. Incluye GU | Presentación PRINCIPAL por insumo (Modelo A): cada insumo con varias presentaciones tiene una marcada como "principal" (★). En PEDIDOS/STOCK/TRANSFERENCIAS se elige la presentación (envase) por "Nombre · Formato"; en RECETAS/COSTEO se usa siempre la presentación principal (su costo por unidad base), sin elegir envase. En el Maestro hay un check "★ Presentación principal" (única por nombre: al marcar una se desmarcan las otras) y la lista muestra la estrella y marca las demás como "otra present.". REQUIERE correr presentacion_principal.sql (agrega la columna es_principal y marca como principal la presentación que ya usan las recetas). Incluye GT | Bloqueo de insumos idénticos: al crear/editar un insumo en el Maestro, si ya existe uno con el MISMO nombre y el MISMO formato, no deja guardar (avisa que si es otra presentación cambie el formato, y si no, edite el existente). Dos presentaciones del mismo nombre con formato distinto siguen permitidas. No requiere SQL. Incluye GS | Presentaciones por insumo: en Stock, Transferencias y Carga de insumos del comprobante, los selectores ahora eligen por "Nombre · Formato" (antes solo por nombre). Así un mismo insumo puede tener varias presentaciones en el Maestro (ej. COCA COLA lata / botella 1.5 / botella 2.5) sin ensuciar el nombre: se busca por nombre y se elige la presentación por su formato. Si el nombre es ambiguo (varias presentaciones) pide elegir la del formato correcto. No requiere SQL. Incluye GR | EERR + conciliaciones (Paula): los MOVIMIENTOS bancarios conciliados y CATEGORIZADOS (que no están atados a una factura ni a una OP: ej. comisiones bancarias) ahora SÍ impactan el Estado de Resultados desde 12/2026. Un débito suma como egreso y un crédito resta, en la cuenta/local asignados. Se excluyen las cuentas de grupo SOCIOS (impuestos/retiros, fuera del P&L operativo). Junto con esto se reclasificó en la base la cuenta vieja "Bcos y Tjtas" a la subcuenta "Gastos y Comisiones bancarias" (grupo GO): 5 reglas de conciliación y 95 movimientos desde el 01/12/2026 (ver reclasificacion_bcos_tjtas.sql, ya aplicado). No requiere correr SQL nuevo. Incluye GQ | Fix (Paula): en Pagos -> Órdenes la etiqueta de conciliación ahora distingue 3 estados reales: "sin conciliar" (naranja, ningún medio conciliado), "conciliado parcial" (ámbar, algunos movimientos aplicados pero falta) y conciliada (verde, sin etiqueta). Antes una OP con pagos aplicados parcialmente aparecía como "sin conciliar". El botón de filtro pasa a "Falta conciliar (N)" e incluye las parciales. No requiere SQL. Incluye GP | Pagos/Conciliación (pedidos de Paula): (1) EDITAR OP: en el detalle de una orden (Ver) hay botón "Editar" (solo admin) que elimina la OP revirtiendo todo y reabre el armado con sus comprobantes y medios cargados para regenerarla corregida. (2) REPORTE DE CONCILIACIONES POR PERÍODO: en Conciliación, solapa "Conciliados", hay un filtro de fechas (desde/hasta) y botón "Exportar Excel" que baja todos los movimientos conciliados del período (fecha, razón social, débito/crédito, importe, clasificación/OP, local, nota). (3) EDITAR UNA CONCILIACIÓN = deshacer y rehacer: ya existía (en "Conciliados", botón volver a pendiente). No requiere SQL. Incluye GO | Pagos -> Órdenes: se ve qué OP están SIN CONCILIAR. Cada OP con algún medio de pago sin conciliar muestra una etiqueta "sin conciliar" (borde naranja) y hay un botón "Sin conciliar (N)" para filtrar y ver solo esas. Antes solo se veían dentro del flujo de conciliación. No requiere SQL. Incluye GN | Pagos: ahora se puede ELIMINAR una Orden de Pago (solo administrador) desde su detalle (boton "Eliminar OP"). Al eliminarla, los comprobantes vuelven a quedar pendientes de pago (o parciales segun lo que les quede saldado por otras OP), se borran sus medios de pago y, si habia movimientos bancarios conciliados a esa OP, vuelven a quedar pendientes. No requiere SQL. Incluye GM | NUEVO: Carga de INSUMOS en el comprobante (Fase 1 manual). Al cargar/editar un comprobante hay un check "Carga de insumos": al activarlo se elige el DEPOSITO que recibe (por defecto Deposito Central) y se cargan los renglones de la factura (insumo, cantidad por unidad/envase, precio). Cada renglon se enlaza a un insumo del Maestro escribiendo su nombre (autocompletado); si no hay match queda "sin enlazar" (pendiente) y no impacta stock. Al guardar, los renglones ENLAZADOS SUMAN stock en el deposito (ingreso) y quedan en el historial; al editar se revierte y re-aplica, y al anular el comprobante se revierte. Un comprobante = un solo deposito. La distribucion y el EERR no cambian (el stock es aparte). REQUIERE correr comprobante_insumos.sql. La Fase 2 (lectura automatica de la factura con IA) queda pendiente. Incluye GL | Imprimir transferencia sin popup: antes abria una ventana emergente (la bloqueaba el navegador -> "Permiti las ventanas emergentes"). Ahora imprime dentro de la misma pagina (iframe oculto), y desde el dialogo de impresion se puede "Guardar como PDF" o mandarlo a la impresora. No requiere SQL. Incluye GK | Transferencias: al tocar una transferencia se abre el DETALLE (insumos, cantidades, importes) sin tener que imprimir, con botones Imprimir / Editar / Eliminar. ELIMINAR revierte el stock (vuelve al Deposito Central, en el modelo viejo y en el nuevo) y borra el comprobante interno + sus distribuciones. EDITAR elimina y reabre el formulario con los datos cargados para volver a generarla corregida. (Se elimino la transferencia de prueba TR-00001.) No requiere SQL. Incluye GJ | FIX: el Inventario del Deposito Central se quedaba en "Cargando..." (habia un id repetido entre Mi Stock y DC, se dibujaba la lista en el contenedor equivocado). Ahora la lista se dibuja siempre en el modulo activo. Incluye GI | Stock por UNIDAD/ENVASE + Transferencias conectadas + "Insumos" en todos lados: (1) El modulo de Stock y Transferencias ahora se cuenta por UNIDAD/ENVASE (bidon, bolsa, caja = el "Formato/Descripcion comercial" del insumo) y se valoriza al COSTO DEL ENVASE, no por unidad base. Asi el control de stock, carga y recepcion es por unidad (ej. cafe se cuenta en bolsas, no en gramos). Las RECETAS NO se tocan: siguen costeando por unidad base (lt/gr) via el Maestro. (2) Al generar una transferencia desde el Deposito Central ahora se actualiza el modelo por sub-deposito (stock_estado): baja el disponible del DC y se suma como INGRESO en el sub-deposito del local destino, con su movimiento. Asi lo que Sole transfiere aparece en el inventario del local y deja de salir en 0. (3) Inventario del Deposito Central valorizado por unidad x costo de envase; muestra el disponible como Saldo inicial + Ingresos (antes daba 0 cuando solo habia ingresos sin conteo) y tiene BUSCADOR. (4) En "Compras y Deposito" hay accesos directos a Stock y al Maestro de Insumos. (5) Se renombra "Articulos" -> "Insumos" en toda la app (Nuevo/Editar insumo, etc.). (6) Mi Stock -> Inventario: el buscador ahora encuentra CUALQUIER insumo del Maestro (no solo los ya cargados en el deposito); si no esta en el deposito aparece con un boton "Contar" para agregarlo y contarlo ahi mismo (se saca la caja "+ Agregar insumo" con la lista desplegable gigante). (7) Deposito Central -> Inventario ahora es OPERATIVO: se puede contar el stock del DC, agregar insumos buscandolos, y hay boton "Nuevo insumo" para crear uno en el Maestro sin salir del DC; arriba se ve el valorizado. No requiere SQL. Antes (GH): Pagos/Conciliacion - fix de parciales: (1) al emitir una OP ahora se exige que los medios de pago sumen lo mismo que lo que se salda (antes dejaba saldar de mas y el comprobante quedaba "pagado" sin estarlo). (2) Conciliacion: un medio de pago se puede cubrir con VARIAS transferencias (ej. pago de haberes en lotes); el medio queda pendiente hasta cubrirlo. REQUIERE correr conciliacion_parcial.sql. Antes: Fix Lauti (comprobante simple): el selector de LOCAL ahora va en su propia fila (antes compartia fila con Cuenta y no se veia bien) y se asegura que los locales esten cargados. Antes: EERR siempre por NETO: el Panel reparte el neto del comprobante en la proporcion en que se distribuyo (antes sumaba lo distribuido, que podia venir con IVA). Antes: Panel en 2 niveles: la pantalla de inicio muestra 4 BOTONES de grupo (Mi espacio, Operacion del local, Compras y Deposito, Direccion y Administracion) y al tocar uno se abren sus modulos, con "Volver". Asi no se ven tantos botones a la vez. Permisos intactos. Antes (GB): Panel agrupado: "Mi espacio", "Operacion del local", "Compras y Deposito" y "Direccion y Administracion" (Insumos quedo en este ultimo). Cada tarjeta respeta sus permisos; un grupo sin tarjetas visibles no aparece, asi que cada encargado sigue viendo solo lo suyo y sus locales. Antes (GA): Fix Paula: al subir la Planilla de Resultados, si una cuenta aparecia repetida para un mismo local/mes, el upsert fallaba con error 500 (ON CONFLICT ... cannot affect row a second time). Ahora se consolidan (se suman) las filas repetidas antes de subir. Antes (FZ): Se elimina la tarjeta "Distribucion" del panel (quedo redundante con el Deposito Central). Incluye FY: Nuevo modulo DEPOSITO CENTRAL (tarjeta propia en el panel): Inventario valorizado del DC, Transferencias de insumos a los locales (se mudaron aca desde Mi Stock) y Desempeño del mes (compras del DC vs transferencias emitidas, por local). Incluye FX | Fix Lauti: el Deposito Central ya NO esta limitado a Costo de Mercaderia; puede cargar facturas de cualquier concepto (limpieza, descartables, sus propios gastos). (La compra interna con proveedor = Deposito Central sigue siendo solo CM.) Incluye FW: Nuevo modulo de STOCK por sub-depositos. Mi Stock: solapa "Inventario" (eligi el deposito: Deposito Central o el sub-deposito de cada punto de venta; por insumo: Saldo inicial, Ingresos, Egreso=SI+Ing-StockFinal calculado, Stock final editable, fecha; al guardar el conteo el Stock final pasa a Saldo inicial y los Ingresos vuelven a 0, y se registra el movimiento). Solapa "Ingreso" para entradas de proveedor. Boton de historial de movimientos por insumo. REQUIERE haber corrido vajilla_al_maestro.sql y stock_rediseno.sql. Antes (FV): en Mi Stock se ELIMINA la solapa "Articulos" (la base suelta sin subcuenta) y se saca el boton "Nuevo articulo" de la solapa (ahora "Insumos"): en Stock se VEN y se EDITAN (con permiso) pero NO se crean. Los insumos se cargan solo desde Administracion -> Insumos (que ya exige subcuenta y enlaza al Maestro). La solapa Maestro pasa a llamarse "Insumos". REQUIERE correr vajilla_al_maestro.sql para que los 63 articulos de vajilla aparezcan en el Maestro/Insumos. Antes (FU): al cargar un ARTICULO DE STOCK (vajilla, etc.) ahora la SUBCUENTA tambien es OBLIGATORIA y queda enlazado al Maestro (lo busca por nombre o lo crea con subcuenta y CUA). Antes se podian crear articulos sueltos sin subcuenta. REQUIERE correr vajilla_al_maestro.sql (sube los 63 articulos de vajilla al Maestro con su subcuenta/CUA y agrega el enlace). Incluye FT: al cargar un INSUMO la SUBCUENTA es OBLIGATORIA. Al guardar, el insumo queda enlazado a su articulo del Maestro (lo busca por nombre o lo crea con esa subcuenta y su CUA), asi queda ligado a cuenta/rubro/capitulo para el EERR. Incluye lo de FT-previo: El Maestro de Articulos MANDA en el costo de las recetas: el costeo (lista y editor) toma el costo y la unidad desde el Maestro via ingredientes.maestro_articulo_id (con respaldo al costo propio del ingrediente si no hay enlace). Esto unifica a un unico precio por producto los ingredientes que estaban duplicados con precios distintos (ej. CEBOLLA, HUEVO, HARINA 0000). REQUIERE haber corrido unificacion_maestro_etapa2.sql y correccion_costos_maestro_sole.sql. Antes (FR) | ULTIMA | Panel de Resultados: se ELIMINAN las columnas de Objetivo ($OBJ/%OBJ) en todos los dispositivos (antes solo se ocultaban en celular), para dar todo el ancho al nombre de cuenta/subcuenta (entra en un solo renglon) y a Monto y %. Antes (FQ) | Fix Lauti: cuando un comprobante "ya cargado" bloquea la carga pero NO aparece en el listado, ahora el aviso lo explica. Si la factura ya fue cargada por Administracion en una cuenta reservada (Cta Cte Socios) que el editor no ve, el mensaje se lo dice y le pide avisar a Paula/Silvina. En los demas casos el aviso muestra tipo, numero, estado y fecha del comprobante ya existente para poder encontrarlo. Ademas: Panel de Resultados en CELULAR ahora oculta las columnas Objetivo ($OBJ/%OBJ) para dar espacio a Nombre, Monto y % (en PC/tablet se ven las 4). Antes (FP) | Fixes Paula: (1) Saldos (Mis Finanzas): al poner 0 ahora SE GUARDA 0 (antes el campo se vaciaba y tomaba el saldo del dia anterior). (2) Anti-duplicados de comprobantes: el control ahora ignora ceros a la izquierda del numero y, con el SQL comprobantes_antiduplicados.sql, la base impide fisicamente cargar dos veces el mismo comprobante (incluso con doble clic simultaneo). REQUIERE correr comprobantes_antiduplicados.sql (anula el duplicado #658 de PRISIE y crea el indice unico). Antes (FO): Transferencias del Deposito Central en Stock. REQUIERE transferencias_dc.sql ===== */
/* ===== build previo FO | ULTIMA | Transferencias del Deposito Central: nueva pestania "Transferencias" en Stock (Admin). Se crea una transferencia a un local eligiendo articulos del Maestro (precio por defecto = ultimo costo del articulo, con la fecha de ese costo, editable) y cantidad. Al guardar: numero unico (TR-xxxxx), genera el COMPROBANTE INTERNO (la "venta" de DC al local, impacta el EERR), mueve el STOCK (baja Deposito / sube local) e IMPRIME un documento con numero, fecha, detalle e importes. REQUIERE correr transferencias_dc.sql. Ademas: en la carga de comprobante el selector dice "Subcuenta" (antes "Cuenta"), mas ancho, e importe mas angosto. Antes: fix alineacion del Panel ===== */
/* ===== BUILD 2026-12-11-FN | FIX Panel de Resultados: las filas de CUENTA (ALIMENTOS, BEBIDAS, etc.) tenian DOS atributos style (por el onclick de desplegar), el navegador ignoraba el display:flex y el monto/% quedaban pegados al nombre. Ahora el monto y el % de las cuentas quedan alineados en la misma columna que los de las subcuentas. No requiere SQL. Antes: Deposito Central ventas internas ===== */
/* ===== BUILD 2026-12-11-FM | Deposito Central (ventas internas, EERR): proveedor interno "Deposito Central"; una compra de un local a DC se carga como comprobante con ese proveedor y queda marcada es_interno (solo CM). En el CONSOLIDADO se netean (no se cuenta dos veces: el costo real queda una vez en la compra externa de DC). En la vista de DC se muestran sus ventas internas como ingreso -> margen ~0. REQUIERE correr deposito_central_interno.sql. Pendiente: stock articulo-por-articulo y carga automatica de comprobantes de DC (fase de control de stock). Antes: panel columnas + carga comprobante ===== */
/* ===== BUILD 2026-12-10-FJ | GA prorrateo (paso 2/2) + Panel por comprobantes + Deposito Central. Desde 12/2026 el Panel de Resultados arma los EGRESOS desde los COMPROBANTES cargados (no de la planilla); el GA de cada local = % x EBITDA(negativo) de Azuca Admin; el consolidado suma los locales con su GA y NO vuelve a restar Azuca Admin (su costo entra una vez como GA); Azuca Admin solo muestra sus egresos (EBITDA negativo). Deposito Central: la carga de comprobantes queda BLOQUEADA a Costo de Mercaderia. Hasta 11/2026 el panel sigue leyendo la planilla (historia intacta). No requiere SQL nuevo. Antes: GA paso 1 (carga de %) ===== */
/* (historial) Deposito C1 (distribucion deposito->locales por Pedidos): en la recepcion del pedido se carga el "costo x unidad" (sugerido del articulo, editable) y se congela por item (requerimiento_items.costo_unitario). Nuevo modulo "Distribucion": costo recibido por local (cantidad recibida x costo) + Excel, en paralelo (no toca el Panel). Requiere deposito_c1.sql. El Deposito Central se agrega como un local mas. Antes: Panel aislado durante pruebas ===== */
/* ============================================
   AZUCAPP - Lógica principal
============================================ */

(function() {
'use strict';

// ============================================
// CONFIGURACIÓN
// ============================================
const SUPABASE_URL = 'https://vbnucvzjlcghrmqxjldp.supabase.co';
const SUPABASE_KEY = 'sb_publishable_VGfoUAU6e0zlXzkY2y8iBw_lYeOKU7K';

const DIAS_CORTO = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
const DIAS_LARGO = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
const MESES_CORTO = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const MES_MIN = '2026-01'; // el historico arranca en enero 2026: no mostrar meses anteriores

// Lista de locales - se carga dinámicamente desde la base al iniciar sesión
// LOCALES_DB es el array completo de objetos {slug, nombre, orden, activo}
// LOCAL_LABELS es un diccionario {slug: nombre_visible} que se construye a partir de LOCALES_DB
let LOCALES_DB = [];
let LOCAL_LABELS = {};

// Helpers para acceder a los locales
function getLocalesActivos() {
  // Devuelve los slugs de los locales activos (para usar en selectores normales)
  return LOCALES_DB.filter(l => l.activo).map(l => l.slug);
}

function getLocalesTodos() {
  // Devuelve los slugs de todos los locales (activos + reservados) - para Admin
  return LOCALES_DB.map(l => l.slug);
}

function localLabel(slug) {
  // Devuelve el nombre visible de un slug (o el slug si no encuentra match)
  return LOCAL_LABELS[slug] || slug;
}

async function cargarLocalesDesdeBase() {
  try {
    const data = await api('locales?order=orden.asc');
    LOCALES_DB = data || [];
    LOCAL_LABELS = {};
    LOCALES_DB.forEach(l => { LOCAL_LABELS[l.slug] = l.nombre; });
    // El "transversal" es solo el filtro "ver todos": se muestra como TODOS
    const _tv = LOCALES_DB.find(x => /transversal/i.test(x.nombre || '') || /transversal/i.test(x.slug || ''));
    if (_tv) LOCAL_LABELS[_tv.slug] = 'TODOS';
  } catch (e) {
    console.error('Error al cargar locales:', e);
    // Fallback de emergencia para que la app no se rompa si falla la query
    LOCALES_DB = [
      { slug: '1-AZUCA',     nombre: 'Azuca',            orden: 1, activo: true },
      { slug: '2-AZAFRAN',   nombre: 'Azafrán',          orden: 2, activo: true },
      { slug: '3-NIETO',     nombre: 'Nieto Senetiner',  orden: 3, activo: true },
      { slug: '4-VIÑA COBOS', nombre: 'Viña Cobos',      orden: 4, activo: true },
      { slug: '5-TRAPICHE',  nombre: 'Espacio Trapiche', orden: 5, activo: true },
      { slug: 'VINOBIEN',    nombre: 'Vinobien',         orden: 6, activo: true }
    ];
    LOCAL_LABELS = {};
    LOCALES_DB.forEach(l => { LOCAL_LABELS[l.slug] = l.nombre; });
    // El "transversal" es solo el filtro "ver todos": se muestra como TODOS
    const _tv = LOCALES_DB.find(x => /transversal/i.test(x.nombre || '') || /transversal/i.test(x.slug || ''));
    if (_tv) LOCAL_LABELS[_tv.slug] = 'TODOS';
  }
}

const TIPOS_INCIDENCIA = {
  tardanza: '⏰ Llegada tarde',
  ausencia: '❌ Ausencia',
  enfermedad: '🤒 Enfermedad',
  cambio_turno: '🔄 Cambio de turno',
  otro: '📝 Otro'
};

// ============================================
// ESTADO GLOBAL
// ============================================
let currentUser = null;
let currentEmpleado = null;   // Datos del colaborador vinculado al usuario
let semanaActual = null;      // Lunes de la semana visible (formato YYYY-MM-DD)

// ============================================
// HELPERS - API
// ============================================
async function api(path, options = {}) {
  const opts = {
    ...options,
    headers: {
      'apikey': SUPABASE_KEY,
      'Authorization': 'Bearer ' + SUPABASE_KEY,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation',
      ...(options.headers || {})
    }
  };

  const url = SUPABASE_URL + '/rest/v1/' + path;
  const ctrl = new AbortController();
  const timer = setTimeout(function() { ctrl.abort(); }, 20000);
  let res;
  try {
    res = await fetch(url, { ...opts, signal: ctrl.signal });
  } catch (e) {
    if (e && e.name === 'AbortError') throw new Error('La conexión tardó demasiado. Revisá tu internet y probá de nuevo.');
    throw new Error('No se pudo conectar con el servidor. Revisá tu conexión y probá de nuevo.');
  } finally {
    clearTimeout(timer);
  }

  if (!res.ok) {
    const txt = await res.text();
    throw new Error('API error ' + res.status + ': ' + txt);
  }

  if (res.status === 204) return null;
  // Algunas respuestas (ej. upsert con Prefer return=minimal) vienen sin cuerpo: evitar romper al parsear JSON.
  const txt = await res.text();
  if (!txt) return null;
  try { return JSON.parse(txt); } catch (e) { return null; }
}

// Trae TODAS las filas de un endpoint paginando (Supabase corta en ~1000 por request).
async function apiAll(path, pageSize) {
  pageSize = pageSize || 1000;
  const sep = path.indexOf('?') === -1 ? '?' : '&';
  let out = [], offset = 0, page;
  do {
    page = await api(path + sep + 'limit=' + pageSize + '&offset=' + offset) || [];
    out = out.concat(page);
    offset += pageSize;
  } while (page.length === pageSize);
  return out;
}

// ============================================
// HELPERS - Hash y sesión
// ============================================
async function sha256(str) {
  if (!crypto || !crypto.subtle) {
    throw new Error('Tu navegador no soporta cifrado seguro. Abrí la app desde https:// en Chrome o Safari actualizado.');
  }
  const buf = new TextEncoder().encode(str);
  const hash = await crypto.subtle.digest('SHA-256', buf);
  return Array.from(new Uint8Array(hash))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

function saveSession(user) {
  localStorage.setItem('azucapp_user', JSON.stringify(user));
}

function loadSession() {
  try {
    const raw = localStorage.getItem('azucapp_user');
    return raw ? JSON.parse(raw) : null;
  } catch(e) {
    return null;
  }
}

function clearSession() {
  localStorage.removeItem('azucapp_user');
}

// ============================================
// HELPERS - Fechas
// ============================================
function hoyStr() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function parsearFecha(yyyymmdd) {
  // Evita problemas de timezone parseando manualmente
  const [y, m, d] = yyyymmdd.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function aFechaStr(date) {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function getLunes(fechaStr) {
  const d = parsearFecha(fechaStr);
  const dow = d.getDay();  // 0=domingo, 1=lunes, ...
  const offset = dow === 0 ? -6 : 1 - dow;
  d.setDate(d.getDate() + offset);
  return aFechaStr(d);
}

function addDays(fechaStr, n) {
  const d = parsearFecha(fechaStr);
  d.setDate(d.getDate() + n);
  return aFechaStr(d);
}

function diasDeSemana(lunesStr) {
  return Array.from({length: 7}, (_, i) => addDays(lunesStr, i));
}

function fmtFechaCorta(fechaStr) {
  const d = parsearFecha(fechaStr);
  return `${d.getDate()} ${MESES_CORTO[d.getMonth()]}`;
}

function fmtSemana(lunesStr) {
  const dias = diasDeSemana(lunesStr);
  const d1 = parsearFecha(dias[0]);
  const d7 = parsearFecha(dias[6]);
  const m1 = MESES_CORTO[d1.getMonth()];
  const m7 = MESES_CORTO[d7.getMonth()];
  if (m1 === m7) {
    return `${d1.getDate()} – ${d7.getDate()} ${m7} ${d7.getFullYear()}`;
  }
  return `${d1.getDate()} ${m1} – ${d7.getDate()} ${m7} ${d7.getFullYear()}`;
}

function fmtDateTime(date) {
  const dias = ['Dom.', 'Lun.', 'Mar.', 'Mié.', 'Jue.', 'Vie.', 'Sáb.'];
  const dia = dias[date.getDay()];
  const fecha = date.getDate();
  const mes = MESES_CORTO[date.getMonth()];
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  return `${dia} ${fecha} ${mes} · ${hh}:${mm}`;
}

function esHoy(fechaStr) {
  return fechaStr === hoyStr();
}

function esDiaPasado(fechaStr, turno) {
  const hoy = hoyStr();
  if (fechaStr < hoy) return true;
  if (fechaStr > hoy) return false;
  // Es hoy: si tiene turno con hora y ya pasó, considerar pasado
  if (turno && turno.hora_entrada && !turno.es_off && !turno.es_flex) {
    const ahora = new Date();
    const [h, m] = turno.hora_entrada.split(':').map(Number);
    if (ahora.getHours() > h || (ahora.getHours() === h && ahora.getMinutes() > m + 30)) {
      return true;
    }
  }
  return false;
}

function esc(s) {
  if (s == null) return '';
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Formato de números con separador de miles (es-AR)
function formatNumber(n) {
  const num = Math.round(parseFloat(n) || 0);
  return num.toLocaleString('es-AR');
}
function formatMonto(n) {
  const num = parseFloat(n) || 0;
  if (num % 1 !== 0) {
    return num.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  return Math.round(num).toLocaleString('es-AR');
}

// ============================================
// TOAST
// ============================================
let toastTimeout = null;
const TOAST_ICONS = {
  success: 'ti-circle-check',
  error: 'ti-alert-circle',
  warning: 'ti-alert-triangle',
  '': 'ti-info-circle'
};
function toast(msg, kind = 'success') {
  const el = document.getElementById('toast');
  // Si no se pasa kind, asumimos success (es lo más común al guardar)
  const k = kind || 'success';
  const icon = TOAST_ICONS[k] || TOAST_ICONS.success;
  el.className = 'toast show ' + k;
  el.innerHTML = `<i class="ti ${icon}"></i><span>${esc(msg)}</span>`;
  if (toastTimeout) clearTimeout(toastTimeout);
  // Toasts de error duran más para que se alcancen a leer
  const duracion = k === 'error' ? 4500 : 3200;
  toastTimeout = setTimeout(() => {
    el.className = 'toast';
  }, duracion);
}

// ============================================
// MODAL DE CONFIRMACIÓN / ALERTA UNIVERSAL
// ============================================
let _confirmResolve = null;

/**
 * showConfirm(opciones) - muestra un modal de confirmación.
 * Devuelve una Promise<boolean>: true si confirma, false si cancela.
 * opciones: { title, msg, type, okLabel, cancelLabel, danger }
 *   - type: 'warning' (default), 'danger', 'info', 'success'
 *   - danger: si true, el botón OK se pinta rojo
 */
function showConfirm(opciones = {}) {
  return new Promise((resolve) => {
    _confirmResolve = resolve;
    const {
      title = '¿Estás seguro?',
      msg = '',
      type = 'warning',
      okLabel = 'Confirmar',
      cancelLabel = 'Cancelar',
      danger = false
    } = opciones;

    const iconBox = document.getElementById('confirmIcon');
    const iconI = iconBox.querySelector('i');
    iconBox.className = 'modal-confirm-icon ' + (type === 'warning' ? '' : type);

    const ICONS = {
      warning: 'ti-alert-triangle',
      danger:  'ti-alert-octagon',
      info:    'ti-info-circle',
      success: 'ti-circle-check'
    };
    iconI.className = 'ti ' + (ICONS[type] || ICONS.warning);

    document.getElementById('confirmTitle').textContent = title;
    document.getElementById('confirmMsg').textContent = msg;

    const btnOk = document.getElementById('confirmBtnOk');
    const btnCancel = document.getElementById('confirmBtnCancel');
    btnOk.textContent = okLabel;
    btnCancel.textContent = cancelLabel;
    btnOk.className = danger ? 'btn-danger' : 'btn-primary';

    document.getElementById('modalConfirm').style.display = 'flex';
  });
}

/**
 * showAlert(opciones) - como showConfirm pero solo botón OK (informativo).
 * opciones: { title, msg, type, okLabel }
 */
function showAlert(opciones = {}) {
  return new Promise((resolve) => {
    _confirmResolve = resolve;
    const {
      title = 'Atención',
      msg = '',
      type = 'info',
      okLabel = 'Entendido'
    } = opciones;

    const iconBox = document.getElementById('confirmIcon');
    const iconI = iconBox.querySelector('i');
    iconBox.className = 'modal-confirm-icon ' + (type === 'warning' ? '' : type);

    const ICONS = {
      warning: 'ti-alert-triangle',
      danger:  'ti-alert-octagon',
      info:    'ti-info-circle',
      success: 'ti-circle-check'
    };
    iconI.className = 'ti ' + (ICONS[type] || ICONS.info);

    document.getElementById('confirmTitle').textContent = title;
    document.getElementById('confirmMsg').textContent = msg;

    // Ocultar botón cancelar, dejar solo OK
    document.getElementById('confirmBtnCancel').style.display = 'none';
    const btnOk = document.getElementById('confirmBtnOk');
    btnOk.textContent = okLabel;
    btnOk.className = 'btn-primary';

    document.getElementById('modalConfirm').style.display = 'flex';
  });
}

function closeConfirm(result) {
  document.getElementById('modalConfirm').style.display = 'none';
  // Restaurar botón cancelar para próximas confirmaciones
  document.getElementById('confirmBtnCancel').style.display = '';
  if (_confirmResolve) {
    const r = _confirmResolve;
    _confirmResolve = null;
    r(result);
  }
}

// ============================================
// CIERRE UNIFICADO DE MODALES
// (click afuera + tecla Escape)
// ============================================
// Click afuera: NO cierra los modales (para no perder lo cargado). Solo el diálogo de confirmación
// se puede descartar clickeando afuera (resuelve como cancelar). El resto se cierra con la X o Cancelar.
document.addEventListener('click', (e) => {
  if (e.target.classList && e.target.classList.contains('modal-overlay') && e.target.id === 'modalConfirm') {
    e.target.classList.remove('show');
    e.target.style.display = '';
    if (_confirmResolve) { const r = _confirmResolve; _confirmResolve = null; r(false); }
  }
});

// Escape: igual que arriba, solo descarta el diálogo de confirmación.
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const m = document.getElementById('modalConfirm');
  if (m && (m.style.display === 'flex' || m.classList.contains('show'))) {
    m.classList.remove('show');
    m.style.display = '';
    if (_confirmResolve) { const r = _confirmResolve; _confirmResolve = null; r(false); }
  }
});

// Exponer al window
window.closeConfirm = closeConfirm;
window.showConfirm = showConfirm;
window.showAlert = showAlert;

// ============================================
// MÓDULOS DEL DASHBOARD
// ============================================
const MODULES = [
  {
    id: 'semana',
    icon: 'ti-calendar-event',
    color: '#7F77DD',
    title: 'Mi semana',
    desc: 'Mis turnos asignados',
    visible: () => true,
    action: () => openMiSemana()
  },
  {
    id: 'propina',
    icon: 'ti-cash',
    color: '#EF9F27',
    title: 'Mi propina',
    desc: 'Propinas acumuladas',
    visible: () => true,
    action: () => openMiPropina()
  },
  {
    id: 'biblioteca',
    icon: 'ti-books',
    color: '#5DCAA5',
    title: 'Mi biblioteca',
    desc: 'Capacitación y recursos',
    visible: () => isMaster() || isAdmin() || (currentUser.locales_asignados && currentUser.locales_asignados.length > 0),
    action: () => openMiBiblioteca()
  },
  {
    id: 'misdatos',
    icon: 'ti-id-badge-2',
    color: '#5B8C7B',
    title: 'Mis Datos',
    desc: 'Tus datos personales y de cobro',
    visible: () => !!(currentUser && currentUser.empleado_id),
    action: () => openMisDatos()
  },
  {
    id: 'recetas',
    icon: 'ti-chef-hat',
    color: '#D85A30',
    title: 'Mis recetas',
    desc: 'Recetas y menús del local',
    visible: () => isMaster() || isAdmin() || currentUser.editor_recetas,
    action: () => openMisRecetas()
  },
  {
    id: 'pedidos',
    icon: 'ti-shopping-cart',
    color: '#378ADD',
    title: 'Mis pedidos',
    desc: 'Requerimientos y stock',
    visible: () => isMaster() || isAdmin() || currentUser.editor_pedidos,
    action: () => openMisPedidos()
  },
  {
    id: 'reservas',
    icon: 'ti-calendar-heart',
    color: '#C64E8B',
    title: 'Mis Reservas',
    desc: 'Solicitudes de reserva por local',
    visible: () => isMaster() || isAdmin() || currentUser.editor_reservas,
    action: () => openMisReservas()
  },
  {
    id: 'eventos',
    icon: 'ti-confetti',
    color: '#8E5AD8',
    title: 'Mis Eventos',
    desc: 'Eventos cotizados por local',
    visible: () => isMaster() || isAdmin() || currentUser.editor_eventos || currentUser.eventos,
    action: () => openMisEventos()
  },
  {
    id: 'stock',
    icon: 'ti-clipboard-check',
    color: '#1D9E75',
    title: 'Mi Stock',
    desc: 'Control de stock por local',
    visible: () => puedeGestionarStock(),
    action: () => openMiStock()
  },
  {
    id: 'cierres',
    icon: 'ti-cash-register',
    color: '#C4622D',
    title: 'Mis Cierres',
    desc: 'Cierre de caja por local y turno',
    visible: () => puedeGestionarCierres(),
    action: () => openMisCierres()
  },
  {
    id: 'comprobantes',
    icon: 'ti-file-invoice',
    color: '#0E9AA7',
    title: 'Comprobantes',
    desc: 'Facturas y gastos (compras y pagos)',
    visible: () => isMaster() || isAdmin() || (currentUser && currentUser.editor_comprobantes),
    action: () => openComprobantes()
  },
  {
    id: 'proveedores_ed',
    icon: 'ti-truck',
    color: '#C87A2C',
    title: 'Proveedores',
    desc: 'Catálogo de proveedores',
    visible: () => (currentUser && currentUser.editor_proveedores) && !(isMaster() || isAdmin()),
    action: () => openAdminProveedores()
  },
  {
    id: 'pagos',
    icon: 'ti-cash-banknote',
    color: '#2E7D32',
    title: 'Pagos',
    desc: 'Bandeja de pagos y órdenes de pago',
    visible: () => isMaster() || isAdmin(),
    action: () => openPagos()
  },
  {
    id: 'estadocuenta',
    icon: 'ti-report-money',
    color: '#8A6D3B',
    title: 'Estado de cuenta',
    desc: 'Comprobantes y saldo por proveedor',
    visible: () => isMaster() || isAdmin(),
    action: () => openEstadoCuenta()
  },
  {
    id: 'conciliacion',
    icon: 'ti-arrows-exchange',
    color: '#3E86C7',
    title: 'Conciliación',
    desc: 'Extractos bancarios y billeteras',
    visible: () => isMaster() || isAdmin(),
    action: () => openConciliacion()
  },
  {
    id: 'depocentral',
    icon: 'ti-building-warehouse',
    color: '#7A5C34',
    title: 'Depósito Central',
    desc: 'Inventario, transferencias y desempeño del DC',
    visible: () => isMaster() || isAdmin(),
    action: () => openDepositoCentral()
  },
  {
    id: 'misfinanzas',
    icon: 'ti-wallet',
    color: '#2E7D32',
    title: 'Mis Finanzas',
    desc: 'Saldos y compromisos financieros',
    visible: () => isMaster() || isAdmin(),
    action: () => openMisFinanzas()
  },
  {
    id: 'compsimple',
    icon: 'ti-receipt-2',
    color: '#0E9AA7',
    title: 'Comprobante simple',
    desc: 'Compras chicas pagadas al momento',
    visible: () => isMaster() || isAdmin() || (currentUser && currentUser.editor_comp_simple),
    action: () => abrirCompSimple()
  },
  {
    id: 'panelventas',
    icon: 'ti-chart-line',
    color: '#2D7FC4',
    title: 'Estadísticas',
    desc: 'Ventas y resultados por local',
    visible: () => isMaster() || isAdmin() || isAuditor() || !!(currentUser && currentUser.editor_estadisticas),
    action: () => openPanelVentas()
  },
  {
    id: 'insumos',
    icon: 'ti-package',
    color: '#EF9F27',
    title: 'Insumos',
    desc: 'Catálogo, validación y subfamilias',
    visible: () => !!(currentUser && currentUser.editor_insumos) && !isMaster() && !isAdmin(),
    action: () => openAdminInsumos()
  },
  {
    id: 'rosters',
    icon: 'ti-calendar-event',
    color: '#7F77DD',
    title: 'Gestión de Rosters',
    desc: 'Armá la semana del equipo',
    visible: () => puedeGestionarRosters(),
    action: () => openGestionRosters()
  },
  {
    id: 'incidencias',
    icon: 'ti-alert-triangle',
    color: '#C4622D',
    title: 'Gestión de Incidencias',
    desc: 'Aceptar o rechazar reportes del equipo',
    visible: () => puedeGestionarRosters(),
    action: () => openGestionIncidencias()
  },
  {
    id: 'admin',
    icon: 'ti-settings',
    color: '#B4B2A9',
    title: 'Administración',
    desc: 'Usuarios y permisos',
    visible: () => isMaster() || isAdmin(),
    action: () => openAdministracion()
  }
];

function isMaster() {
  return currentUser && currentUser.perfil === 'master';
}

function isAdmin() {
  return currentUser && currentUser.perfil === 'admin';
}

function isAuditor() {
  return currentUser && currentUser.perfil === 'auditor';
}
window.isAuditor = isAuditor;

// ============================================
// LÓGICA DE LOGIN
// ============================================
async function doLogin(usuario, password) {
  try {
    const users = await api(`roster_usuarios?usuario=eq.${encodeURIComponent(usuario)}&select=*`);

    if (!users || users.length === 0) {
      throw new Error('Usuario no encontrado');
    }

    const user = users[0];

    if (!user.activo) {
      throw new Error('Usuario inactivo');
    }

    const hash = await sha256(password);
    if (hash !== user.password_hash) {
      throw new Error('Contraseña incorrecta');
    }

    currentUser = user;
    saveSession(user);

    // Cargar lista de locales desde la base (necesario para que toda la app
    // muestre los nombres correctos de los locales)
    await cargarLocalesDesdeBase();

    if (user.debe_cambiar_password) {
      showView('vChangePass');
    } else {
      showDashboard();
    }

  } catch (err) {
    document.getElementById('loginError').textContent = err.message || 'Error al ingresar';
  }
}

document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const usuario = document.getElementById('loginUsuario').value.trim();
  const password = document.getElementById('loginPassword').value;

  document.getElementById('loginError').textContent = '';
  document.getElementById('btnLogin').disabled = true;
  document.getElementById('btnLogin').textContent = 'Ingresando...';

  await doLogin(usuario, password);

  document.getElementById('btnLogin').disabled = false;
  document.getElementById('btnLogin').textContent = 'Ingresar';
});

// ============================================
// CAMBIO DE CONTRASEÑA OBLIGATORIO
// ============================================
document.getElementById('changePassForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const errBox = document.getElementById('changePassError');
  errBox.textContent = '';

  const p1 = document.getElementById('newPass1').value;
  const p2 = document.getElementById('newPass2').value;

  if (p1.length < 6) {
    errBox.textContent = 'La contraseña debe tener al menos 6 caracteres';
    return;
  }
  if (p1 !== p2) {
    errBox.textContent = 'Las contraseñas no coinciden';
    return;
  }

  try {
    const newHash = await sha256(p1);
    await api(`roster_usuarios?id=eq.${currentUser.id}`, {
      method: 'PATCH',
      body: JSON.stringify({
        password_hash: newHash,
        debe_cambiar_password: false
      })
    });

    currentUser.password_hash = newHash;
    currentUser.debe_cambiar_password = false;
    saveSession(currentUser);

    document.getElementById('newPass1').value = '';
    document.getElementById('newPass2').value = '';

    showDashboard();
  } catch (err) {
    errBox.textContent = 'Error al guardar: ' + err.message;
  }
});

// ============================================
// CAMBIO DE CONTRASEÑA VOLUNTARIO
// ============================================
document.getElementById('changePassVoluntaryForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const errBox = document.getElementById('voluntaryPassError');
  errBox.textContent = '';

  const currentP = document.getElementById('currentPass').value;
  const p1 = document.getElementById('voluntaryPass1').value;
  const p2 = document.getElementById('voluntaryPass2').value;

  const currentHash = await sha256(currentP);
  if (currentHash !== currentUser.password_hash) {
    errBox.textContent = 'Contraseña actual incorrecta';
    return;
  }
  if (p1.length < 6) {
    errBox.textContent = 'La nueva contraseña debe tener al menos 6 caracteres';
    return;
  }
  if (p1 !== p2) {
    errBox.textContent = 'Las contraseñas no coinciden';
    return;
  }

  try {
    const newHash = await sha256(p1);
    await api(`roster_usuarios?id=eq.${currentUser.id}`, {
      method: 'PATCH',
      body: JSON.stringify({
        password_hash: newHash,
        debe_cambiar_password: false
      })
    });

    currentUser.password_hash = newHash;
    saveSession(currentUser);

    document.getElementById('currentPass').value = '';
    document.getElementById('voluntaryPass1').value = '';
    document.getElementById('voluntaryPass2').value = '';

    openMiPerfil();
    toast('Contraseña actualizada', 'success');
  } catch (err) {
    errBox.textContent = 'Error al guardar: ' + err.message;
  }
});

// ============================================
// DASHBOARD
// ============================================
function showDashboard() {
  if (!currentUser) {
    showView('vLogin');
    return;
  }

  // Inicializar inputs monetarios (una sola vez)
  ['ccVentas','ccMostrador','cierreTarjeta','cierreTransf','platoPrecio','insCosto'].forEach(initMoneyInput);

  const nombre = currentUser.nombre || currentUser.usuario;
  const perfil = currentUser.perfil || 'usuario';
  const roleLabel = {
    master: 'Master',
    admin: 'Admin',
    editor: 'Editor',
    auditor: 'Auditor',
    usuario: 'Usuario'
  }[perfil] || 'Usuario';

  // Saludo según hora del día + nombre de pila
  let primerNombre = (currentEmpleado && currentEmpleado.nombre_p)
    ? currentEmpleado.nombre_p.trim().split(/\s+/)[0]
    : nombre.trim().split(/\s+/)[0];
  const hora = new Date().getHours();
  let saludo, emoji;
  if (hora >= 5 && hora < 12) {
    saludo = 'Buenos días';
    emoji = '☀️';
  } else if (hora >= 12 && hora < 20) {
    saludo = 'Buenas tardes';
    emoji = '🌤️';
  } else {
    saludo = 'Buenas noches';
    emoji = '🌙';
  }
  document.getElementById('greetingText').textContent = `${saludo}, ${primerNombre}`;
  document.getElementById('greetingEmoji').textContent = emoji;
  // Si no tenemos el nombre de pila cargado, lo buscamos y corregimos el saludo
  if (currentUser.empleado_id && (!currentEmpleado || !currentEmpleado.nombre_p)) {
    api('empleados?id=eq.' + currentUser.empleado_id + '&select=*').then(function(emps) {
      if (emps && emps.length) {
        currentEmpleado = emps[0];
        const pn = (currentEmpleado.nombre_p || '').trim().split(/\s+/)[0];
        const el = document.getElementById('greetingText');
        if (pn && el) el.textContent = saludo + ', ' + pn;
      }
    }).catch(function() {});
  }

  // User pill
  document.getElementById('userPillName').textContent = nombre;
  document.getElementById('userPillRole').textContent = roleLabel;

  // Avatar: inicial + color según perfil
  const avatarEl = document.getElementById('userPillAvatar');
  avatarEl.textContent = obtenerIniciales(nombre);
  avatarEl.className = 'user-pill-avatar avatar-' + perfil;

  document.getElementById('datetime').textContent = fmtDateTime(new Date());

  renderDashboardCards();
  showView('vDash');
}

// Devuelve hasta 2 iniciales del nombre (ej: "Matías Fraga" → "MF")
function obtenerIniciales(nombre) {
  if (!nombre) return '?';
  const partes = nombre.trim().split(/\s+/);
  if (partes.length === 1) return partes[0].charAt(0).toUpperCase();
  return (partes[0].charAt(0) + partes[partes.length - 1].charAt(0)).toUpperCase();
}

// ============================================
// MI PERFIL
// ============================================
async function openMiPerfil() {
  if (!currentUser) {
    showView('vLogin');
    return;
  }

  const nombre = currentUser.nombre || currentUser.usuario;
  const perfil = currentUser.perfil || 'usuario';
  const roleLabel = {
    master: 'Master',
    admin: 'Admin',
    editor: 'Editor',
    auditor: 'Auditor',
    usuario: 'Usuario'
  }[perfil] || 'Usuario';

  // Avatar grande
  const avatar = document.getElementById('perfilAvatar');
  avatar.textContent = obtenerIniciales(nombre);
  avatar.className = 'perfil-avatar avatar-' + perfil;

  // Datos básicos
  document.getElementById('perfilNombre').textContent = nombre;
  document.getElementById('perfilUsuario').textContent = '@' + (currentUser.usuario || '');

  const badge = document.getElementById('perfilBadge');
  badge.textContent = roleLabel;
  badge.className = 'perfil-badge ' + perfil;

  // Empleado
  document.getElementById('perfilEmpleado').textContent =
    currentUser.empleado_id ? '#' + currentUser.empleado_id : 'Sin asignar';

  // Tipo de perfil expandido
  const perfilDescripciones = {
    master:  'Master · Control total',
    admin:   'Admin · Administra todo menos Locales',
    editor:  'Editor · Permisos según módulo',
    usuario: 'Usuario · Solo lectura de lo propio'
  };
  document.getElementById('perfilTipo').textContent =
    perfilDescripciones[perfil] || roleLabel;

  // Locales asignados
  const filaLocales = document.getElementById('perfilLocalesRow');
  const elLocales = document.getElementById('perfilLocales');

  if (perfil === 'master' || perfil === 'admin') {
    elLocales.textContent = 'Todos los locales';
  } else {
    const locs = currentUser.locales_asignados || [];
    if (locs.length === 0) {
      elLocales.textContent = 'Sin locales asignados';
      elLocales.style.color = '#E24B4A';
    } else {
      const nombresVisibles = locs.map(slug => localLabel(slug)).join(', ');
      elLocales.textContent = nombresVisibles;
      elLocales.style.color = '';
    }
  }

  showView('vMiPerfil');
}

window.openMiPerfil = openMiPerfil;

// Agrupación del panel en 4 bloques (navegación más simple). Cada tarjeta sigue
// respetando su propio visible()/permisos; un grupo sin tarjetas visibles no aparece.
const DASH_GRUPOS = [
  { nombre: 'Mi espacio', desc: 'Lo tuyo del día a día', icon: 'ti-user', color: '#2E7D32', ids: ['semana', 'propina', 'misdatos', 'biblioteca'] },
  { nombre: 'Operación del local', desc: 'Rosters, incidencias, cierres, reservas, pedidos y stock', icon: 'ti-building-store', color: '#C2591F', ids: ['rosters', 'incidencias', 'cierres', 'reservas', 'pedidos', 'stock'] },
  { nombre: 'Compras y Depósito', desc: 'Comprobantes, pagos, proveedores, depósito, stock e insumos', icon: 'ti-shopping-cart', color: '#8A6D3B', ids: ['comprobantes', 'compsimple', 'proveedores_ed', 'pagos', 'estadocuenta', 'conciliacion', 'depocentral', 'stock', 'insumos'] },
  { nombre: 'Dirección y Administración', desc: 'Estadísticas, finanzas, recetas, eventos, insumos y configuración', icon: 'ti-chart-pie-2', color: '#3E86C7', ids: ['panelventas', 'misfinanzas', 'recetas', 'eventos', 'insumos', 'admin'] }
];
let DASH_GRUPO_SEL = null; // null = pantalla de grupos; nº = grupo abierto
function _dashReservasBadge() {
  return '<span class="dash-badge" data-badge="reservas" style="display:none;position:absolute;top:8px;right:8px;background:#E23B3B;color:#fff;font-size:11px;font-weight:700;min-width:18px;height:18px;border-radius:9px;align-items:center;justify-content:center;padding:0 5px;line-height:1"></span>';
}
function _dashCardHTML(m, isLastOdd) {
  const fullClass = isLastOdd ? ' full' : '';
  const badge = (m.id === 'reservas') ? _dashReservasBadge() : '';
  return '<button class="dash-card' + fullClass + '" data-module="' + m.id + '" style="position:relative">' + badge +
    '<div class="dash-icon" style="color: ' + m.color + '"><i class="ti ' + m.icon + '"></i></div>' +
    '<div class="dash-title">' + m.title + '</div><div class="dash-desc">' + m.desc + '</div></button>';
}
function renderDashboardCards() {
  const grid = document.getElementById('dashGrid');
  let visibleModules = MODULES.filter(m => m.visible());
  if (isAuditor()) visibleModules = MODULES.filter(m => m.id === 'panelventas');
  const visById = {}; visibleModules.forEach(m => { visById[m.id] = m; });

  // Grupos que tienen al menos una tarjeta visible (respetando permisos).
  const gruposVis = DASH_GRUPOS.map(function(g, i){ return { g: g, i: i, mods: g.ids.map(function(id){ return visById[id]; }).filter(Boolean) }; }).filter(function(x){ return x.mods.length; });
  const enGrupo = DASH_GRUPOS.map(function(g){ return g.ids; }).reduce(function(a, b){ return a.concat(b); }, []);
  const sueltos = visibleModules.filter(function(m){ return enGrupo.indexOf(m.id) === -1; });

  let html = '';
  if (DASH_GRUPO_SEL == null) {
    // Nivel 1: botones de grupo
    const items = gruposVis.slice();
    items.forEach(function(x, idx){
      const isLastOdd = (idx === items.length - 1 + (sueltos.length ? 0 : 0)) && ((items.length + 0) % 2 === 1) && !sueltos.length;
      const badge = (x.g.ids.indexOf('reservas') >= 0) ? _dashReservasBadge() : '';
      html += '<button class="dash-card" data-grupo="' + x.i + '" style="position:relative">' + badge +
        '<div class="dash-icon" style="color: ' + x.g.color + '"><i class="ti ' + x.g.icon + '"></i></div>' +
        '<div class="dash-title">' + esc(x.g.nombre) + '</div><div class="dash-desc">' + esc(x.g.desc) + '</div></button>';
    });
    if (sueltos.length) {
      const isLastOdd = (items.length % 2 === 1);
      html += '<button class="dash-card' + (isLastOdd ? '' : '') + '" data-grupo="otros" style="position:relative">' +
        '<div class="dash-icon" style="color:#8a7d6b"><i class="ti ti-dots"></i></div>' +
        '<div class="dash-title">Otros</div><div class="dash-desc">Módulos varios</div></button>';
    }
  } else {
    // Nivel 2: módulos del grupo elegido
    let mods, nombre;
    if (DASH_GRUPO_SEL === 'otros') { mods = sueltos; nombre = 'Otros'; }
    else { const gx = gruposVis.find(function(x){ return x.i === DASH_GRUPO_SEL; }); mods = gx ? gx.mods : []; nombre = gx ? gx.g.nombre : ''; }
    html += '<button class="dash-group-back" data-grupo="volver"><i class="ti ti-arrow-left"></i> Volver</button>';
    html += '<div class="dash-group-head">' + esc(nombre) + '</div>';
    mods.forEach(function(m, i){ html += _dashCardHTML(m, (i === mods.length - 1) && (mods.length % 2 === 1)); });
  }
  grid.innerHTML = html;

  grid.querySelectorAll('.dash-card, .dash-group-back').forEach(function(card){
    card.addEventListener('click', function(){
      if (card.dataset.grupo != null) {
        if (card.dataset.grupo === 'volver') { DASH_GRUPO_SEL = null; renderDashboardCards(); }
        else { DASH_GRUPO_SEL = (card.dataset.grupo === 'otros') ? 'otros' : parseInt(card.dataset.grupo, 10); renderDashboardCards(); window.scrollTo(0, 0); }
        return;
      }
      const mod = MODULES.find(function(m){ return m.id === card.dataset.module; });
      if (mod) mod.action();
    });
  });
  actualizarAvisosReservas();
}

// Aviso in-app: cuenta reservas nuevas/cambiadas en los locales del usuario desde la última vez que entró a Mis Reservas.
async function actualizarAvisosReservas() {
  try {
    if (typeof puedeReservas === 'function' && !puedeReservas()) return;
    const badge = document.querySelector('.dash-badge[data-badge="reservas"]');
    if (!badge) return;
    const misLoc = _misLocalesReservas();
    if (!misLoc.length) return;
    const uid = currentUser ? currentUser.id : 'anon';
    const lastSeen = localStorage.getItem('reservas_visto_' + uid) || '2000-01-01T00:00:00Z';
    const limite = addDays(hoyStr(), -2);
    const q = 'reservas_solicitudes?local=in.(' + misLoc.map(encodeURIComponent).join(',') +
      ')&fecha=gte.' + limite +
      '&or=(creado_en.gt.' + lastSeen + ',actualizado_en.gt.' + lastSeen + ')&select=id';
    const rows = await api(q) || [];
    const n = rows.length;
    if (n > 0) { badge.textContent = n > 99 ? '99+' : String(n); badge.style.display = 'flex'; }
    else { badge.style.display = 'none'; }
  } catch (e) { /* silencioso: el aviso no debe romper el inicio */ }
}
function marcarReservasVisto() {
  try { const uid = currentUser ? currentUser.id : 'anon'; localStorage.setItem('reservas_visto_' + uid, new Date().toISOString()); } catch (e) {}
  const badge = document.querySelector('.dash-badge[data-badge="reservas"]');
  if (badge) badge.style.display = 'none';
}

// ============================================
// MI SEMANA
// ============================================
async function openMiSemana() {
  showView('vMiSemana');

  // Inicializar fecha
  if (!semanaActual) {
    semanaActual = getLunes(hoyStr());
  }

  // Cargar datos del colaborador si tiene empleado_id
  currentEmpleado = null;
  if (currentUser.empleado_id) {
    try {
      const emps = await api(`empleados?id=eq.${currentUser.empleado_id}&select=*`);
      if (emps && emps.length) {
        currentEmpleado = emps[0];
      }
    } catch (e) {
      console.warn('Error cargando empleado:', e);
    }
  }

  // Renderizar
  await renderMiSemana();
}

async function renderMiSemana() {
  const subtitle = document.getElementById('miSemanaSubtitle');
  const weekNav = document.getElementById('weekNav');
  const diasGrid = document.getElementById('diasGrid');
  const comentBox = document.getElementById('comentarioGeneral');
  const noEmpBox = document.getElementById('noEmpleado');
  const reportarBox = document.getElementById('reportarWrap');

  // Caso 1: usuario sin empleado vinculado (ej: matfraga master)
  if (!currentEmpleado) {
    subtitle.textContent = currentUser.nombre || currentUser.usuario;
    weekNav.style.display = 'none';
    diasGrid.innerHTML = '';
    comentBox.style.display = 'none';
    noEmpBox.style.display = 'flex';
    reportarBox.style.display = 'none';
    return;
  }

  // Caso 2: usuario con empleado
  weekNav.style.display = 'flex';
  noEmpBox.style.display = 'none';
  reportarBox.style.display = 'block';

  const localLabel = LOCAL_LABELS[currentEmpleado.local] || currentEmpleado.local || '';
  subtitle.textContent = localLabel + (currentEmpleado.sector ? ' · ' + currentEmpleado.sector : '');

  document.getElementById('weekLabel').textContent = fmtSemana(semanaActual);

  // Mostrar loading
  diasGrid.innerHTML = '<div class="loading">Cargando turnos...</div>';

  const dias = diasDeSemana(semanaActual);
  let turnos = {};         // por día → turno
  let localesPorDia = {};  // por día → nombre del local
  let comentGeneral = '';
  let incPorDia = {};

  try {
    // Buscar TODAS las semanas (de cualquier local) con esta fecha de lunes
    // que tengan turnos para este empleado
    const semanas = await api(
      `roster_semanas?fecha_lunes=eq.${semanaActual}&select=id,local,comentario_general`
    );

    if (semanas && semanas.length) {
      // Construir mapa id→local para asignarlo después a cada turno
      const semanaIdToLocal = {};
      const semanaIds = [];
      semanas.forEach(s => {
        semanaIdToLocal[s.id] = s.local;
        semanaIds.push(s.id);
      });

      // Buscar todos los turnos del empleado en cualquiera de esas semanas
      const tts = await api(
        `roster_turnos?semana_id=in.(${semanaIds.join(',')})` +
        `&empleado_id=eq.${currentEmpleado.id}&select=*`
      ) || [];

      tts.forEach(t => {
        turnos[t.dia] = t;
        localesPorDia[t.dia] = semanaIdToLocal[t.semana_id];
      });

      // Para el comentario general, priorizar el del local principal del empleado
      const semanaPrincipal = semanas.find(s => s.local === currentEmpleado.local);
      if (semanaPrincipal && semanaPrincipal.comentario_general) {
        comentGeneral = semanaPrincipal.comentario_general;
      } else if (semanas.length === 1 && semanas[0].comentario_general) {
        comentGeneral = semanas[0].comentario_general;
      }
    }

    // Cargar incidencias del empleado en el rango de la semana
    const desde = dias[0];
    const hasta = dias[6];
    const incs = await api(
      `incidencias?empleado_id=eq.${currentEmpleado.id}` +
      `&fecha=gte.${desde}&fecha=lte.${hasta}` +
      `&select=*&order=creado_en.desc`
    ) || [];
    incs.forEach(inc => {
      if (!incPorDia[inc.fecha]) incPorDia[inc.fecha] = inc;
    });
  } catch (e) {
    diasGrid.innerHTML = '<div class="loading" style="color:var(--c-error)">Error al cargar la semana</div>';
    console.error(e);
    return;
  }

  // Detectar si el empleado tiene turnos en distintos locales esta semana
  const localesUnicos = [...new Set(Object.values(localesPorDia))];
  const esRotativo = localesUnicos.length > 1;

  // Renderizar la grilla
  diasGrid.innerHTML = dias.map((dia, i) => {
    const t = turnos[dia];
    const esOff = t && t.es_off;
    const esFlex = t && t.es_flex;
    const hoy = esHoy(dia);
    const pasado = esDiaPasado(dia, t);
    const inc = incPorDia[dia];
    const localTurno = localesPorDia[dia];

    let txt;
    if (esOff) {
      txt = 'OFF';
    } else if (esFlex) {
      txt = t.hora_entrada ? 'FLEX ' + t.hora_entrada.slice(0, 5) : 'FLEX';
    } else if (t && t.hora_entrada) {
      txt = t.hora_entrada.slice(0, 5);
    } else {
      txt = '—';
    }

    const classes = ['dia-card'];
    if (esOff) classes.push('off');
    if (esFlex) classes.push('flex');
    if (hoy) classes.push('hoy');
    if (pasado) classes.push('pasado');

    // Mostrar el local SOLO si el empleado es rotativo y tiene un turno con local
    const mostrarLocal = esRotativo && localTurno && !esOff && t && t.hora_entrada;
    if (mostrarLocal) classes.push('con-local');

    const dot = inc
      ? `<span class="inc-dot ${inc.estado}" onclick="verIncidencia(${inc.id})" title="Ver incidencia"></span>`
      : '';

    const hoyTag = hoy ? '<span class="hoy-label">HOY</span>' : '';

    const localTag = mostrarLocal
      ? `<div class="dia-local">${esc(LOCAL_LABELS[localTurno] || localTurno)}</div>`
      : '';

    const comentTurno = (t && t.comentario)
      ? `<div class="dia-comment"><i class="ti ti-message-circle"></i><span>${esc(t.comentario)}</span></div>`
      : '';

    return `
      <div class="${classes.join(' ')}">
        ${dot}
        <div class="dia-nombre">${DIAS_LARGO[i]}${hoyTag}</div>
        <div class="dia-fecha">${fmtFechaCorta(dia)}</div>
        <div class="dia-hora">${txt}</div>
        ${localTag}
        ${comentTurno}
      </div>
    `;
  }).join('');

  // Comentario general
  if (comentGeneral) {
    comentBox.innerHTML = `<i class="ti ti-message-2"></i><em>${esc(comentGeneral)}</em>`;
    comentBox.style.display = 'flex';
  } else {
    comentBox.style.display = 'none';
  }
}

window.cambiarSemanaEmp = function(n) {
  semanaActual = addDays(semanaActual, n * 7);
  renderMiSemana();
};

// ============================================
// MI SEMANA - Reportar incidencia
// ============================================
window.openIncidenciaModal = function() {
  const hoy = hoyStr();
  const inp = document.getElementById('incFecha');
  inp.value = hoy;
  inp.min = hoy;
  document.getElementById('incTipo').value = 'tardanza';
  document.getElementById('incDesc').value = '';
  document.getElementById('incError').textContent = '';
  document.getElementById('modalIncidencia').classList.add('show');
};

window.closeIncidenciaModal = function() {
  document.getElementById('modalIncidencia').classList.remove('show');
};

window.guardarIncidencia = async function() {
  const tipo = document.getElementById('incTipo').value;
  const fecha = document.getElementById('incFecha').value;
  const desc = document.getElementById('incDesc').value.trim();
  const errBox = document.getElementById('incError');
  errBox.textContent = '';

  if (!fecha) {
    errBox.textContent = 'Elegí una fecha';
    return;
  }
  const hoy = hoyStr();
  if (fecha < hoy) {
    errBox.textContent = 'No se pueden reportar incidencias de días pasados';
    return;
  }
  if (!desc) {
    errBox.textContent = 'Describí la incidencia';
    return;
  }
  if (!currentEmpleado) {
    errBox.textContent = 'Tu usuario no está vinculado a un colaborador';
    return;
  }

  // Si la incidencia es para HOY, validar que no se haya pasado la hora del turno + 30 min
  if (fecha === hoy) {
    try {
      const turnoHoy = await api(
        `roster_turnos?empleado_id=eq.${currentEmpleado.id}&dia=eq.${hoy}` +
        `&select=hora_entrada,es_off,es_flex&limit=1`
      );
      if (turnoHoy && turnoHoy.length && turnoHoy[0].hora_entrada
          && !turnoHoy[0].es_off && !turnoHoy[0].es_flex) {
        const ahora = new Date();
        const [h, m] = turnoHoy[0].hora_entrada.split(':').map(Number);
        const limite = new Date(ahora);
        limite.setHours(h, m + 30, 0, 0);
        if (ahora > limite) {
          errBox.textContent = 'Ya pasó la hora de tu turno + 30 min, no se puede reportar';
          return;
        }
      }
    } catch (e) {
      console.warn('Error validando turno hoy:', e);
    }
  }

  try {
    await api('incidencias', {
      method: 'POST',
      body: JSON.stringify({
        empleado_id: currentEmpleado.id,
        fecha,
        tipo,
        descripcion: desc,
        estado: 'pendiente'
      })
    });
    closeIncidenciaModal();
    toast('✓ Incidencia enviada', 'success');
    // Refrescar la vista para mostrar el indicador
    await renderMiSemana();
  } catch (err) {
    errBox.textContent = 'Error al enviar: ' + err.message;
  }
};

// ============================================
// MI SEMANA - Ver detalle de incidencia
// ============================================
window.verIncidencia = async function(id) {
  try {
    const incs = await api(`incidencias?id=eq.${id}&select=*`);
    if (!incs || !incs.length) {
      toast('No se encontró la incidencia', 'error');
      return;
    }
    const inc = incs[0];

    const estadoLabels = {
      pendiente: { label: '⏳ Pendiente', cls: 'pendiente' },
      aprobado: { label: '✓ Aceptada', cls: 'aprobado' },
      rechazado: { label: '✗ Denegada', cls: 'rechazado' }
    };
    const est = estadoLabels[inc.estado] || estadoLabels.pendiente;

    document.getElementById('incDetTitle').textContent = TIPOS_INCIDENCIA[inc.tipo] || inc.tipo;
    document.getElementById('incDetBody').innerHTML = `
      <div class="det-line">
        <div class="det-label">Fecha</div>
        <div class="det-value">${fmtFechaCorta(inc.fecha)}</div>
      </div>
      <div class="det-line">
        <div class="det-label">Estado</div>
        <div class="det-value"><span class="det-badge ${est.cls}">${est.label}</span></div>
      </div>
      <div class="det-line">
        <div class="det-label">Descripción</div>
        <div class="det-value">${esc(inc.descripcion || '—')}</div>
      </div>
      ${inc.respuesta ? `<div class="det-line"><div class="det-label">Respuesta</div><div class="det-value">${esc(inc.respuesta)}</div></div>` : ''}
    `;
    document.getElementById('modalIncDetalle').classList.add('show');
  } catch (e) {
    toast('Error al cargar la incidencia: ' + ((e && e.message) || e), 'error');
  }
};

window.closeIncDetalleModal = function() {
  document.getElementById('modalIncDetalle').classList.remove('show');
};

// ============================================
// MI PROPINA
// ============================================
async function openMiPropina() {
  showView('vMiPropina');
  const cont = document.getElementById('propinaContenido');
  const subtitle = document.getElementById('miPropinaSubtitle');
  cont.innerHTML = '<div class="loading">Cargando propinas...</div>';
  // Necesita empleado vinculado
  if (!currentUser.empleado_id) {
    subtitle.textContent = currentUser.nombre || currentUser.usuario;
    cont.innerHTML = `
      <div class="no-empleado">
        <i class="ti ti-info-circle"></i>
        <div>
          <div class="ne-title">No tenés propinas asignadas</div>
          <div class="ne-desc">Tu usuario no está vinculado a un colaborador. Si esto es un error, contactá a Recursos Humanos.</div>
        </div>
      </div>`;
    return;
  }

  // Cargar nombre del colaborador para el subtítulo
  if (!currentEmpleado && currentUser.empleado_id) {
    try {
      const emps = await api(`empleados?id=eq.${currentUser.empleado_id}&select=*`);
      if (emps && emps.length) currentEmpleado = emps[0];
    } catch(e) { /* ignore */ }
  }
  subtitle.textContent = 'Propinas acumuladas';

  // Cargar asignaciones con datos del cierre
  let asigs = [];
  try {
    asigs = await api(
      `propinas_asignaciones?empleado_id=eq.${currentUser.empleado_id}` +
      `&select=*,cierre:cierre_id(fecha,turno,local,pagado,pagado_en)` +
      `&order=id.desc`
    ) || [];
  } catch (e) {
    cont.innerHTML = '<div class="loading" style="color:var(--c-error)">Error al cargar propinas</div>';
    return;
  }

  // No existen cierres "transversales": ese local es solo un filtro de vista
  const _tvSlug = getSlugTransversal();
  if (_tvSlug) asigs = asigs.filter(a => !a.cierre || a.cierre.local !== _tvSlug);

  const pendientes = asigs.filter(a => a.cierre && !a.cierre.pagado && a.monto > 0);

  const hoy = new Date();
  const limite = new Date(hoy.getFullYear(), hoy.getMonth() - 3, 1);
  const limiteStr = limite.toISOString().slice(0, 10);
  const pagadosRecientes = asigs.filter(a =>
    a.cierre && a.cierre.pagado && a.monto > 0 && a.cierre.fecha >= limiteStr
  );

  let html = '';

  // ===== 1. BOTÓN DE GESTIÓN (Master, Admin o editor de propinas) =====
  if (puedeGestionarPropinas()) {
    html += `
      <button class="btn-gestion" onclick="abrirGestionPropinas()">
        <i class="ti ti-settings"></i> GESTIÓN DE PROPINAS
      </button>`;
  }

  // ===== 2. BANNER PENDIENTE =====
  const totalPendiente = pendientes.reduce((s, a) => s + parseFloat(a.monto || 0), 0);
  if (pendientes.length) {
    html += `
      <div class="propina-banner">
        <div class="propina-banner-label">Total pendiente de cobro</div>
        <div class="propina-banner-monto">$${formatMonto(totalPendiente)}</div>
        <div class="propina-banner-sub">${pendientes.length} ${pendientes.length === 1 ? 'cierre pendiente' : 'cierres pendientes'}</div>
      </div>`;
  } else {
    html += `
      <div class="propina-empty">
        <div class="propina-empty-icon">💰</div>
        <div class="propina-empty-title">No tenés propinas pendientes</div>
        <div class="propina-empty-desc">Cuando se carguen propinas para vos, las vas a ver acá.</div>
      </div>`;
  }

  // ===== 3. DETALLE DE PENDIENTES POR LOCAL =====
  if (pendientes.length) {
    const porLocal = {};
    pendientes.forEach(a => {
      const loc = a.cierre.local;
      if (!porLocal[loc]) porLocal[loc] = { total: 0, dias: [] };
      porLocal[loc].total += parseFloat(a.monto || 0);
      porLocal[loc].dias.push({
        fecha: a.cierre.fecha,
        turno: a.cierre.turno,
        puntos: parseFloat(a.puntos),
        monto: parseFloat(a.monto || 0)
      });
    });
    Object.values(porLocal).forEach(l => l.dias.sort((a, b) => b.fecha.localeCompare(a.fecha)));

    const turnoIcon = { mediodia: '🌤', noche: '🌙', evento: '🎉', especial: '⭐' };
    const turnoLbl = { mediodia: 'Mediodía', noche: 'Noche', evento: 'Evento', especial: 'Especial' };

    html += `<div class="pend-section-title">Detalle de pendientes</div>`;
    Object.entries(porLocal).forEach(([loc, data]) => {
      html += `
        <div class="pend-local">
          <div class="pend-local-header">
            <div class="pend-local-name"><i class="ti ti-map-pin"></i> ${esc(LOCAL_LABELS[loc] || loc)}</div>
            <div class="pend-local-total">$${formatMonto(data.total)}</div>
          </div>
          ${data.dias.map(d => {
            const pts = d.puntos === 1 ? '1 punto' : d.puntos === 0.5 ? '½ punto' : d.puntos + ' pts';
            return `
              <div class="pend-dia">
                <div class="pend-dia-info">
                  <span class="pend-dia-fecha">${fmtFechaCorta(d.fecha)}</span>
                  <span class="pend-dia-meta">${turnoIcon[d.turno] || ''} ${turnoLbl[d.turno] || d.turno} · ${pts}</span>
                </div>
                <div class="pend-dia-monto">$${formatMonto(d.monto)}</div>
              </div>`;
          }).join('')}
        </div>`;
    });
  }

  // ===== 4. HISTÓRICO COBRADO (últimos 4 meses) =====
  const MESES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const buckets = [];
  for (let i = 0; i < 4; i++) {
    const d = new Date(hoy.getFullYear(), hoy.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const lbl = `${MESES[d.getMonth()]} ${d.getFullYear()}`;
    buckets.push({ key, lbl, total: 0, cantidad: 0 });
  }
  pagadosRecientes.forEach(a => {
    const k = a.cierre.fecha.slice(0, 7);
    const b = buckets.find(x => x.key === k);
    if (b) { b.total += parseFloat(a.monto || 0); b.cantidad++; }
  });
  const totalCobrado = buckets.reduce((s, b) => s + b.total, 0);

  if (totalCobrado > 0 || pendientes.length) {
    html += `
      <div class="cobrado-box">
        <div class="cobrado-header">
          <div class="cobrado-title"><i class="ti ti-cash"></i> Histórico cobrado</div>
          <div class="cobrado-periodo">Últimos meses</div>
        </div>
        <div class="cobrado-grid">
          ${buckets.map((b, i) => `
            <div class="cobrado-mes${i === 0 ? ' actual' : ''}">
              <div class="cobrado-mes-label">${b.lbl}${i === 0 ? ' · Actual' : ''}</div>
              <div class="cobrado-mes-monto${b.total > 0 ? '' : ' cero'}">$${formatMonto(b.total)}</div>
              ${b.cantidad ? `<div class="cobrado-mes-cant">${b.cantidad} ${b.cantidad === 1 ? 'cierre' : 'cierres'}</div>` : ''}
            </div>
          `).join('')}
        </div>
        <div class="cobrado-total">
          <span style="color:var(--c-muted)">Total cobrado:</span>
          <strong>$${formatNumber(totalCobrado)}</strong>
        </div>
      </div>`;
  }

  cont.innerHTML = html;
}

// ============================================
// GESTIÓN DE PROPINAS
// ============================================

let PROP_CIERRES = [];
let PROP_LOCAL_SEL = null;  // local seleccionado para filtrar
let PROP_CONFIG = null;     // cache de propinas_config

// ¿Quién puede entrar al módulo?
function puedeGestionarPropinas() {
  return isMaster() || isAdmin() || currentUser.editor_propinas === true;
}

// ¿Quién puede tocar configuración y marcar como pagado?
function puedeAdminPropinas() {
  return isMaster() || isAdmin();
}

// Locales que puede operar este usuario
function localesPropinasUsuario() {
  if (isMaster() || isAdmin()) return getLocalesActivos();
  // Editor: solo sus locales asignados que estén activos
  const asignados = currentUser.locales_asignados || [];
  return asignados.filter(loc => getLocalesActivos().includes(loc));
}

async function abrirGestionPropinas() {
  if (!puedeGestionarPropinas()) {
    toast('No tenés permiso para gestionar propinas', 'error');
    return;
  }

  showView('vGestionPropinas');
  document.getElementById('propGestTabla').innerHTML = '<div class="loading">Cargando cierres...</div>';
  document.getElementById('propGestKpis').innerHTML = '';

  // Cargar config + cierres en paralelo
  try {
    const [configs, cierres] = await Promise.all([
      api('propinas_config?id=eq.1'),
      api('propinas_cierres?order=fecha.desc,id.desc')
    ]);
    PROP_CONFIG = (configs && configs[0]) ? configs[0] : null;
    PROP_CIERRES = cierres || [];
  } catch (e) {
    document.getElementById('propGestTabla').innerHTML =
      '<div class="loading" style="color:var(--c-error)">Error al cargar datos</div>';
    return;
  }

  // Pre-seleccionar el primer local real (no transversal) si no hay selección
  const localesUser = localesPropinasUsuario();
  const slugTransversal = getSlugTransversal();
  if (!PROP_LOCAL_SEL || !localesUser.includes(PROP_LOCAL_SEL)) {
    PROP_LOCAL_SEL = localesUser.find(l => l !== slugTransversal) || localesUser[0] || null;
  }

  renderPropGestHeader();
  renderPropGestLocales();
  renderPropGestKpis();
  renderPropGestTabla();
  actualizarBtnNuevoCierre();
}

function renderPropGestHeader() {
  const subtitle = document.getElementById('propGestSubtitle');
  // Agregar botón Configurar al header si tiene permiso
  const headerBlock = subtitle.parentElement.parentElement;

  // Eliminar botón previo si existe (para evitar duplicados al re-renderizar)
  const oldBtn = headerBlock.querySelector('.btn-config-propinas');
  if (oldBtn) oldBtn.remove();

  if (puedeAdminPropinas()) {
    const btn = document.createElement('button');
    btn.className = 'btn-config-propinas';
    btn.title = 'Configurar tipos de cambio';
    btn.innerHTML = '<i class="ti ti-settings"></i>';
    btn.onclick = openConfigPropinas;
    headerBlock.appendChild(btn);
  }

  const _pexp = document.getElementById('propExportWrap');
  if (_pexp) _pexp.style.display = puedeAdminPropinas() ? '' : 'none';

  subtitle.textContent = puedeAdminPropinas()
    ? 'Cierres registrados · podés editarlos y marcar como pagados'
    : 'Cierres registrados de tus locales';
}

function renderPropGestLocales() {
  const cont = document.getElementById('propGestLocales');
  const locales = localesPropinasUsuario();

  if (locales.length === 0) {
    cont.innerHTML = '<div class="bib-empty"><i class="ti ti-map-pin-off"></i><div class="bib-empty-title">No tenés locales asignados</div></div>';
    return;
  }

  if (locales.length === 1) {
    // Si solo tiene un local, no mostrar selector
    cont.innerHTML = '';
    return;
  }

  cont.innerHTML = locales.map(slug => `
    <button class="bib-chip ${PROP_LOCAL_SEL === slug ? 'active' : ''}"
            onclick="selectPropLocal('${esc(slug).replace(/'/g, "\\'")}')">
      <i class="ti ti-map-pin"></i>${esc(localLabel(slug))}
    </button>
  `).join('');
}

function selectPropLocal(slug) {
  PROP_LOCAL_SEL = slug;
  renderPropGestLocales();
  renderPropGestKpis();
  renderPropGestTabla();
  actualizarBtnNuevoCierre();
}

function cierresLocalActual() {
  if (!PROP_LOCAL_SEL) return [];
  const slugTodos = getSlugTransversal();
  if (slugTodos && PROP_LOCAL_SEL === slugTodos) {
    // "Todos los locales": agrego los cierres de todos los locales reales que el usuario puede ver
    const visibles = localesPropinasUsuario();
    return PROP_CIERRES.filter(c => c.local !== slugTodos && visibles.includes(c.local));
  }
  return PROP_CIERRES.filter(c => c.local === PROP_LOCAL_SEL);
}

// El botón "Nuevo cierre" no aplica en modo "Todos"
function actualizarBtnNuevoCierre() {
  // El botón siempre es visible; abrirNuevoCierre() valida la selección de local
  const btn = document.getElementById('propGestNuevoBtn');
  if (!btn) return;
  btn.style.display = '';
}

function renderPropGestKpis() {
  const cont = document.getElementById('propGestKpis');
  const cierres = cierresLocalActual();

  const total = cierres.length;
  const pendientes = cierres.filter(c => !c.pagado).length;
  const pagados = total - pendientes;

  const totalAcum = cierres.reduce((s, c) => s + parseFloat(c.total_neto || 0), 0);
  const aLiquidar = cierres.filter(c => !c.pagado).reduce((s, c) => s + parseFloat(c.total_neto || 0), 0);
  const yaPagado = cierres.filter(c => c.pagado).reduce((s, c) => s + parseFloat(c.total_neto || 0), 0);

  cont.innerHTML = `
    <div class="kpi-card">
      <div class="kpi-label">Cierres</div>
      <div class="kpi-value">${total}</div>
      <div class="kpi-sub">${pendientes} pendiente${pendientes !== 1 ? 's' : ''} · ${pagados} pagado${pagados !== 1 ? 's' : ''}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Total acumulado</div>
      <div class="kpi-value">$${formatNumber(totalAcum)}</div>
    </div>
    <div class="kpi-card highlight">
      <div class="kpi-label">A liquidar</div>
      <div class="kpi-value">$${formatNumber(aLiquidar)}</div>
      <div class="kpi-sub">+$${formatNumber(yaPagado)} ya pagados</div>
    </div>
  `;
}

function renderPropGestTabla() {
  const cont = document.getElementById('propGestTabla');
  const cierres = cierresLocalActual();

  if (cierres.length === 0) {
    cont.innerHTML = `
      <div class="prop-empty">
        <i class="ti ti-cash-off"></i>
        <div class="prop-empty-title">No hay cierres todavía</div>
        <div class="prop-empty-desc">${PROP_LOCAL_SEL
          ? 'Cuando se cargue el primer cierre de ' + localLabel(PROP_LOCAL_SEL) + ', aparecerá acá.'
          : 'Elegí un local para ver sus cierres.'}</div>
      </div>`;
    return;
  }

  const TURNOS_LABEL = {
    mediodia: '🍲 Mediodía',
    'mediodía': '🍲 Mediodía',
    noche: '🌙 Noche',
    evento: '🎉 Evento',
    especial: '⭐ Especial'
  };

  let html = `
    <div class="prop-tabla">
      <div class="prop-tabla-header">
        <span>Fecha</span>
        <span>Turno</span>
        <span>Local</span>
        <span>Monto</span>
        <span>Pts</span>
        <span>Estado</span>
      </div>`;

  cierres.forEach(c => {
    const fecha = c.fecha ? fmtFechaCorta(c.fecha) : '—';
    const turnoKey = (c.turno || '').toLowerCase();
    const turnoLabel = TURNOS_LABEL[turnoKey] || (c.turno || '—');
    const estadoCls = c.pagado ? 'pagado' : 'cerrado';
    const estadoTxt = c.pagado ? '✓ Pagado' : 'Cerrado';

    // Solo Admin/Master puede togglear pagado (no propaga al click de la fila)
    const estadoClickable = puedeAdminPropinas() ? `onclick="event.stopPropagation(); togglePagado(${c.id})"` : '';
    const estadoTitle = puedeAdminPropinas()
      ? (c.pagado ? 'title="Click para volver a Cerrado"' : 'title="Click para marcar como Pagado"')
      : '';

    // Master/Admin pueden editar un cierre mientras no esté pagado
    const editable = puedeAdminPropinas() && !c.pagado;
    const rowAttrs = editable ? `onclick="abrirEditarCierre(${c.id})" style="cursor:pointer" title="Tocá la fila para editar este cierre"` : '';

    html += `
      <div class="prop-tabla-row" ${rowAttrs}>
        <span class="prop-fecha">${fecha}</span>
        <span class="prop-turno">${turnoLabel}</span>
        <span class="prop-local">${esc(localLabel(c.local))}</span>
        <span class="prop-monto">$${formatNumber(Math.round((c.total_bruto || 0) * (1 - (parseFloat(c.porcentaje_admin) || 0) / 100)))}</span>
        <span>${c.total_puntos || 0}</span>
        <span class="prop-estado ${estadoCls}" ${estadoClickable} ${estadoTitle}>${estadoTxt}</span>
      </div>`;
  });

  html += '</div>';
  cont.innerHTML = html;
}

// Helper para formatear fecha corta tipo "18-may"
function fmtFechaCorta(isoDate) {
  if (!isoDate) return '—';
  const d = new Date(isoDate + 'T00:00:00');
  const dia = d.getDate();
  const mes = MESES_CORTO[d.getMonth()];
  return `${dia}-${mes}`;
}

// Toggle pagado / cerrado
async function togglePagado(cierreId) {
  if (!puedeAdminPropinas()) return;
  const c = PROP_CIERRES.find(x => x.id === cierreId);
  if (!c) return;

  if (!c.pagado) {
    // Confirmar marcar como pagado
    const ok = await showConfirm({
      title: '¿Marcar como pagado?',
      msg: `Cierre del ${fmtFechaCorta(c.fecha)} · ${c.turno}\nNeto: $${formatNumber(c.total_neto || 0)}\n\nAl marcar como pagado, los empleados dejarán de verlo en sus pendientes.`,
      type: 'success',
      okLabel: 'Sí, marcar pagado',
      cancelLabel: 'Cancelar'
    });
    if (!ok) return;
  } else {
    // Confirmar revertir a cerrado
    const ok = await showConfirm({
      title: '¿Revertir a Cerrado?',
      msg: `Cierre del ${fmtFechaCorta(c.fecha)} · ${c.turno}\n\nAl revertir, volverá a aparecer como pendiente en los empleados.`,
      type: 'warning',
      okLabel: 'Revertir',
      cancelLabel: 'Cancelar',
      danger: true
    });
    if (!ok) return;
  }

  try {
    const body = c.pagado
      ? { pagado: false, pagado_en: null, pagado_por: null, actualizado_en: new Date().toISOString() }
      : { pagado: true, pagado_en: new Date().toISOString(), pagado_por: currentUser.id, actualizado_en: new Date().toISOString() };

    await api(`propinas_cierres?id=eq.${cierreId}`, {
      method: 'PATCH',
      body: JSON.stringify(body)
    });

    // Actualizar cache local
    Object.assign(c, body);

    toast(c.pagado ? 'Marcado como pagado' : 'Vuelto a Cerrado');
    renderPropGestKpis();
    renderPropGestTabla();
  } catch (e) {
    toast('Error al actualizar: ' + ((e && e.message) || e), 'error');
  }
}

// Placeholder para nuevo cierre (Fase 2)
// ============================================
// FASE 2 — NUEVO CIERRE DE PROPINAS
// ============================================
const BILLETES_DENOM = [100, 200, 500, 1000, 2000, 10000, 20000];
let CIERRE_COLABS = [];
let CIERRE_EDITANDO = null;       // id del cierre en edición (null = nuevo)
let CIERRE_EDIT_PUNTOS = {};      // empleado_id -> puntos (pre-carga al editar)
let CIERRE_EDIT_NOTAS = {};       // empleado_id -> nota (para eventuales: nombre/evento real)
let CIERRE_LOCAL_ACTUAL = null;   // local del cierre que se está cargando/editando

function billeteVal(d) {
  const el = document.getElementById('bil_' + d);
  return el ? (parseInt(el.value, 10) || 0) : 0;
}
function parseMiles(str) {
  if (str == null || str === '') return 0;
  return parseFloat(String(str).replace(/[$\s]/g, '').replace(/\./g, '').replace(/,/g, '.')) || 0;
}
function setMoneyVal(id, n) {
  const el = document.getElementById(id);
  if (!el) return;
  const num = (n != null && n !== '') ? (parseFloat(n) || 0) : 0;
  el.value = num ? '$ ' + num.toLocaleString('es-AR', { minimumFractionDigits: 0, maximumFractionDigits: 2 }) : '';
}
function initMoneyInput(id) {
  const el = document.getElementById(id);
  if (!el || el._moneyInit) return;
  el._moneyInit = true;
  el.addEventListener('focus', function() {
    const raw = parseMiles(this.value);
    this.value = raw ? String(raw).replace('.', ',') : '';
    setTimeout(() => this.select(), 0);
  });
  el.addEventListener('blur', function() {
    const raw = parseMiles(this.value);
    this.value = raw ? '$ ' + raw.toLocaleString('es-AR', { minimumFractionDigits: 0, maximumFractionDigits: 2 }) : '';
  });
  el.addEventListener('input', function() {
    let v = this.value.replace(/[^\d,]/g, '');
    const i = v.indexOf(',');
    if (i !== -1) v = v.slice(0, i + 1) + v.slice(i + 1).replace(/,/g, '').slice(0, 2);
    this.value = v;
  });
}
function valNumCierre(id) {
  const el = document.getElementById(id);
  return el ? (parseMiles(el.value) || 0) : 0;
}

function abrirNuevoCierre() {
  if (!puedeGestionarPropinas()) { toast('No tenés permiso para cargar cierres', 'error'); return; }
  if (!PROP_LOCAL_SEL || PROP_LOCAL_SEL === getSlugTransversal()) { toast('Elegí un local para cargar el cierre', 'error'); return; }
  CIERRE_EDITANDO = null;
  CIERRE_EDIT_PUNTOS = {};
  CIERRE_EDIT_NOTAS = {};
  CIERRE_LOCAL_ACTUAL = PROP_LOCAL_SEL;
  const tit = document.getElementById('cierreModalTitulo'); if (tit) tit.textContent = 'Nuevo cierre';
  { const _be = document.getElementById('btnEliminarPropina'); if (_be) _be.style.display = 'none'; }

  document.getElementById('cierreLocal').value = localLabel(PROP_LOCAL_SEL);
  document.getElementById('cierreFecha').value = hoyStr();
  document.getElementById('cierreTurno').value = 'noche';
  ['cierreUsd','cierreEur','cierreBrl','cierreTarjeta','cierreTransf','cierreComentario'].forEach(id => {
    const el = document.getElementById(id); if (el) el.value = '';
  });
  document.getElementById('cierreError').textContent = '';
  _setCierreAdminPct(null);

  const tc = PROP_CONFIG || {};
  document.getElementById('cierreTcHint').textContent =
    'Cotización actual: USD $' + formatNumber(tc.cambio_usd || 0) +
    ' · EUR $' + formatNumber(tc.cambio_eur || 0) +
    ' · BRL $' + formatNumber(tc.cambio_brl || 0);

  document.getElementById('cierreBilletes').innerHTML = BILLETES_DENOM.map(d =>
    '<label class="billete-row"><span>$' + formatNumber(d) + '</span>' +
    '<input type="number" min="0" step="1" id="bil_' + d + '" placeholder="0" oninput="recalcCierre()"></label>'
  ).join('');

  document.getElementById('cierreColabs').innerHTML = '<div class="loading">Cargando colaboradores...</div>';
  document.getElementById('modalNuevoCierre').classList.add('show');
  cargarColabsCierre();
  recalcCierre();
}
window.abrirNuevoCierre = abrirNuevoCierre;

// "Transversal (todos)" no es un local real: es el botón de "ver todos juntos"
function getSlugTransversal() {
  const l = LOCALES_DB.find(x => /transversal/i.test(x.nombre || '') || /transversal/i.test(x.slug || ''));
  return l ? l.slug : null;
}

async function abrirEditarCierre(cierreId) {
  if (!puedeAdminPropinas()) { toast('Solo Master/Admin puede editar cierres', 'error'); return; }
  const c = (PROP_CIERRES || []).find(x => x.id === cierreId);
  if (!c) { toast('No se encontró el cierre', 'error'); return; }
  if (c.pagado) { toast('No se puede editar un cierre ya pagado', 'error'); return; }
  // Asegurar que PROP_CONFIG esté cargado (puede no estarlo si se abre desde liquidar)
  if (!PROP_CONFIG) {
    try {
      const data = await api('propinas_config?id=eq.1');
      PROP_CONFIG = (data && data[0]) ? data[0] : {};
    } catch(e) { PROP_CONFIG = {}; }
  }

  CIERRE_EDITANDO = cierreId;
  CIERRE_EDIT_PUNTOS = {};
  CIERRE_EDIT_NOTAS = {};
  CIERRE_LOCAL_ACTUAL = c.local;
  const tit = document.getElementById('cierreModalTitulo'); if (tit) tit.textContent = 'Editar cierre';
  { const _be = document.getElementById('btnEliminarPropina'); if (_be) _be.style.display = (isMaster() || isAdmin()) ? '' : 'none'; }

  document.getElementById('cierreLocal').value = localLabel(c.local);
  document.getElementById('cierreFecha').value = c.fecha || hoyStr();
  document.getElementById('cierreTurno').value = c.turno || 'noche';
  document.getElementById('cierreUsd').value = c.monto_usd || '';
  document.getElementById('cierreEur').value = c.monto_eur || '';
  document.getElementById('cierreBrl').value = c.monto_brl || '';
  setMoneyVal('cierreTarjeta', c.monto_tarjeta);
  setMoneyVal('cierreTransf', c.monto_transferencia);
  document.getElementById('cierreComentario').value = c.comentario || '';
  document.getElementById('cierreError').textContent = '';
  _setCierreAdminPct(c.porcentaje_admin);

  const tc = PROP_CONFIG || {};
  document.getElementById('cierreTcHint').textContent =
    'Cotización actual: USD $' + formatNumber(tc.cambio_usd || 0) +
    ' · EUR $' + formatNumber(tc.cambio_eur || 0) +
    ' · BRL $' + formatNumber(tc.cambio_brl || 0);

  document.getElementById('cierreBilletes').innerHTML = BILLETES_DENOM.map(d =>
    '<label class="billete-row"><span>$' + formatNumber(d) + '</span>' +
    '<input type="number" min="0" step="1" id="bil_' + d + '" value="' + (c['bil_' + d] || 0) + '" placeholder="0" oninput="recalcCierre()"></label>'
  ).join('');

  document.getElementById('cierreColabs').innerHTML = '<div class="loading">Cargando colaboradores...</div>';
  document.getElementById('modalNuevoCierre').classList.add('show');

  try {
    const asigs = await api('propinas_asignaciones?cierre_id=eq.' + cierreId + '&select=empleado_id,puntos,nota') || [];
    asigs.forEach(a => { CIERRE_EDIT_PUNTOS[a.empleado_id] = parseFloat(a.puntos) || 0; if (a.nota) CIERRE_EDIT_NOTAS[a.empleado_id] = a.nota; });
  } catch (e) { /* si falla, arrancan en 0 */ }

  await cargarColabsCierre(c.local);
  recalcCierre();
}
window.abrirEditarCierre = abrirEditarCierre;

let CIERRE_MULTI = [];  // candidatos multilocales para sumar al reparto de propinas
function colabDesdeEmp(e, loc) {
  const ap = e.apellido || '';
  const pila = e.nombre_p || e.nombre || '';
  const nombre = (ap && pila) ? (ap + ', ' + pila) : (ap || pila || ('Empleado #' + e.id));
  const pts = CIERRE_EDITANDO ? (CIERRE_EDIT_PUNTOS[e.id] != null ? CIERRE_EDIT_PUNTOS[e.id] : 0) : 0;
  const nota = (CIERRE_EDIT_NOTAS[e.id] != null) ? CIERRE_EDIT_NOTAS[e.id] : '';
  return { id: e.id, nombre: nombre, multi: !!e.es_multilocal && e.local !== loc, puntos: pts, eventual: !!e.eventual, nota: nota };
}
async function cargarColabsCierre(localSlug) {
  const loc = localSlug || PROP_LOCAL_SEL;
  const cont = document.getElementById('cierreColabs');
  try {
    // Solo la gente del local (los multilocales se agregan a mano con el buscador de abajo)
    const filtro = 'empleados?activo=eq.true&sin_propina=neq.true&local=eq.' + encodeURIComponent(loc) +
      '&select=id,nombre,apellido,nombre_p,local,es_multilocal,eventual&order=apellido.asc';
    const emps = await api(filtro) || [];
    CIERRE_COLABS = emps.map(function(e){ return colabDesdeEmp(e, loc); });

    // Al editar un cierre viejo: reagregar personas (multilocales u otras) que ya tenian puntos y no son del local
    if (CIERRE_EDITANDO) {
      const yaIds = CIERRE_COLABS.map(function(c){ return c.id; });
      const faltan = Object.keys(CIERRE_EDIT_PUNTOS).map(Number).filter(function(id){ return yaIds.indexOf(id) === -1; });
      if (faltan.length) {
        const extra = await api('empleados?id=in.(' + faltan.join(',') + ')&select=id,nombre,apellido,nombre_p,local,es_multilocal,eventual') || [];
        extra.forEach(function(e){ CIERRE_COLABS.push(colabDesdeEmp(e, loc)); });
      }
    }

    // Candidatos multilocales para el boton "+ Agregar persona multilocal"
    try {
      const multi = await api('empleados?activo=eq.true&sin_propina=neq.true&es_multilocal=eq.true&select=id,nombre,apellido,nombre_p,local,es_multilocal,eventual&order=apellido.asc') || [];
      CIERRE_MULTI = multi.map(function(e){ return colabDesdeEmp(e, loc); });
    } catch (e2) { CIERRE_MULTI = []; }
    renderColabsCierre();
    recalcCierre();
  } catch (e) {
    cont.innerHTML = '<div class="loading" style="color:var(--c-error)">Error al cargar colaboradores</div>';
  }
}

function renderColabsCierre() {
  const cont = document.getElementById('cierreColabs');
  let html = '';
  if (!CIERRE_COLABS.length) {
    html += '<div class="cierre-hint">No hay personas activas en este local. Podés agregar una persona multilocal abajo.</div>';
  } else {
    html += CIERRE_COLABS.map(function(c, idx) {
      const opts = [['0','0'], ['0.5','½'], ['1','1']];
      const seg = opts.map(function(o) {
        return '<button type="button" class="puntos-btn' + (String(c.puntos) === o[0] ? ' active' : '') +
          '" onclick="setPuntoColab(' + idx + ',' + o[0] + ')">' + o[1] + '</button>';
      }).join('');
      const notaInput = c.eventual
        ? '<input type="text" class="colab-nota-input" style="width:100%;margin-top:4px;font-size:12px;padding:4px 8px;border-radius:6px;border:1px solid var(--c-cream-border);background:transparent;color:var(--c-cream)" placeholder="Nombre / evento (ej: Evento 2/9)" value="' + esc(c.nota || '') + '" oninput="setNotaColab(' + idx + ', this.value)">'
        : '';
      return '<div class="colab-row" style="' + (c.eventual ? 'flex-wrap:wrap' : '') + '">' +
        '<span class="colab-nombre">' + esc(c.nombre) + (c.eventual ? ' <span class="colab-multi" style="background:#C87A2C">eventual</span>' : '') + (c.multi ? ' <span class="colab-multi">multi</span>' : '') + '</span>' +
        '<div class="puntos-seg">' + seg + '</div>' +
        notaInput +
        '</div>';
    }).join('');
  }
  // Buscador para sumar una persona multilocal que no es de este local
  const yaIds = CIERRE_COLABS.map(function(c){ return c.id; });
  const disponibles = CIERRE_MULTI.filter(function(m){ return yaIds.indexOf(m.id) === -1; });
  if (disponibles.length) {
    html += '<div class="colab-add-wrap ped-ins-wrap">' +
      '<input type="text" class="ped-ins-search" id="colabAddSearch" placeholder="+ Agregar persona multilocal..." autocomplete="off" ' +
        'onfocus="filtrarMultiColab(this)" oninput="filtrarMultiColab(this)" onblur="ocultarMultiColab(this)">' +
      '<div class="ped-ins-opts" id="colabAddOpts" style="display:none"></div>' +
    '</div>';
  }
  cont.innerHTML = html;
}
window.filtrarMultiColab = function(input) {
  const opts = document.getElementById('colabAddOpts');
  if (!opts) return;
  const yaIds = CIERRE_COLABS.map(function(c){ return c.id; });
  const q = (input.value || '').toLowerCase().trim();
  let lista = CIERRE_MULTI.filter(function(m){ return yaIds.indexOf(m.id) === -1; });
  if (q) lista = lista.filter(function(m){ return m.nombre.toLowerCase().indexOf(q) !== -1; });
  lista = lista.slice(0, 40);
  if (!lista.length) {
    opts.innerHTML = '<div class="ped-ins-no-result">Sin resultados</div>';
  } else {
    opts.innerHTML = lista.map(function(m){
      return '<div class="ped-ins-opt" data-id="' + m.id + '" onclick="agregarMultiColab(' + m.id + ')">' + esc(m.nombre) + ' <span class="colab-multi">multi</span></div>';
    }).join('');
  }
  opts.style.display = 'block';
};
window.ocultarMultiColab = function(input) {
  const opts = document.getElementById('colabAddOpts');
  setTimeout(function(){ if (opts) opts.style.display = 'none'; }, 400);
};
window.agregarMultiColab = function(id) {
  const m = CIERRE_MULTI.find(function(x){ return x.id === id; });
  if (!m) return;
  if (CIERRE_COLABS.some(function(c){ return c.id === id; })) return;
  CIERRE_COLABS.push({ id: m.id, nombre: m.nombre, multi: true, puntos: 0 });
  renderColabsCierre();
  recalcCierre();
};

window.setPuntoColab = function(idx, val) {
  if (CIERRE_COLABS[idx]) CIERRE_COLABS[idx].puntos = val;
  renderColabsCierre();
  recalcCierre();
};
window.setNotaColab = function(idx, val) {
  if (CIERRE_COLABS[idx]) CIERRE_COLABS[idx].nota = val; // sin re-render: no perder el foco del input
};

function resumenRow(k, v, hi) {
  return '<div class="cierre-res-row' + (hi ? ' hi' : '') + '"><span>' + k + '</span><strong>' + v + '</strong></div>';
}

function _cierrePctActual() {
  const el = document.getElementById('cierreAdminPct');
  const v = el ? parseFloat(el.value) : NaN;
  if (isFinite(v) && v >= 0) return v;
  return parseFloat((PROP_CONFIG || {}).porcentaje_admin) || 0;
}
function _setCierreAdminPct(val) {
  const el = document.getElementById('cierreAdminPct');
  const hint = document.getElementById('cierreAdminPctHint');
  const puede = isMaster() || isAdmin();
  const def = parseFloat((PROP_CONFIG || {}).porcentaje_admin) || 0;
  if (el) {
    const n = parseFloat(val);
    el.value = (isFinite(n) && n >= 0) ? n : def;
    el.disabled = !puede;
  }
  if (hint) {
    hint.textContent = puede
      ? ('Default ' + def + '%. Cambialo solo en casos puntuales (ej. eventos al 15%).')
      : 'Solo un Admin puede modificar la retenci\u00f3n; queda en el valor por defecto.';
  }
}
function recalcCierre() {
  const tc = PROP_CONFIG || {};
  let cash = 0;
  BILLETES_DENOM.forEach(d => { cash += d * billeteVal(d); });
  const extranjera = valNumCierre('cierreUsd') * (parseFloat(tc.cambio_usd) || 0) +
                     valNumCierre('cierreEur') * (parseFloat(tc.cambio_eur) || 0) +
                     valNumCierre('cierreBrl') * (parseFloat(tc.cambio_brl) || 0);
  const electronico = valNumCierre('cierreTarjeta') + valNumCierre('cierreTransf');
  const total = cash + extranjera + electronico;
  // Subtotales por medio de pago (Silvina)
  const _setSub = function(id, v){ const e = document.getElementById(id); if (e) { const b = e.querySelector('b'); if (b) b.textContent = '$' + formatNumber(Math.round(v)); } };
  _setSub('subEfectivo', cash); _setSub('subExtranjera', extranjera); _setSub('subElectronico', electronico);
  const puntos = CIERRE_COLABS.reduce((s, c) => s + (parseFloat(c.puntos) || 0), 0);

  const pctPreview = _cierrePctActual();
  const adminPreview = Math.round(total * pctPreview / 100);
  const netoPreview = total - adminPreview;

  document.getElementById('cierreResumen').innerHTML =
    resumenRow('Total bruto', '$' + formatNumber(Math.round(total))) +
    (pctPreview > 0 ? resumenRow('Administración (' + pctPreview + '%)', '− $' + formatNumber(adminPreview)) : '') +
    resumenRow('Total a repartir', '$' + formatNumber(netoPreview), true) +
    resumenRow('Puntos totales', puntos + (puntos > 0 ? '' : '  ⚠️ falta asignar'));
}
window.recalcCierre = recalcCierre;

async function guardarCierre() {
  const err = document.getElementById('cierreError'); err.textContent = '';
  const tc = PROP_CONFIG || {};

  const billetes = {};
  let cash = 0;
  BILLETES_DENOM.forEach(d => { const n = billeteVal(d); billetes['bil_' + d] = n; cash += d * n; });
  const usd = valNumCierre('cierreUsd'), eur = valNumCierre('cierreEur'), brl = valNumCierre('cierreBrl');
  const tarjeta = valNumCierre('cierreTarjeta'), transf = valNumCierre('cierreTransf');
  const extranjera = usd * (parseFloat(tc.cambio_usd) || 0) + eur * (parseFloat(tc.cambio_eur) || 0) + brl * (parseFloat(tc.cambio_brl) || 0);
  const bruto = cash + extranjera + tarjeta + transf;
  const pct = _cierrePctActual();
  const montoAdmin = Math.round(bruto * pct / 100);
  const neto = bruto - montoAdmin;  // lo que se reparte entre colaboradores
  const colabs = CIERRE_COLABS.filter(c => (parseFloat(c.puntos) || 0) > 0);
  const puntos = colabs.reduce((s, c) => s + parseFloat(c.puntos), 0);

  if (bruto <= 0) { err.textContent = 'Cargá al menos un monto (efectivo, moneda extranjera o electrónico).'; return; }
  if (puntos <= 0) { err.textContent = 'Asigná puntos a al menos un colaborador.'; return; }

  const btn = document.getElementById('btnGuardarCierre');
  btn.disabled = true; btn.textContent = 'Guardando...';
  const ahora = new Date().toISOString();

  const cierre = Object.assign({
    local: CIERRE_LOCAL_ACTUAL,
    fecha: document.getElementById('cierreFecha').value || hoyStr(),
    turno: document.getElementById('cierreTurno').value,
    monto_usd: usd, monto_eur: eur, monto_brl: brl,
    tc_usd: parseFloat(tc.cambio_usd) || 0, tc_eur: parseFloat(tc.cambio_eur) || 0, tc_brl: parseFloat(tc.cambio_brl) || 0,
    monto_tarjeta: tarjeta, monto_transferencia: transf,
    porcentaje_admin: pct,
    total_bruto: Math.round(bruto), total_neto: Math.round(neto), total_puntos: puntos,
    comentario: (document.getElementById('cierreComentario').value || '').trim() || null,
    actualizado_en: ahora
  }, billetes);
  if (!CIERRE_EDITANDO) {
    cierre.pagado = false;
    cierre.creado_por = currentUser.id;
    cierre.creado_en = ahora;
  }

  try {
    let cierreId;
    if (CIERRE_EDITANDO) {
      await api('propinas_cierres?id=eq.' + CIERRE_EDITANDO, { method: 'PATCH', body: JSON.stringify(cierre) });
      cierreId = CIERRE_EDITANDO;
      // Reemplazo las asignaciones: borro las viejas y cargo las nuevas
      await api('propinas_asignaciones?cierre_id=eq.' + cierreId, { method: 'DELETE' });
    } else {
      const dup = await api('propinas_cierres?local=eq.' + encodeURIComponent(cierre.local) + '&fecha=eq.' + cierre.fecha + '&turno=eq.' + encodeURIComponent(cierre.turno) + '&select=id') || [];
      if (dup.length) {
        err.textContent = 'Ya existe un cierre de propinas para ese local, fecha y turno. Edit\u00e1 el que ya est\u00e1 cargado en vez de crear uno nuevo.';
        return;
      }
      const res = await api('propinas_cierres', { method: 'POST', body: JSON.stringify(cierre) });
      const nuevo = Array.isArray(res) ? res[0] : res;
      cierreId = nuevo.id;
    }

    const asigs = colabs.map(c => ({
      cierre_id: cierreId,
      empleado_id: c.id,
      puntos: c.puntos,
      monto: Math.round((neto * c.puntos / puntos) * 100) / 100,
      nota: (c.nota && String(c.nota).trim()) ? String(c.nota).trim() : null
    }));
    if (asigs.length) {
      await api('propinas_asignaciones', { method: 'POST', body: JSON.stringify(asigs) });
    }

    closeNuevoCierre();
    toast(CIERRE_EDITANDO ? '✓ Cierre actualizado' : ('✓ Cierre guardado y repartido entre ' + colabs.length + ' colaboradores'), 'success');
    PROP_CIERRES = await api('propinas_cierres?order=fecha.desc,id.desc') || [];
    renderPropGestKpis();
    renderPropGestTabla();
  } catch (e) {
    const msg = (e && e.message) || String(e);
    if (msg.indexOf('23505') !== -1 || /duplicate key/i.test(msg)) {
      err.textContent = 'Ya existe un cierre de propinas para ese local, fecha y turno. Edit\u00e1 el existente.';
    } else {
      err.textContent = 'Error al guardar el cierre: ' + msg;
    }
  } finally {
    btn.disabled = false; btn.textContent = 'Guardar cierre';
  }
}
window.guardarCierre = guardarCierre;
window.eliminarCierrePropina = async function() {
  if (!isMaster() && !isAdmin()) return;
  if (!CIERRE_EDITANDO) return;
  const cc = (PROP_CIERRES || []).find(function(x){ return x.id === CIERRE_EDITANDO; });
  const aviso = (cc && cc.pagado) ? ' OJO: este cierre ya figura como PAGADO.' : '';
  const ok = await showConfirm({ title: 'Eliminar cierre de propina', msg: 'Vas a eliminar este cierre de propina y su reparto entre los colaboradores. Esto no se puede deshacer.' + aviso, danger: true, okLabel: 'Eliminar', cancelLabel: 'Cancelar' });
  if (!ok) return;
  try {
    await api('propinas_asignaciones?cierre_id=eq.' + CIERRE_EDITANDO, { method: 'DELETE' });
    await api('propinas_cierres?id=eq.' + CIERRE_EDITANDO, { method: 'DELETE' });
    closeNuevoCierre();
    CIERRE_EDITANDO = null;
    toast('Cierre de propina eliminado', 'success');
    PROP_CIERRES = await api('propinas_cierres?order=fecha.desc,id.desc') || [];
    renderPropGestKpis();
    renderPropGestTabla();
  } catch (e) {
    toast('No se pudo eliminar: ' + ((e && e.message) || e), 'error');
  }
};
window.closeNuevoCierre = function() {
  document.getElementById('modalNuevoCierre').classList.remove('show');
};

// ============================================
// EXPORTAR LIQUIDACIÓN DE PROPINAS (Excel)
// ============================================
const TURNOS_LIQ = { mediodia: 'Mediodía', 'mediodía': 'Mediodía', noche: 'Noche', evento: 'Evento', especial: 'Especial' };

function fmtFechaDDMM(iso) {
  const m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? (m[3] + '/' + m[2] + '/' + m[1]) : (iso || '');
}

window.abrirLiquidacion = function() {
  if (!puedeGestionarPropinas()) { toast('No tenés permiso', 'error'); return; }
  const localesUser = localesPropinasUsuario();
  // Pre-cargar el período para que cubra los cierres pendientes de liquidar
  const pendientes = (PROP_CIERRES || []).filter(c => !c.pagado && c.fecha && localesUser.includes(c.local));
  let desde, hasta;
  if (pendientes.length) {
    const fechas = pendientes.map(c => c.fecha).sort();
    desde = fechas[0];
    hasta = fechas[fechas.length - 1];
  } else {
    const hoy = new Date();
    const primero = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
    desde = primero.toISOString().slice(0, 10);
    hasta = hoyStr();
  }
  document.getElementById('liqDesde').value = desde;
  document.getElementById('liqHasta').value = hasta;
  document.getElementById('liqError').textContent = '';
  document.getElementById('modalLiquidacion').classList.add('show');
};
window.closeLiquidacion = function() {
  document.getElementById('modalLiquidacion').classList.remove('show');
};

window.generarLiquidacion = async function() {
  const err = document.getElementById('liqError'); err.textContent = '';
  const desde = document.getElementById('liqDesde').value;
  const hasta = document.getElementById('liqHasta').value;
  if (!desde || !hasta) { err.textContent = 'Elegí el período (desde y hasta).'; return; }
  if (desde > hasta) { err.textContent = 'La fecha "desde" no puede ser posterior a "hasta".'; return; }

  const btn = document.getElementById('btnGenerarLiq');
  btn.disabled = true; btn.textContent = 'Generando...';

  try {
    const localesUser = localesPropinasUsuario();

    // Respetar el filtro activo en pantalla
    const slugTodos = getSlugTransversal();
    const localActivo = (PROP_LOCAL_SEL && PROP_LOCAL_SEL !== slugTodos && localesUser.includes(PROP_LOCAL_SEL))
      ? PROP_LOCAL_SEL : null;
    const localesFiltro = localActivo ? [localActivo] : localesUser;

    let cierres = await api('propinas_cierres?fecha=gte.' + desde + '&fecha=lte.' + hasta + '&order=fecha.asc') || [];
    cierres = cierres.filter(c => localesFiltro.includes(c.local));
    if (!cierres.length) {
      err.textContent = 'No hay cierres en ese período' + (localActivo ? ' para ' + localLabel(localActivo) : '') + '.';
      btn.disabled = false; btn.textContent = 'Generar Excel';
      return;
    }

    const cierreMap = {};
    cierres.forEach(c => { cierreMap[c.id] = c; });
    const ids = cierres.map(c => c.id);

    const asigs = await api('propinas_asignaciones?cierre_id=in.(' + ids.join(',') + ')&select=*') || [];
    if (!asigs.length) {
      err.textContent = 'Los cierres del período no tienen colaboradores cargados.';
      btn.disabled = false; btn.textContent = 'Generar Excel';
      return;
    }

    const empIds = Array.from(new Set(asigs.map(a => a.empleado_id)));
    const emps = await api('empleados?id=in.(' + empIds.join(',') + ')&select=id,nombre,apellido,nombre_p,alias') || [];
    const empMap = {};
    const aliasMap = {};
    emps.forEach(e => {
      const ap = e.apellido || '';
      const pila = e.nombre_p || e.nombre || '';
      empMap[e.id] = (ap && pila) ? (ap + ', ' + pila) : (ap || pila || ('Empleado #' + e.id));
      aliasMap[e.id] = e.alias || '';
    });
    const nombreEmp = id => empMap[id] || ('Empleado #' + id);

    // ---- DETALLE por cierre ----
    const detalleColabs = asigs.map(a => {
      const c = cierreMap[a.cierre_id] || {};
      return {
        'Empleado': nombreEmp(a.empleado_id) + (a.nota ? ' (' + a.nota + ')' : ''),
        'Local': localLabel(c.local) || c.local || '',
        'Fecha': fmtFechaDDMM(c.fecha),
        'Turno': TURNOS_LIQ[(c.turno || '').toLowerCase()] || c.turno || '',
        'Estado': c.pagado ? 'Pagado' : 'Pendiente',
        'Puntos': parseFloat(a.puntos) || 0,
        'Monto': parseFloat(a.monto) || 0
      };
    });
    const detalleAdmin = cierres
      .filter(c => (parseFloat(c.porcentaje_admin) || 0) > 0)
      .map(c => {
        const pctC = parseFloat(c.porcentaje_admin) || 0;
        const montoAdminC = Math.round((parseFloat(c.total_bruto) || 0) * pctC / 100);
        return {
          'Empleado': 'Administración (' + pctC + '%)',
          'Local': localLabel(c.local) || c.local || '',
          'Fecha': fmtFechaDDMM(c.fecha),
          'Turno': TURNOS_LIQ[(c.turno || '').toLowerCase()] || c.turno || '',
          'Estado': c.pagado ? 'Pagado' : 'Pendiente',
          'Puntos': '-',
          'Monto': montoAdminC
        };
      });
    const detalle = [...detalleColabs, ...detalleAdmin].sort((x, y) =>
      x.Fecha.localeCompare(y.Fecha) ||
      x.Local.localeCompare(y.Local, 'es') ||
      x.Empleado.localeCompare(y.Empleado, 'es')
    );

    // ---- RESUMEN POR EMPLEADO ----
    const grupos = {};
    asigs.forEach(a => {
      const c = cierreMap[a.cierre_id] || {};
      const id = a.empleado_id;
      if (!grupos[id]) grupos[id] = { empId: id, cierres: 0, puntos: 0, pendiente: 0, pagado: 0, locales: {} };
      const g = grupos[id];
      g.cierres += 1;
      g.puntos += parseFloat(a.puntos) || 0;
      const m = parseFloat(a.monto) || 0;
      if (c.pagado) g.pagado += m; else g.pendiente += m;
      const locLbl = localLabel(c.local) || c.local || '';
      if (locLbl) g.locales[locLbl] = true;
    });
    const resumenColabs = Object.keys(grupos).map(id => {
      const g = grupos[id];
      return {
        'Empleado': nombreEmp(g.empId),
        'Locales': Object.keys(g.locales).sort((a, b) => a.localeCompare(b, 'es')).join(', '),
        'Cierres': g.cierres,
        'Puntos': g.puntos,
        'Pendiente': Math.round(g.pendiente * 100) / 100,
        'Pagado': Math.round(g.pagado * 100) / 100,
        'Total': Math.round((g.pendiente + g.pagado) * 100) / 100,
        'Alias': aliasMap[g.empId] || ''
      };
    }).sort((x, y) => x.Empleado.localeCompare(y.Empleado, 'es'));

    const gruposAdmin = {};
    cierres.forEach(c => {
      const pctC = parseFloat(c.porcentaje_admin) || 0;
      if (!pctC) return;
      const loc = localLabel(c.local) || c.local || '';
      if (!gruposAdmin[loc]) gruposAdmin[loc] = { pendiente: 0, pagado: 0, cierres: 0, pct: pctC };
      const montoAdminC = Math.round((parseFloat(c.total_bruto) || 0) * pctC / 100);
      gruposAdmin[loc].cierres += 1;
      if (c.pagado) gruposAdmin[loc].pagado += montoAdminC;
      else gruposAdmin[loc].pendiente += montoAdminC;
    });
    const resumenAdmin = Object.keys(gruposAdmin).sort().map(loc => {
      const g = gruposAdmin[loc];
      return {
        'Empleado': 'Administración (' + g.pct + '%)',
        'Locales': loc,
        'Cierres': g.cierres,
        'Puntos': '-',
        'Pendiente': Math.round(g.pendiente * 100) / 100,
        'Pagado': Math.round(g.pagado * 100) / 100,
        'Total': Math.round((g.pendiente + g.pagado) * 100) / 100,
        'Alias': ''
      };
    });
    const resumenEmp = [...resumenColabs, ...resumenAdmin];

    // ---- RESUMEN POR LOCAL ----
    const gruposLocal = {};
    cierres.forEach(c => {
      const loc = localLabel(c.local) || c.local || '';
      if (!gruposLocal[loc]) gruposLocal[loc] = { cierres: 0, empleados: new Set(), puntos: 0, pendiente: 0, pagado: 0 };
      gruposLocal[loc].cierres += 1;
    });
    asigs.forEach(a => {
      const c = cierreMap[a.cierre_id] || {};
      const loc = localLabel(c.local) || c.local || '';
      if (!gruposLocal[loc]) return;
      gruposLocal[loc].empleados.add(a.empleado_id);
      gruposLocal[loc].puntos += parseFloat(a.puntos) || 0;
      const m = parseFloat(a.monto) || 0;
      if (c.pagado) gruposLocal[loc].pagado += m; else gruposLocal[loc].pendiente += m;
    });
    cierres.forEach(c => {
      const pctC = parseFloat(c.porcentaje_admin) || 0;
      if (!pctC) return;
      const loc = localLabel(c.local) || c.local || '';
      if (!gruposLocal[loc]) return;
      const montoAdminC = Math.round((parseFloat(c.total_bruto) || 0) * pctC / 100);
      if (c.pagado) gruposLocal[loc].pagado += montoAdminC; else gruposLocal[loc].pendiente += montoAdminC;
    });
    const resumenLocal = Object.keys(gruposLocal).sort((a, b) => a.localeCompare(b, 'es')).map(loc => {
      const g = gruposLocal[loc];
      return {
        'Local': loc,
        'Cierres': g.cierres,
        'Empleados': g.empleados.size,
        'Puntos distribuidos': Math.round(g.puntos * 10) / 10,
        'Pendiente': Math.round(g.pendiente * 100) / 100,
        'Pagado': Math.round(g.pagado * 100) / 100,
        'Total': Math.round(g.pendiente + g.pagado)
      };
    });

    // Nombre con sufijo de local si hay filtro activo
    const sufLocal = localActivo ? '_' + (localLabel(localActivo) || localActivo).replace(/[\s\/\\]/g, '') : '';
    const nombreArchivo = 'Liquidacion_propinas_AZUCA_' + desde + '_a_' + hasta + sufLocal + '.xlsx';

    exportarAExcel(nombreArchivo, [
      { nombre: 'Resumen por empleado', filas: resumenEmp  },
      { nombre: 'Resumen por local',    filas: resumenLocal },
      { nombre: 'Detalle por cierre',   filas: detalle      }
    ]);
    closeLiquidacion();
    toast('\u2713 Liquidación generada (' + cierres.length + ' cierres)', 'success');
  } catch (e) {
    err.textContent = 'Error al generar la liquidación. Reintentá.';
  } finally {
    btn.disabled = false; btn.textContent = 'Generar Excel';
  }
};

// ============================================
// MÓDULO RECETAS — SUB-ELABORACIONES (tipo = elaboracion)
// ============================================
let RECETAS_DB = [];            // sub-elaboraciones activas
let RECETAS_COSTO = {};         // receta_id -> costo_mp (de la vista)
let RECETAS_INSUMOS_VAL = [];   // insumos validados (para el picker)
let RECETA_FILTRO_LOCAL = '';
let RECETA_EDITANDO = null;
let RECETA_COMP_EDIT = [];      // componentes en edición
let RECETA_COMP_EDIT_IDX = null;
let RECETA_NAV_STACK = [];
let RECETA_EDIT_SNAPSHOT = ''; // índice del componente que se está editando (null = alta nueva)
const UNIDADES_RECETA = ['kg', 'g', 'l', 'ml', 'unidad', 'porción'];
let RECETA_TIPO = 'elaboracion';     // sección activa: 'elaboracion' | 'plato'
let RECETAS_VIEW = {};               // receta_id -> fila de v_costeo_recetas
let RECETAS_ELAB_PICKER = [];        // sub-elaboraciones disponibles como componente
const FOOD_COST_SALUDABLE = 35;      // % de food cost saludable (badge verde)
let RECETA_COMP_VIEJOS = [];         // ids de componentes existentes (para borrar al editar)
let COSTEO_INSUMOS = {};             // id -> {costo, cant_pres, unidad}
let COSTEO_RECETAS = {};             // id -> {rendimiento, unidad_rendimiento, tipo, precio_venta}
let COSTEO_COMPS = {};               // receta_id -> [componentes]
let RECETAS_COSTO_CALC = {};         // id -> costo total calculado correctamente
let COSTEO_PASOS = {};               // menu_id -> [pasos]
let RECETAS_PLATOS_PICKER = [];      // platos disponibles como paso de menú
let MENU_PASOS_EDIT = [];            // pasos en edición
let MENU_PASOS_VIEJOS = [];          // ids de pasos existentes (para borrar al editar)
let COSTEO_CARGADO = false;          // cache: evita recargar el costeo en cada cambio de pestaña

function puedeGestionarRecetas() {
  return isMaster() || isAdmin() || (currentUser && currentUser.editor_recetas === true);
}

// Cantidad con decimales (no redondea como formatNumber, que es para pesos)
function fmtCant(n) {
  return (parseFloat(n) || 0).toLocaleString('es-AR', { maximumFractionDigits: 3 });
}

// ============================================
// MÓDULO MIS DATOS (el empleado edita su propia ficha)
// ============================================
function openMisDatos() {
  showView('vMisDatos');
  cargarMisDatos();
}
window.openMisDatos = openMisDatos;

function opcionesTalle(valores, sel) {
  return '<option value="">—</option>' + valores.map(v =>
    '<option value="' + v + '"' + (String(v) === String(sel || '') ? ' selected' : '') + '>' + v + '</option>').join('');
}

async function cargarMisDatos() {
  const form = document.getElementById('misDatosForm');
  const noFicha = document.getElementById('misDatosNoFicha');
  if (!currentUser || !currentUser.empleado_id) {
    if (form) form.style.display = 'none';
    if (noFicha) noFicha.style.display = '';
    return;
  }
  if (noFicha) noFicha.style.display = 'none';
  if (form) form.style.display = '';
  try {
    const emps = await api('empleados?id=eq.' + currentUser.empleado_id + '&select=*');
    if (emps && emps.length) currentEmpleado = emps[0];
  } catch (e) {}
  const e = currentEmpleado || {};
  document.getElementById('miNombre').value = e.nombre_p || e.nombre || '';
  document.getElementById('miApellido').value = e.apellido || '';
  document.getElementById('miDocumento').value = e.documento || '';
  document.getElementById('miFechaNac').value = e.fecha_nac || '';
  document.getElementById('miTelefono').value = e.telefono || '';
  document.getElementById('miEmail').value = e.email || '';
  document.getElementById('miAlias').value = e.alias || '';
  const pantalones = []; for (let i = 36; i <= 56; i += 2) pantalones.push(i);
  const calzados = []; for (let i = 35; i <= 46; i++) calzados.push(i);
  document.getElementById('miTalleRemera').innerHTML = opcionesTalle(['XS','S','M','L','XL','XXL','XXXL'], e.talle_remera);
  document.getElementById('miTallePantalon').innerHTML = opcionesTalle(pantalones, e.talle_pantalon);
  document.getElementById('miTalleCalzado').innerHTML = opcionesTalle(calzados, e.talle_calzado);
  document.getElementById('misDatosError').textContent = '';
  document.getElementById('misDatosOk').textContent = '';
}

window.guardarMisDatos = async function() {
  if (!currentUser || !currentUser.empleado_id) return;
  const err = document.getElementById('misDatosError'); err.textContent = '';
  const ok = document.getElementById('misDatosOk'); ok.textContent = '';
  const nombre = document.getElementById('miNombre').value.trim();
  if (!nombre) { err.textContent = 'El nombre no puede quedar vacío.'; return; }
  const email = document.getElementById('miEmail').value.trim();
  if (email && !/^\S+@\S+\.\S+$/.test(email)) { err.textContent = 'Revisá el email, no parece válido.'; return; }
  const datos = {
    nombre: nombre,
    nombre_p: nombre,
    apellido: document.getElementById('miApellido').value.trim() || null,
    documento: document.getElementById('miDocumento').value.trim() || null,
    fecha_nac: document.getElementById('miFechaNac').value || null,
    telefono: document.getElementById('miTelefono').value.trim() || null,
    email: email || null,
    alias: document.getElementById('miAlias').value.trim() || null,
    talle_remera: document.getElementById('miTalleRemera').value || null,
    talle_pantalon: document.getElementById('miTallePantalon').value || null,
    talle_calzado: document.getElementById('miTalleCalzado').value || null
  };
  const btn = document.getElementById('btnGuardarMisDatos');
  btn.disabled = true; btn.textContent = 'Guardando...';
  try {
    await api('empleados?id=eq.' + currentUser.empleado_id, { method: 'PATCH', body: JSON.stringify(datos) });
    if (!currentEmpleado) currentEmpleado = {};
    Object.assign(currentEmpleado, datos);
    ok.textContent = '✓ Tus datos se guardaron correctamente.';
    toast('✓ Datos guardados', 'success');
  } catch (e) {
    err.textContent = 'Error al guardar: ' + (e && e.message ? e.message.slice(0, 150) : e);
  } finally {
    btn.disabled = false; btn.textContent = 'Guardar';
  }
};

function openMisRecetas() {
  showView('vMisRecetas');
  RECETA_TIPO = 'elaboracion';
  COSTEO_CARGADO = false;
  actualizarTabsReceta();
  RECETA_FILTRO_LOCAL = '';
  const s = document.getElementById('recetaSearch'); if (s) s.value = '';
  const fl = document.getElementById('recetaFiltroLocal'); if (fl) fl.value = '';
  const btn = document.getElementById('recetaNuevoBtn');
  if (btn) btn.style.display = puedeGestionarRecetas() ? '' : 'none';
  cargarRecetas();
}
window.openMisRecetas = openMisRecetas;

function actualizarTabsReceta() {
  const te = document.getElementById('tabElaboracion');
  const tp = document.getElementById('tabPlato');
  const tm = document.getElementById('tabMenu');
  if (te) te.classList.toggle('active', RECETA_TIPO === 'elaboracion');
  if (tp) tp.classList.toggle('active', RECETA_TIPO === 'plato');
  if (tm) tm.classList.toggle('active', RECETA_TIPO === 'menu');
  const s = document.getElementById('recetaSearch');
  if (s) s.placeholder = RECETA_TIPO === 'menu' ? 'Buscar menú...' : (RECETA_TIPO === 'plato' ? 'Buscar plato...' : 'Buscar sub-elaboración...');
}

window.cambiarSeccionReceta = function(tipo) {
  RECETA_TIPO = tipo;
  actualizarTabsReceta();
  const s = document.getElementById('recetaSearch'); if (s) s.value = '';
  cargarRecetas();
};

function unitCostInsumoCosteo(ins) {
  return (parseFloat(ins.costo) || 0) / (parseFloat(ins.cant_pres) || 1);
}

// Costo total de una receta, recorriendo insumos y sub-elaboraciones (recursivo, con memo y guarda de ciclos)
function computeCostoReceta(id, cache, stack) {
  if (cache[id] != null) return cache[id];
  if (stack[id]) return 0;               // evita bucles infinitos
  stack[id] = true;
  let total = 0;
  const rec = COSTEO_RECETAS[id];
  if (rec && rec.tipo === 'menu') {
    const pasos = COSTEO_PASOS[id] || [];
    for (let k = 0; k < pasos.length; k++) {
      if (pasos[k].opcional) continue;
      total += computeCostoReceta(pasos[k].receta_id, cache, stack);
    }
  } else {
    const comps = COSTEO_COMPS[id] || [];
    for (let k = 0; k < comps.length; k++) {
      const c = comps[k];
      const cant = parseFloat(c.cantidad) || 0;
      if (c.tipo_componente === 'ingrediente') {
        const ins = COSTEO_INSUMOS[c.ingrediente_id];
        if (!ins) continue;
        const conv = convertirCantidad(cant, c.unidad, ins.unidad);
        if (conv != null) total += conv * unitCostInsumoCosteo(ins);
      } else {
        const sub = COSTEO_RECETAS[c.sub_receta_id];
        if (!sub) continue;
        const subTotal = computeCostoReceta(c.sub_receta_id, cache, stack);
        const rend = parseFloat(sub.rendimiento) || 0;
        const ucSub = rend > 0 ? subTotal / rend : 0;
        const conv = convertirCantidad(cant, c.unidad, sub.unidad_rendimiento);
        if (conv != null) total += conv * ucSub;
      }
    }
  }
  delete stack[id];
  cache[id] = total;
  return total;
}

// Carga todo el árbol de recetas/insumos y precalcula el costo de cada receta
async function cargarDatosCosteo() {
  if (COSTEO_CARGADO) return;
  const recs = await apiAll('recetas?select=id,tipo,rendimiento,unidad_rendimiento,precio_venta&order=id') || [];
  const comps = await apiAll('receta_componentes?select=receta_id,tipo_componente,ingrediente_id,sub_receta_id,cantidad,unidad&order=id') || [];
  const inss = await apiAll('ingredientes?activo=eq.true&select=id,costo,cantidad_por_presentacion,unidad,maestro_articulo_id&order=id') || [];
  // El Maestro manda el costo. Para recetas se usa la PRESENTACIÓN PRINCIPAL del insumo (Modelo A):
  // aunque el ingrediente esté enlazado a una presentación, el costo se toma de la principal de ese nombre.
  let maCost = {}, maPrincipalByName = {};
  try {
    const mas = await apiAll('maestro_articulos?select=id,nombre,costo_unidad_base,unidad_base,es_principal,activo') || [];
    const _nk = function(s){ return (s || '').toString().trim().toLowerCase().replace(/\s+/g, ' '); };
    mas.forEach(function(m){ maCost[m.id] = m; });
    mas.forEach(function(m){ if (m.activo && m.es_principal) maPrincipalByName[_nk(m.nombre)] = m; });
    // Resolver: para un maestro dado, devolver la presentación principal de su mismo nombre (o él mismo).
    maCost._principalDe = function(id){ const m = maCost[id]; if (!m) return null; return maPrincipalByName[_nk(m.nombre)] || m; };
  } catch (e) { maCost = {}; }
  const pasos = await apiAll('menu_pasos?select=menu_id,receta_id,orden,opcional&order=menu_id,orden') || [];
  COSTEO_PASOS = {};
  pasos.forEach(p => { (COSTEO_PASOS[p.menu_id] = COSTEO_PASOS[p.menu_id] || []).push(p); });
  COSTEO_RECETAS = {};
  recs.forEach(r => { COSTEO_RECETAS[r.id] = r; });
  COSTEO_COMPS = {};
  comps.forEach(c => { (COSTEO_COMPS[c.receta_id] = COSTEO_COMPS[c.receta_id] || []).push(c); });
  COSTEO_INSUMOS = {};
  inss.forEach(i => {
    const mLink = i.maestro_articulo_id != null ? maCost[i.maestro_articulo_id] : null;
    const m = (mLink && maCost._principalDe) ? maCost._principalDe(i.maestro_articulo_id) : mLink;
    if (m && m.costo_unidad_base != null) {
      // Costo tomado del Maestro de Artículos (por unidad base). cant_pres=1 porque ya es costo por unidad.
      COSTEO_INSUMOS[i.id] = { costo: m.costo_unidad_base, cant_pres: 1, unidad: m.unidad_base || i.unidad };
    } else {
      // Respaldo: ingrediente sin enlace o Maestro sin costo cargado → usa el costo propio del ingrediente.
      COSTEO_INSUMOS[i.id] = { costo: i.costo, cant_pres: i.cantidad_por_presentacion, unidad: i.unidad };
    }
  });
  RECETAS_COSTO_CALC = {};
  const cache = {};
  Object.keys(COSTEO_RECETAS).forEach(id => {
    try {
      RECETAS_COSTO_CALC[id] = computeCostoReceta(parseInt(id, 10), cache, {});
    } catch (e) {
      RECETAS_COSTO_CALC[id] = 0;
    }
  });
  COSTEO_CARGADO = true;
}

async function cargarRecetas() {
  const lista = document.getElementById('recetasLista');
  const etiqueta = RECETA_TIPO === 'menu' ? 'menús' : (RECETA_TIPO === 'plato' ? 'platos' : 'sub-elaboraciones');
  if (lista) lista.innerHTML = '<div class="loading">Cargando ' + etiqueta + '...</div>';
  // 1) Lo esencial: la lista. Si esto falla, mostramos el motivo real.
  try {
    RECETAS_DB = await api('recetas?tipo=eq.' + RECETA_TIPO + '&activo=eq.true&select=*&order=nombre.asc') || [];
  } catch (e) {
    if (lista) lista.innerHTML = '<div class="empty-list" style="color:var(--c-error)">No se pudo cargar la lista. Revisá la conexión y volvé a entrar.<br><span style="font-size:11px;opacity:.7">' + esc(String((e && e.message) || e)) + '</span></div>';
    return;
  }
  // 2) Costeo: si falla (ej: señal mala), igual mostramos la lista (sin costos)
  try { await cargarDatosCosteo(); } catch (e) { console.warn('Costeo no disponible:', e); }
  // 3) Datos para editar: no deben bloquear la lista
  try {
    if (!RECETAS_INSUMOS_VAL.length) {
      RECETAS_INSUMOS_VAL = await apiAll('ingredientes?validado=eq.true&activo=eq.true&select=id,nombre,unidad,costo,cantidad_por_presentacion,maestro_articulo_id&order=nombre.asc') || [];
      // El Maestro manda: si el insumo está enlazado, el picker muestra el costo y la unidad del Maestro.
      try {
        const _mas = await apiAll('maestro_articulos?select=id,nombre,costo_unidad_base,unidad_base,es_principal,activo') || [];
        const _nk = function(s){ return (s || '').toString().trim().toLowerCase().replace(/\s+/g, ' '); };
        const _mc = {}, _pri = {}; _mas.forEach(function(m){ _mc[m.id] = m; if (m.activo && m.es_principal) _pri[_nk(m.nombre)] = m; });
        RECETAS_INSUMOS_VAL.forEach(function(ins){
          const link = ins.maestro_articulo_id != null ? _mc[ins.maestro_articulo_id] : null;
          const m = link ? (_pri[_nk(link.nombre)] || link) : null;
          if (m && m.costo_unidad_base != null) { ins.costo = m.costo_unidad_base; ins.cantidad_por_presentacion = 1; ins.unidad = m.unidad_base || ins.unidad; }
        });
      } catch (e) { /* respaldo: queda el costo propio del ingrediente */ }
    }
    if (!RECETAS_ELAB_PICKER.length) {
      RECETAS_ELAB_PICKER = await apiAll('recetas?tipo=eq.elaboracion&activo=eq.true&select=id,nombre,unidad_rendimiento,rendimiento&order=nombre.asc') || [];
    }
    if (!RECETAS_PLATOS_PICKER.length) {
      RECETAS_PLATOS_PICKER = await apiAll('recetas?tipo=eq.plato&activo=eq.true&select=id,nombre,local&order=nombre.asc') || [];
    }
  } catch (e) { console.warn('Datos de edición no disponibles:', e); }
  poblarFiltroLocalReceta();
  renderRecetas();
}

function poblarFiltroLocalReceta() {
  const sel = document.getElementById('recetaFiltroLocal');
  if (!sel) return;
  const locales = getLocalesActivos().filter(function(l){ return !/transversal/i.test(l); })
    .sort((a, b) => (localLabel(a) || a).localeCompare(localLabel(b) || b, 'es'));
  sel.innerHTML = '<option value="">Todos los locales</option>' +
    locales.map(l => '<option value="' + esc(l) + '">' + esc(localLabel(l)) + '</option>').join('');
  sel.value = (RECETA_FILTRO_LOCAL && locales.indexOf(RECETA_FILTRO_LOCAL) !== -1) ? RECETA_FILTRO_LOCAL : '';
  RECETA_FILTRO_LOCAL = sel.value;
}

function recetasFiltradas() {
  const q = normalizar((document.getElementById('recetaSearch') || {}).value);
  const fLocal = (document.getElementById('recetaFiltroLocal') || {}).value || '';
  return RECETAS_DB.filter(r => {
    if (fLocal) {
      // un local muestra sus recetas + las TRANSVERSAL (globales)
      if (r.local !== fLocal && !/transversal/i.test(r.local || '')) return false;
    }
    if (q && normalizar(r.nombre).indexOf(q) === -1) return false;
    return true;
  });
}

// Exporta a Excel la composición completa (explotada) de las recetas filtradas: menú → platos → sub-recetas → insumos, con cantidades y costos por línea.
window.exportarRecetasExcel = async function() {
  if (!isMaster() && !isAdmin()) { toast('Solo un Admin puede bajar este Excel', 'error'); return; }
  const btn = document.getElementById('recetaExportBtn');
  const items = recetasFiltradas();
  if (!items.length) { toast('No hay recetas para exportar con ese filtro', 'error'); return; }
  const txt = btn ? btn.innerHTML : '';
  if (btn) { btn.disabled = true; btn.innerHTML = '<i class="ti ti-loader"></i> Generando...'; }
  try {
    await ensureXLSX();
    await cargarDatosCosteo();
    const recNom = {};
    (await apiAll('recetas?select=id,nombre,tipo') || []).forEach(function(r){ recNom[r.id] = r.nombre; });
    const insNom = {};
    (await apiAll('ingredientes?select=id,nombre') || []).forEach(function(i){ insNom[i.id] = i.nombre; });
    const uc = function(ins){ return (parseFloat(ins.costo) || 0) / (parseFloat(ins.cp) || 1); };
    const filas = [];
    const ind = function(n){ return n > 0 ? '          '.slice(0, n * 4) : ''; };
    const row = function(comp, tipo, cant, unidad, costo){
      filas.push({ 'Receta / Componente': comp, 'Tipo': tipo, 'Cantidad': cant, 'Unidad': unidad, '$ Costo': costo, '$ Venta': '', 'FC %': '', 'Margen': '' });
    };
    const r2 = function(x){ return Math.round(x * 100) / 100; };
    function explotar(id, scale, nivel, stack){
      if (stack[id]) return;
      const st2 = Object.assign({}, stack); st2[id] = true;
      const rec = COSTEO_RECETAS[id];
      if (rec && rec.tipo === 'menu') {
        (COSTEO_PASOS[id] || []).forEach(function(p){
          if (p.opcional) return;
          const costoPlato = computeCostoReceta(p.receta_id, {}, {}) * scale;
          row(ind(nivel) + '▸ ' + (recNom[p.receta_id] || ('Receta #' + p.receta_id)), 'Plato', 1, 'porción', Math.round(costoPlato));
          explotar(p.receta_id, scale, nivel + 1, st2);
        });
      } else {
        (COSTEO_COMPS[id] || []).forEach(function(c){
          const cant = parseFloat(c.cantidad) || 0;
          if (c.tipo_componente === 'ingrediente') {
            const ins = COSTEO_INSUMOS[c.ingrediente_id];
            const nom = insNom[c.ingrediente_id] || ('Insumo #' + c.ingrediente_id);
            const conv = ins ? convertirCantidad(cant, c.unidad, ins.unidad) : null;
            const lineCost = (ins && conv != null) ? conv * uc(ins) * scale : 0;
            row(ind(nivel) + '• ' + nom, 'Insumo', r2(cant * scale), c.unidad || '', Math.round(lineCost));
          } else {
            const sub = COSTEO_RECETAS[c.sub_receta_id];
            const nom = recNom[c.sub_receta_id] || ('Receta #' + c.sub_receta_id);
            const rend = sub ? (parseFloat(sub.rendimiento) || 0) : 0;
            const conv = sub ? convertirCantidad(cant, c.unidad, sub.unidad_rendimiento) : null;
            const subUnit = rend > 0 ? computeCostoReceta(c.sub_receta_id, {}, {}) / rend : 0;
            const lineCost = (conv != null) ? conv * subUnit * scale : 0;
            const tipoLbl = (sub && sub.tipo === 'plato') ? 'Plato' : 'Sub-elaboración';
            row(ind(nivel) + '▸ ' + nom, tipoLbl, r2(cant * scale), c.unidad || '', Math.round(lineCost));
            const childScale = (conv != null && rend > 0) ? scale * (conv / rend) : 0;
            explotar(c.sub_receta_id, childScale, nivel + 1, st2);
          }
        });
      }
    }
    items.forEach(function(r){
      const costo = RECETAS_COSTO_CALC[r.id] != null ? RECETAS_COSTO_CALC[r.id] : computeCostoReceta(r.id, {}, {});
      const precio = parseFloat(r.precio_venta) || 0;
      const fc = precio > 0 ? (costo / precio * 100) : 0;
      const tipoLbl = r.tipo === 'menu' ? 'MENÚ' : (r.tipo === 'plato' ? 'PLATO' : 'SUB-ELABORACIÓN');
      filas.push({ 'Receta / Componente': '★ ' + r.nombre + ' (' + localLabel(r.local) + ')', 'Tipo': tipoLbl, 'Cantidad': '', 'Unidad': '', '$ Costo': Math.round(costo), '$ Venta': precio || '', 'FC %': precio > 0 ? Math.round(fc * 10) / 10 : '', 'Margen': precio > 0 ? Math.round(precio - costo) : '' });
      explotar(r.id, 1, 1, {});
      filas.push({ 'Receta / Componente': '', 'Tipo': '', 'Cantidad': '', 'Unidad': '', '$ Costo': '', '$ Venta': '', 'FC %': '', 'Margen': '' });
    });
    const fLocal = (document.getElementById('recetaFiltroLocal') || {}).value || '';
    const suf = fLocal ? String(localLabel(fLocal)).replace(/[^a-zA-Z0-9]/g, '') : 'Todos';
    exportarAExcel('Recetas_' + suf + '_' + hoyStr() + '.xlsx', [{ nombre: 'Composición', filas: filas }]);
    toast('✓ Excel generado', 'success');
  } catch (e) {
    toast('No se pudo generar el Excel: ' + ((e && e.message) || e), 'error');
  } finally {
    if (btn) { btn.disabled = false; btn.innerHTML = txt; }
  }
};

function renderRecetas() {
  const lista = document.getElementById('recetasLista');
  if (!lista) return;
  const expBtn = document.getElementById('recetaExportBtn');
  if (expBtn) expBtn.style.display = (isMaster() || isAdmin()) ? '' : 'none';
  const items = recetasFiltradas();
  const esPlato = RECETA_TIPO === 'plato';
  const esMenu = RECETA_TIPO === 'menu';
  const fmtPct = n => (parseFloat(n) || 0).toLocaleString('es-AR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const cnt = document.getElementById('recetasCount');
  if (cnt) {
    const sing = esMenu ? 'menú' : (esPlato ? 'plato' : 'sub-elaboración');
    const plur = esMenu ? 'menús' : (esPlato ? 'platos' : 'sub-elaboraciones');
    cnt.textContent = items.length + ' ' + (items.length === 1 ? sing : plur);
  }
  if (!items.length) {
    lista.innerHTML = '<div class="empty-list">No hay resultados con ese criterio</div>';
    return;
  }
  const gestiona = puedeGestionarRecetas();
  lista.innerHTML = items.map(r => {
    const transversal = /transversal/i.test(r.local || '');
    const costo = RECETAS_COSTO_CALC[r.id] || 0;
    const head =
      '<div class="rc-top">' +
        '<div class="rc-name">' + esc(r.nombre) + '</div>' +
        '<span class="rc-localbadge' + (transversal ? ' transv' : '') + '">' + esc(localLabel(r.local)) + '</span>' +
      '</div>';

    let meta;
    if (esPlato || esMenu) {
      const precio = parseFloat(r.precio_venta) || 0;
      const fc = precio > 0 ? (costo / precio * 100) : 0;
      const margen = precio - costo;
      let pre;
      if (esMenu) {
        const nPasos = (COSTEO_PASOS[r.id] || []).length;
        pre = '<span class="rc-cat">' + nPasos + (nPasos === 1 ? ' paso' : ' pasos') + '</span>';
      } else {
        pre = r.categoria ? ('<span class="rc-cat">' + esc(r.categoria) + '</span>') : '';
      }
      let l2;
      if (precio > 0) {
        l2 = '<span><i class="ti ti-coin"></i> costo $' + formatNumber(Math.round(costo)) + '</span>' +
             '<span><i class="ti ti-tag"></i> venta $' + formatNumber(Math.round(precio)) + '</span>' +
             '<span class="rc-fc' + (fc <= FOOD_COST_SALUDABLE ? ' ok' : ' alto') + '">FC ' + fmtPct(fc) + '%</span>' +
             '<span><i class="ti ti-trending-up"></i> margen $' + formatNumber(Math.round(margen)) + '</span>';
      } else {
        l2 = '<span><i class="ti ti-coin"></i> costo $' + formatNumber(Math.round(costo)) + '</span>' +
             '<span class="rc-fc sinprecio">Sin precio</span>';
      }
      meta = '<div class="rc-meta">' + pre + l2 + '</div>';
    } else {
      const rend = parseFloat(r.rendimiento) || 0;
      const unidad = r.unidad_rendimiento || '';
      const costoUnit = rend > 0 ? (costo / rend) : 0;
      meta = '<div class="rc-meta">' +
        '<span><i class="ti ti-scale"></i> rinde ' + fmtCant(rend) + ' ' + esc(unidad) + '</span>' +
        '<span><i class="ti ti-coin"></i> $' + formatNumber(Math.round(costo)) + (rend > 0 ? (' · $' + formatNumber(Math.round(costoUnit)) + '/' + esc(unidad)) : '') + '</span>' +
      '</div>';
    }
    return '<div class="receta-card"' + (gestiona ? ' onclick="abrirEditarSubelab(' + r.id + ')" style="cursor:pointer"' : '') + '>' + head + meta + '</div>';
  }).join('');
}

// ---- Alta / edición ----
function opcionesLocalReceta(sel) {
  const locales = getLocalesActivos();
  return locales.map(l => '<option value="' + esc(l) + '"' + (l === sel ? ' selected' : '') + '>' + esc(localLabel(l)) + '</option>').join('');
}
function opcionesUnidad(sel) {
  return UNIDADES_RECETA.map(u => '<option value="' + u + '"' + (u === sel ? ' selected' : '') + '>' + u + '</option>').join('');
}

function configurarCamposModal() {
  const t = RECETA_TIPO;
  const show = (id, on) => { const el = document.getElementById(id); if (el) el.style.display = on ? '' : 'none'; };
  show('rendimientoCampos', t === 'elaboracion');
  show('categoriaCampo', t === 'plato');
  show('precioCampo', t === 'plato' || t === 'menu');
  show('componentesSection', t !== 'menu');
  show('menuPasosSection', t === 'menu');
}

let PASO_PLATOS_LISTA = []; // platos del menú, filtrados por local (buscable)

window.poblarPlatosPicker = function() {
  const localMenu = (document.getElementById('subelabLocal') || {}).value || '';
  PASO_PLATOS_LISTA = RECETAS_PLATOS_PICKER
    .filter(p => !localMenu || !p.local || p.local === localMenu)
    .map(p => ({ id: p.id, nombre: p.nombre }));
  const search = document.getElementById('pasoPlatoSearch');
  const hidden = document.getElementById('pasoPlato');
  const opts = document.getElementById('pasoPlatoOpts');
  if (search) search.value = '';
  if (hidden) hidden.value = '';
  if (opts) opts.style.display = 'none';
};

window.pasoFiltrarPlatos = function(input) {
  const q = (input.value || '').toLowerCase().trim();
  const opts = document.getElementById('pasoPlatoOpts');
  if (!opts) return;
  const filtrados = q
    ? PASO_PLATOS_LISTA.filter(i => i.nombre.toLowerCase().includes(q))
    : PASO_PLATOS_LISTA.slice(0, 40);
  if (!filtrados.length) {
    opts.innerHTML = '<div class="ped-ins-no-result">Sin resultados en este local</div>';
  } else {
    opts.innerHTML = filtrados.map(function(i) {
      return '<div class="ped-ins-opt" data-paso-id="' + esc(String(i.id)) + '" onclick="pasoSeleccionarPlatoById(this)">' + esc(i.nombre) + '</div>';
    }).join('');
  }
  opts.style.display = 'block';
};

window.pasoSeleccionarPlatoById = function(el) {
  const id = el.dataset.pasoId;
  const item = PASO_PLATOS_LISTA.find(function(i) { return String(i.id) === String(id); });
  if (!item) return;
  const search = document.getElementById('pasoPlatoSearch');
  const hidden = document.getElementById('pasoPlato');
  if (search) search.value = item.nombre;
  if (hidden) hidden.value = item.id;
  const opts = document.getElementById('pasoPlatoOpts');
  if (opts) opts.style.display = 'none';
};

// Cerrar el dropdown de platos al tocar/clickear afuera
document.addEventListener('click', function(e) {
  const wrap = document.getElementById('pasoPlatoWrap');
  if (wrap && !wrap.contains(e.target)) { const o = document.getElementById('pasoPlatoOpts'); if (o) o.style.display = 'none'; }
});
document.addEventListener('touchstart', function(e) {
  const wrap = document.getElementById('pasoPlatoWrap');
  if (wrap && !wrap.contains(e.target)) { const o = document.getElementById('pasoPlatoOpts'); if (o) o.style.display = 'none'; }
}, { passive: true });

window.agregarPaso = function() {
  const hidden = document.getElementById('pasoPlato');
  const id = parseInt(hidden ? hidden.value : '', 10);
  if (!id) { toast('Elegí un plato de la lista', 'error'); return; }
  const plato = PASO_PLATOS_LISTA.find(p => p.id === id) || RECETAS_PLATOS_PICKER.find(p => p.id === id);
  MENU_PASOS_EDIT.push({ receta_id: id, nombre: plato ? plato.nombre : ('Plato #' + id), nombre_paso: '', opcional: false });
  const search = document.getElementById('pasoPlatoSearch');
  if (search) search.value = '';
  if (hidden) hidden.value = '';
  renderPasosEdit();
};

window.quitarPaso = function(idx) {
  MENU_PASOS_EDIT.splice(idx, 1);
  renderPasosEdit();
};

window.setPasoNombre = function(idx, val) {
  if (MENU_PASOS_EDIT[idx]) MENU_PASOS_EDIT[idx].nombre_paso = val;
};

window.setPasoOpcional = function(idx, checked) {
  if (MENU_PASOS_EDIT[idx]) { MENU_PASOS_EDIT[idx].opcional = checked; renderPasosEdit(); }
};

function renderPasosEdit() {
  const cont = document.getElementById('pasosLista');
  if (!cont) return;
  if (!MENU_PASOS_EDIT.length) {
    cont.innerHTML = '<div class="cierre-hint">Todavía no agregaste pasos.</div>';
    return;
  }
  let total = 0;
  const filas = MENU_PASOS_EDIT.map((p, idx) => {
    const costoPlato = RECETAS_COSTO_CALC[p.receta_id] || 0;
    if (!p.opcional) total += costoPlato;
    return '<div class="comp-row">' +
      '<div class="comp-info" style="flex:1;">' +
        '<span class="comp-nombre"><strong>' + (idx + 1) + '.</strong> <span style="cursor:pointer;text-decoration:underline dotted" onclick="drillPlato(' + p.receta_id + ')" title="Abrir plato para editar">' + esc(p.nombre) + '</span></span>' +
        '<span class="comp-costo">costo $' + formatNumber(Math.round(costoPlato)) + (p.opcional ? ' · <span class="comp-duda">opcional (no suma)</span>' : '') + '</span>' +
        '<div class="paso-controls">' +
          '<input type="text" class="paso-nombre" placeholder="Nombre del paso (ej: Entrada)" value="' + esc(p.nombre_paso || '') + '" oninput="setPasoNombre(' + idx + ', this.value)">' +
          '<label class="paso-opc"><input type="checkbox" ' + (p.opcional ? 'checked' : '') + ' onchange="setPasoOpcional(' + idx + ', this.checked)"> opcional</label>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="comp-del" onclick="quitarPaso(' + idx + ')" aria-label="Quitar"><i class="ti ti-trash"></i></button>' +
    '</div>';
  }).join('');
  const totalLinea = '<div class="comp-total">Costo del menú: <strong>$' + formatNumber(Math.round(total)) + '</strong>' +
    '<div class="comp-total-hint">Suma los platos no opcionales. El food cost se ve en la lista.</div></div>';
  cont.innerHTML = filas + totalLinea;
}

async function cargarPasosEnEditor(id) {
  const cont = document.getElementById('pasosLista');
  if (cont) cont.innerHTML = '<div class="loading">Cargando pasos...</div>';
  try {
    const pasos = await api('menu_pasos?menu_id=eq.' + id + '&select=*&order=orden') || [];
    MENU_PASOS_VIEJOS = pasos.map(p => p.id);
    MENU_PASOS_EDIT = pasos.map(p => {
      const plato = RECETAS_PLATOS_PICKER.find(x => x.id === p.receta_id);
      return { receta_id: p.receta_id, nombre: plato ? plato.nombre : ('Plato #' + p.receta_id), nombre_paso: p.nombre_paso || '', opcional: !!p.opcional };
    });
    renderPasosEdit();
    _marcarRecetaLimpia();
  } catch (e) {
    if (cont) cont.innerHTML = '<div class="cierre-hint" style="color:var(--c-error)">Error al cargar los pasos</div>';
  }
}

window.abrirNuevaSubelab = function() {
  if (!puedeGestionarRecetas()) { toast('No tenés permiso', 'error'); return; }
  const t = RECETA_TIPO;
  RECETA_EDITANDO = null;
  RECETA_COMP_EDIT = []; RECETA_COMP_VIEJOS = [];
  MENU_PASOS_EDIT = []; MENU_PASOS_VIEJOS = [];
  document.getElementById('subelabTitulo').textContent = t === 'menu' ? 'Nuevo menú' : (t === 'plato' ? 'Nuevo plato' : 'Nueva sub-elaboración');
  document.getElementById('subelabNombre').value = '';
  document.getElementById('subelabLocal').innerHTML = opcionesLocalReceta('');
  document.getElementById('subelabRendimiento').value = t === 'plato' ? '1' : '';
  document.getElementById('subelabUnidad').innerHTML = opcionesUnidad(t === 'plato' ? 'porción' : 'kg');
  document.getElementById('subelabProcedimiento').value = '';
  document.getElementById('platoCategoria').value = '';
  document.getElementById('platoPrecio').value = '';
  document.getElementById('subelabError').textContent = '';
  configurarCamposModal();
  prepararPickerComponente();
  renderComponentesEdit();
  poblarPlatosPicker();
  renderPasosEdit();
  var _beN = document.getElementById('btnEliminarReceta'); if (_beN) _beN.style.display = 'none';
  RECETA_NAV_STACK = []; _actualizarBotonVolver();
  _marcarRecetaLimpia();
  document.getElementById('modalSubelab').classList.add('show');
};

window.abrirEditarSubelab = async function(id) {
  if (!puedeGestionarRecetas()) { toast('No tenés permiso', 'error'); return; }
  const r = RECETAS_DB.find(x => x.id === id);
  if (!r) return;
  RECETA_EDITANDO = id;
  RECETA_COMP_EDIT = [];
  MENU_PASOS_EDIT = []; MENU_PASOS_VIEJOS = [];
  const t = RECETA_TIPO;
  document.getElementById('subelabTitulo').textContent = t === 'menu' ? 'Editar menú' : (t === 'plato' ? 'Editar plato' : 'Editar sub-elaboración');
  document.getElementById('subelabNombre').value = r.nombre || '';
  document.getElementById('subelabLocal').innerHTML = opcionesLocalReceta(r.local || '');
  document.getElementById('subelabRendimiento').value = r.rendimiento || '';
  document.getElementById('subelabUnidad').innerHTML = opcionesUnidad(r.unidad_rendimiento || 'kg');
  document.getElementById('subelabProcedimiento').value = r.procedimiento || '';
  document.getElementById('platoCategoria').value = r.categoria || '';
  setMoneyVal('platoPrecio', r.precio_venta || '');
  document.getElementById('subelabError').textContent = '';
  configurarCamposModal();
  prepararPickerComponente();
  poblarPlatosPicker();
  var _beE = document.getElementById('btnEliminarReceta'); if (_beE) _beE.style.display = '';
  document.getElementById('modalSubelab').classList.add('show');
  if (t === 'menu') { cargarPasosEnEditor(id); } else { cargarComponentesEnEditor(id); }
};

// Carga (o recarga) los componentes de una receta dentro del editor abierto
async function cargarComponentesEnEditor(id) {
  const cont = document.getElementById('componentesLista');
  if (cont) cont.innerHTML = '<div class="loading">Cargando componentes...</div>';
  try {
    const comps = await api('receta_componentes?receta_id=eq.' + id + '&select=*') || [];
    RECETA_COMP_VIEJOS = comps.map(c => c.id);
    RECETA_COMP_EDIT = comps.map(c => {
      if (c.tipo_componente === 'ingrediente') {
        const ins = RECETAS_INSUMOS_VAL.find(x => x.id === c.ingrediente_id);
        return { tipo: 'ingrediente', refId: c.ingrediente_id, nombre: ins ? ins.nombre : ('Insumo #' + c.ingrediente_id), cantidad: parseFloat(c.cantidad) || 0, unidad: c.unidad || '' };
      }
      const sub = RECETAS_ELAB_PICKER.find(x => x.id === c.sub_receta_id);
      return { tipo: 'receta', refId: c.sub_receta_id, nombre: sub ? sub.nombre : ('Sub-elab #' + c.sub_receta_id), cantidad: parseFloat(c.cantidad) || 0, unidad: c.unidad || '' };
    });
    renderComponentesEdit();
    _marcarRecetaLimpia();
  } catch (e) {
    if (cont) cont.innerHTML = '<div class="cierre-hint" style="color:var(--c-error)">Error al cargar componentes</div>';
  }
}

window.closeSubelab = function() {
  document.getElementById('modalSubelab').classList.remove('show');
  RECETA_NAV_STACK = [];
  _actualizarBotonVolver();
  actualizarTabsReceta();
  cargarRecetas();
};

function _snapshotReceta() {
  const g = function(id){ return (document.getElementById(id) || {}).value || ''; };
  return JSON.stringify({
    n: g('subelabNombre'), l: g('subelabLocal'), r: g('subelabRendimiento'),
    u: g('subelabUnidad'), p: g('subelabProcedimiento'), c: g('platoCategoria'), pr: g('platoPrecio'),
    comp: RECETA_COMP_EDIT, pasos: MENU_PASOS_EDIT
  });
}
function _recetaDirty() { return RECETA_EDIT_SNAPSHOT !== _snapshotReceta(); }
function _marcarRecetaLimpia() { RECETA_EDIT_SNAPSHOT = _snapshotReceta(); }
function _actualizarBotonVolver() {
  const b = document.getElementById('btnVolverReceta');
  if (b) b.style.display = RECETA_NAV_STACK.length ? '' : 'none';
}
async function _guardarSiSucio(verbo) {
  if (!_recetaDirty()) return true;
  const ok = await showConfirm({
    title: 'Cambios sin guardar',
    msg: 'Ten\u00e9s cambios sin guardar ac\u00e1.\n\n\u00bfGuardar y ' + verbo + '? (Cancelar para quedarte y revisar)',
    type: 'warning', okLabel: 'Guardar y ' + verbo, cancelLabel: 'Cancelar'
  });
  if (!ok) return false;
  await guardarSubelab();
  const errTxt = ((document.getElementById('subelabError') || {}).textContent || '').trim();
  return !errTxt;
}
async function drillReceta(childTipo, childId) {
  if (!puedeGestionarRecetas() || !childId) return;
  const seguir = await _guardarSiSucio('continuar');
  if (!seguir) return;
  let rec = RECETAS_DB.find(function(x){ return String(x.id) === String(childId); });
  if (!rec) { try { const d = await api('recetas?id=eq.' + childId + '&select=*'); rec = d && d[0]; } catch (e) {} }
  if (!rec) { toast('No se encontr\u00f3 la receta', 'error'); return; }
  RECETA_NAV_STACK.push({ tipo: RECETA_TIPO, id: RECETA_EDITANDO });
  RECETA_TIPO = childTipo;
  if (!RECETAS_DB.find(function(x){ return String(x.id) === String(childId); })) RECETAS_DB.push(rec);
  await abrirEditarSubelab(rec.id);
  _actualizarBotonVolver();
}
window.drillPlato = function(id) { return drillReceta('plato', id); };
window.drillSubelab = function(id) { return drillReceta('elaboracion', id); };
window.volverReceta = async function() {
  const seguir = await _guardarSiSucio('volver');
  if (!seguir) return;
  const parent = RECETA_NAV_STACK.pop();
  _actualizarBotonVolver();
  if (!parent || !parent.id) { closeSubelab(); return; }
  RECETA_TIPO = parent.tipo;
  let rec = RECETAS_DB.find(function(x){ return String(x.id) === String(parent.id); });
  if (!rec) { try { const d = await api('recetas?id=eq.' + parent.id + '&select=*'); rec = d && d[0]; if (rec) RECETAS_DB.push(rec); } catch (e) {} }
  if (!rec) { toast('No se pudo volver', 'error'); return; }
  await abrirEditarSubelab(parent.id);
  _actualizarBotonVolver();
};

window.eliminarRecetaActual = async function() {
  if (!puedeGestionarRecetas()) { toast('No ten\u00e9s permiso', 'error'); return; }
  const id = RECETA_EDITANDO;
  if (!id) return;
  const t = RECETA_TIPO;
  const tn = t === 'menu' ? 'men\u00fa' : (t === 'plato' ? 'plato' : 'sub-elaboraci\u00f3n');
  const nom = (document.getElementById('subelabNombre').value || '').trim() || 'este \u00edtem';
  const ok = await showConfirm({
    title: 'Eliminar ' + tn,
    msg: '\u00bfSeguro que quer\u00e9s eliminar "' + nom + '"?\n\nEsta acci\u00f3n no se puede deshacer.',
    type: 'warning', okLabel: 'S\u00ed, eliminar', cancelLabel: 'Cancelar'
  });
  if (!ok) return;
  const btn = document.getElementById('btnEliminarReceta');
  if (btn) btn.disabled = true;
  try {
    if (t === 'menu') { try { await api('menu_pasos?menu_id=eq.' + id, { method: 'DELETE' }); } catch (e) {} }
    try {
      await api('recetas?id=eq.' + id, { method: 'DELETE' });
    } catch (e) {
      await api('recetas?id=eq.' + id, { method: 'PATCH', body: JSON.stringify({ activo: false }) });
    }
    toast('\u2713 ' + tn.charAt(0).toUpperCase() + tn.slice(1) + ' eliminado', 'success');
    closeSubelab();
    RECETAS_PLATOS_PICKER = []; RECETAS_ELAB_PICKER = [];
    await cargarRecetas();
  } catch (e) {
    toast('Error al eliminar: ' + ((e && e.message) || e), 'error');
  } finally {
    if (btn) btn.disabled = false;
  }
};

function prepararPickerComponente() {
  const tipoSel = document.getElementById('compTipo');
  if (tipoSel) tipoSel.value = 'ingrediente';
  poblarItemsComponente();
  const cant = document.getElementById('compCantidad'); if (cant) cant.value = '';
  RECETA_COMP_EDIT_IDX = null;
  const addBtn = document.getElementById('compAddBtn'); if (addBtn) addBtn.innerHTML = '<i class="ti ti-plus"></i>';
}

// Lista global de items disponibles para el picker de componentes
let REC_ITEMS_LISTA = [];

window.poblarItemsComponente = function() {
  const tipo = document.getElementById('compTipo').value;
  const searchEl = document.getElementById('compItemSearch');
  const hiddenEl = document.getElementById('compItem');
  const opts = document.getElementById('compItemOpts');

  if (tipo === 'ingrediente') {
    REC_ITEMS_LISTA = RECETAS_INSUMOS_VAL.map(i => ({ id: i.id, nombre: i.nombre, unidad: i.unidad || '' }));
    if (searchEl) searchEl.placeholder = 'Buscá un insumo...';
  } else {
    const localReceta = (document.getElementById('subelabLocal') || {}).value || '';
    REC_ITEMS_LISTA = RECETAS_ELAB_PICKER
      .filter(r => String(r.id) !== String(RECETA_EDITANDO))
      .filter(r => !localReceta || !r.local || r.local === localReceta)
      .map(r => ({ id: r.id, nombre: r.nombre, unidad: r.unidad_rendimiento || '' }));
    if (searchEl) searchEl.placeholder = 'Buscá una sub-elaboración...';
  }
  if (hiddenEl) hiddenEl.value = '';
  if (searchEl) searchEl.value = '';
  if (opts) opts.style.display = 'none';
};

function recCerrarDropdown() {
  const opts = document.getElementById('compItemOpts');
  if (opts) opts.style.display = 'none';
}

// Cerrar dropdown al tocar/hacer click fuera del buscador de componentes
document.addEventListener('click', function(e) {
  const wrap = document.getElementById('compItemWrap');
  if (wrap && !wrap.contains(e.target)) recCerrarDropdown();
});
document.addEventListener('touchstart', function(e) {
  const wrap = document.getElementById('compItemWrap');
  if (wrap && !wrap.contains(e.target)) recCerrarDropdown();
}, { passive: true });

window.recFiltrarItems = function(input) {
  const q = (input.value || '').toLowerCase().trim();
  const opts = document.getElementById('compItemOpts');
  if (!opts) return;
  const filtrados = q
    ? REC_ITEMS_LISTA.filter(i => i.nombre.toLowerCase().includes(q))
    : REC_ITEMS_LISTA.slice(0, 40);
  if (!filtrados.length) {
    opts.innerHTML = '<div class="ped-ins-no-result">Sin resultados</div>';
  } else {
    // Usar data-id para evitar conflictos de comillas en onclick
    opts.innerHTML = filtrados.map(function(i) {
      return '<div class="ped-ins-opt" data-rec-id="' + esc(String(i.id)) + '" onclick="recSeleccionarItemById(this)">' + esc(i.nombre) + '</div>';
    }).join('');
  }
  opts.style.display = 'block';
};

window.recOcultarItems = function() {
  // Timeout largo para que en mobile el onclick de la opción se ejecute antes de cerrar
  setTimeout(recCerrarDropdown, 500);
};

window.recSeleccionarItemById = function(el) {
  const id = el.dataset.recId;
  const item = REC_ITEMS_LISTA.find(function(i) { return String(i.id) === String(id); });
  if (!item) return;
  recSeleccionarItem(item.id, item.nombre, item.unidad);
};

window.recSeleccionarItem = function(id, nombre, unidad) {
  const hiddenEl = document.getElementById('compItem');
  const searchEl = document.getElementById('compItemSearch');
  const uSel = document.getElementById('compUnidad');
  if (hiddenEl) hiddenEl.value = id;
  if (searchEl) searchEl.value = nombre;
  if (unidad && uSel) uSel.value = unidad;
  recCerrarDropdown();
};

window.agregarComponente = function() {
  const tipo = document.getElementById('compTipo').value;
  const hiddenEl = document.getElementById('compItem');
  const searchEl = document.getElementById('compItemSearch');
  const refIdRaw = hiddenEl ? hiddenEl.value : '';
  const refId = parseInt(refIdRaw, 10);
  const cantidad = parseFloat(document.getElementById('compCantidad').value) || 0;
  const unidad = document.getElementById('compUnidad').value;
  if (!refId) { toast('Elegí un insumo o sub-elaboración', 'error'); return; }
  if (cantidad <= 0) { toast('Poné una cantidad', 'error'); return; }
  // Buscar nombre en la lista global
  const item = REC_ITEMS_LISTA.find(i => String(i.id) === String(refId));
  const nombre = item ? item.nombre : (searchEl ? searchEl.value : ('Item #' + refId));
  const nuevo = { tipo: tipo, refId: refId, nombre: nombre, cantidad: cantidad, unidad: unidad };
  if (RECETA_COMP_EDIT_IDX != null && RECETA_COMP_EDIT[RECETA_COMP_EDIT_IDX]) {
    RECETA_COMP_EDIT[RECETA_COMP_EDIT_IDX] = nuevo;
    RECETA_COMP_EDIT_IDX = null;
    const addBtn = document.getElementById('compAddBtn'); if (addBtn) addBtn.innerHTML = '<i class="ti ti-plus"></i>';
  } else {
    RECETA_COMP_EDIT.push(nuevo);
  }
  if (hiddenEl) hiddenEl.value = '';
  if (searchEl) searchEl.value = '';
  document.getElementById('compCantidad').value = '';
  renderComponentesEdit();
};

window.quitarComponente = function(idx) {
  RECETA_COMP_EDIT.splice(idx, 1);
  if (RECETA_COMP_EDIT_IDX === idx) { RECETA_COMP_EDIT_IDX = null; const ab = document.getElementById('compAddBtn'); if (ab) ab.innerHTML = '<i class="ti ti-plus"></i>'; }
  renderComponentesEdit();
};

window.editarComponente = function(idx) {
  const c = RECETA_COMP_EDIT[idx];
  if (!c) return;
  RECETA_COMP_EDIT_IDX = idx;
  const tipoSel = document.getElementById('compTipo'); if (tipoSel) tipoSel.value = c.tipo;
  poblarItemsComponente();
  const hiddenEl = document.getElementById('compItem'); if (hiddenEl) hiddenEl.value = c.refId;
  const searchEl = document.getElementById('compItemSearch'); if (searchEl) searchEl.value = c.nombre;
  const cant = document.getElementById('compCantidad'); if (cant) cant.value = c.cantidad;
  const uSel = document.getElementById('compUnidad'); if (uSel) uSel.value = c.unidad;
  const addBtn = document.getElementById('compAddBtn'); if (addBtn) addBtn.innerHTML = '<i class="ti ti-check"></i>';
  if (cant) { cant.focus(); }
};

// Conversión de unidades para estimar costos (peso y volumen)
function convertirCantidad(cant, fromU, toU) {
  if (!fromU || !toU) return null;
  const norm = function(u) { return String(u).toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
  const f = norm(fromU), t = norm(toU);
  if (f === t) return cant;
  const peso = { kg: 1000, kilo: 1000, kilos: 1000, kilogramo: 1000, kilogramos: 1000, g: 1, gr: 1, grs: 1, gramo: 1, gramos: 1 };
  const vol = { l: 1000, lt: 1000, lts: 1000, litro: 1000, litros: 1000, ml: 1, cc: 1 };
  const uni = { u: 1, un: 1, uni: 1, unid: 1, unidad: 1, unidades: 1 };
  const porc = { porcion: 1, porciones: 1, porc: 1 };
  if (peso[f] != null && peso[t] != null) return cant * peso[f] / peso[t];
  if (vol[f] != null && vol[t] != null) return cant * vol[f] / vol[t];
  // Peso <-> volumen asumiendo densidad 1 (1 g = 1 ml), para líquidos cargados en gramos
  if (peso[f] != null && vol[t] != null) return cant * peso[f] / vol[t];
  if (vol[f] != null && peso[t] != null) return cant * vol[f] / peso[t];
  if (uni[f] != null && uni[t] != null) return cant * uni[f] / uni[t];
  if (porc[f] != null && porc[t] != null) return cant * porc[f] / porc[t];
  return null; // unidades no convertibles entre sí (ej: unidad <-> kg)
}

// Estima el costo de un componente: { unitCost, unidadBase, usado(null si no convertible) }
function costoComponente(c) {
  let unitCost = 0, unidadBase = '';
  if (c.tipo === 'ingrediente') {
    const ins = RECETAS_INSUMOS_VAL.find(x => x.id === c.refId);
    if (!ins) return null;
    unitCost = costoUnitarioInsumo(ins);
    unidadBase = ins.unidad || '';
  } else {
    const sub = RECETAS_ELAB_PICKER.find(x => x.id === c.refId);
    if (!sub) return null;
    const rend = parseFloat(sub.rendimiento) || 0;
    if (rend <= 0) return null;
    unitCost = (RECETAS_COSTO_CALC[c.refId] || 0) / rend;
    unidadBase = sub.unidad_rendimiento || '';
  }
  const conv = convertirCantidad(parseFloat(c.cantidad) || 0, c.unidad, unidadBase);
  return { unitCost: unitCost, unidadBase: unidadBase, usado: conv != null ? conv * unitCost : null };
}

function renderComponentesEdit() {
  const cont = document.getElementById('componentesLista');
  if (!cont) return;
  if (!RECETA_COMP_EDIT.length) {
    cont.innerHTML = '<div class="cierre-hint">Todavía no agregaste componentes.</div>';
    return;
  }
  let total = 0, hayDuda = false;
  const filas = RECETA_COMP_EDIT.map((c, idx) => {
    const cc = costoComponente(c);
    let costoLinea = '';
    if (cc) {
      const unit = '$' + formatNumber(Math.round(cc.unitCost)) + '/' + esc(cc.unidadBase);
      if (cc.usado != null) {
        total += cc.usado;
        costoLinea = '<span class="comp-costo">' + unit + ' · usa <strong>$' + formatNumber(Math.round(cc.usado)) + '</strong></span>';
      } else {
        hayDuda = true;
        const hintU = cc.unidadBase ? ('revisar unidad: usá ' + esc(cc.unidadBase)) : 'revisar unidad';
        costoLinea = '<span class="comp-costo">' + unit + ' · <span class="comp-duda">' + hintU + '</span></span>';
      }
    }
    return '<div class="comp-row">' +
      '<div class="comp-info" style="cursor:pointer" onclick="editarComponente(' + idx + ')" title="Tocá para editar">' +
        '<span class="comp-nombre">' + esc(c.nombre) + (c.tipo === 'receta' ? ' <span class="comp-tag">sub-elab</span>' : '') + '</span>' +
        '<span class="comp-cant">' + fmtCant(c.cantidad) + ' ' + esc(c.unidad) + '</span>' +
        costoLinea +
      '</div>' +
      (c.tipo === 'receta' ? '<button type="button" class="comp-del" style="color:var(--c-sand)" onclick="drillSubelab(' + c.refId + ')" aria-label="Abrir" title="Abrir sub-elaboraci\u00f3n"><i class="ti ti-external-link"></i></button>' : '') +
      '<button type="button" class="comp-del" style="color:var(--c-sand)" onclick="editarComponente(' + idx + ')" aria-label="Editar" title="Editar cantidad/unidad"><i class="ti ti-pencil"></i></button>' +
      '<button type="button" class="comp-del" onclick="quitarComponente(' + idx + ')" aria-label="Quitar"><i class="ti ti-trash"></i></button>' +
    '</div>';
  }).join('');
  const totalLinea = '<div class="comp-total">Costo estimado: <strong>$' + formatNumber(Math.round(total)) + '</strong>' +
    (hayDuda ? ' <span class="comp-duda">(faltan unidades por convertir)</span>' : '') +
    '<div class="comp-total-hint">Se calcula a partir de los componentes, convirtiendo unidades automáticamente.</div></div>';
  cont.innerHTML = filas + totalLinea;
}

window.guardarSubelab = async function() {
  const err = document.getElementById('subelabError'); err.textContent = '';
  const esMenu = RECETA_TIPO === 'menu';
  // Auto-agregar lo que quedó en el selector sin tocar "+"
  if (esMenu) {
    const pp = document.getElementById('pasoPlato');
    if (pp && pp.value) window.agregarPaso();
  } else {
    const pendItem = document.getElementById('compItem');
    const pendCant = parseFloat((document.getElementById('compCantidad') || {}).value) || 0;
    if (pendItem && pendItem.value && pendCant > 0) window.agregarComponente();
  }
  const nombre = document.getElementById('subelabNombre').value.trim();
  const local = document.getElementById('subelabLocal').value;
  const procedimiento = document.getElementById('subelabProcedimiento').value.trim() || null;

  if (!nombre) { err.textContent = 'Poné un nombre.'; return; }
  if (!local) { err.textContent = 'Elegí un local.'; return; }
  if (esMenu) {
    if (!MENU_PASOS_EDIT.length) { err.textContent = 'Agregá al menos un paso (plato).'; return; }
  } else {
    if (RECETA_TIPO === 'elaboracion') {
      const rendChk = parseFloat(document.getElementById('subelabRendimiento').value) || 0;
      if (rendChk <= 0) { err.textContent = 'El rendimiento tiene que ser mayor a 0.'; return; }
    }
    if (!RECETA_COMP_EDIT.length) { err.textContent = 'Agregá al menos un componente.'; return; }
  }

  const btn = document.getElementById('btnGuardarSubelab');
  btn.disabled = true; btn.textContent = 'Guardando...';
  const ahora = new Date().toISOString();
  const receta = {
    nombre: nombre, tipo: RECETA_TIPO, local: local,
    rendimiento: esMenu ? 1 : (RECETA_TIPO === 'plato' ? 1 : (parseFloat(document.getElementById('subelabRendimiento').value) || 0)),
    unidad_rendimiento: esMenu ? 'menú' : (RECETA_TIPO === 'plato' ? 'porción' : document.getElementById('subelabUnidad').value),
    procedimiento: procedimiento, activo: true,
    actualizado_en: ahora, actualizado_por: currentUser.id
  };
  if (RECETA_TIPO === 'plato') {
    receta.categoria = document.getElementById('platoCategoria').value || null;
  }
  if (RECETA_TIPO === 'plato' || esMenu) {
    receta.precio_venta = parseMiles(document.getElementById('platoPrecio').value) || 0;
  }
  if (!RECETA_EDITANDO) { receta.creado_por = currentUser.id; receta.creado_en = ahora; }

  try {
    const esEdicion = !!RECETA_EDITANDO;
    let recetaId;
    if (esEdicion) {
      await api('recetas?id=eq.' + RECETA_EDITANDO, { method: 'PATCH', body: JSON.stringify(receta) });
      recetaId = RECETA_EDITANDO;
    } else {
      const res = await api('recetas', { method: 'POST', body: JSON.stringify(receta) });
      recetaId = (Array.isArray(res) ? res[0] : res).id;
    }
    if (esMenu) {
      // Pasos del menú: insertar nuevos primero, borrar viejos después
      const pasos = MENU_PASOS_EDIT.map((p, i) => ({
        menu_id: recetaId, receta_id: p.receta_id, orden: i + 1,
        nombre_paso: p.nombre_paso || null, opcional: !!p.opcional
      }));
      await api('menu_pasos', { method: 'POST', body: JSON.stringify(pasos) });
      if (esEdicion && MENU_PASOS_VIEJOS.length) {
        await api('menu_pasos?id=in.(' + MENU_PASOS_VIEJOS.join(',') + ')', { method: 'DELETE' });
      }
    } else {
      // Componentes: insertar nuevos primero, borrar viejos después
      const comps = RECETA_COMP_EDIT.map(c => ({
        receta_id: recetaId,
        tipo_componente: c.tipo,
        ingrediente_id: c.tipo === 'ingrediente' ? c.refId : null,
        sub_receta_id: c.tipo === 'receta' ? c.refId : null,
        cantidad: c.cantidad,
        unidad: c.unidad
      }));
      await api('receta_componentes', { method: 'POST', body: JSON.stringify(comps) });
      if (esEdicion && RECETA_COMP_VIEJOS.length) {
        await api('receta_componentes?id=in.(' + RECETA_COMP_VIEJOS.join(',') + ')', { method: 'DELETE' });
      }
    }
    // Quedarse en el editor mostrando lo guardado (se recarga desde la base)
    RECETA_EDITANDO = recetaId;
    document.getElementById('subelabTitulo').textContent =
      esMenu ? 'Editar menú' : (RECETA_TIPO === 'plato' ? 'Editar plato' : 'Editar sub-elaboración');
    const lbl = esMenu ? 'Menú' : (RECETA_TIPO === 'plato' ? 'Plato' : 'Sub-elaboración');
    const gen = (esMenu || RECETA_TIPO === 'plato') ? 'o' : 'a';
    toast('✓ ' + lbl + ' ' + (esEdicion ? 'actualizad' : 'cread') + gen, 'success');
    if (esMenu) { await cargarPasosEnEditor(recetaId); } else { await cargarComponentesEnEditor(recetaId); }
    COSTEO_CARGADO = false;
    RECETAS_ELAB_PICKER = [];
    RECETAS_INSUMOS_VAL = [];
    cargarRecetas();
  } catch (e) {
    console.error('guardarSubelab error:', e);
    err.textContent = 'Error al guardar: ' + (e && e.message ? e.message.slice(0, 180) : e);
  } finally {
    btn.disabled = false; btn.textContent = 'Guardar';
  }
};

// Listeners de filtros de recetas
(function initRecetaFiltros() {
  const s = document.getElementById('recetaSearch');
  if (s) s.addEventListener('input', renderRecetas);
  const fl = document.getElementById('recetaFiltroLocal');
  if (fl) fl.addEventListener('change', function(){ RECETA_FILTRO_LOCAL = fl.value; renderRecetas(); });
})();

function nuevoCierrePlaceholder() {
  toast('Carga de cierres - próximamente (Fase 2)', 'warning');
}

// ============================================
// CONFIGURACIÓN DE PROPINAS
// ============================================
async function openConfigPropinas() {
  if (!puedeAdminPropinas()) return;

  // Si no hay config cargada, traerla
  if (!PROP_CONFIG) {
    try {
      const data = await api('propinas_config?id=eq.1');
      PROP_CONFIG = (data && data[0]) ? data[0] : null;
    } catch (e) {
      toast('Error al cargar configuración: ' + ((e && e.message) || e), 'error');
      return;
    }
  }

  if (!PROP_CONFIG) {
    toast('No se encontró configuración', 'error');
    return;
  }

  document.getElementById('configUSD').value = PROP_CONFIG.cambio_usd || '';
  document.getElementById('configEUR').value = PROP_CONFIG.cambio_eur || '';
  document.getElementById('configBRL').value = PROP_CONFIG.cambio_brl || '';
  document.getElementById('configPct').value = PROP_CONFIG.porcentaje_admin || '';

  // Última actualización
  const ultima = PROP_CONFIG.actualizado_en
    ? `Última actualización: ${new Date(PROP_CONFIG.actualizado_en).toLocaleString('es-AR', {
        day: '2-digit', month: '2-digit', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
      })}`
    : 'Sin actualización previa';
  document.getElementById('configUltima').textContent = ultima;

  document.getElementById('modalConfigPropinas').style.display = 'flex';
}

function closeConfigPropinas() {
  document.getElementById('modalConfigPropinas').style.display = 'none';
}

async function guardarConfigPropinas() {
  const usd = parseFloat(document.getElementById('configUSD').value);
  const eur = parseFloat(document.getElementById('configEUR').value);
  const brl = parseFloat(document.getElementById('configBRL').value);
  const pct = parseFloat(document.getElementById('configPct').value);

  if (isNaN(usd) || usd <= 0) { toast('USD inválido', 'error'); return; }
  if (isNaN(eur) || eur <= 0) { toast('EUR inválido', 'error'); return; }
  if (isNaN(brl) || brl <= 0) { toast('BRL inválido', 'error'); return; }
  if (isNaN(pct) || pct < 0 || pct > 100) { toast('Porcentaje inválido (0-100)', 'error'); return; }

  const btn = document.getElementById('btnGuardarConfig');
  btn.disabled = true;
  btn.textContent = 'Guardando...';

  try {
    const body = {
      cambio_usd: usd,
      cambio_eur: eur,
      cambio_brl: brl,
      porcentaje_admin: pct,
      actualizado_en: new Date().toISOString(),
      actualizado_por: currentUser.id
    };
    await api('propinas_config?id=eq.1', {
      method: 'PATCH',
      body: JSON.stringify(body)
    });

    // Actualizar cache
    PROP_CONFIG = Object.assign({}, PROP_CONFIG, body);

    toast('Configuración actualizada');
    closeConfigPropinas();
  } catch (e) {
    toast('Error al guardar: ' + ((e && e.message) || e), 'error');
  } finally {
    btn.disabled = false;
    btn.textContent = 'Guardar configuración';
  }
}

// Exponer al window
window.openMiPropina = openMiPropina;
window.abrirGestionPropinas = abrirGestionPropinas;
window.selectPropLocal = selectPropLocal;
window.togglePagado = togglePagado;
window.nuevoCierrePlaceholder = nuevoCierrePlaceholder;
window.openConfigPropinas = openConfigPropinas;
window.closeConfigPropinas = closeConfigPropinas;
window.guardarConfigPropinas = guardarConfigPropinas;

// ============================================
// ADMINISTRACIÓN - Panel principal
// ============================================
const ADMIN_SECTIONS = [
  {
    id: 'personal',
    icon: 'ti-users',
    color: '#7F77DD',
    title: 'Personal',
    desc: 'Fichas, perfiles, contraseñas, exportar',
    activa: true,
    action: () => openPersonal()
  },
  {
    id: 'editores',
    icon: 'ti-shield-check',
    color: '#5DCAA5',
    title: 'Editores y permisos',
    desc: 'Asignar qué puede editar cada Editor',
    activa: true,
    action: () => openAdminEditores()
  },
  {
    id: 'locales',
    icon: 'ti-building-store',
    color: '#C4622D',
    title: 'Locales',
    desc: 'Gestionar locales del grupo',
    activa: true,
    soloMaster: true,
    action: () => openAdminLocales()
  },
  {
    id: 'insumos',
    icon: 'ti-package',
    color: '#EF9F27',
    title: 'Insumos',
    desc: 'Catálogo de insumos y proveedores',
    activa: true,
    action: () => openAdminInsumos()
  },
  {
    id: 'plantillas',
    icon: 'ti-template',
    color: '#7F77DD',
    title: 'Plantillas de Rosters',
    desc: 'Horarios estándar para armar la semana',
    activa: true,
    action: () => openPlantillasRosters()
  },
  {
    id: 'clientes',
    icon: 'ti-address-book',
    color: '#C64E8B',
    title: 'Clientes',
    desc: 'Directorio de clientes (reservas y eventos)',
    activa: true,
    action: () => openAdminClientes()
  },
  {
    id: 'plan_cuentas',
    icon: 'ti-sitemap',
    color: '#0E9AA7',
    title: 'Plan de cuentas',
    desc: 'Cuentas y sub-cuentas del Panel de Resultados',
    activa: true,
    action: () => openAdminPlanCuentas()
  },
  {
    id: 'proveedores',
    icon: 'ti-truck',
    color: '#C87A2C',
    title: 'Proveedores',
    desc: 'Catálogo de proveedores (compras y pagos)',
    activa: true,
    action: () => openAdminProveedores()
  },
  {
    id: 'panel_nuevo',
    icon: 'ti-table-shortcut',
    color: '#0E9AA7',
    title: 'Panel nuevo (pruebas)',
    desc: 'Validar el Panel unificado antes de reemplazar',
    activa: true,
    action: () => openPanelNuevo()
  },
  {
    id: 'historial',
    icon: 'ti-history',
    color: '#B4B2A9',
    title: 'Historial',
    desc: 'Auditoría de cambios',
    activa: false
  }
];

function openAdministracion() {
  if (!isMaster() && !isAdmin()) {
    showDashboard();
    return;
  }

  const grid = document.getElementById('adminGrid');
  grid.innerHTML = ADMIN_SECTIONS
    .filter(s => !s.soloMaster || isMaster())
    .map(s => {
      const cls = 'admin-card' + (s.activa ? '' : ' disabled');
      const arrowOrTag = s.activa
        ? `<div class="admin-card-arrow"><i class="ti ti-chevron-right"></i></div>`
        : `<span class="pronto-tag">Pronto</span>`;
      return `
        <button class="${cls}" data-id="${s.id}">
          <div class="admin-card-icon" style="background:${s.color}22">
            <i class="ti ${s.icon}" style="color:${s.color}"></i>
          </div>
          <div class="admin-card-text">
            <div class="admin-card-title">${s.title}</div>
            <div class="admin-card-desc">${s.desc}</div>
          </div>
          ${arrowOrTag}
        </button>`;
    }).join('');

  grid.querySelectorAll('.admin-card').forEach(c => {
    c.addEventListener('click', () => {
      const id = c.dataset.id;
      const sec = ADMIN_SECTIONS.find(s => s.id === id);
      if (sec && sec.activa && sec.action) {
        sec.action();
      } else {
        toast('Próximamente disponible');
      }
    });
  });

  showView('vAdmin');
}

window.openAdministracion = openAdministracion;

// ============================================
// ADMINISTRACIÓN - Usuarios
// ============================================
let ADMIN_USUARIOS_CACHE = [];
let ADMIN_EMPLEADOS_CACHE = [];
let ADMIN_FILTRO_ACTUAL = 'todos';
let EDITANDO_USER_ID = null;
let RESET_USER_ID = null;

// ============================================
// MÓDULO PERSONAL  (reemplaza al viejo "Usuarios")
// Lista unificada: empleados activos + usuarios sin ficha (ej: matfraga)
// ============================================
const AZUCA26_HASH = 'c6a7c00511ff7ca91719d38debce681a27ee1798f905a96801a44c3e75003cbe';
const PERFIL_LABELS = { master: 'Master', admin: 'Admin', editor: 'Editor', usuario: 'Usuario', auditor: 'Auditor' };

let PERSONAS_CACHE = [];
let PERFIL_EDIT_USERID = null;
let FICHA_EDIT_KEY = null;
let FICHA_VISTA_KEY = null;

// Quita tildes y pasa a minúsculas para buscar con tolerancia
function normalizar(s) {
  return (s || '').toString().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

function formatearFecha(iso) {
  if (!iso) return '';
  const m = String(iso).match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? (m[3] + '/' + m[2] + '/' + m[1]) : iso;
}

function openPersonal() {
  showView('vPersonal');
  const s = document.getElementById('personalSearch');
  if (s) s.value = '';
  ['personalFiltroLocal', 'personalFiltroSector', 'personalFiltroPerfil'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  cargarUsuarios();
}
window.openPersonal = openPersonal;

// Mantengo el nombre cargarUsuarios porque guardarUsuario/reset/toggle lo llaman
async function cargarUsuarios() {
  const lista = document.getElementById('personalLista');
  if (lista) lista.innerHTML = '<div class="loading">Cargando personal...</div>';
  try {
    await cargarEmpleados();
    ADMIN_USUARIOS_CACHE = await api('roster_usuarios?select=*&order=nombre.asc') || [];
    construirPersonas();
    poblarFiltrosPersonal();
    renderPersonal();
  } catch (e) {
    if (lista) lista.innerHTML = '<div class="empty-list" style="color:var(--c-error)">Error al cargar el personal</div>';
  }
}

async function cargarEmpleados() {
  try {
    ADMIN_EMPLEADOS_CACHE = await api('empleados?activo=eq.true&select=id,nombre,apellido,nombre_p,sector,categoria,local,telefono,fecha_nac,es_multilocal,eventual,externo,activo,documento,email,alias,talle_remera,talle_pantalon,talle_calzado&order=apellido.asc') || [];
  } catch (e) {
    console.warn('Error al cargar empleados:', e);
    ADMIN_EMPLEADOS_CACHE = [];
  }
}

function armarPersona(e, u) {
  const apellido = e ? (e.apellido || '') : '';
  const pila = e ? (e.nombre_p || e.nombre || '') : (u ? (u.nombre || '') : '');
  let nombreCompleto;
  if (apellido && pila) nombreCompleto = apellido + ', ' + pila;
  else nombreCompleto = (apellido || pila || (u ? u.nombre : '') || 'Sin nombre');
  const perfil = u ? (u.perfil || 'usuario') : null;
  return {
    key: e ? ('emp-' + e.id) : ('usr-' + u.id),
    empleado: e, user: u,
    apellido: apellido, pila: pila, nombreCompleto: nombreCompleto,
    iniciales: obtenerIniciales(((pila + ' ' + apellido).trim()) || (u ? u.nombre : '') || '?'),
    usuario: u ? (u.usuario || '') : '',
    perfil: perfil,
    perfilLabel: perfil ? (PERFIL_LABELS[perfil] || 'Usuario') : 'Sin acceso',
    local: e ? (e.local || '') : '',
    sector: e ? (e.sector || '') : '',
    categoria: e ? (e.categoria || '') : '',
    telefono: e ? (e.telefono || '') : '',
    fechaNac: e ? (e.fecha_nac || '') : '',
    documento: e ? (e.documento || '') : '',
    email: e ? (e.email || '') : '',
    alias: e ? (e.alias || '') : '',
    talleRemera: e ? (e.talle_remera || '') : '',
    tallePantalon: e ? (e.talle_pantalon || '') : '',
    talleCalzado: e ? (e.talle_calzado || '') : '',
    esMultilocal: e ? !!e.es_multilocal : false,
    eventual: e ? !!e.eventual : false,
    externo: e ? !!e.externo : false,
    tieneAcceso: !!u,
    accesoActivo: u ? !!u.activo : false,
    orden: (apellido || pila || (u ? u.nombre : '') || '').toLowerCase()
  };
}

function construirPersonas() {
  const usersByEmp = {};
  const consumidos = {};
  (ADMIN_USUARIOS_CACHE || []).forEach(u => {
    if (u.empleado_id != null) usersByEmp[u.empleado_id] = u;
  });

  const personas = [];
  (ADMIN_EMPLEADOS_CACHE || []).forEach(e => {
    const u = usersByEmp[e.id] || null;
    if (u) consumidos[u.id] = true;
    personas.push(armarPersona(e, u));
  });
  // Usuarios que pueden entrar pero no quedaron vinculados a un empleado activo
  // (ej: matfraga, o usuarios de empleados dados de baja) -> que no se pierdan
  (ADMIN_USUARIOS_CACHE || []).forEach(u => {
    if (consumidos[u.id]) return;
    personas.push(armarPersona(null, u));
  });

  personas.sort((a, b) => a.orden.localeCompare(b.orden, 'es'));
  PERSONAS_CACHE = personas;
}

function poblarFiltrosPersonal() {
  const locales = Array.from(new Set(PERSONAS_CACHE.map(p => p.local).filter(Boolean))).sort();
  const sectores = Array.from(new Set(PERSONAS_CACHE.map(p => p.sector).filter(Boolean))).sort((a, b) => a.localeCompare(b, 'es'));
  const selLocal = document.getElementById('personalFiltroLocal');
  const selSector = document.getElementById('personalFiltroSector');
  if (selLocal) {
    const prev = selLocal.value;
    selLocal.innerHTML = '<option value="">Todos los locales</option>' +
      locales.map(l => '<option value="' + esc(l) + '">' + esc(LOCAL_LABELS[l] || l) + '</option>').join('');
    selLocal.value = prev;
  }
  if (selSector) {
    const prev = selSector.value;
    selSector.innerHTML = '<option value="">Todos los sectores</option>' +
      sectores.map(s => '<option value="' + esc(s) + '">' + esc(s) + '</option>').join('');
    selSector.value = prev;
  }
}

function personasFiltradas() {
  const q = normalizar((document.getElementById('personalSearch') || {}).value);
  const fLocal = (document.getElementById('personalFiltroLocal') || {}).value || '';
  const fSector = (document.getElementById('personalFiltroSector') || {}).value || '';
  const fPerfil = (document.getElementById('personalFiltroPerfil') || {}).value || '';
  return PERSONAS_CACHE.filter(p => {
    if (fLocal && p.local !== fLocal) return false;
    if (fSector && p.sector !== fSector) return false;
    if (fPerfil) {
      if (fPerfil === 'sinacceso') { if (p.tieneAcceso) return false; }
      else if (p.perfil !== fPerfil) return false;
    }
    if (q) {
      const hay = normalizar(p.apellido) + ' ' + normalizar(p.pila) + ' ' +
                  normalizar(p.usuario) + ' ' + normalizar(p.nombreCompleto);
      if (hay.indexOf(q) === -1) return false;
    }
    return true;
  });
}

function renderPersonal() {
  const lista = document.getElementById('personalLista');
  if (!lista) return;
  const items = personasFiltradas();
  const cnt = document.getElementById('personalCount');
  if (cnt) cnt.textContent = items.length + (items.length === 1 ? ' persona' : ' personas');
  if (!items.length) {
    lista.innerHTML = '<div class="empty-list">No se encontró personal con ese criterio</div>';
    return;
  }
  const gestiona = isMaster() || isAdmin();

  lista.innerHTML = items.map(p => {
    const avCls = p.perfil ? ('p-' + p.perfil) : 'p-sinacceso';
    const badgeCls = p.perfil ? p.perfil : 'sinacceso';

    const subParts = [];
    if (p.usuario) subParts.push('@' + esc(p.usuario));
    if (p.sector) subParts.push(esc(p.sector));
    if (p.categoria) subParts.push(esc(p.categoria));
    const sub = subParts.join(' · ');

    const chips = [];
    if (p.local) chips.push('<span class="pc-chip"><i class="ti ti-map-pin"></i>' + esc(LOCAL_LABELS[p.local] || p.local) + '</span>');
    if (p.esMultilocal) chips.push('<span class="pc-chip"><i class="ti ti-arrows-shuffle"></i>Multilocal</span>');
    if (p.externo) chips.push('<span class="pc-chip"><i class="ti ti-external-link"></i>Externo</span>');
    if (p.tieneAcceso && !p.accesoActivo) chips.push('<span class="pc-chip pc-chip-off"><i class="ti ti-user-off"></i>Acceso inactivo</span>');

    let acciones = '<button class="btn-ghost pc-btn" onclick="abrirFicha(\'' + p.key + '\')"><i class="ti ti-id"></i>Ver ficha</button>';
    if (gestiona) {
      if (p.tieneAcceso) {
        acciones += '<button class="btn-ghost pc-btn" onclick="abrirCambiarPerfil(' + p.user.id + ')"><i class="ti ti-user-cog"></i>Perfil</button>';
        acciones += '<button class="btn-ghost pc-btn" onclick="resetearAzuca26(' + p.user.id + ')"><i class="ti ti-key"></i>Reset</button>';
        if (!currentUser || p.user.id !== currentUser.id) {
          acciones += '<button class="btn-ghost pc-btn" onclick="toggleActivoUser(' + p.user.id + ')"><i class="ti ti-' + (p.accesoActivo ? 'user-off' : 'user-check') + '"></i>' + (p.accesoActivo ? 'Desactivar' : 'Activar') + '</button>';
        }
      } else if (p.empleado) {
        acciones += '<button class="btn-ghost pc-btn" onclick="crearAccesoEmpleado(' + p.empleado.id + ')"><i class="ti ti-user-plus"></i>Crear acceso</button>';
      }
      if (p.empleado) {
        acciones += '<button class="btn-ghost pc-btn pc-btn-danger" onclick="eliminarPersona(' + p.empleado.id + ', ' + (p.user ? p.user.id : 'null') + ')"><i class="ti ti-trash"></i>Dar de baja</button>';
      } else if (p.user) {
        acciones += '<button class="btn-ghost pc-btn pc-btn-danger" onclick="eliminarAccesoHuerfano(' + p.user.id + ')"><i class="ti ti-trash"></i>Eliminar acceso</button>';
      }
    }

    return '' +
      '<div class="personal-card' + (p.tieneAcceso && !p.accesoActivo ? ' inactive' : '') + '">' +
        '<div class="pc-top">' +
          '<div class="user-avatar ' + avCls + '">' + esc(p.iniciales) + '</div>' +
          '<div class="pc-id">' +
            '<div class="pc-name">' + esc(p.nombreCompleto) + '</div>' +
            (sub ? '<div class="pc-sub">' + sub + '</div>' : '') +
          '</div>' +
          '<span class="perfil-badge ' + badgeCls + '">' + esc(p.perfilLabel) + '</span>' +
        '</div>' +
        (chips.length ? '<div class="pc-meta">' + chips.join('') + '</div>' : '') +
        '<div class="pc-actions">' + acciones + '</div>' +
      '</div>';
  }).join('');
}

// ---- Ficha (solo lectura) ----
window.abrirFicha = function(key) {
  const p = PERSONAS_CACHE.find(x => x.key === key);
  if (!p) return;
  const fila = (lbl, val) => '<div class="ficha-row"><span class="ficha-k">' + lbl + '</span><span class="ficha-v">' + (val ? esc(val) : '—') + '</span></div>';
  const estado = p.tieneAcceso ? (p.accesoActivo ? 'Activo' : 'Inactivo') : 'Sin acceso a la app';
  document.getElementById('fichaTitulo').textContent = p.nombreCompleto;
  document.getElementById('fichaBody').innerHTML =
    fila('Apellido', p.apellido) +
    fila('Nombre', p.pila) +
    fila('Documento', p.documento) +
    fila('Usuario', p.usuario ? '@' + p.usuario : '') +
    fila('Perfil', p.perfilLabel) +
    fila('Local', p.local ? (LOCAL_LABELS[p.local] || p.local) : '') +
    fila('Sector', p.sector) +
    fila('Categoría', p.categoria) +
    fila('Teléfono', p.telefono) +
    fila('Email', p.email) +
    fila('Alias (propinas)', p.alias) +
    fila('Fecha de nacimiento', formatearFecha(p.fechaNac)) +
    fila('Talle remera', p.talleRemera) +
    fila('Talle pantalón', p.tallePantalon) +
    fila('Talle calzado', p.talleCalzado) +
    fila('Multilocal', p.esMultilocal ? 'Sí' : 'No') +
    fila('Externo (no nómina)', p.externo ? 'Sí' : 'No') +
    fila('Estado de acceso', estado);
  const btnEd = document.getElementById('fichaEditarBtn');
  if (btnEd) {
    const puedeEditar = isMaster() || isAdmin();
    if (puedeEditar && p.empleado) {
      // Tiene ficha de empleado → editar ficha completa
      btnEd.style.display = '';
      btnEd.textContent = 'Editar';
      btnEd.onclick = function() { window.editarDesdeFicha(); };
    } else if (puedeEditar && p.user && !p.empleado) {
      // Solo tiene usuario (sin ficha) → crear ficha con local/multilocal
      btnEd.style.display = '';
      btnEd.textContent = 'Crear ficha';
      btnEd.onclick = function() { closeFichaModal(); crearFichaParaUser(p.user.id); };
    } else {
      btnEd.style.display = 'none';
    }
  }
  FICHA_VISTA_KEY = key;
  document.getElementById('modalFicha').classList.add('show');
};
window.closeFichaModal = function() {
  document.getElementById('modalFicha').classList.remove('show');
};

// ---- Editar ficha (Master + Admin): datos base + locales asignados ----
window.editarDesdeFicha = function() {
  if (!FICHA_VISTA_KEY) return;
  closeFichaModal();
  abrirEditarFicha(FICHA_VISTA_KEY);
};
function efRecomputarMultilocal() {
  const grid = document.getElementById('efLocalesGrid');
  const cb = document.getElementById('efMultilocal');
  if (!grid || !cb) return;
  const slugs = Array.from(grid.querySelectorAll('.local-check.activo')).map(el => el.dataset.local);
  cb.checked = slugs.length >= 2 || slugs.indexOf('TRANSVERSAL') !== -1;
}
// ---- Crear ficha de empleado para un usuario sin empleado ----
let CREAR_FICHA_USER_ID = null;
window.crearFichaParaUser = function(userId) {
  if (!isMaster() && !isAdmin()) return;
  const u = (ADMIN_USUARIOS_CACHE || []).find(x => x.id === userId);
  if (!u) return;
  CREAR_FICHA_USER_ID = userId;
  FICHA_EDIT_KEY = null; // indica modo creación

  // Pre-llenar con nombre del usuario
  const partes = (u.nombre || '').trim().split(/\s+/);
  document.getElementById('efPersonaNombre').textContent = u.nombre || u.usuario || '';
  document.getElementById('efNombre').value = partes.slice(0, partes.length > 1 ? -1 : 1).join(' ');
  document.getElementById('efApellido').value = partes.length > 1 ? partes[partes.length - 1] : '';
  document.getElementById('efSector').value = '';
  document.getElementById('efCategoria').value = '';
  document.getElementById('efMultilocal').checked = false;
  document.getElementById('efMultilocal').disabled = false;
  if (document.getElementById('efEventual')) document.getElementById('efEventual').checked = false;
  if (document.getElementById('efExterno')) document.getElementById('efExterno').checked = false;

  const todos = getLocalesActivos();
  document.getElementById('efLocal').innerHTML =
    '<option value="">— Sin local —</option>' +
    todos.map(loc => '<option value="' + esc(loc) + '">' + esc(LOCAL_LABELS[loc] || loc) + '</option>').join('');

  const setData = (id, vals) => {
    const dl = document.getElementById(id);
    if (dl) dl.innerHTML = Array.from(new Set(vals.filter(Boolean))).sort()
      .map(v => '<option value="' + esc(v) + '"></option>').join('');
  };
  setData('efSectorList', (ADMIN_EMPLEADOS_CACHE || []).map(e => e.sector));
  setData('efCategoriaList', (ADMIN_EMPLEADOS_CACHE || []).map(e => e.categoria));

  const sec = document.getElementById('efLocalesSection');
  sec.style.display = '';
  const asignados = u.locales_asignados || [];
  document.getElementById('efLocalesGrid').innerHTML = todos.map(loc => {
    const on = asignados.indexOf(loc) !== -1;
    return '<label class="local-check' + (on ? ' activo' : '') + '" data-local="' + esc(loc) + '">' +
           '<input type="checkbox" ' + (on ? 'checked' : '') + '>' + esc(LOCAL_LABELS[loc] || loc) + '</label>';
  }).join('');
  document.querySelectorAll('#efLocalesGrid .local-check').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      el.classList.toggle('activo');
      el.querySelector('input').checked = el.classList.contains('activo');
      efRecomputarMultilocal();
    });
  });
  efRecomputarMultilocal();

  document.getElementById('efError').textContent = '';
  document.getElementById('modalEditarFicha').classList.add('show');
};

window.abrirEditarFicha = function(key) {
  if (!isMaster() && !isAdmin()) return;
  const p = PERSONAS_CACHE.find(x => x.key === key);
  if (!p || !p.empleado) { showAlert('Esta persona no tiene ficha de empleado para editar.'); return; }
  FICHA_EDIT_KEY = key;
  document.getElementById('efPersonaNombre').textContent = p.nombreCompleto;
  document.getElementById('efNombre').value = p.pila || '';
  document.getElementById('efApellido').value = p.apellido || '';
  document.getElementById('efSector').value = p.sector || '';
  document.getElementById('efCategoria').value = p.categoria || '';
  document.getElementById('efMultilocal').checked = !!p.esMultilocal;
  if (document.getElementById('efEventual')) document.getElementById('efEventual').checked = !!p.eventual;
  if (document.getElementById('efExterno')) document.getElementById('efExterno').checked = !!p.externo;

  // Local principal (incluye el actual aunque esté inactivo)
  const todos = getLocalesActivos().slice();
  if (p.local && todos.indexOf(p.local) === -1) todos.unshift(p.local);
  document.getElementById('efLocal').innerHTML =
    '<option value="">— Sin local —</option>' +
    todos.map(loc => '<option value="' + esc(loc) + '"' + (loc === p.local ? ' selected' : '') + '>' + esc(LOCAL_LABELS[loc] || loc) + '</option>').join('');

  // Datalists de sector/categoría con valores existentes
  const setData = (id, vals) => {
    const dl = document.getElementById(id);
    if (dl) dl.innerHTML = Array.from(new Set(vals.filter(Boolean))).sort()
      .map(v => '<option value="' + esc(v) + '"></option>').join('');
  };
  setData('efSectorList', (ADMIN_EMPLEADOS_CACHE || []).map(e => e.sector));
  setData('efCategoriaList', (ADMIN_EMPLEADOS_CACHE || []).map(e => e.categoria));

  // Locales asignados (solo si tiene cuenta de acceso)
  const sec = document.getElementById('efLocalesSection');
  if (p.user) {
    sec.style.display = '';
    const asignados = p.user.locales_asignados || [];
    document.getElementById('efLocalesGrid').innerHTML = getLocalesActivos().map(loc => {
      const on = asignados.indexOf(loc) !== -1;
      return '<label class="local-check' + (on ? ' activo' : '') + '" data-local="' + esc(loc) + '">' +
             '<input type="checkbox" ' + (on ? 'checked' : '') + '>' + esc(LOCAL_LABELS[loc] || loc) + '</label>';
    }).join('');
    document.querySelectorAll('#efLocalesGrid .local-check').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        el.classList.toggle('activo');
        el.querySelector('input').checked = el.classList.contains('activo');
        efRecomputarMultilocal();
      });
    });
    efRecomputarMultilocal();
    document.getElementById('efMultilocal').disabled = true;
  } else {
    sec.style.display = 'none';
    document.getElementById('efLocalesGrid').innerHTML = '';
    document.getElementById('efMultilocal').disabled = false;
  }

  document.getElementById('efError').textContent = '';
  document.getElementById('modalEditarFicha').classList.add('show');
};
window.closeEditarFichaModal = function() {
  document.getElementById('modalEditarFicha').classList.remove('show');
};
window.guardarEditarFicha = async function() {
  const err = document.getElementById('efError');
  err.textContent = '';

  // Modo CREAR ficha para usuario sin empleado
  if (FICHA_EDIT_KEY === null && CREAR_FICHA_USER_ID) {
    const nombre_p = document.getElementById('efNombre').value.trim();
    const apellido = document.getElementById('efApellido').value.trim();
    const sector   = document.getElementById('efSector').value.trim();
    const categoria= document.getElementById('efCategoria').value.trim();
    const local    = document.getElementById('efLocal').value || null;
    const _gridSel = Array.from(document.querySelectorAll('#efLocalesGrid .local-check.activo')).map(el => el.dataset.local);
    const multilocal = _gridSel.length >= 2 || _gridSel.indexOf('TRANSVERSAL') !== -1;
    if (!nombre_p && !apellido) { err.textContent = 'Cargá al menos nombre o apellido.'; return; }
    const btn = document.getElementById('efGuardarBtn');
    btn.disabled = true; btn.textContent = 'Guardando...';
    try {
      const nuevoEmp = { nombre_p: nombre_p || null, nombre: nombre_p || null, apellido: apellido || null,
        sector: sector || null, categoria: categoria || null, local, es_multilocal: multilocal, eventual: (document.getElementById('efEventual') ? document.getElementById('efEventual').checked : false), externo: (document.getElementById('efExterno') ? document.getElementById('efExterno').checked : false), activo: true };
      const res = await api('empleados', { method: 'POST', body: JSON.stringify(nuevoEmp) });
      const empId = (Array.isArray(res) ? res[0] : res).id;
      const locs = _gridSel.length ? _gridSel : null;
      await api('roster_usuarios?id=eq.' + CREAR_FICHA_USER_ID, { method: 'PATCH',
        body: JSON.stringify({ empleado_id: empId, locales_asignados: locs,
          nombre: ((apellido || '') + ' ' + (nombre_p || '')).trim() || null }) });
      toast('✓ Ficha creada y vinculada', 'success');
      closeEditarFichaModal();
      CREAR_FICHA_USER_ID = null;
      await cargarUsuarios();
    } catch(e) {
      err.textContent = 'Error al crear la ficha: ' + ((e && e.message) || e);
    } finally {
      const btn2 = document.getElementById('efGuardarBtn');
      btn2.disabled = false; btn2.textContent = 'Guardar';
    }
    return;
  }

  const p = PERSONAS_CACHE.find(x => x.key === FICHA_EDIT_KEY);
  if (!p || !p.empleado) { err.textContent = 'No se encontró la ficha.'; return; }

  const nombre_p = document.getElementById('efNombre').value.trim();
  const apellido = document.getElementById('efApellido').value.trim();
  const sector = document.getElementById('efSector').value.trim();
  const categoria = document.getElementById('efCategoria').value.trim();
  const local = document.getElementById('efLocal').value || null;
  let multilocal = document.getElementById('efMultilocal').checked;
  const _gridSel = Array.from(document.querySelectorAll('#efLocalesGrid .local-check.activo')).map(el => el.dataset.local);
  if (document.getElementById('efLocalesSection').style.display !== 'none') {
    multilocal = _gridSel.length >= 2 || _gridSel.indexOf('TRANSVERSAL') !== -1;
  }

  if (!nombre_p && !apellido) { err.textContent = 'Cargá al menos nombre o apellido.'; return; }

  const btn = document.getElementById('efGuardarBtn');
  btn.disabled = true; const txt = btn.textContent; btn.textContent = 'Guardando...';
  try {
    const empPatch = {
      nombre_p: nombre_p || null,
      nombre: nombre_p || null,
      apellido: apellido || null,
      sector: sector || null,
      categoria: categoria || null,
      local: local,
      es_multilocal: multilocal,
      eventual: (document.getElementById('efEventual') ? document.getElementById('efEventual').checked : false),
      externo: (document.getElementById('efExterno') ? document.getElementById('efExterno').checked : false)
    };
    await api('empleados?id=eq.' + p.empleado.id, { method: 'PATCH', body: JSON.stringify(empPatch) });
    const ec = (ADMIN_EMPLEADOS_CACHE || []).find(e => e.id === p.empleado.id);
    if (ec) Object.assign(ec, empPatch);

    if (p.user) {
      const checks = document.querySelectorAll('#efLocalesGrid .local-check.activo');
      const locs = Array.from(checks).map(c => c.dataset.local);
      const usrPatch = {
        locales_asignados: locs.length ? locs : null,
        nombre: ((apellido || '') + ' ' + (nombre_p || '')).trim() || null
      };
      await api('roster_usuarios?id=eq.' + p.user.id, { method: 'PATCH', body: JSON.stringify(usrPatch) });
      const uc = (ADMIN_USUARIOS_CACHE || []).find(u => u.id === p.user.id);
      if (uc) Object.assign(uc, usrPatch);
      const ec2 = (EDITORES_CACHE || []).find(u => u.id === p.user.id);
      if (ec2) Object.assign(ec2, usrPatch);
      if (currentUser && p.user.id === currentUser.id) {
        currentUser.locales_asignados = usrPatch.locales_asignados;
        currentUser.nombre = usrPatch.nombre;
      }
    }
    if (currentEmpleado && currentEmpleado.id === p.empleado.id) {
      Object.assign(currentEmpleado, empPatch);
    }

    closeEditarFichaModal();
    construirPersonas();
    renderPersonal();
    toast('✓ Ficha actualizada', 'success');
  } catch (e) {
    err.textContent = 'No se pudo guardar: ' + (e.message || e);
  } finally {
    btn.disabled = false; btn.textContent = txt;
  }
};

// ---- Cambiar perfil (Master + Admin) ----
window.abrirCambiarPerfil = function(userId) {
  if (!isMaster() && !isAdmin()) return;
  const u = ADMIN_USUARIOS_CACHE.find(x => x.id === userId);
  if (!u) return;
  PERFIL_EDIT_USERID = userId;
  document.getElementById('cambiarPerfilNombre').textContent = (u.nombre || ('@' + u.usuario));
  document.getElementById('cambiarPerfilSelect').value = u.perfil || 'usuario';
  const optM = document.getElementById('cpOptMaster');
  optM.disabled = !isMaster();
  optM.textContent = isMaster() ? 'Master (máximo nivel)' : 'Master (solo un Master puede asignar)';
  document.getElementById('cambiarPerfilError').textContent = '';
  document.getElementById('modalCambiarPerfil').classList.add('show');
};
window.closeCambiarPerfilModal = function() {
  document.getElementById('modalCambiarPerfil').classList.remove('show');
};
window.guardarCambioPerfil = async function() {
  const err = document.getElementById('cambiarPerfilError');
  err.textContent = '';
  const nuevo = document.getElementById('cambiarPerfilSelect').value;
  if (nuevo === 'master' && !isMaster()) {
    err.textContent = 'Solo un Master puede asignar el perfil Master';
    return;
  }
  const btn = document.getElementById('btnGuardarPerfil');
  try {
    btn.disabled = true; btn.textContent = 'Guardando...';
    await api('roster_usuarios?id=eq.' + PERFIL_EDIT_USERID, {
      method: 'PATCH',
      body: JSON.stringify({ perfil: nuevo })
    });
    closeCambiarPerfilModal();
    toast('✓ Perfil actualizado', 'success');
    await cargarUsuarios();
  } catch (e) {
    err.textContent = 'Error al actualizar el perfil: ' + ((e && e.message) || e);
  } finally {
    btn.disabled = false; btn.textContent = 'Guardar';
  }
};

// ---- Reset de contraseña a azuca26 (un toque, Master + Admin) ----
window.resetearAzuca26 = async function(userId) {
  if (!isMaster() && !isAdmin()) return;
  const u = ADMIN_USUARIOS_CACHE.find(x => x.id === userId);
  if (!u) return;
  const ok = await showConfirm({
    title: 'Resetear contraseña',
    msg: 'La contraseña de ' + (u.nombre || ('@' + u.usuario)) + ' va a quedar en "azuca26".\n\nLa próxima vez que entre, el sistema le va a pedir que elija una nueva.\n\n¿Confirmás?',
    type: 'warning',
    okLabel: 'Sí, resetear',
    cancelLabel: 'Cancelar'
  });
  if (!ok) return;
  try {
    await api('roster_usuarios?id=eq.' + userId, {
      method: 'PATCH',
      body: JSON.stringify({ password_hash: AZUCA26_HASH, debe_cambiar_password: true })
    });
    toast('✓ Contraseña reseteada a azuca26', 'success');
  } catch (e) {
    toast('Error al resetear la contraseña: ' + ((e && e.message) || e), 'error');
  }
};

// ---- Crear acceso para un empleado sin usuario (reusa el modal de Crear) ----
window.crearAccesoEmpleado = function(empId) {
  abrirCrearUsuario();
  const e = ADMIN_EMPLEADOS_CACHE.find(x => x.id === empId);
  if (e) {
    const nom = ((e.nombre_p || e.nombre || '') + ' ' + (e.apellido || '')).trim();
    const elNom = document.getElementById('userNombre');
    const elEmp = document.getElementById('userEmpleado');
    if (elNom) elNom.value = nom;
    if (elEmp) elEmp.value = String(empId);
  }
};

// ============================================
// EXPORTAR A EXCEL  (helper genérico reutilizable)
// hojas = [{ nombre: 'Personal', filas: [{Col:val,...}, ...] }, ...]
// ============================================
function exportarAExcel(nombreArchivo, hojas) {
  if (typeof XLSX === 'undefined') {
    toast('No se pudo cargar el exportador de Excel', 'error');
    return;
  }
  const wb = XLSX.utils.book_new();
  (hojas || []).forEach(h => {
    const ws = XLSX.utils.json_to_sheet(h.filas || []);
    XLSX.utils.book_append_sheet(wb, ws, (h.nombre || 'Hoja').substring(0, 31));
  });
  XLSX.writeFile(wb, nombreArchivo);
}
window.exportarAExcel = exportarAExcel;

window.exportarPersonalExcel = function() {
  const items = personasFiltradas();
  if (!items.length) {
    toast('No hay personal para exportar con esos filtros', 'error');
    return;
  }
  const filas = items.map(p => ({
    'Apellido': p.apellido,
    'Nombre': p.pila,
    'Documento': p.documento,
    'Usuario': p.usuario,
    'Perfil': p.perfilLabel,
    'Local': p.local ? (LOCAL_LABELS[p.local] || p.local) : '',
    'Sector': p.sector,
    'Categoría': p.categoria,
    'Teléfono': p.telefono,
    'Email': p.email,
    'Alias': p.alias,
    'Fecha nacimiento': p.fechaNac || '',
    'Talle remera': p.talleRemera,
    'Talle pantalón': p.tallePantalon,
    'Talle calzado': p.talleCalzado,
    'Multilocal': p.esMultilocal ? 'Sí' : 'No',
    'Acceso': p.tieneAcceso ? (p.accesoActivo ? 'Activo' : 'Inactivo') : 'Sin acceso'
  }));
  exportarAExcel('Personal_AZUCA_' + hoyStr() + '.xlsx', [{ nombre: 'Personal', filas: filas }]);
  toast('✓ Excel generado', 'success');
};

// Listeners de filtros del módulo Personal
(function initPersonalFiltros() {
  const s = document.getElementById('personalSearch');
  if (s) s.addEventListener('input', renderPersonal);
  ['personalFiltroLocal', 'personalFiltroSector', 'personalFiltroPerfil'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', renderPersonal);
  });
})();

// ============================================
// MODAL CREAR / EDITAR USUARIO
// ============================================
window.abrirCrearUsuario = function() {
  EDITANDO_USER_ID = null;
  document.getElementById('userFormTitle').textContent = 'Nuevo usuario';
  document.getElementById('userNombre').value = '';
  document.getElementById('userUsuario').value = '';
  document.getElementById('userPassword').value = '';
  document.getElementById('userPerfil').value = 'usuario';
  const _empOptsC = '<option value="">Sin vincular</option>' +
    ADMIN_EMPLEADOS_CACHE.map(e => {
      const lbl = `${e.nombre || ''} ${e.apellido || ''}`.trim() + (e.local ? ' · ' + (LOCAL_LABELS[e.local] || e.local) : '');
      return `<option value="${e.id}">${esc(lbl)}</option>`;
    }).join('');
  document.getElementById('userEmpleado').innerHTML = _empOptsC;
  document.getElementById('userEmpleado').value = '';
  document.getElementById('userLocalesField').style.display = 'none';
  document.getElementById('userEmpleadoField').style.display = '';
  document.getElementById('userPasswordField').style.display = '';
  document.getElementById('userFormError').textContent = '';

  // Si no es Master, no puede crear Masters
  const optMaster = document.getElementById('optMaster');
  optMaster.disabled = !isMaster();
  optMaster.textContent = isMaster() ? 'Master (máximo nivel)' : 'Master (solo Master puede crear Masters)';

  document.getElementById('modalUserForm').classList.add('show');
};

window.abrirEditarUsuario = function(id) {
  const u = ADMIN_USUARIOS_CACHE.find(x => x.id === id);
  if (!u) return;
  EDITANDO_USER_ID = id;
  document.getElementById('userFormTitle').textContent = 'Editar usuario';
  document.getElementById('userNombre').value = u.nombre || '';
  document.getElementById('userUsuario').value = u.usuario || '';
  document.getElementById('userPassword').value = '';
  document.getElementById('userPerfil').value = u.perfil || 'usuario';

  const _empOptsE = '<option value="">Sin vincular</option>' +
    ADMIN_EMPLEADOS_CACHE.map(e => {
      const lbl = `${e.nombre || ''} ${e.apellido || ''}`.trim() + (e.local ? ' · ' + (LOCAL_LABELS[e.local] || e.local) : '');
      return `<option value="${e.id}">${esc(lbl)}</option>`;
    }).join('');
  document.getElementById('userEmpleado').innerHTML = _empOptsE;
  document.getElementById('userEmpleado').value = u.empleado_id || '';
  document.getElementById('userLocalesField').style.display = 'none';
  document.getElementById('userEmpleadoField').style.display = '';

  // En edición, ocultar password (se cambia con el botón de reset)
  document.getElementById('userPasswordField').style.display = 'none';
  document.getElementById('userFormError').textContent = '';

  // Reglas: solo Master puede asignar Master
  const optMaster = document.getElementById('optMaster');
  optMaster.disabled = !isMaster();
  optMaster.textContent = isMaster() ? 'Master (máximo nivel)' : 'Master (solo Master puede asignar Master)';

  document.getElementById('modalUserForm').classList.add('show');
};

window.closeUserFormModal = function() {
  document.getElementById('modalUserForm').classList.remove('show');
};

window.guardarUsuario = async function() {
  const errBox = document.getElementById('userFormError');
  errBox.textContent = '';

  const nombre = document.getElementById('userNombre').value.trim();
  const usuario = document.getElementById('userUsuario').value.trim().toLowerCase();
  const perfil = document.getElementById('userPerfil').value;
  const empleadoId = document.getElementById('userEmpleado').value;
  const password = document.getElementById('userPassword').value;

  if (!nombre) { errBox.textContent = 'Falta el nombre'; return; }
  if (!usuario) { errBox.textContent = 'Falta el usuario'; return; }
  if (!/^[a-z0-9_.-]+$/i.test(usuario)) {
    errBox.textContent = 'El usuario solo puede tener letras, números, _ . -';
    return;
  }

  // Validar permisos para perfil Master
  if (perfil === 'master' && !isMaster()) {
    errBox.textContent = 'Solo un Master puede asignar el perfil Master';
    return;
  }

  try {
    const btn = document.getElementById('btnGuardarUser');
    btn.disabled = true;
    btn.textContent = 'Guardando...';

    if (EDITANDO_USER_ID) {
      // Editando: verificar conflictos de username SOLO si cambió
      const original = ADMIN_USUARIOS_CACHE.find(u => u.id === EDITANDO_USER_ID);
      if (usuario !== (original.usuario || '').toLowerCase()) {
        const existentes = await api(`roster_usuarios?usuario=eq.${encodeURIComponent(usuario)}&select=id`);
        if (existentes && existentes.length) {
          throw new Error('Ese usuario ya existe');
        }
      }

      await api(`roster_usuarios?id=eq.${EDITANDO_USER_ID}`, {
        method: 'PATCH',
        body: JSON.stringify({
          nombre,
          usuario,
          perfil,
          empleado_id: empleadoId ? parseInt(empleadoId) : null
        })
      });

      toast('✓ Usuario actualizado', 'success');
    } else {
      // Creando: requiere password
      if (!password || password.length < 6) {
        errBox.textContent = 'La contraseña debe tener al menos 6 caracteres';
        btn.disabled = false;
        btn.textContent = 'Guardar';
        return;
      }

      // Verificar que no exista
      const existentes = await api(`roster_usuarios?usuario=eq.${encodeURIComponent(usuario)}&select=id`);
      if (existentes && existentes.length) {
        throw new Error('Ese usuario ya existe');
      }

      const passHash = await sha256(password);

      await api('roster_usuarios', {
        method: 'POST',
        body: JSON.stringify({
          usuario,
          nombre,
          perfil,
          password_hash: passHash,
          empleado_id: empleadoId ? parseInt(empleadoId) : null,
          debe_cambiar_password: true,
          activo: true
        })
      });

      toast('✓ Usuario creado', 'success');
    }

    closeUserFormModal();
    await cargarUsuarios();
  } catch (err) {
    errBox.textContent = err.message || 'Error al guardar';
  } finally {
    const btn = document.getElementById('btnGuardarUser');
    btn.disabled = false;
    btn.textContent = 'Guardar';
  }
};

// ============================================
// MODAL RESET PASSWORD
// ============================================
window.abrirResetPass = function(id) {
  const u = ADMIN_USUARIOS_CACHE.find(x => x.id === id);
  if (!u) return;
  RESET_USER_ID = id;
  document.getElementById('resetPassUser').textContent = `Usuario: ${u.nombre || u.usuario} (@${u.usuario})`;
  document.getElementById('resetPassValue').value = '';
  document.getElementById('resetPassError').textContent = '';
  document.getElementById('modalResetPass').classList.add('show');
};

window.closeResetPassModal = function() {
  document.getElementById('modalResetPass').classList.remove('show');
};

window.confirmarResetPass = async function() {
  const errBox = document.getElementById('resetPassError');
  errBox.textContent = '';
  const nueva = document.getElementById('resetPassValue').value;

  if (!nueva || nueva.length < 6) {
    errBox.textContent = 'Debe tener al menos 6 caracteres';
    return;
  }

  try {
    const hash = await sha256(nueva);
    await api(`roster_usuarios?id=eq.${RESET_USER_ID}`, {
      method: 'PATCH',
      body: JSON.stringify({
        password_hash: hash,
        debe_cambiar_password: true
      })
    });
    closeResetPassModal();
    toast('✓ Contraseña reseteada', 'success');
    await cargarUsuarios();
  } catch (err) {
    errBox.textContent = err.message || 'Error al resetear';
  }
};

// ============================================
// ACTIVAR / DESACTIVAR USUARIO
// ============================================
window.toggleActivoUser = async function(id) {
  const u = ADMIN_USUARIOS_CACHE.find(x => x.id === id);
  if (!u) return;
  if (u.id === currentUser.id) {
    toast('No podés desactivar tu propia cuenta', 'error');
    return;
  }

  // Aviso especial si se está por desactivar a un Master
  if (u.activo && u.perfil === 'master') {
    const ok = await showConfirm({
      title: 'Desactivar a un Master',
      msg: `Estás por desactivar a un Master (${u.nombre}).\n\nSi te quedás sin Masters, NADIE va a poder crear nuevos Masters ni editar Locales.\n\n¿Seguro que querés continuar?`,
      type: 'danger',
      danger: true,
      okLabel: 'Sí, desactivar',
      cancelLabel: 'Cancelar'
    });
    if (!ok) return;
  } else {
    const accion = u.activo ? 'desactivar' : 'activar';
    const ok = await showConfirm({
      title: `¿${accion.charAt(0).toUpperCase() + accion.slice(1)} usuario?`,
      msg: `Vas a ${accion} a ${u.nombre || u.usuario}.`,
      type: u.activo ? 'warning' : 'info',
      okLabel: u.activo ? 'Desactivar' : 'Activar',
      danger: u.activo
    });
    if (!ok) return;
  }

  try {
    await api(`roster_usuarios?id=eq.${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ activo: !u.activo })
    });
    toast(`✓ Usuario ${u.activo ? 'desactivado' : 'activado'}`, 'success');
    await cargarUsuarios();
  } catch (err) {
    toast('Error al cambiar estado: ' + ((e && e.message) || e), 'error');
  }
};

// ============================================
// ADMINISTRACIÓN - Editores y permisos
// ============================================
// LOCALES_DISPONIBLES ya no es una constante: ahora se obtiene dinámicamente
// con getLocalesActivos() desde la base.

let EDITORES_CACHE = [];
let LOCALES_EDITANDO_ID = null;

const PERMISOS_DEF = [
  { key: 'editor_rosters',    label: 'Rosters',       icon: 'ti-calendar-event', tipo: 'editor' },
  { key: 'editor_propinas',   label: 'Propinas',      icon: 'ti-cash',           tipo: 'editor' },
  { key: 'editor_biblioteca', label: 'Biblioteca',    icon: 'ti-books',          tipo: 'editor' },
  { key: 'editor_recetas',    label: 'Recetas',       icon: 'ti-chef-hat',       tipo: 'editor' },
  { key: 'editor_pedidos',    label: 'Pedidos',       icon: 'ti-shopping-cart',  tipo: 'editor' },
  { key: 'editor_reservas',   label: 'Reservas',      icon: 'ti-calendar-heart', tipo: 'editor' },
  { key: 'eventos',           label: 'Eventos (ver)', icon: 'ti-confetti',       tipo: 'editor' },
  { key: 'editor_eventos',    label: 'Editar eventos', icon: 'ti-confetti',      tipo: 'editor' },
  { key: 'editor_insumos',    label: 'Insumos / Compras', icon: 'ti-package',    tipo: 'editor' },
  { key: 'editor_stock',      label: 'Stock',         icon: 'ti-clipboard-check', tipo: 'editor' },
  { key: 'editor_cierres',    label: 'Cierres de caja', icon: 'ti-cash-register', tipo: 'editor' },
  { key: 'editor_estadisticas', label: 'Estadísticas', icon: 'ti-chart-line',   tipo: 'editor' },
  { key: 'editor_comprobantes', label: 'Comprobantes', icon: 'ti-file-invoice', tipo: 'editor' },
  { key: 'editor_comp_simple', label: 'Comprobante simple', icon: 'ti-receipt', tipo: 'editor' },
  { key: 'editor_proveedores', label: 'Proveedores', icon: 'ti-truck', tipo: 'editor' }
];

async function openAdminEditores() {
  showView('vAdminEditores');
  await cargarEditores();
}
window.openAdminEditores = openAdminEditores;

async function cargarEditores() {
  const lista = document.getElementById('editoresLista');
  lista.innerHTML = '<div class="loading">Cargando editores...</div>';

  try {
    EDITORES_CACHE = await api(
      `roster_usuarios?perfil=eq.editor&activo=eq.true&select=*&order=nombre.asc`
    ) || [];
    renderEditores();
  } catch (e) {
    lista.innerHTML = '<div class="empty-list" style="color:var(--c-error)">Error al cargar editores</div>';
  }
}

function renderEditores() {
  const lista = document.getElementById('editoresLista');
  document.getElementById('editoresCount').textContent =
    EDITORES_CACHE.length + (EDITORES_CACHE.length === 1 ? ' editor' : ' editores');

  if (!EDITORES_CACHE.length) {
    lista.innerHTML = `
      <div class="editor-empty">
        <div class="editor-empty-icon"><i class="ti ti-users-group"></i></div>
        <div class="editor-empty-title">No hay editores asignados</div>
        <div class="editor-empty-desc">
          Para que alguien aparezca acá, andá a <strong>Usuarios</strong> y cambiale el perfil a <strong>Editor</strong>.
        </div>
      </div>`;
    return;
  }

  lista.innerHTML = EDITORES_CACHE.map(u => {
    const inicial = (u.nombre || u.usuario || '?').trim().charAt(0).toUpperCase();
    const locales = u.locales_asignados || [];
    const localesTxt = locales.length
      ? locales.map(l => LOCAL_LABELS[l] || l).join(', ')
      : 'Sin locales asignados';
    const localesIco = locales.length ? 'ti-map-pin' : 'ti-map-pin-off';

    const perms = PERMISOS_DEF.map(p => {
      const activo = !!u[p.key];
      const cls = 'permiso-check' + (activo ? ' activo' : '') + (p.tipo === 'admin' ? ' admin-perm' : '');
      const icon = activo ? 'ti-check' : p.icon;
      return `
        <label class="${cls}" onclick="togglePermiso(${u.id}, '${p.key}', this)">
          <i class="ti ${icon}"></i>
          <span>${p.label}</span>
        </label>`;
    }).join('');

    return `
      <div class="editor-card" data-id="${u.id}">
        <div class="editor-card-head">
          <div class="editor-card-avatar">${esc(inicial)}</div>
          <div class="editor-card-info">
            <div class="editor-card-name">${esc(u.nombre || u.usuario)}</div>
            <div class="editor-card-meta">@${esc(u.usuario)}</div>
          </div>
        </div>

        <div class="editor-card-locales">
          <i class="ti ${localesIco}"></i>
          <span>${esc(localesTxt)}</span>
          <button class="editar-locales" onclick="abrirEditarLocales(${u.id})">Editar</button>
        </div>

        <div class="permisos-grid">
          ${perms}
        </div>
      </div>`;
  }).join('');
}

window.togglePermiso = async function(userId, key, labelEl) {
  const user = EDITORES_CACHE.find(u => u.id === userId);
  if (!user) return;

  const nuevoValor = !user[key];

  // Update visual inmediato
  labelEl.classList.toggle('activo', nuevoValor);
  const icon = labelEl.querySelector('i.ti');
  if (nuevoValor) {
    icon.classList.remove(...Array.from(icon.classList).filter(c => c.startsWith('ti-')));
    icon.classList.add('ti-check');
  } else {
    const def = PERMISOS_DEF.find(p => p.key === key);
    icon.classList.remove(...Array.from(icon.classList).filter(c => c.startsWith('ti-')));
    icon.classList.add(def.icon);
  }

  // Actualizar caché local
  user[key] = nuevoValor;

  // Guardar en BD
  try {
    await api(`roster_usuarios?id=eq.${userId}`, {
      method: 'PATCH',
      body: JSON.stringify({ [key]: nuevoValor })
    });
  } catch (err) {
    toast('Error al guardar permiso: ' + ((e && e.message) || e), 'error');
    // Revertir cambio visual
    user[key] = !nuevoValor;
    labelEl.classList.toggle('activo', !nuevoValor);
  }
};

// ============================================
// MODAL: EDITAR LOCALES DE UN EDITOR
// ============================================
window.abrirEditarLocales = function(userId) {
  const user = EDITORES_CACHE.find(u => u.id === userId);
  if (!user) return;
  LOCALES_EDITANDO_ID = userId;

  document.getElementById('localesUserName').innerHTML =
    `<strong>${esc(user.nombre || user.usuario)}</strong>`;

  const asignados = user.locales_asignados || [];

  document.getElementById('localesGrid').innerHTML = getLocalesActivos().map(loc => {
    const activo = asignados.includes(loc);
    return `
      <label class="local-check${activo ? ' activo' : ''}" data-local="${loc}">
        <input type="checkbox" ${activo ? 'checked' : ''}>
        ${esc(LOCAL_LABELS[loc] || loc)}
      </label>`;
  }).join('');

  // Toggle visual
  document.querySelectorAll('#localesGrid .local-check').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      el.classList.toggle('activo');
      const cb = el.querySelector('input');
      cb.checked = el.classList.contains('activo');
    });
  });

  document.getElementById('localesError').textContent = '';
  document.getElementById('modalLocales').classList.add('show');
};

window.closeLocalesModal = function() {
  document.getElementById('modalLocales').classList.remove('show');
};

window.guardarLocales = async function() {
  if (!LOCALES_EDITANDO_ID) return;
  const errBox = document.getElementById('localesError');
  errBox.textContent = '';

  const checks = document.querySelectorAll('#localesGrid .local-check.activo');
  const nuevos = Array.from(checks).map(c => c.dataset.local);

  try {
    await api(`roster_usuarios?id=eq.${LOCALES_EDITANDO_ID}`, {
      method: 'PATCH',
      body: JSON.stringify({ locales_asignados: nuevos.length ? nuevos : null })
    });

    // Actualizar caché
    const user = EDITORES_CACHE.find(u => u.id === LOCALES_EDITANDO_ID);
    if (user) user.locales_asignados = nuevos;

    closeLocalesModal();
    toast('✓ Locales actualizados', 'success');
    renderEditores();
  } catch (err) {
    errBox.textContent = 'Error al guardar: ' + err.message;
  }
};

// ============================================
// LOGOUT
// ============================================
window.doLogout = async function() {
  const ok = await showConfirm({
    title: '¿Cerrar sesión?',
    msg: 'Vas a salir de AZUCAPP. Tendrás que volver a iniciar sesión.',
    type: 'info',
    okLabel: 'Cerrar sesión',
    cancelLabel: 'Cancelar'
  });
  if (!ok) return;
  clearSession();
  currentUser = null;
  currentEmpleado = null;
  semanaActual = null;
  document.getElementById('loginUsuario').value = '';
  document.getElementById('loginPassword').value = '';
  document.getElementById('loginError').textContent = '';
  showView('vLogin');
};

// ============================================
// NAVEGACIÓN
// ============================================
function showView(viewId) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const v = document.getElementById(viewId);
  if (v) v.classList.add('active');
  window.scrollTo(0, 0);
}

// ============================================
// MÓDULO: MIS RESERVAS
// ============================================
function puedeReservas() { return isMaster() || isAdmin() || (currentUser && currentUser.editor_reservas === true); }
let RESERVAS_CLIENTES = [];
let RESERVAS_SOLIC = [];
let RESERVAS_USUARIOS = {};
let RESERVA_EDIT_ID = null;
function _nombreUsuarioReserva(id) { return (id != null && RESERVAS_USUARIOS[id]) ? RESERVAS_USUARIOS[id] : null; }
const RESERVA_ESTADOS = {
  pendiente:  { label: 'Pendiente', color: '#EF9F27' },
  aceptada:   { label: 'Aceptada', color: '#3E86C7' },
  confirmada: { label: 'Confirmada', color: '#4CAF7A' },
  rechazada:  { label: 'Rechazada', color: 'var(--c-error)' },
  cancelada:  { label: 'Eliminada', color: '#888' }
};

async function openMisReservas() {
  if (!puedeReservas()) { showDashboard(); return; }
  showView('vReservas');
  const body = document.getElementById('reservasBody');
  body.innerHTML = '<div class="loading">Cargando...</div>';
  try {
    const cli = await api('reservas_clientes?order=nombre.asc');
    const sol = await api('reservas_solicitudes?order=fecha.desc,id.desc');
    try { const usus = await api('roster_usuarios?select=id,nombre,usuario'); RESERVAS_USUARIOS = {}; (usus || []).forEach(function(u){ RESERVAS_USUARIOS[u.id] = u.nombre || u.usuario; }); } catch (e) {}
    RESERVAS_CLIENTES = cli || [];
    const hoy = hoyStr();
    // Las reservas se ven y se conservan hasta 2 días después de su fecha; recién después se ocultan y se borran.
    // (Antes se borraban al día siguiente según el reloj de cada celular, y un dispositivo con la fecha adelantada borraba reservas de hoy para todos.)
    const limite = addDays(hoy, -2);
    RESERVAS_SOLIC = (sol || []).filter(function(s){ return String(s.fecha).slice(0,10) >= limite; });
    api('reservas_solicitudes?fecha=lt.' + limite, { method: 'DELETE' }).catch(function(){}); // limpieza: solo reservas de hace más de 2 días
  } catch (e) {
    body.innerHTML = '<div class="empty-list" style="color:var(--c-error)">No se pudieron cargar las reservas.</div>';
    return;
  }
  renderReservas();
  marcarReservasVisto();
}
window.openMisReservas = openMisReservas;

function _misLocalesReservas() {
  if (isMaster() || isAdmin()) return getLocalesActivos();
  return (currentUser && currentUser.locales_asignados) || [];
}
function _clienteReserva(id) { return RESERVAS_CLIENTES.find(function(x){ return x.id === id; }) || null; }

function renderReservas() {
  const body = document.getElementById('reservasBody');
  const misLoc = _misLocalesReservas();
  const soy = currentUser ? currentUser.id : null;
  const paraResponder = RESERVAS_SOLIC.filter(function(s){ return misLoc.indexOf(s.local) !== -1; });
  const _idsResp = {}; paraResponder.forEach(function(s){ _idsResp[s.id] = 1; });
  const mias = RESERVAS_SOLIC.filter(function(s){ return s.solicitado_por === soy && !_idsResp[s.id]; });

  let html = '<button class="btn-primary" style="width:100%;margin-bottom:16px" onclick="abrirNuevaReserva()"><i class="ti ti-plus"></i> Nueva solicitud de reserva</button>';
  html += '<div class="est-section-title">Reservas de mis locales (' + paraResponder.length + ')</div>';
  html += paraResponder.length ? paraResponder.map(function(s){ return _reservaCard(s, true); }).join('')
    : '<div class="cierre-hint" style="margin-bottom:14px">No hay reservas en tus locales.</div>';
  html += '<div class="est-section-title" style="margin-top:18px">Mis solicitudes (' + mias.length + ')</div>';
  html += mias.length ? mias.map(function(s){ return _reservaCard(s, false); }).join('')
    : '<div class="cierre-hint">Todavía no cargaste solicitudes.</div>';
  body.innerHTML = html;
}

function _reservaCard(s, puedeResponder) {
  const est = RESERVA_ESTADOS[s.estado] || { label: s.estado, color: '#888' };
  const cli = _clienteReserva(s.cliente_id);
  const pago = ({ cuenta_corriente: 'Cuenta corriente (NO COBRAR)', voucher: 'Voucher (NO COBRAR)', pagado: 'Pagado (NO COBRAR)', cortesia: 'Cortesía (NO COBRAR)' })[s.forma_pago] || 'Presencial';
  const waDigits = (cli && cli.whatsapp) ? String(cli.whatsapp).replace(/[^0-9]/g, '') : '';
  const contacto = cli ? [
    waDigits ? '<a href="https://wa.me/' + waDigits + '" target="_blank" rel="noopener noreferrer" style="color:#25D366;text-decoration:none;font-weight:600"><i class="ti ti-brand-whatsapp"></i> ' + esc(cli.whatsapp) + '</a>' : '',
    cli.email ? '<a href="mailto:' + esc(cli.email) + '" style="color:var(--c-sand);text-decoration:none;font-weight:600"><i class="ti ti-mail"></i> ' + esc(cli.email) + '</a>' : ''
  ].filter(Boolean).join(' · ') : '';
  const extra = [
    (s.menu ? 'Menú: ' + esc(s.menu) : ''),
    (s.cortesias ? 'Cortesías: ' + esc(s.cortesias) : ''),
    (s.restricciones ? 'Restricciones: ' + esc(s.restricciones) : ''),
    (s.otros ? 'Otros: ' + esc(s.otros) : ''),
    (s.respuesta_comentario ? 'Nota: ' + esc(s.respuesta_comentario) : '')
  ].filter(Boolean).join(' · ');
  const localPill = '<span style="display:inline-block;background:var(--c-rust);color:#fff;font-weight:700;font-size:15px;padding:3px 11px;border-radius:8px">' + esc(localLabel(s.local)) + '</span>';
  const fechaChip = '<span style="display:inline-block;background:#2D7FC4;color:#fff;font-weight:700;padding:4px 11px;border-radius:8px;font-size:14px">' +
    fmtFechaCorta(String(s.fecha).slice(0,10)) + (s.hora ? ' · ' + esc(s.hora) + ' hs' : '') + '</span>';
  const misLoc2 = _misLocalesReservas();
  const puedeGestionar = (misLoc2.indexOf(s.local) !== -1) || (s.solicitado_por === (currentUser && currentUser.id));
  const btns = [];
  if (puedeResponder && s.estado === 'pendiente') {
    btns.push('<button class="btn-primary" style="flex:1;min-width:110px" onclick="responderReserva(' + s.id + ', \'aceptada\')"><i class="ti ti-check"></i> Aceptar</button>');
    btns.push('<button class="btn-ghost" style="flex:1;min-width:100px;color:var(--c-error)" onclick="responderReserva(' + s.id + ', \'rechazada\')"><i class="ti ti-x"></i> Rechazar</button>');
  }
  if (puedeResponder && s.estado === 'aceptada') {
    btns.push('<button class="btn-primary" style="flex:1;min-width:120px" onclick="responderReserva(' + s.id + ', \'confirmada\')"><i class="ti ti-calendar-check"></i> Confirmar</button>');
  }
  if (puedeGestionar && s.estado !== 'rechazada' && s.estado !== 'cancelada') btns.push('<button class="btn-ghost" style="flex:0 0 auto" onclick="abrirEditarReserva(' + s.id + ')"><i class="ti ti-pencil"></i> Editar</button>');
  if (puedeGestionar) btns.push('<button class="btn-ghost" style="flex:0 0 auto;color:var(--c-error)" onclick="eliminarReserva(' + s.id + ')"><i class="ti ti-trash"></i> Eliminar</button>');
  const acciones = btns.length ? '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">' + btns.join('') + '</div>' : '';
  const quienCargo = _nombreUsuarioReserva(s.solicitado_por);
  const quienResp = (s.respondido_por != null && s.estado !== 'pendiente') ? _nombreUsuarioReserva(s.respondido_por) : null;
  const autoria = (quienCargo || quienResp) ? '<div class="ped-card-sub" style="margin-top:4px;opacity:.75;font-size:11px"><i class="ti ti-user"></i> Cargó: ' + esc(quienCargo || 'desconocido') + (quienResp ? ' · Respondió: ' + esc(quienResp) : '') + '</div>' : '';
  return '<div class="ped-card" style="margin-bottom:10px">' +
    '<div class="ped-card-top" style="align-items:flex-start">' + localPill +
      '<span style="font-size:11px;font-weight:700;padding:3px 8px;border-radius:10px;background:' + est.color + ';color:#fff;white-space:nowrap">' + est.label + '</span>' +
    '</div>' +
    '<div style="font-size:14px;color:var(--c-cream);font-weight:600;margin-top:6px">' + esc(cli ? cli.nombre : '(cliente sin cargar)') + '</div>' +
    '<div style="margin:8px 0 4px">' + fechaChip + ' <span style="font-size:13px;color:var(--c-cream)"> · ' + (s.pax || 0) + ' pax · ' + pago + '</span></div>' +
    (contacto ? '<div class="ped-card-sub">' + contacto + '</div>' : '') +
    (extra ? '<div class="ped-card-sub" style="margin-top:4px">' + extra + '</div>' : '') +
    autoria +
    acciones +
  '</div>';
}
window.eliminarReserva = async function(id) {
  if (!puedeReservas()) return;
  const s = RESERVAS_SOLIC.find(function(x){ return x.id === id; });
  if (!s) return;
  const cli = _clienteReserva(s.cliente_id);
  // Si ya está eliminada (cancelada), la segunda eliminación la borra definitivamente
  if (s.estado === 'cancelada') {
    const ok2 = await showConfirm({ title: 'Borrar definitivamente', msg: 'Esta reserva ya está eliminada. ¿Borrarla definitivamente de la pantalla? No se puede deshacer.', type: 'warning', okLabel: 'Sí, borrar', cancelLabel: 'Cancelar' });
    if (!ok2) return;
    try {
      await api('reservas_solicitudes?id=eq.' + id, { method: 'DELETE' });
      toast('✓ Reserva borrada', 'success');
      await openMisReservas();
    } catch (e) { toast('No se pudo borrar: ' + ((e && e.message) || e), 'error'); }
    return;
  }
  const ok = await showConfirm({ title: 'Eliminar reserva', msg: 'Vas a eliminar la reserva de ' + (cli ? cli.nombre : 'el cliente') + ' en ' + localLabel(s.local) + '.\n\nQueda registrada como Eliminada con el motivo. ¿Confirmás?', type: 'warning', okLabel: 'Sí, eliminar', cancelLabel: 'Cancelar' });
  if (!ok) return;
  const motivo = window.prompt('Motivo de la eliminación (opcional):', '');
  if (motivo === null) return;
  try {
    await api('reservas_solicitudes?id=eq.' + id, { method: 'PATCH', body: JSON.stringify({ estado: 'cancelada', respuesta_comentario: (motivo.trim() || null), respondido_por: currentUser ? currentUser.id : null, actualizado_en: new Date().toISOString() }) });
    toast('✓ Reserva eliminada', 'success');
    await openMisReservas();
  } catch (e) { toast('No se pudo eliminar: ' + ((e && e.message) || e), 'error'); }
};
function _resLlenarHoras() {
  const h = document.getElementById('resHoraH');
  if (!h) return;
  let o = '<option value="">--</option>';
  for (let i = 0; i < 24; i++) { const v = String(i).padStart(2, '0'); o += '<option value="' + v + '">' + v + '</option>'; }
  h.innerHTML = o;
}

function _resLlenarSelectores(clienteSel) {
  const locs = getLocalesActivos().filter(function(l){ return !/transversal/i.test(l); });
  document.getElementById('resLocal').innerHTML = locs.map(function(l){ return '<option value="' + esc(l) + '">' + esc(localLabel(l)) + '</option>'; }).join('');
  document.getElementById('resCliente').innerHTML = '<option value="">— Elegí un cliente —</option>' +
    RESERVAS_CLIENTES.map(function(c){ return '<option value="' + c.id + '"' + (String(c.id) === String(clienteSel) ? ' selected' : '') + '>' + esc(c.nombre) + '</option>'; }).join('') +
    '<option value="__nuevo__">+ Cargar cliente nuevo</option>';
}
window.abrirNuevaReserva = function() {
  if (!puedeReservas()) return;
  RESERVA_EDIT_ID = null;
  document.getElementById('resModalTitulo').textContent = 'Nueva solicitud de reserva';
  document.getElementById('resGuardarBtn').textContent = 'Enviar solicitud';
  _resLlenarSelectores(null);
  _resLlenarHoras();
  document.getElementById('resNuevoClienteBox').style.display = 'none';
  ['resFecha','resPax','resMenu','resCortesias','resRestricciones','resOtros','resCliNombre','resCliEmail','resCliWa','resCliCodigo'].forEach(function(id){ const el = document.getElementById(id); if (el) el.value = ''; });
  document.getElementById('resHoraH').value = ''; document.getElementById('resHoraM').value = '00';
  const pais = document.getElementById('resCliPais'); if (pais) pais.value = '+54';
  document.getElementById('resCliCodigo').style.display = 'none';
  document.getElementById('resPago').value = 'presencial';
  document.getElementById('resError').textContent = '';
  document.getElementById('modalNuevaReserva').classList.add('show');
};
window.abrirEditarReserva = function(id) {
  if (!puedeReservas()) return;
  const s = RESERVAS_SOLIC.find(function(x){ return x.id === id; });
  if (!s) return;
  RESERVA_EDIT_ID = id;
  document.getElementById('resModalTitulo').textContent = 'Editar solicitud';
  document.getElementById('resGuardarBtn').textContent = 'Guardar cambios';
  _resLlenarSelectores(s.cliente_id);
  _resLlenarHoras();
  document.getElementById('resNuevoClienteBox').style.display = 'none';
  document.getElementById('resLocal').value = s.local;
  document.getElementById('resFecha').value = s.fecha ? String(s.fecha).slice(0,10) : '';
  const _hh = s.hora ? String(s.hora).slice(0,2) : '';
  const _mm = s.hora ? String(s.hora).slice(3,5) : '00';
  document.getElementById('resHoraH').value = _hh;
  document.getElementById('resHoraM').value = (['00','15','30','45'].indexOf(_mm) !== -1 ? _mm : '00');
  document.getElementById('resPax').value = s.pax != null ? s.pax : '';
  document.getElementById('resPago').value = s.forma_pago || 'presencial';
  ['resCliNombre','resCliEmail','resCliWa','resCliCodigo'].forEach(function(id){ const el = document.getElementById(id); if (el) el.value = ''; });
  const _p = document.getElementById('resCliPais'); if (_p) _p.value = '+54';
  document.getElementById('resCliCodigo').style.display = 'none';
  document.getElementById('resMenu').value = s.menu || '';
  document.getElementById('resCortesias').value = s.cortesias || '';
  document.getElementById('resRestricciones').value = s.restricciones || '';
  document.getElementById('resOtros').value = s.otros || '';
  document.getElementById('resError').textContent = '';
  document.getElementById('modalNuevaReserva').classList.add('show');
};
window.closeNuevaReserva = function() { document.getElementById('modalNuevaReserva').classList.remove('show'); };
window.resClienteChange = function() {
  const v = document.getElementById('resCliente').value;
  document.getElementById('resNuevoClienteBox').style.display = (v === '__nuevo__') ? '' : 'none';
};
window.resPaisChange = function() {
  const v = document.getElementById('resCliPais').value;
  document.getElementById('resCliCodigo').style.display = (v === 'otro') ? '' : 'none';
};
window.guardarReserva = async function() {
  const err = document.getElementById('resError'); err.textContent = '';
  const local = document.getElementById('resLocal').value;
  const fecha = document.getElementById('resFecha').value;
  const _hh = document.getElementById('resHoraH').value;
  const hora = _hh ? (_hh + ':' + document.getElementById('resHoraM').value) : '';
  const pax = parseInt(document.getElementById('resPax').value, 10);
  const pago = document.getElementById('resPago').value;
  if (!local) { err.textContent = 'Elegí el punto de venta.'; return; }
  if (!fecha) { err.textContent = 'Elegí la fecha.'; return; }
  if (isNaN(pax) || pax <= 0) { err.textContent = 'Cargá la cantidad de personas.'; return; }
  let clienteId = document.getElementById('resCliente').value;
  const btn = document.getElementById('resGuardarBtn'); btn.disabled = true; const t = btn.textContent; btn.textContent = 'Guardando...';
  try {
    if (clienteId === '__nuevo__' || !clienteId) {
      const nom = document.getElementById('resCliNombre').value.trim();
      if (!nom) { err.textContent = 'Cargá el nombre o razón social del cliente.'; btn.disabled = false; btn.textContent = t; return; }
      const pais = document.getElementById('resCliPais').value;
      const cod = (pais === 'otro') ? (document.getElementById('resCliCodigo').value.trim() || '') : pais;
      const numRaw = document.getElementById('resCliWa').value.trim();
      const wa = numRaw ? (cod + numRaw.replace(/[^0-9]/g, '')) : null;
      const nuevo = { nombre: nom, email: document.getElementById('resCliEmail').value.trim() || null, whatsapp: wa, creado_por: currentUser ? currentUser.id : null };
      const res = await api('reservas_clientes', { method: 'POST', body: JSON.stringify(nuevo) });
      const c = Array.isArray(res) ? res[0] : res;
      clienteId = c.id;
    }
    const campos = {
      cliente_id: parseInt(clienteId, 10), local: local, fecha: fecha, hora: hora || null, pax: pax,
      forma_pago: pago,
      menu: document.getElementById('resMenu').value.trim() || null,
      cortesias: document.getElementById('resCortesias').value.trim() || null,
      restricciones: document.getElementById('resRestricciones').value.trim() || null,
      otros: document.getElementById('resOtros').value.trim() || null,
      actualizado_en: new Date().toISOString()
    };
    if (RESERVA_EDIT_ID) {
      await api('reservas_solicitudes?id=eq.' + RESERVA_EDIT_ID, { method: 'PATCH', body: JSON.stringify(campos) });
      toast('✓ Reserva actualizada', 'success');
    } else {
      campos.estado = 'pendiente'; campos.solicitado_por = currentUser ? currentUser.id : null; campos.creado_en = new Date().toISOString();
      await api('reservas_solicitudes', { method: 'POST', body: JSON.stringify(campos) });
      toast('✓ Solicitud enviada', 'success');
    }
    closeNuevaReserva();
    await openMisReservas();
  } catch (e) { err.textContent = 'No se pudo guardar: ' + ((e && e.message) || e); }
  finally { btn.disabled = false; btn.textContent = t; }
};
window.responderReserva = async function(id, estado) {
  if (!puedeReservas()) return;
  const s = RESERVAS_SOLIC.find(function(x){ return x.id === id; });
  if (!s) return;
  const cli = _clienteReserva(s.cliente_id);
  const LBL = { aceptada: 'ACEPTADA', confirmada: 'CONFIRMADA', rechazada: 'RECHAZADA' };
  const nota = estado === 'aceptada' ? '\n\n(Indica que el encargado del local recibió la solicitud y se pone en contacto con el cliente.)'
    : (estado === 'confirmada' ? '\n\n(La reserva queda confirmada / OK.)' : '');
  const ok = await showConfirm({ title: 'Reserva', msg: 'Vas a marcar como ' + (LBL[estado] || estado) + ' la reserva de ' + (cli ? cli.nombre : 'el cliente') + '.' + nota + '\n\n¿Confirmás?', okLabel: 'Sí', cancelLabel: 'Cancelar' });
  if (!ok) return;
  const patch = { estado: estado, respondido_por: currentUser ? currentUser.id : null, actualizado_en: new Date().toISOString() };
  if (estado === 'rechazada') {
    const motivo = window.prompt('Motivo del rechazo (opcional):', '');
    if (motivo === null) return;
    patch.respuesta_comentario = motivo.trim() || null;
  }
  try {
    await api('reservas_solicitudes?id=eq.' + id, { method: 'PATCH', body: JSON.stringify(patch) });
    toast('✓ Reserva actualizada', 'success');
    await openMisReservas();
  } catch (e) { toast('No se pudo actualizar: ' + ((e && e.message) || e), 'error'); }
};

// ============================================
// MÓDULO: MIS EVENTOS
// ============================================
function puedeVerEventos() { return isMaster() || isAdmin() || (currentUser && (currentUser.editor_eventos === true || currentUser.eventos === true)); }
function puedeEditarEventos() { return isMaster() || isAdmin() || (currentUser && currentUser.editor_eventos === true); }
let EVENTOS_LISTA = [];
let EVENTO_EDIT_ID = null;
let EVENTO_VIENDO_ID = null;
const EVENTO_TIPOS = { cocktail:'Cocktail', desayuno:'Desayuno', almuerzo:'Almuerzo', cena:'Cena', otro:'Otro' };
function _evMoney(v, mon) {
  if (v == null || v === '') return '—';
  return ((mon === 'USD') ? 'US$ ' : '$ ') + formatNumber(Math.round(parseFloat(v) || 0));
}
async function openMisEventos() {
  if (!puedeVerEventos()) { showDashboard(); return; }
  showView('vEventos');
  const body = document.getElementById('eventosBody');
  body.innerHTML = '<div class="loading">Cargando...</div>';
  try {
    EVENTOS_LISTA = (await api('eventos?order=fecha.desc,id.desc')) || [];
    RESERVAS_CLIENTES = (await api('reservas_clientes?order=nombre.asc')) || [];
  } catch (e) {
    body.innerHTML = '<div class="empty-list" style="color:var(--c-error)">No se pudieron cargar los eventos.</div>';
    return;
  }
  renderEventos();
}
window.openMisEventos = openMisEventos;
function renderEventos() {
  const body = document.getElementById('eventosBody');
  let html = '';
  if (puedeEditarEventos()) html += '<button class="btn-primary" style="width:100%;margin-bottom:16px" onclick="abrirNuevoEvento()"><i class="ti ti-plus"></i> Nuevo evento</button>';
  if (!EVENTOS_LISTA.length) { html += '<div class="cierre-hint">Todavía no hay eventos cargados.</div>'; body.innerHTML = html; return; }
  html += EVENTOS_LISTA.map(function(ev){
    const cli = _clienteReserva(ev.cliente_id);
    const estCol = ev.estado === 'confirmado' ? '#4CAF7A' : '#EF9F27';
    const estLbl = ev.estado === 'confirmado' ? 'Confirmado' : 'Pendiente';
    return '<div class="ped-card" style="margin-bottom:10px;cursor:pointer" onclick="verEvento(' + ev.id + ')">' +
      '<div class="ped-card-top" style="align-items:flex-start">' +
        '<span style="display:inline-block;background:var(--c-rust);color:#fff;font-weight:700;font-size:15px;padding:3px 11px;border-radius:8px">' + esc(localLabel(ev.local)) + '</span>' +
        '<span style="font-size:11px;font-weight:700;padding:3px 8px;border-radius:10px;background:' + estCol + ';color:#fff">' + estLbl + '</span>' +
      '</div>' +
      '<div style="font-size:14px;color:var(--c-cream);font-weight:600;margin-top:6px">' + esc(cli ? cli.nombre : '(sin cliente)') + '</div>' +
      '<div style="margin:8px 0 4px"><span style="display:inline-block;background:#2D7FC4;color:#fff;font-weight:700;padding:4px 11px;border-radius:8px;font-size:14px">' + (ev.fecha ? fmtFechaCorta(String(ev.fecha).slice(0,10)) : 'sin fecha') + (ev.horario ? ' · ' + esc(ev.horario) + ' hs' : '') + '</span><span style="font-size:13px;color:var(--c-cream)"> · ' + (ev.pax || 0) + ' pax · ' + (EVENTO_TIPOS[ev.tipo] || '—') + '</span></div>' +
      '<div class="ped-card-sub" style="margin-top:2px">Total: ' + _evMoney(ev.total_facturar, ev.total_mon) + '</div>' +
    '</div>';
  }).join('');
  body.innerHTML = html;
}
window.verEvento = function(id) {
  const ev = EVENTOS_LISTA.find(function(x){ return x.id === id; });
  if (!ev) return;
  EVENTO_VIENDO_ID = id;
  const cli = _clienteReserva(ev.cliente_id);
  const row = function(k, v){ return (v !== '' && v != null) ? '<div style="display:flex;justify-content:space-between;gap:12px;padding:5px 0;border-bottom:1px solid var(--c-cream-border)"><span style="color:var(--c-muted)">' + k + '</span><span style="text-align:right;font-weight:600">' + v + '</span></div>' : ''; };
  const sec = function(t){ return '<div class="cierre-section-title" style="margin-top:14px">' + t + '</div>'; };
  let h = '';
  h += sec('Datos básicos');
  h += row('Cliente', cli ? esc(cli.nombre) : '—');
  h += row('Local', esc(localLabel(ev.local)));
  h += row('Fecha', ev.fecha ? fmtFechaCorta(String(ev.fecha).slice(0,10)) : '');
  h += row('Horario', esc(ev.horario || ''));
  h += row('Pax', ev.pax != null ? ev.pax : '');
  h += row('Estado', ev.estado === 'confirmado' ? 'Confirmado' : 'Pendiente');
  h += sec('Propuesta');
  h += row('Tipo', EVENTO_TIPOS[ev.tipo] || '');
  h += row('Menú', esc(ev.menu || ''));
  h += row('Bebidas', esc(ev.bebidas || ''));
  h += row('Maridaje', esc(ev.maridaje || ''));
  h += row('Observaciones', esc(ev.prop_obs || ''));
  h += sec('Necesidades operativas');
  h += row('Alq. mobiliario', esc(ev.alq_mobiliario || ''));
  h += row('Alq. vajilla', esc(ev.alq_vajilla || ''));
  h += row('Alq. cristalería', esc(ev.alq_cristaleria || ''));
  h += row('Alq. técnica', esc(ev.alq_tecnica || ''));
  h += row('Otros alquileres', esc(ev.alq_otros || ''));
  h += row('Personal adicional', esc(ev.personal_adicional || ''));
  h += row('Observaciones', esc(ev.op_obs || ''));
  h += sec('Condiciones comerciales');
  h += row('Precio por pax', _evMoney(ev.precio_pax, ev.precio_pax_mon));
  h += row('Alquileres', _evMoney(ev.alquileres, ev.alquileres_mon));
  h += row('Total a facturar', _evMoney(ev.total_facturar, ev.total_mon));
  h += row('Seña', (ev.sena != null && ev.sena !== '') ? (_evMoney(ev.sena, ev.sena_mon) + ' (' + (ev.sena_estado === 'pagada' ? 'Pagada' : 'Pendiente') + ')') : '');
  h += row('Saldo a pagar', _evMoney(ev.saldo, ev.saldo_mon));
  h += row('Cond. de venta', esc(ev.cond_venta || ''));
  h += row('Comisiones', esc(ev.comisiones || ''));
  h += row('Observaciones', esc(ev.com_obs || ''));
  document.getElementById('eventoDetalleBody').innerHTML = h;
  const ed = puedeEditarEventos();
  document.getElementById('eventoDetalleEditar').style.display = ed ? '' : 'none';
  document.getElementById('eventoDetalleEliminar').style.display = ed ? '' : 'none';
  document.getElementById('modalEventoDetalle').classList.add('show');
};
window.closeEventoDetalle = function() { document.getElementById('modalEventoDetalle').classList.remove('show'); };
window.editarEventoDesdeDetalle = function() { const id = EVENTO_VIENDO_ID; closeEventoDetalle(); abrirEditarEvento(id); };
window.eliminarEventoDesdeDetalle = function() { eliminarEvento(EVENTO_VIENDO_ID); };
function _evLlenarHoras() {
  let o = '<option value="">--</option>';
  for (let i = 0; i < 24; i++) { const v = String(i).padStart(2, '0'); o += '<option value="' + v + '">' + v + '</option>'; }
  ['evHorDH','evHorHH'].forEach(function(id){ const el = document.getElementById(id); if (el) el.innerHTML = o; });
}
function _evSetHorario(str) {
  const parts = String(str || '').split(' a ');
  const setPair = function(hId, mId, val) {
    const m = /^(\d{1,2}):(\d{2})/.exec((val || '').trim());
    document.getElementById(hId).value = m ? String(parseInt(m[1], 10)).padStart(2, '0') : '';
    const mm = m ? m[2] : '00';
    document.getElementById(mId).value = (['00','15','30','45'].indexOf(mm) !== -1 ? mm : '00');
  };
  setPair('evHorDH','evHorDM', parts[0]);
  setPair('evHorHH','evHorHM', parts[1] || '');
}
function _evHorarioValor() {
  const hd = document.getElementById('evHorDH').value;
  const hh = document.getElementById('evHorHH').value;
  const desde = hd ? (hd + ':' + document.getElementById('evHorDM').value) : '';
  const hasta = hh ? (hh + ':' + document.getElementById('evHorHM').value) : '';
  return desde ? (desde + (hasta ? ' a ' + hasta : '')) : (hasta || null);
}
function _evLlenarSelectores(clienteSel) {
  const locs = getLocalesActivos().filter(function(l){ return !/transversal/i.test(l); });
  document.getElementById('evLocal').innerHTML = locs.map(function(l){ return '<option value="' + esc(l) + '">' + esc(localLabel(l)) + '</option>'; }).join('');
  document.getElementById('evCliente').innerHTML = '<option value="">— Elegí un cliente —</option>' +
    RESERVAS_CLIENTES.map(function(c){ return '<option value="' + c.id + '"' + (String(c.id) === String(clienteSel) ? ' selected' : '') + '>' + esc(c.nombre) + '</option>'; }).join('') +
    '<option value="__nuevo__">+ Cargar cliente nuevo</option>';
}
function _evReset() {
  ['evCliNombre','evCliEmail','evCliWa','evCliCodigo','evFecha','evPax','evMenu','evBebidas','evMaridaje','evPropObs','evAlqMobiliario','evAlqVajilla','evAlqCristaleria','evAlqTecnica','evAlqOtros','evPersonalAdic','evOpObs','evPrecioPax','evAlquileres','evTotal','evSena','evSaldo','evCondVenta','evComisiones','evComObs'].forEach(function(id){ const el = document.getElementById(id); if (el) el.value = ''; });
  ['evPrecioPaxMon','evAlquileresMon','evTotalMon','evSenaMon','evSaldoMon'].forEach(function(id){ const el = document.getElementById(id); if (el) el.value = 'ARS'; });
  document.getElementById('evEstado').value = 'pendiente';
  document.getElementById('evTipo').value = 'cocktail';
  document.getElementById('evSenaEstado').value = 'pendiente';
  _evLlenarHoras();
  document.getElementById('evHorDH').value = ''; document.getElementById('evHorHH').value = '';
  document.getElementById('evHorDM').value = '00'; document.getElementById('evHorHM').value = '00';
  const p = document.getElementById('evCliPais'); if (p) p.value = '+54';
  document.getElementById('evCliCodigo').style.display = 'none';
  document.getElementById('evNuevoClienteBox').style.display = 'none';
  document.getElementById('evError').textContent = '';
}
window.abrirNuevoEvento = function() {
  if (!puedeEditarEventos()) return;
  EVENTO_EDIT_ID = null;
  document.getElementById('evModalTitulo').textContent = 'Nuevo evento';
  document.getElementById('evGuardarBtn').textContent = 'Guardar evento';
  _evLlenarSelectores(null);
  _evReset();
  document.getElementById('modalEventoForm').classList.add('show');
};
function abrirEditarEvento(id) {
  if (!puedeEditarEventos()) return;
  const ev = EVENTOS_LISTA.find(function(x){ return x.id === id; });
  if (!ev) return;
  EVENTO_EDIT_ID = id;
  document.getElementById('evModalTitulo').textContent = 'Editar evento';
  document.getElementById('evGuardarBtn').textContent = 'Guardar cambios';
  _evLlenarSelectores(ev.cliente_id);
  _evReset();
  const set = function(id2, v){ const el = document.getElementById(id2); if (el) el.value = (v != null ? v : ''); };
  document.getElementById('evLocal').value = ev.local || '';
  set('evFecha', ev.fecha ? String(ev.fecha).slice(0,10) : ''); _evSetHorario(ev.horario); set('evPax', ev.pax);
  document.getElementById('evEstado').value = ev.estado || 'pendiente';
  document.getElementById('evTipo').value = ev.tipo || 'cocktail';
  set('evMenu', ev.menu); set('evBebidas', ev.bebidas); set('evMaridaje', ev.maridaje); set('evPropObs', ev.prop_obs);
  set('evAlqMobiliario', ev.alq_mobiliario); set('evAlqVajilla', ev.alq_vajilla); set('evAlqCristaleria', ev.alq_cristaleria); set('evAlqTecnica', ev.alq_tecnica); set('evAlqOtros', ev.alq_otros); set('evPersonalAdic', ev.personal_adicional); set('evOpObs', ev.op_obs);
  set('evPrecioPax', ev.precio_pax); document.getElementById('evPrecioPaxMon').value = ev.precio_pax_mon || 'ARS';
  set('evAlquileres', ev.alquileres); document.getElementById('evAlquileresMon').value = ev.alquileres_mon || 'ARS';
  set('evTotal', ev.total_facturar); document.getElementById('evTotalMon').value = ev.total_mon || 'ARS';
  set('evSena', ev.sena); document.getElementById('evSenaMon').value = ev.sena_mon || 'ARS'; document.getElementById('evSenaEstado').value = ev.sena_estado || 'pendiente';
  set('evSaldo', ev.saldo); document.getElementById('evSaldoMon').value = ev.saldo_mon || 'ARS';
  set('evCondVenta', ev.cond_venta); set('evComisiones', ev.comisiones); set('evComObs', ev.com_obs);
  document.getElementById('modalEventoForm').classList.add('show');
}
window.closeEventoForm = function() { document.getElementById('modalEventoForm').classList.remove('show'); };
window.evClienteChange = function() { document.getElementById('evNuevoClienteBox').style.display = (document.getElementById('evCliente').value === '__nuevo__') ? '' : 'none'; };
window.evPaisChange = function() { document.getElementById('evCliCodigo').style.display = (document.getElementById('evCliPais').value === 'otro') ? '' : 'none'; };
window.guardarEvento = async function() {
  if (!puedeEditarEventos()) return;
  const err = document.getElementById('evError'); err.textContent = '';
  const local = document.getElementById('evLocal').value;
  if (!local) { err.textContent = 'Elegí el local.'; return; }
  let clienteId = document.getElementById('evCliente').value;
  const numOrNull = function(id){ const v = parseFloat(document.getElementById(id).value); return isFinite(v) ? v : null; };
  const txtOrNull = function(id){ const v = (document.getElementById(id).value || '').trim(); return v || null; };
  const btn = document.getElementById('evGuardarBtn'); btn.disabled = true; const t = btn.textContent; btn.textContent = 'Guardando...';
  try {
    if (clienteId === '__nuevo__' || !clienteId) {
      const nom = document.getElementById('evCliNombre').value.trim();
      if (!nom) { err.textContent = 'Elegí un cliente o cargá uno nuevo (nombre requerido).'; btn.disabled = false; btn.textContent = t; return; }
      const pais = document.getElementById('evCliPais').value;
      const cod = (pais === 'otro') ? (document.getElementById('evCliCodigo').value.trim() || '') : pais;
      const numRaw = document.getElementById('evCliWa').value.trim();
      const wa = numRaw ? (cod + numRaw.replace(/[^0-9]/g, '')) : null;
      const res = await api('reservas_clientes', { method: 'POST', body: JSON.stringify({ nombre: nom, email: document.getElementById('evCliEmail').value.trim() || null, whatsapp: wa, creado_por: currentUser ? currentUser.id : null }) });
      clienteId = (Array.isArray(res) ? res[0] : res).id;
    }
    const rec = {
      cliente_id: clienteId ? parseInt(clienteId, 10) : null, local: local,
      fecha: document.getElementById('evFecha').value || null, horario: _evHorarioValor(),
      pax: (function(){ const v = parseInt(document.getElementById('evPax').value, 10); return isFinite(v) ? v : null; })(),
      estado: document.getElementById('evEstado').value, tipo: document.getElementById('evTipo').value,
      menu: txtOrNull('evMenu'), bebidas: txtOrNull('evBebidas'), maridaje: txtOrNull('evMaridaje'), prop_obs: txtOrNull('evPropObs'),
      alq_mobiliario: txtOrNull('evAlqMobiliario'), alq_vajilla: txtOrNull('evAlqVajilla'), alq_cristaleria: txtOrNull('evAlqCristaleria'), alq_tecnica: txtOrNull('evAlqTecnica'), alq_otros: txtOrNull('evAlqOtros'), personal_adicional: txtOrNull('evPersonalAdic'), op_obs: txtOrNull('evOpObs'),
      precio_pax: numOrNull('evPrecioPax'), precio_pax_mon: document.getElementById('evPrecioPaxMon').value,
      alquileres: numOrNull('evAlquileres'), alquileres_mon: document.getElementById('evAlquileresMon').value,
      total_facturar: numOrNull('evTotal'), total_mon: document.getElementById('evTotalMon').value,
      sena: numOrNull('evSena'), sena_mon: document.getElementById('evSenaMon').value, sena_estado: document.getElementById('evSenaEstado').value,
      saldo: numOrNull('evSaldo'), saldo_mon: document.getElementById('evSaldoMon').value,
      cond_venta: txtOrNull('evCondVenta'), comisiones: txtOrNull('evComisiones'), com_obs: txtOrNull('evComObs'),
      actualizado_en: new Date().toISOString()
    };
    if (EVENTO_EDIT_ID) {
      await api('eventos?id=eq.' + EVENTO_EDIT_ID, { method: 'PATCH', body: JSON.stringify(rec) });
      toast('✓ Evento actualizado', 'success');
    } else {
      rec.creado_por = currentUser ? currentUser.id : null; rec.creado_en = new Date().toISOString();
      await api('eventos', { method: 'POST', body: JSON.stringify(rec) });
      toast('✓ Evento guardado', 'success');
    }
    closeEventoForm();
    await openMisEventos();
  } catch (e) { err.textContent = 'No se pudo guardar: ' + ((e && e.message) || e); }
  finally { btn.disabled = false; btn.textContent = t; }
};
window.eliminarEvento = async function(id) {
  if (!puedeEditarEventos()) return;
  const ok = await showConfirm({ title: 'Eliminar evento', msg: 'Vas a eliminar este evento. No se puede deshacer.\n\n¿Confirmás?', type: 'warning', okLabel: 'Sí, eliminar', cancelLabel: 'Cancelar' });
  if (!ok) return;
  try { await api('eventos?id=eq.' + id, { method: 'DELETE' }); toast('✓ Evento eliminado', 'success'); closeEventoDetalle(); await openMisEventos(); }
  catch (e) { toast('No se pudo eliminar: ' + ((e && e.message) || e), 'error'); }
};

// ============================================
// MÓDULO: CLIENTES (Administración)
// ============================================
let CLIENTES_LISTA = [];
let CLIENTE_EDIT_ID = null;
async function openAdminClientes() {
  if (!isMaster() && !isAdmin()) { showDashboard(); return; }
  showView('vClientes');
  const cont = document.getElementById('clientesLista');
  cont.innerHTML = '<div class="loading">Cargando...</div>';
  try { CLIENTES_LISTA = await api('reservas_clientes?order=nombre.asc') || []; }
  catch (e) { cont.innerHTML = '<div class="empty-list" style="color:var(--c-error)">No se pudieron cargar los clientes.</div>'; return; }
  renderClientes();
}
window.openAdminClientes = openAdminClientes;
function renderClientes() {
  const cont = document.getElementById('clientesLista');
  if (!cont) return;
  const q = normalizar((document.getElementById('clienteSearch') || {}).value || '');
  const list = CLIENTES_LISTA.filter(function(c){ return !q || normalizar(c.nombre || '').indexOf(q) !== -1; });
  if (!list.length) { cont.innerHTML = '<div class="empty-list">No hay clientes' + (q ? ' con ese nombre' : '') + '.</div>'; return; }
  cont.innerHTML = list.map(function(c){
    const wa = c.whatsapp ? String(c.whatsapp).replace(/[^0-9]/g, '') : '';
    const sub1 = [ (c.cuit ? 'CUIT/CUIL: ' + esc(c.cuit) : ''), (c.contacto ? 'Contacto: ' + esc(c.contacto) : '') ].filter(Boolean).join(' · ');
    const sub2 = [
      wa ? '<a href="https://wa.me/' + wa + '" target="_blank" rel="noopener" style="color:#25D366;text-decoration:none"><i class="ti ti-brand-whatsapp"></i> ' + esc(c.whatsapp) + '</a>' : '',
      c.email ? '<a href="mailto:' + esc(c.email) + '" style="color:var(--c-sand);text-decoration:none"><i class="ti ti-mail"></i> ' + esc(c.email) + '</a>' : ''
    ].filter(Boolean).join(' · ');
    return '<div class="ped-card" style="margin-bottom:8px">' +
      '<div class="ped-card-top" style="align-items:center"><span class="ped-local">' + esc(c.nombre) + '</span>' +
      '<span style="display:flex;gap:4px"><button class="btn-ghost" style="padding:5px 9px" onclick="abrirEditarCliente(' + c.id + ')"><i class="ti ti-pencil"></i></button>' +
      '<button class="btn-ghost" style="padding:5px 9px;color:var(--c-error)" onclick="eliminarCliente(' + c.id + ')"><i class="ti ti-trash"></i></button></span></div>' +
      (sub1 ? '<div class="ped-card-sub">' + sub1 + '</div>' : '') +
      (sub2 ? '<div class="ped-card-sub" style="margin-top:2px">' + sub2 + '</div>' : '') +
    '</div>';
  }).join('');
}
window.renderClientes = renderClientes;
window.abrirNuevoCliente = function() {
  CLIENTE_EDIT_ID = null;
  document.getElementById('cliModalTitulo').textContent = 'Nuevo cliente';
  ['cliNombre','cliCuit','cliContacto','cliEmail','cliWhatsapp'].forEach(function(id){ document.getElementById(id).value = ''; });
  document.getElementById('cliError').textContent = '';
  document.getElementById('modalCliente').classList.add('show');
};
window.abrirEditarCliente = function(id) {
  const c = CLIENTES_LISTA.find(function(x){ return x.id === id; });
  if (!c) return;
  CLIENTE_EDIT_ID = id;
  document.getElementById('cliModalTitulo').textContent = 'Editar cliente';
  document.getElementById('cliNombre').value = c.nombre || '';
  document.getElementById('cliCuit').value = c.cuit || '';
  document.getElementById('cliContacto').value = c.contacto || '';
  document.getElementById('cliEmail').value = c.email || '';
  document.getElementById('cliWhatsapp').value = c.whatsapp || '';
  document.getElementById('cliError').textContent = '';
  document.getElementById('modalCliente').classList.add('show');
};
window.closeCliente = function() { document.getElementById('modalCliente').classList.remove('show'); };
window.guardarCliente = async function() {
  const err = document.getElementById('cliError'); err.textContent = '';
  const nombre = document.getElementById('cliNombre').value.trim();
  if (!nombre) { err.textContent = 'Cargá el nombre o razón social.'; return; }
  const rec = {
    nombre: nombre,
    cuit: document.getElementById('cliCuit').value.trim() || null,
    contacto: document.getElementById('cliContacto').value.trim() || null,
    email: document.getElementById('cliEmail').value.trim() || null,
    whatsapp: document.getElementById('cliWhatsapp').value.trim() || null
  };
  const btn = document.getElementById('cliGuardarBtn'); btn.disabled = true; const t = btn.textContent; btn.textContent = 'Guardando...';
  try {
    if (CLIENTE_EDIT_ID) { await api('reservas_clientes?id=eq.' + CLIENTE_EDIT_ID, { method: 'PATCH', body: JSON.stringify(rec) }); toast('✓ Cliente actualizado', 'success'); }
    else { rec.creado_por = currentUser ? currentUser.id : null; await api('reservas_clientes', { method: 'POST', body: JSON.stringify(rec) }); toast('✓ Cliente creado', 'success'); }
    closeCliente();
    await openAdminClientes();
  } catch (e) { err.textContent = 'No se pudo guardar: ' + ((e && e.message) || e); }
  finally { btn.disabled = false; btn.textContent = t; }
};
window.eliminarCliente = async function(id) {
  const c = CLIENTES_LISTA.find(function(x){ return x.id === id; });
  if (!c) return;
  const ok = await showConfirm({ title: 'Eliminar cliente', msg: 'Vas a eliminar a "' + c.nombre + '". Las reservas o eventos asociados quedan sin cliente.\n\n¿Confirmás?', type: 'warning', okLabel: 'Sí, eliminar', cancelLabel: 'Cancelar' });
  if (!ok) return;
  try { await api('reservas_clientes?id=eq.' + id, { method: 'DELETE' }); toast('✓ Cliente eliminado', 'success'); await openAdminClientes(); }
  catch (e) { toast('No se pudo eliminar: ' + ((e && e.message) || e), 'error'); }
};

// ============================================
// ADMIN: PLAN DE CUENTAS (Panel de Resultados)
// ============================================
let PLAN_CUENTAS = [], PC_EDIT_ID = null, PC_CTX = { grupo: '', parent_id: null };
const PC_GRUPOS = [
  ['VN', 'VN · Ventas Netas', '#2E7D32'],
  ['CM', 'CM · Costo de Mercadería', '#C77DAE'],
  ['CL', 'CL · Costo Laboral', '#C87A2C'],
  ['GO', 'GO · Gastos Operativos', '#2D7FC4'],
  ['GA', 'GA · Gastos Azuca', '#6FA8DC'],
  ['SOCIOS', 'Otros Egresos (fuera del P&L)', '#8A6D3B']
];
// Prefijo corto para mostrar el grupo en los desplegables de cuenta (el código interno sigue siendo SOCIOS).
const PC_GRUPO_PREFIJO = { VN: 'VN', CM: 'CM', CL: 'CL', GO: 'GO', GA: 'GA', SOCIOS: 'Otros Egr.' };
async function openAdminPlanCuentas() {
  if (!isMaster() && !isAdmin()) { showDashboard(); return; }
  showView('vPlanCuentas');
  const cont = document.getElementById('planCuentasLista');
  cont.innerHTML = '<div class="loading">Cargando...</div>';
  try { PLAN_CUENTAS = await api('plan_cuentas?order=grupo,orden,nombre') || []; }
  catch (e) { cont.innerHTML = '<div class="empty-list" style="color:var(--c-error)">No se pudieron cargar las cuentas. ¿Corriste plan_cuentas.sql?</div>'; return; }
  renderPlanCuentas();
}
window.openAdminPlanCuentas = openAdminPlanCuentas;
function renderPlanCuentas() {
  const cont = document.getElementById('planCuentasLista');
  if (!cont) return;
  const porParent = {};
  PLAN_CUENTAS.forEach(function(c){ if (c.parent_id) (porParent[c.parent_id] = porParent[c.parent_id] || []).push(c); });
  let html = '<div class="cierre-hint" style="margin-bottom:12px"><i class="ti ti-info-circle"></i> Los grupos (VN, CM, CL, GO, GA) son fijos. Podés agregar, renombrar o quitar cuentas y sub-cuentas. CB y EBITDA se calculan solos.</div>';
  PC_GRUPOS.forEach(function(g){
    const grupo = g[0], label = g[1], color = g[2];
    const cuentas = PLAN_CUENTAS.filter(function(c){ return c.grupo === grupo && !c.parent_id; });
    html += '<div style="margin-top:14px">';
    html += '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;background:' + color + ';color:#fff;font-weight:700;padding:7px 11px;border-radius:7px;font-size:13px">' +
      '<span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(label) + '</span>' +
      '<button class="btn-ghost" style="flex:0 0 auto;padding:3px 8px;color:#fff;border:1px solid rgba(255,255,255,.5)" onclick="abrirNuevaCuenta(\'' + grupo + '\')"><i class="ti ti-plus"></i> Cuenta</button>' +
      '</div>';
    if (!cuentas.length) {
      html += '<div class="cierre-hint" style="padding:6px 10px">Sin cuentas todavía.</div>';
    } else {
      cuentas.forEach(function(c){
        html += '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:7px 10px;border-bottom:1px solid var(--c-cream-border)">' +
          '<span style="font-weight:600;color:var(--c-cream);min-width:0;overflow:hidden;text-overflow:ellipsis">' + esc(c.nombre) + '</span>' +
          '<span style="flex:0 0 auto;display:flex;gap:2px">' +
            '<button class="btn-ghost" style="padding:4px 7px" title="Agregar sub-cuenta" onclick="abrirNuevaSubcuenta(' + c.id + ',\'' + grupo + '\')"><i class="ti ti-plus"></i></button>' +
            '<button class="btn-ghost" style="padding:4px 7px" onclick="abrirEditarCuenta(' + c.id + ')"><i class="ti ti-pencil"></i></button>' +
            '<button class="btn-ghost" style="padding:4px 7px;color:var(--c-error)" onclick="eliminarCuenta(' + c.id + ')"><i class="ti ti-trash"></i></button>' +
          '</span></div>';
        (porParent[c.id] || []).forEach(function(s){
          html += '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:5px 10px 5px 28px;border-bottom:1px solid var(--c-cream-border);font-size:13px">' +
            '<span style="opacity:.85;color:var(--c-cream);min-width:0;overflow:hidden;text-overflow:ellipsis">↳ ' + esc(s.nombre) + '</span>' +
            '<span style="flex:0 0 auto;display:flex;gap:2px">' +
              '<button class="btn-ghost" style="padding:4px 7px" onclick="abrirEditarCuenta(' + s.id + ')"><i class="ti ti-pencil"></i></button>' +
              '<button class="btn-ghost" style="padding:4px 7px;color:var(--c-error)" onclick="eliminarCuenta(' + s.id + ')"><i class="ti ti-trash"></i></button>' +
            '</span></div>';
        });
      });
    }
    html += '</div>';
  });
  cont.innerHTML = html;
}
window.abrirNuevaCuenta = function(grupo) {
  PC_EDIT_ID = null; PC_CTX = { grupo: grupo, parent_id: null };
  document.getElementById('pcModalTitulo').textContent = 'Nueva cuenta en ' + grupo;
  document.getElementById('pcNombre').value = '';
  document.getElementById('pcError').textContent = '';
  document.getElementById('modalPlanCuenta').classList.add('show');
};
window.abrirNuevaSubcuenta = function(parentId, grupo) {
  PC_EDIT_ID = null; PC_CTX = { grupo: grupo, parent_id: parentId };
  const p = PLAN_CUENTAS.find(function(x){ return x.id === parentId; });
  document.getElementById('pcModalTitulo').textContent = 'Nueva sub-cuenta en ' + (p ? p.nombre : '');
  document.getElementById('pcNombre').value = '';
  document.getElementById('pcError').textContent = '';
  document.getElementById('modalPlanCuenta').classList.add('show');
};
window.abrirEditarCuenta = function(id) {
  const c = PLAN_CUENTAS.find(function(x){ return x.id === id; });
  if (!c) return;
  PC_EDIT_ID = id; PC_CTX = { grupo: c.grupo, parent_id: c.parent_id || null };
  document.getElementById('pcModalTitulo').textContent = c.parent_id ? 'Editar sub-cuenta' : 'Editar cuenta';
  document.getElementById('pcNombre').value = c.nombre || '';
  document.getElementById('pcError').textContent = '';
  document.getElementById('modalPlanCuenta').classList.add('show');
};
window.closePlanCuenta = function() { document.getElementById('modalPlanCuenta').classList.remove('show'); };
window.guardarPlanCuenta = async function() {
  const err = document.getElementById('pcError'); err.textContent = '';
  const nombre = document.getElementById('pcNombre').value.trim();
  if (!nombre) { err.textContent = 'Poné un nombre.'; return; }
  const btn = document.getElementById('pcGuardarBtn'); btn.disabled = true; const t = btn.textContent; btn.textContent = 'Guardando...';
  try {
    if (PC_EDIT_ID) {
      await api('plan_cuentas?id=eq.' + PC_EDIT_ID, { method: 'PATCH', body: JSON.stringify({ nombre: nombre }) });
    } else {
      const hermanos = PLAN_CUENTAS.filter(function(c){ return c.grupo === PC_CTX.grupo && (c.parent_id || null) === (PC_CTX.parent_id || null); });
      const orden = hermanos.reduce(function(m, c){ return Math.max(m, c.orden || 0); }, 0) + 1;
      await api('plan_cuentas', { method: 'POST', body: JSON.stringify({ grupo: PC_CTX.grupo, nombre: nombre, parent_id: PC_CTX.parent_id, orden: orden, creado_por: currentUser ? currentUser.id : null }) });
    }
    closePlanCuenta();
    await openAdminPlanCuentas();
    toast('✓ Guardado', 'success');
  } catch (e) { err.textContent = 'No se pudo guardar: ' + ((e && e.message) || e); }
  finally { btn.disabled = false; btn.textContent = t; }
};
window.eliminarCuenta = async function(id) {
  const c = PLAN_CUENTAS.find(function(x){ return x.id === id; });
  if (!c) return;
  const tieneSubs = PLAN_CUENTAS.some(function(x){ return x.parent_id === id; });
  const msg = tieneSubs
    ? 'Vas a eliminar "' + c.nombre + '" y todas sus sub-cuentas. ¿Confirmás?'
    : 'Vas a eliminar "' + c.nombre + '". ¿Confirmás?';
  const ok = await showConfirm({ title: 'Eliminar', msg: msg, type: 'warning', okLabel: 'Sí, eliminar', cancelLabel: 'Cancelar' });
  if (!ok) return;
  try { await api('plan_cuentas?id=eq.' + id, { method: 'DELETE' }); toast('✓ Eliminado', 'success'); await openAdminPlanCuentas(); }
  catch (e) { toast('No se pudo eliminar: ' + ((e && e.message) || e), 'error'); }
};

// ============================================
// ADMIN: PROVEEDORES (compras y pagos)
// ============================================
let PROVEEDORES_LISTA = [], PROV_EDIT_ID = null;
const PROV_COND_IVA = ['Responsable Inscripto', 'Monotributo', 'Exento', 'Consumidor Final', 'No Categorizado'];
// Opciones de cuenta (CM/CL/GO/GA) desde el plan de cuentas, para la cuenta por defecto del proveedor
function _cuentaOptionsHTML(selectedId, placeholder) {
  const grupos = ['CM', 'CL', 'GO', 'GA', 'SOCIOS'];
  const selStr = String(selectedId == null ? '' : selectedId);
  // Solo el plan vigente (se oculta el plan viejo/legacy y la cuenta GA, que quedan vigente=false).
  // Si el column 'vigente' no existe aún (antes de correr el SQL), vigente es undefined → se muestran todas.
  const vig = function(c){ return c.vigente !== false; };
  const porParent = {};
  PLAN_CUENTAS.forEach(function(c){ if (c.parent_id && vig(c)) (porParent[c.parent_id] = porParent[c.parent_id] || []).push(c); });
  let html = '<option value="">' + (placeholder || '— Sin cuenta por defecto —') + '</option>';
  // Si la cuenta elegida es histórica (de un comprobante viejo), la muestro aparte para no perderla al editar.
  const selRow = PLAN_CUENTAS.find(function(c){ return String(c.id) === selStr; });
  if (selRow && selRow.vigente === false) {
    html += '<option value="' + selRow.id + '" selected>' + esc(_nombreCuenta(selRow.id) + ' (histórica)') + '</option>';
  }
  grupos.forEach(function(g){
    const gp = PC_GRUPO_PREFIJO[g] || g;
    PLAN_CUENTAS.filter(function(c){ return c.grupo === g && !c.parent_id && vig(c); }).sort(function(a,b){ return (a.orden||0)-(b.orden||0); }).forEach(function(c){
      const hijos = (porParent[c.id] || []).slice().sort(function(a,b){ return (a.orden||0)-(b.orden||0); });
      if (hijos.length) {
        // Cuenta con subcuentas: el rubro genérico NO es elegible; solo las subcuentas.
        html += '<optgroup label="' + esc(gp + ' · ' + c.nombre) + '">';
        hijos.forEach(function(s){
          const sel2 = String(s.id) === selStr ? ' selected' : '';
          html += '<option value="' + s.id + '"' + sel2 + '>' + esc(gp + ' · ' + c.nombre + ' › ' + s.nombre) + '</option>';
        });
        html += '</optgroup>';
      } else {
        const sel = String(c.id) === selStr ? ' selected' : '';
        html += '<option value="' + c.id + '"' + sel + '>' + esc(gp + ' · ' + c.nombre) + '</option>';
      }
    });
  });
  return html;
}
function _nombreCuenta(id) {
  const c = PLAN_CUENTAS.find(function(x){ return String(x.id) === String(id); });
  if (!c) return '';
  const gp = PC_GRUPO_PREFIJO[c.grupo] || c.grupo;
  if (c.parent_id) { const p = PLAN_CUENTAS.find(function(x){ return x.id === c.parent_id; }); return gp + ' · ' + (p ? p.nombre + ' › ' : '') + c.nombre; }
  return gp + ' · ' + c.nombre;
}
let PROV_BUSCA_T = null;
function puedeProveedores() { return isMaster() || isAdmin() || (currentUser && currentUser.editor_proveedores === true); }
async function openAdminProveedores() {
  if (!puedeProveedores()) { showDashboard(); return; }
  showView('vProveedores');
  if (!PLAN_CUENTAS.length) { try { PLAN_CUENTAS = await api('plan_cuentas?order=grupo,orden,nombre') || []; } catch (e) {} }
  const s = document.getElementById('proveedorSearch'); if (s) s.value = '';
  await buscarProveedores('');
}
window.openAdminProveedores = openAdminProveedores;
window.onBuscarProveedor = function(v) { clearTimeout(PROV_BUSCA_T); PROV_BUSCA_T = setTimeout(function(){ buscarProveedores(v); }, 300); };
let PROV_REQ = 0;
async function buscarProveedores(q) {
  const cont = document.getElementById('provCatLista');
  const mine = ++PROV_REQ;
  // "Cargando..." solo la primera vez (si todavía no hay nada en pantalla); en búsquedas posteriores no parpadea.
  if (cont && !PROVEEDORES_LISTA.length) cont.innerHTML = '<div class="loading">Cargando...</div>';
  q = (q || '').trim();
  let url = 'proveedores?select=id,razon_social,cuit,condicion_iva,rubro,cuenta_default_id,cbu_alias,email,telefono&order=razon_social.asc&limit=80';
  if (q) { const w = '*' + encodeURIComponent(q) + '*'; url += '&or=(razon_social.ilike.' + w + ',cuit.ilike.' + w + ',nombre_comercial.ilike.' + w + ')'; }
  let data;
  try { data = await api(url) || []; }
  catch (e) { if (mine === PROV_REQ && cont) cont.innerHTML = '<div class="empty-list" style="color:var(--c-error)">No se pudieron cargar los proveedores.</div>'; return; }
  if (mine !== PROV_REQ) return; // ya salió una búsqueda más nueva: ignoro esta respuesta vieja
  PROVEEDORES_LISTA = data;
  renderProvCat(q);
}
function renderProvCat(q) {
  const cont = document.getElementById('provCatLista');
  if (!cont) return;
  const list = PROVEEDORES_LISTA;
  if (!list.length) { cont.innerHTML = '<div class="empty-list">No hay proveedores' + (q ? ' con ese criterio' : ' todavía') + '.</div>'; return; }
  const hint = (!q && list.length >= 80) ? '<div class="cierre-hint" style="margin-bottom:10px"><i class="ti ti-search"></i> Mostrando los primeros 80. Buscá por nombre o CUIT para encontrar uno puntual.</div>' : '';
  cont.innerHTML = hint + list.map(function(p){
    const sub1 = [ (p.cuit ? 'CUIT: ' + esc(p.cuit) : ''), (p.condicion_iva ? esc(p.condicion_iva) : ''), (p.rubro ? esc(p.rubro) : '') ].filter(Boolean).join(' · ');
    const cta = p.cuenta_default_id ? _nombreCuenta(p.cuenta_default_id) : '';
    const sub2 = [ (cta ? '<i class="ti ti-sitemap"></i> ' + esc(cta) : ''), (p.cbu_alias ? 'Pago: ' + esc(p.cbu_alias) : '') ].filter(Boolean).join(' · ');
    return '<div class="ped-card" style="margin-bottom:8px">' +
      '<div class="ped-card-top" style="align-items:center"><span class="ped-local">' + esc(p.razon_social || '(sin nombre)') + '</span>' +
      '<span style="display:flex;gap:4px"><button class="btn-ghost" style="padding:5px 9px" onclick="abrirEditarProveedor(' + p.id + ')"><i class="ti ti-pencil"></i></button>' +
      '<button class="btn-ghost" style="padding:5px 9px;color:var(--c-error)" onclick="eliminarProveedor(' + p.id + ')"><i class="ti ti-trash"></i></button></span></div>' +
      (sub1 ? '<div class="ped-card-sub">' + sub1 + '</div>' : '') +
      (sub2 ? '<div class="ped-card-sub" style="margin-top:2px">' + sub2 + '</div>' : '') +
    '</div>';
  }).join('');
}
function _llenarFormProveedor(p) {
  document.getElementById('provRazon').value = p ? (p.razon_social || '') : '';
  document.getElementById('provCuit').value = p ? (p.cuit || '') : '';
  const selIva = document.getElementById('provCondIva');
  selIva.innerHTML = '<option value="">—</option>' + PROV_COND_IVA.map(function(c){ return '<option value="' + c + '"' + (p && p.condicion_iva === c ? ' selected' : '') + '>' + c + '</option>'; }).join('');
  document.getElementById('provRubro').value = p ? (p.rubro || '') : '';
  document.getElementById('provCuenta').innerHTML = _cuentaOptionsHTML(p ? p.cuenta_default_id : '');
  document.getElementById('provCbu').value = p ? (p.cbu_alias || '') : '';
  document.getElementById('provEmail').value = p ? (p.email || '') : '';
  document.getElementById('provTel').value = p ? (p.telefono || '') : '';
  document.getElementById('provError').textContent = '';
}
window.abrirNuevoProveedor = function() {
  PROV_EDIT_ID = null;
  document.getElementById('provModalTitulo').textContent = 'Nuevo proveedor';
  _llenarFormProveedor(null);
  document.getElementById('modalProveedor').classList.add('show');
};
window.abrirEditarProveedor = function(id) {
  const p = PROVEEDORES_LISTA.find(function(x){ return x.id === id; });
  if (!p) return;
  PROV_EDIT_ID = id;
  document.getElementById('provModalTitulo').textContent = 'Editar proveedor';
  _llenarFormProveedor(p);
  document.getElementById('modalProveedor').classList.add('show');
};
window.closeProveedor = function() { document.getElementById('modalProveedor').classList.remove('show'); };
window.guardarProveedor = async function() {
  const err = document.getElementById('provError'); err.textContent = '';
  const razon = document.getElementById('provRazon').value.trim();
  if (!razon) { err.textContent = 'Cargá la razón social.'; return; }
  const cuentaVal = document.getElementById('provCuenta').value;
  const rec = {
    razon_social: razon,
    cuit: document.getElementById('provCuit').value.trim() || null,
    condicion_iva: document.getElementById('provCondIva').value || null,
    rubro: document.getElementById('provRubro').value.trim() || null,
    cuenta_default_id: cuentaVal ? parseInt(cuentaVal, 10) : null,
    cbu_alias: document.getElementById('provCbu').value.trim() || null,
    email: document.getElementById('provEmail').value.trim() || null,
    telefono: document.getElementById('provTel').value.trim() || null
  };
  const btn = document.getElementById('provGuardarBtn'); btn.disabled = true; const t = btn.textContent; btn.textContent = 'Guardando...';
  try {
    if (PROV_EDIT_ID) { await api('proveedores?id=eq.' + PROV_EDIT_ID, { method: 'PATCH', body: JSON.stringify(rec) }); toast('✓ Proveedor actualizado', 'success'); }
    else { rec.creado_por = currentUser ? currentUser.id : null; await api('proveedores', { method: 'POST', body: JSON.stringify(rec) }); toast('✓ Proveedor creado', 'success'); }
    closeProveedor();
    await openAdminProveedores();
  } catch (e) { err.textContent = 'No se pudo guardar: ' + ((e && e.message) || e); }
  finally { btn.disabled = false; btn.textContent = t; }
};
window.eliminarProveedor = async function(id) {
  const p = PROVEEDORES_LISTA.find(function(x){ return x.id === id; });
  if (!p) return;
  const ok = await showConfirm({ title: 'Eliminar proveedor', msg: 'Vas a eliminar a "' + (p.razon_social || '') + '". ¿Confirmás?', type: 'warning', okLabel: 'Sí, eliminar', cancelLabel: 'Cancelar' });
  if (!ok) return;
  try { await api('proveedores?id=eq.' + id, { method: 'DELETE' }); toast('✓ Proveedor eliminado', 'success'); await openAdminProveedores(); }
  catch (e) { toast('No se pudo eliminar: ' + ((e && e.message) || e), 'error'); }
};

// ============================================
// COMPROBANTES (compras y pagos — captura)
// ============================================
let CMP_LISTA = [], CMP_EDIT_ID = null, CMP_ADJUNTO_PATH = null, CMP_DIST = [], CMP_Q = '', CMP_SORT = 'fecha_desc', CMP_SEL = {}, CMP_FDESDE = '', CMP_FHASTA = '';
let CMP_PROVEEDORES = [], CMP_RAZONES = [], CMP_PROV_MAP = {};
const CMP_TIPOS = ['Factura A', 'Factura B', 'Factura C', 'Nota de Crédito', 'Nota de Débito', 'Recibo', 'Remito valorizado', 'Impuesto / DDJJ', 'Remito', 'Otro'];
// Comprobantes que son Nota de Crédito (restan: generan saldo a favor en la OP)
function cmpEsNC(tipo) { return (tipo || '').toLowerCase().indexOf('crédito') >= 0 || (tipo || '').toLowerCase().indexOf('credito') >= 0; }
const CMP_ESTADOS = {
  aprobacion_pendiente: { label: 'Aprob. pendiente', color: '#B4772C' },
  pendiente_revision: { label: 'Pend. revisión', color: '#B4772C' },
  sin_firma:          { label: 'Sin firma', color: '#C8552C' },
  con_observacion:    { label: 'Con observación', color: '#B4772C' },
  pendiente_pago:     { label: 'Pend. de pago', color: '#EF9F27' },
  pago_programado:    { label: 'Pago programado', color: '#3E86C7' },
  en_orden_pago:      { label: 'En orden de pago', color: '#3E86C7' },
  pago_emitido:       { label: 'Pago emitido', color: '#3BA55D' },
  pagado_parcial:     { label: 'Pagado parcial', color: '#C87A2C' },
  pago_confirmado:    { label: 'Pago confirmado', color: '#2E7D32' },
  pago_completado:    { label: 'Pago completado', color: '#2E7D32' },
  mov_pendiente_concil: { label: 'Mov. a conciliar', color: '#C87A2C' },
  mov_conciliado:     { label: 'Mov. conciliado', color: '#4CAF7A' },
  anulado:            { label: 'Anulado', color: '#888' }
};
function puedeComprobantes() { return isMaster() || isAdmin() || (currentUser && currentUser.editor_comprobantes === true); }

// --- Storage ---
async function cmpSubirArchivo(file) {
  const ext = (file.name.split('.').pop() || 'bin').toLowerCase().replace(/[^a-z0-9]/g, '');
  const path = 'cmp_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8) + '.' + ext;
  const res = await fetch(SUPABASE_URL + '/storage/v1/object/comprobantes/' + path, {
    method: 'POST',
    headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY, 'Content-Type': file.type || 'application/octet-stream', 'x-upsert': 'true' },
    body: file
  });
  if (!res.ok) throw new Error('No se pudo subir el archivo (' + res.status + ')');
  return path;
}
async function cmpUrlFirmada(path) {
  try {
    const res = await fetch(SUPABASE_URL + '/storage/v1/object/sign/comprobantes/' + path, {
      method: 'POST', headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ expiresIn: 3600 })
    });
    const j = await res.json();
    return j && j.signedURL ? (SUPABASE_URL + '/storage/v1' + j.signedURL) : null;
  } catch (e) { return null; }
}
window.cmpVerAdjunto = async function(path) {
  if (!path) return;
  const url = await cmpUrlFirmada(path);
  if (url) window.open(url, '_blank', 'noopener'); else toast('No se pudo abrir el archivo', 'error');
};

// --- Vista / lista ---
async function openComprobantes() {
  if (!puedeComprobantes()) { showDashboard(); return; }
  showView('vComprobantes');
  const cont = document.getElementById('comprobantesLista');
  cont.innerHTML = '<div class="loading">Cargando...</div>';
  try {
    if (!PLAN_CUENTAS.length) { try { PLAN_CUENTAS = await api('plan_cuentas?order=grupo,orden,nombre') || []; } catch (e) {} }
    CMP_RAZONES = await api('razones_sociales?activo=eq.true&order=nombre.asc') || [];
    const est = (document.getElementById('cmpEstadoFiltro') || {}).value || '';
    let q = 'comprobantes?select=*&order=fecha_emision.asc.nullslast,id.asc';
    if (est) q += '&estado=eq.' + est;
    // Cta Cte Socios: solo visible para Paula/Silvina/Matías (admin/master), no para los editores (Lauti/Andy).
    if (!isMaster() && !isAdmin()) q += '&es_socios=eq.false';
    CMP_LISTA = await apiAll(q) || [];
    // Nombres de proveedor: solo los referenciados en la lista (rápido)
    const pids = Array.from(new Set(CMP_LISTA.map(function(c){ return c.proveedor_id; }).filter(Boolean)));
    if (pids.length) { const ps = await api('proveedores?id=in.(' + pids.join(',') + ')&select=id,razon_social') || []; ps.forEach(function(p){ CMP_PROV_MAP[p.id] = p; }); }
  } catch (e) { cont.innerHTML = '<div class="empty-list" style="color:var(--c-error)">No se pudieron cargar los comprobantes. ¿Corriste comprobantes.sql?</div>'; return; }
  renderComprobantes();
}
window.openComprobantes = openComprobantes;
// Carga el padrón completo de proveedores (para el buscador del formulario), una sola vez.
async function cmpAsegurarProveedores() {
  if (CMP_PROVEEDORES.length) return;
  CMP_PROVEEDORES = await apiAll('proveedores?select=id,razon_social,cuit,cuenta_default_id,es_deposito&order=razon_social.asc') || [];
  CMP_PROVEEDORES.forEach(function(p){ if (!CMP_PROV_MAP[p.id]) CMP_PROV_MAP[p.id] = p; });
}

// --- Lectura automática del QR de AFIP (pdf.js + jsQR, bajo demanda) ---
function _cargarScript(src) { return new Promise(function(res, rej){ const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = function(){ rej(new Error('No se pudo cargar ' + src)); }; document.head.appendChild(s); }); }
let _cmpLibsQR = null;
function cmpAsegurarLibsQR() {
  if (_cmpLibsQR) return _cmpLibsQR;
  _cmpLibsQR = (async function(){
    if (typeof jsQR === 'undefined') await _cargarScript('https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js');
    if (typeof pdfjsLib === 'undefined') await _cargarScript('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js');
    if (window.pdfjsLib && !pdfjsLib.GlobalWorkerOptions.workerSrc) {
      const wsrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
      // Los navegadores bloquean workers de otro dominio: traigo el worker y lo cargo como blob local.
      try {
        const code = await fetch(wsrc).then(function(r){ return r.text(); });
        pdfjsLib.GlobalWorkerOptions.workerSrc = URL.createObjectURL(new Blob([code], { type: 'application/javascript' }));
      } catch (e) { pdfjsLib.GlobalWorkerOptions.workerSrc = wsrc; }
    }
  })();
  return _cmpLibsQR;
}
function _scanCanvas(cv) {
  const ctx = cv.getContext('2d');
  const img = ctx.getImageData(0, 0, cv.width, cv.height);
  const code = (typeof jsQR !== 'undefined') ? jsQR(img.data, img.width, img.height) : null;
  return code && code.data ? code.data : null;
}
async function cmpLeerQR(file) {
  await cmpAsegurarLibsQR();
  const esPdf = /pdf/i.test(file.type || '') || /\.pdf$/i.test(file.name || '');
  if (esPdf) {
    const buf = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(buf) }).promise;
    const n = Math.min(pdf.numPages, 5);
    for (let p = 1; p <= n; p++) {
      const page = await pdf.getPage(p);
      for (let i = 0; i < 2; i++) {               // 2 intentos a distinta resolución
        const vp = page.getViewport({ scale: i === 0 ? 2.5 : 3.5 });
        const cv = document.createElement('canvas'); cv.width = vp.width; cv.height = vp.height;
        await page.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise;
        const d = _scanCanvas(cv); if (d) return d;
      }
    }
    return null;
  }
  const url = URL.createObjectURL(file);
  try {
    const im = await new Promise(function(res, rej){ const i = new Image(); i.onload = function(){ res(i); }; i.onerror = rej; i.src = url; });
    const cv = document.createElement('canvas'); cv.width = im.naturalWidth || im.width; cv.height = im.naturalHeight || im.height;
    cv.getContext('2d').drawImage(im, 0, 0);
    return _scanCanvas(cv);
  } finally { URL.revokeObjectURL(url); }
}
const CMP_AFIP_TIPO = { 1:'Factura A', 2:'Nota de Débito', 3:'Nota de Crédito', 6:'Factura B', 7:'Nota de Débito', 8:'Nota de Crédito', 11:'Factura C', 12:'Nota de Débito', 13:'Nota de Crédito', 51:'Factura A', 81:'Factura A', 82:'Factura B', 83:'Factura C' };
function cmpParseQR(texto) {
  try {
    const u = new URL(texto);
    const p = u.searchParams.get('p'); if (!p) return null;
    const b = p.replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(decodeURIComponent(escape(atob(b))));
  } catch (e) { return null; }
}
function cmpAplicarQR(j) {
  let provNombre = null, provSinCatalogo = null;
  if (j.cuit != null) {
    const cuitStr = String(j.cuit).replace(/\D/g, '');
    const prov = CMP_PROVEEDORES.find(function(p){ return (p.cuit || '').replace(/\D/g, '') === cuitStr; });
    if (prov) { document.getElementById('cmpProv').value = prov.razon_social || ''; provNombre = prov.razon_social; }
    else provSinCatalogo = cuitStr;
  }
  if (j.nroDocRec != null) {
    const docStr = String(j.nroDocRec).replace(/\D/g, '');
    const rz = CMP_RAZONES.find(function(r){ return (r.cuit || '').replace(/\D/g, '') === docStr; });
    if (rz) document.getElementById('cmpRazon').value = rz.id;
  }
  if (j.ptoVta != null) document.getElementById('cmpPtoVenta').value = String(j.ptoVta).padStart(4, '0');
  if (j.nroCmp != null) document.getElementById('cmpNumero').value = String(j.nroCmp).padStart(8, '0');
  if (j.fecha) document.getElementById('cmpFechaEmision').value = String(j.fecha).slice(0, 10);
  if (j.importe != null) document.getElementById('cmpTotal').value = j.importe;
  if (j.codAut != null) document.getElementById('cmpCae').value = String(j.codAut);
  const tipo = CMP_AFIP_TIPO[j.tipoCmp]; if (tipo) document.getElementById('cmpTipo').value = tipo;
  _cmpFmtMoneyFields();
  cmpSumaDist();
  return { provNombre: provNombre, provSinCatalogo: provSinCatalogo };
}
// --- IA de visión (completa lo que el QR no trae; y todo, en comprobantes sin QR) ---
function _cmpSetIfEmpty(id, val) { const e = document.getElementById(id); if (e && (e.value == null || e.value === '') && val != null && val !== '') e.value = val; }
async function cmpExtraerIA(path) {
  const r = await fetch(SUPABASE_URL + '/functions/v1/extraer-comprobante', {
    method: 'POST', headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ path: path })
  });
  const j = await r.json();
  if (!r.ok || (j && j.error)) throw new Error((j && j.error) || ('IA ' + r.status));
  return j;
}
function cmpAplicarIA(j) {
  if (!j) return;
  _cmpSetIfEmpty('cmpNeto', j.neto);
  _cmpSetIfEmpty('cmpIva', j.iva);
  _cmpSetIfEmpty('cmpPercep', j.percepciones);
  _cmpSetIfEmpty('cmpOtros', j.otros_imp);
  _cmpSetIfEmpty('cmpTotal', j.total);
  _cmpSetIfEmpty('cmpFechaEmision', j.fecha_emision);
  _cmpSetIfEmpty('cmpFechaVto', j.fecha_vto);
  _cmpSetIfEmpty('cmpPtoVenta', j.punto_venta);
  _cmpSetIfEmpty('cmpNumero', j.numero);
  if (!document.getElementById('cmpProv').value && j.proveedor_cuit) {
    const cuit = String(j.proveedor_cuit).replace(/\D/g, '');
    const p = CMP_PROVEEDORES.find(function(x){ return (x.cuit || '').replace(/\D/g, '') === cuit; });
    if (p) document.getElementById('cmpProv').value = p.razon_social || '';
  }
  if (!document.getElementById('cmpTipo').value && j.tipo) {
    const sel = document.getElementById('cmpTipo');
    for (let i = 0; i < sel.options.length; i++) { if (sel.options[i].value.toLowerCase() === String(j.tipo).toLowerCase()) { sel.selectedIndex = i; break; } }
  }
  _cmpFmtMoneyFields();
  cmpSumaDist();
}
function _cmpFmtMoneyFields(){ ['cmpNeto','cmpIva','cmpPercep','cmpOtros','cmpTotal'].forEach(function(id){ const e = document.getElementById(id); if (e) e.value = _fmtMoneyStr(e.value); }); }
// Garantiza que los campos de importe sean de texto con formato $, aunque el index.html esté viejo.
function _cmpPrepMoneyInputs(){
  ['cmpNeto','cmpIva','cmpPercep','cmpOtros','cmpTotal'].forEach(function(id){
    const e = document.getElementById(id); if (!e) return;
    try { e.type = 'text'; } catch (x) {}
    e.setAttribute('inputmode', 'decimal');
    if (!e._moneyBound) {
      e.addEventListener('focus', function(){ moneyFocus(e); });
      e.addEventListener('blur', function(){ moneyBlur(e); if (id === 'cmpNeto' || id === 'cmpTotal') cmpSumaDist(); });
      e._moneyBound = true;
    }
  });
}
// Prellena la primera línea de distribución: monto = NETO (sin IVA) y cuenta por defecto del proveedor (si tiene). El local lo elige la persona.
function cmpPrefillDist() {
  const neto = _parseMoney(document.getElementById('cmpNeto').value);
  if (neto <= 0) return;
  const provTxt = (document.getElementById('cmpProv').value || '').trim().toLowerCase();
  const prov = CMP_PROVEEDORES.find(function(p){ return (p.razon_social || '').toLowerCase() === provTxt; });
  const cuentaDef = (prov && prov.cuenta_default_id) ? prov.cuenta_default_id : '';
  _leerDist();
  if (CMP_DIST.length === 1 && (parseFloat(CMP_DIST[0].monto) || 0) <= 0) {
    CMP_DIST[0].monto = neto;
    if (!CMP_DIST[0].cuenta_id && cuentaDef) CMP_DIST[0].cuenta_id = cuentaDef;
    renderDistComprobante();
  }
}
window.onFiltroComprobantes = function(){ openComprobantes(); };
function _money2(v){ const n = parseFloat(v) || 0; return '$' + n.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
function _cmpMoney(v){ return _money2(v); }
// Parseo tolerante de montos escritos como "$1.234.567,89", "1234567.89" o "1234567,89".
function _parseMoney(v){ if (v == null) return 0; let s = String(v).trim().replace(/[$\s]/g, ''); if (!s) return 0; if (s.indexOf(',') >= 0) s = s.replace(/\./g, '').replace(',', '.'); else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, ''); return parseFloat(s) || 0; }
function _fmtMoneyStr(v){ const n = _parseMoney(v); return n ? ('$' + n.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })) : ''; }
// Campos de texto de dinero: al entrar se muestran "en crudo" para editar; al salir se formatean.
window.moneyFocus = function(el){ const n = _parseMoney(el.value); el.value = n ? String(n) : ''; };
window.moneyBlur = function(el){ const s = (el.value || '').trim(); if (s !== '' && _parseMoney(s) === 0) { el.value = '$0,00'; return; } el.value = _fmtMoneyStr(el.value); };
window.onBuscarComprobante = function(v){ CMP_Q = (v || '').trim().toLowerCase(); renderComprobantes(); };
window.onOrdenComprobantes = function(v){ CMP_SORT = v || 'fecha_desc'; renderComprobantes(); };
window.onFechaComprobante = function(){
  CMP_FDESDE = (document.getElementById('cmpFDesde') || {}).value || '';
  CMP_FHASTA = (document.getElementById('cmpFHasta') || {}).value || '';
  renderComprobantes();
};
window.limpiarFechaComprobante = function(){
  CMP_FDESDE = ''; CMP_FHASTA = '';
  const d = document.getElementById('cmpFDesde'); if (d) d.value = '';
  const h = document.getElementById('cmpFHasta'); if (h) h.value = '';
  renderComprobantes();
};
// Devuelve la lista de comprobantes tal como se ve en pantalla (búsqueda + rango de fechas + orden).
function _comprobantesFiltrados() {
  let lista = CMP_LISTA;
  if (CMP_Q) {
    lista = lista.filter(function(c){
      const p = CMP_PROV_MAP[c.proveedor_id];
      const hay = ((p && p.razon_social || '') + ' ' + (c.punto_venta || '') + ' ' + (c.numero || '')).toLowerCase();
      return hay.indexOf(CMP_Q) >= 0;
    });
  }
  if (CMP_FDESDE || CMP_FHASTA) {
    lista = lista.filter(function(c){
      const f = c.fecha_emision ? String(c.fecha_emision).slice(0, 10) : '';
      if (!f) return false;
      if (CMP_FDESDE && f < CMP_FDESDE) return false;
      if (CMP_FHASTA && f > CMP_FHASTA) return false;
      return true;
    });
  }
  return _cmpOrdenar(lista);
}
function _cmpOrdenar(lista){
  const arr = lista.slice();
  const provName = function(c){ const p = CMP_PROV_MAP[c.proveedor_id]; return (p && p.razon_social || '').toLowerCase(); };
  const fecha = function(c){ return c.fecha_emision || ''; };
  const monto = function(c){ return Number(c.total) || 0; };
  arr.sort(function(a, b){
    switch (CMP_SORT) {
      case 'fecha_asc':  return fecha(a).localeCompare(fecha(b)) || (a.id - b.id);
      case 'prov_asc':   return provName(a).localeCompare(provName(b), 'es') || fecha(b).localeCompare(fecha(a));
      case 'monto_desc': return monto(b) - monto(a);
      case 'monto_asc':  return monto(a) - monto(b);
      case 'fecha_desc':
      default:           return fecha(b).localeCompare(fecha(a)) || (b.id - a.id);
    }
  });
  return arr;
}
function renderComprobantes() {
  const cont = document.getElementById('comprobantesLista');
  if (!cont) return;
  if (!CMP_LISTA.length) { cont.innerHTML = '<div class="empty-list">No hay comprobantes cargados' + ((document.getElementById('cmpEstadoFiltro')||{}).value ? ' con ese estado' : '') + '.</div>'; return; }
  let lista = _comprobantesFiltrados();
  if (!lista.length) { cont.innerHTML = '<div class="empty-list">No hay comprobantes que coincidan con los filtros.</div>'; return; }
  const esAdmin = isMaster() || isAdmin();
  const _selable = function(c){ return esAdmin && c.es_simple === true && c.estado === 'aprobacion_pendiente'; };
  const simplesPend = lista.filter(_selable);
  // limpio de la selección lo que ya no está en la lista
  Object.keys(CMP_SEL).forEach(function(id){ if (!simplesPend.some(function(c){ return String(c.id) === String(id); })) delete CMP_SEL[id]; });
  const nSel = Object.keys(CMP_SEL).length;
  let barra = '';
  if (simplesPend.length) {
    const todos = nSel === simplesPend.length && simplesPend.length > 0;
    barra = '<div style="position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:8px;background:var(--c-card,#2a2a2a);border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:7px 10px;margin-bottom:8px">' +
      '<label style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--c-sand);cursor:pointer;white-space:nowrap">' +
        '<input type="checkbox" ' + (todos ? 'checked' : '') + ' onclick="cmpSelTodosSimples(this.checked)"> ' +
        (todos ? 'Quitar todos' : 'Seleccionar todos') + ' <span style="opacity:.7">(' + simplesPend.length + ' simples pend.)</span>' +
      '</label>' +
      '<span style="flex:1"></span>' +
      '<button class="btn-primary" style="padding:6px 12px;font-size:12.5px;white-space:nowrap' + (nSel ? '' : ';opacity:.5;pointer-events:none') + '" onclick="cmpAprobarSeleccionados()"><i class="ti ti-checks"></i> Aprobar seleccionados' + (nSel ? ' (' + nSel + ')' : '') + '</button>' +
    '</div>';
  }
  cont.innerHTML = barra + lista.map(function(c){
    const prov = CMP_PROV_MAP[c.proveedor_id];
    const est = CMP_ESTADOS[c.estado] || { label: c.estado || '—', color: '#888' };
    const nro = [c.punto_venta, c.numero].filter(Boolean).join('-');
    const nc = cmpEsNC(c.tipo);
    const vencida = _cmpVencida(c);
    const selable = _selable(c);
    const chk = selable
      ? '<input type="checkbox" ' + (CMP_SEL[c.id] ? 'checked' : '') + ' onclick="cmpToggleSel(' + c.id + ', this.checked)" style="flex:0 0 auto;width:17px;height:17px;cursor:pointer" title="Seleccionar para aprobar">'
      : '';
    const vtoTxt = c.fecha_vto
      ? ('vto <b style="color:' + (vencida ? '#E5534B' : 'var(--c-cream)') + '">' + _pagoFecha(c.fecha_vto) + (vencida ? ' ⚠' : '') + '</b>')
      : 'sin vto';
    return '<div class="ped-card" style="padding:8px 10px;margin-bottom:6px;border-left:3px solid ' + est.color + (CMP_SEL[c.id] ? ';background:rgba(59,165,93,.08)' : '') + '">' +
      '<div style="display:flex;align-items:center;gap:8px">' +
        chk +
        '<span style="font-weight:700;color:var(--c-cream);min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(prov ? prov.razon_social : '(proveedor s/d)') + '</span>' +
        '<span style="text-align:right;white-space:nowrap">' +
          '<span style="font-weight:800;font-size:15px;color:' + (nc ? '#4CAF7A' : 'var(--c-cream)') + '">' + (nc ? '− ' : '') + _cmpMoney(c.total) + '</span>' +
          (c.moneda === 'USD' ? '<br><span style="font-size:10.5px;color:var(--c-sand)">US$ ' + _fmtMoneyStr(String(c.total_origen != null ? c.total_origen : '')) + ' · TC ' + _pvMoney(c.tc) + '</span>' : '') +
        '</span>' +
      '</div>' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:4px">' +
        '<span style="font-size:11.5px;color:var(--c-sand);white-space:nowrap;flex:0 0 auto">emis. <b style="color:var(--c-cream)">' + _pagoFecha(c.fecha_emision) + '</b> · ' + vtoTxt + '</span>' +
        '<span style="display:flex;gap:2px;flex:0 0 auto;align-items:center">' +
          '<span style="font-size:10px;font-weight:700;padding:2px 7px;border-radius:9px;background:' + est.color + ';color:#fff;white-space:nowrap">' + est.label + '</span>' +
          (c.estado === 'aprobacion_pendiente' && (isMaster() || isAdmin()) ? '<button class="btn-ghost" style="padding:3px 7px;color:#3BA55D" title="Aprobar" onclick="aprobarComprobante(' + c.id + ')"><i class="ti ti-check"></i></button>' : '') +
          (c.estado === 'sin_firma' && (isMaster() || isAdmin()) ? '<button class="btn-ghost" style="padding:3px 7px;color:#3BA55D" title="Firmar" onclick="firmarComprobante(' + c.id + ')"><i class="ti ti-signature"></i></button><button class="btn-ghost" style="padding:3px 7px;color:var(--c-error)" title="Rechazar" onclick="rechazarComprobante(' + c.id + ')"><i class="ti ti-ban"></i></button>' : '') +
          (c.adjunto_path ? '<button class="btn-ghost" style="padding:3px 7px" title="Ver PDF" onclick="cmpVerAdjunto(\'' + esc(c.adjunto_path) + '\')"><i class="ti ti-file-text"></i></button>' : '') +
          '<button class="btn-ghost" style="padding:3px 7px" onclick="abrirEditarComprobante(' + c.id + ')"><i class="ti ti-pencil"></i></button>' +
          '<button class="btn-ghost" style="padding:3px 7px;color:var(--c-error)" title="Anular" onclick="eliminarComprobante(' + c.id + ')"><i class="ti ti-trash"></i></button>' +
        '</span>' +
      '</div>' +
      '<div style="font-size:11px;color:var(--c-sand);margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(c.tipo || '') + (nro ? ' · ' + esc(nro) : '') + '</div>' +
      (c.observaciones ? '<div style="font-size:11px;color:#E0A53B;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="' + esc(c.observaciones) + '"><i class="ti ti-message-2-exclamation"></i> ' + esc(c.observaciones) + '</div>' : '') +
      (['pago_emitido', 'pago_confirmado', 'pago_completado'].indexOf(c.estado) >= 0 && c.fecha_pago ? '<div style="font-size:11px;color:#3BA55D;margin-top:2px">Pagado: ' + _pagoFecha(c.fecha_pago) + '</div>' : '') +
    '</div>';
  }).join('');
}

// --- Formulario ---
function _cmpLlenarSelects(c) {
  // Proveedores (datalist)
  const dl = document.getElementById('cmpProvList');
  dl.innerHTML = CMP_PROVEEDORES.map(function(p){ return '<option value="' + esc(p.razon_social || '') + '"></option>'; }).join('');
  const prov = c && c.proveedor_id ? CMP_PROV_MAP[c.proveedor_id] : null;
  document.getElementById('cmpProv').value = prov ? (prov.razon_social || '') : '';
  // Razón social propia
  const selRz = document.getElementById('cmpRazon');
  selRz.innerHTML = '<option value="">—</option>' + CMP_RAZONES.map(function(r){ return '<option value="' + r.id + '"' + (c && String(c.razon_social_id) === String(r.id) ? ' selected' : '') + '>' + esc(r.nombre) + '</option>'; }).join('');
  // Tipo
  document.getElementById('cmpTipo').innerHTML = '<option value="">—</option>' + CMP_TIPOS.map(function(t){ return '<option value="' + t + '"' + (c && c.tipo === t ? ' selected' : '') + '>' + t + '</option>'; }).join('');
}
function _cmpLocalesOptions(sel) {
  const locs = (typeof getLocalesActivos === 'function') ? getLocalesActivos() : Object.keys(LOCAL_LABELS || {});
  return '<option value="">Local…</option>' + locs.map(function(l){ return '<option value="' + esc(l) + '"' + (sel === l ? ' selected' : '') + '>' + esc(localLabel(l)) + '</option>'; }).join('');
}
function _leerDist() {
  const rows = document.querySelectorAll('#cmpDistLista .cmp-dist-row');
  CMP_DIST = Array.prototype.map.call(rows, function(r){
    return { local: r.querySelector('.cmp-d-local').value, cuenta_id: r.querySelector('.cmp-d-cuenta').value, monto: _parseMoney(r.querySelector('.cmp-d-monto').value) };
  });
}
function renderDistComprobante() {
  const cont = document.getElementById('cmpDistLista');
  cont.innerHTML = CMP_DIST.map(function(d, i){
    return '<div class="cmp-dist-row" style="display:flex;gap:5px;margin-bottom:6px;align-items:center">' +
      '<select class="cmp-d-local" style="flex:0 0 76px;min-width:0" onchange="cmpActualizarFirmantes()">' + _cmpLocalesOptions(d.local) + '</select>' +
      '<select class="cmp-d-cuenta" style="flex:1;min-width:0">' + _cuentaOptionsHTML(d.cuenta_id, 'Subcuenta…') + '</select>' +
      '<input class="cmp-d-monto" type="text" inputmode="decimal" placeholder="$0" value="' + esc(_fmtMoneyStr(d.monto)) + '" style="flex:0 0 78px" oninput="cmpSumaDist()" onfocus="moneyFocus(this)" onblur="moneyBlur(this);cmpSumaDist();cmpAutocompletarResto()">' +
      '<button type="button" class="btn-ghost" style="flex:0 0 auto;padding:4px 7px;color:var(--c-error)" onclick="cmpQuitarLinea(' + i + ')"><i class="ti ti-x"></i></button>' +
    '</div>';
  }).join('');
  cmpSumaDist();
  cmpActualizarFirmantes();
}
// Sugerencias de firmante: editores de Pedidos activos, vinculados a su(s) local(es). Los TRANSVERSAL valen para todos.
let FIRMANTES_CACHE = null;
async function ensureFirmantes() {
  if (FIRMANTES_CACHE) return FIRMANTES_CACHE;
  try {
    const u = await api('roster_usuarios?select=nombre,perfil,locales_asignados,editor_pedidos&activo=is.true&or=(editor_pedidos.is.true,perfil.in.(admin,master))') || [];
    FIRMANTES_CACHE = u.map(function(x){ return { nombre: (x.nombre || '').trim(), locs: x.locales_asignados || [], esAdmin: (x.perfil === 'admin' || x.perfil === 'master') }; }).filter(function(x){ return x.nombre; });
  } catch (e) { FIRMANTES_CACHE = []; }
  return FIRMANTES_CACHE;
}
// ¿El nombre firmante está autorizado para ese/esos local(es)? (editor de pedidos del local, TRANSVERSAL o admin)
function _firmaAutorizada(nombre, locales) {
  const n = String(nombre || '').trim().toLowerCase();
  if (!n) return false;
  return (FIRMANTES_CACHE || []).some(function(u){
    if (u.nombre.trim().toLowerCase() !== n) return false;
    if (u.esAdmin || u.locs.indexOf('TRANSVERSAL') >= 0) return true;
    return (locales || []).some(function(l){ return u.locs.indexOf(l) >= 0; });
  });
}
window.cmpActualizarFirmantes = function(){
  const dl = document.getElementById('cmpFirmantesList'); if (!dl) return;
  const rows = document.querySelectorAll('#cmpDistLista .cmp-dist-row');
  const locs = Array.from(new Set(Array.prototype.map.call(rows, function(r){ const s = r.querySelector('.cmp-d-local'); return s ? s.value : ''; }).filter(Boolean)));
  if (!locs.length) { dl.innerHTML = ''; return; }
  const list = FIRMANTES_CACHE || [];
  const seen = {}; const names = [];
  list.forEach(function(u){
    // Los admin firman cualquier local; los editores de pedidos, su(s) local(es) (TRANSVERSAL = todos).
    const match = u.esAdmin || u.locs.indexOf('TRANSVERSAL') >= 0 || locs.some(function(l){ return u.locs.indexOf(l) >= 0; });
    if (match && !seen[u.nombre]) { seen[u.nombre] = 1; names.push(u.nombre); }
  });
  names.sort();
  dl.innerHTML = names.map(function(n){ return '<option value="' + esc(n) + '"></option>'; }).join('');
};
window.cmpAgregarLinea = function(){ _leerDist(); CMP_DIST.push({ local: '', cuenta_id: '', monto: '' }); renderDistComprobante(); cmpAutocompletarResto(); };
window.cmpQuitarLinea = function(i){ _leerDist(); CMP_DIST.splice(i, 1); renderDistComprobante(); };
// Si hay una sola línea vacía, le pone la diferencia que falta para llegar al neto.
window.cmpAutocompletarResto = function(){
  _leerDist();
  const neto = _parseMoney(document.getElementById('cmpNeto').value);
  if (!(neto > 0)) return;
  let suma = 0; const vacias = [];
  CMP_DIST.forEach(function(d, i){ const m = parseFloat(d.monto) || 0; if (m > 0) suma += m; else vacias.push(i); });
  const resto = Math.round((neto - suma) * 100) / 100;
  if (vacias.length === 1 && resto > 0) { CMP_DIST[vacias[0]].monto = resto; renderDistComprobante(); }
};
window.cmpSumaDist = function(){
  let s = 0; document.querySelectorAll('#cmpDistLista .cmp-d-monto').forEach(function(el){ s += _parseMoney(el.value); });
  const neto = _parseMoney(document.getElementById('cmpNeto').value);
  const el = document.getElementById('cmpDistSuma');
  if (el) { el.textContent = 'Distribuido: ' + _cmpMoney(s) + (neto ? ' / Neto: ' + _cmpMoney(neto) : ''); el.style.color = (neto && Math.abs(s - neto) > 1) ? 'var(--c-error)' : 'var(--c-muted)'; }
};
function _cmpLimpiarForm() {
  ['cmpPtoVenta','cmpNumero','cmpFechaEmision','cmpFechaVto','cmpNeto','cmpIva','cmpPercep','cmpOtros','cmpTotal','cmpCae','cmpFirmado','cmpObs','cmpTc'].forEach(function(id){ const e = document.getElementById(id); if (e) e.value = ''; });
  document.getElementById('cmpError').textContent = '';
  const monEl = document.getElementById('cmpMoneda'); if (monEl) monEl.value = 'ARS';
  const tcW = document.getElementById('cmpTcWrap'); if (tcW) tcW.style.display = 'none';
  const tcC = document.getElementById('cmpTcCard'); if (tcC) tcC.style.display = 'none';
  CMP_ADJUNTO_PATH = null;
  document.getElementById('cmpAdjEstado').innerHTML = '';
  const fi = document.getElementById('cmpArchivo'); if (fi) fi.value = '';
  // Reset detalle de insumos
  CMP_INSUMOS = [];
  const io = document.getElementById('cmpInsumosOn'); if (io) io.checked = false;
  const iw = document.getElementById('cmpInsumosWrap'); if (iw) iw.style.display = 'none';
  const il = document.getElementById('cmpInsumosLista'); if (il) il.innerHTML = '';
  const dw = document.getElementById('cmpDistWrap'); if (dw) dw.style.display = '';
}
// ---- Moneda / tipo de cambio (comprobantes en USD) ----
let _TC_CACHE = null;
async function tcOficialVenta() {
  if (_TC_CACHE && (Date.now() - _TC_CACHE.t) < 3600000) return _TC_CACHE.v;
  try {
    const r = await fetch('https://dolarapi.com/v1/dolares/oficial');
    const j = await r.json();
    const v = parseFloat(j.venta);
    if (isFinite(v) && v > 0) { _TC_CACHE = { v: v, t: Date.now() }; return v; }
  } catch (e) {}
  return null;
}
window.cmpOnMoneda = async function() {
  const mon = (document.getElementById('cmpMoneda') || {}).value || 'ARS';
  const usd = mon === 'USD';
  document.getElementById('cmpTcWrap').style.display = usd ? '' : 'none';
  document.getElementById('cmpTcCard').style.display = usd ? '' : 'none';
  if (usd) {
    const tcEl = document.getElementById('cmpTc');
    if (!(_parseMoney(tcEl.value) > 0)) {
      document.getElementById('cmpTcInfo').textContent = 'Buscando TC BNA del día…';
      const v = await tcOficialVenta();
      if (v) { tcEl.value = _fmtMoneyStr(String(v)); document.getElementById('cmpTcInfo').innerHTML = 'TC oficial (venta) sugerido: <b>' + _pvMoney(v) + '</b> — editable'; }
      else document.getElementById('cmpTcInfo').textContent = 'No se pudo traer el TC del día. Cargalo a mano.';
    } else {
      document.getElementById('cmpTcInfo').innerHTML = 'TC aplicado: <b>' + _pvMoney(_parseMoney(tcEl.value)) + '</b> — editable';
    }
    cmpCalcArs();
  }
};
window.cmpCalcArs = function() {
  const tot = _parseMoney(document.getElementById('cmpTotal').value);
  const tc = _parseMoney(document.getElementById('cmpTc').value);
  const el = document.getElementById('cmpArsPreview');
  if (el) el.textContent = (tc > 0) ? _pvMoney(Math.round(tot * tc)) : '—';
};
window.abrirNuevoComprobante = async function() {
  CMP_EDIT_ID = null;
  document.getElementById('cmpModalTitulo').textContent = 'Nuevo comprobante';
  _cmpLimpiarForm();
  _cmpPrepMoneyInputs();
  try { await cmpAsegurarProveedores(); } catch (e) {}
  _cmpLlenarSelects(null);
  try { await ensureFirmantes(); } catch (e) {}
  CMP_DIST = [{ local: '', cuenta_id: '', monto: '' }];
  renderDistComprobante();
  document.getElementById('cmpBorrarBtn').style.display = 'none';
  const _mc = document.getElementById('modalComprobante');
  _mc.classList.add('show');
  _cmpScrollTop(_mc);
};
// Reposiciona el modal arriba de todo al abrir (no deja la vista scrolleada al fondo).
function _cmpScrollTop(mc) {
  setTimeout(function(){
    try {
      mc.scrollTop = 0;
      const card = mc.querySelector('.modal-card'); if (card) card.scrollTop = 0;
      mc.querySelectorAll('.modal-body, .cierre-body').forEach(function(b){ b.scrollTop = 0; });
    } catch (e) {}
  }, 0);
}
window.abrirEditarComprobante = async function(id) {
  const c = CMP_LISTA.find(function(x){ return x.id === id; });
  if (!c) return;
  if (['pago_emitido', 'pago_confirmado', 'pago_completado'].indexOf(c.estado) >= 0) {
    const est = CMP_ESTADOS[c.estado] || { label: c.estado };
    const ok = await showConfirm({ title: 'Comprobante ya pagado', msg: 'Este comprobante está en estado "' + est.label + '" y forma parte de una orden de pago. Editarlo puede desincronizar la OP y la conciliación. ¿Querés editarlo igual?', type: 'warning', okLabel: 'Editar igual', cancelLabel: 'Cancelar' });
    if (!ok) return;
  }
  CMP_EDIT_ID = id;
  document.getElementById('cmpModalTitulo').textContent = 'Editar comprobante';
  _cmpLimpiarForm();
  _cmpPrepMoneyInputs();
  try { await cmpAsegurarProveedores(); } catch (e) {}
  _cmpLlenarSelects(c);
  document.getElementById('cmpPtoVenta').value = c.punto_venta || '';
  document.getElementById('cmpNumero').value = c.numero || '';
  document.getElementById('cmpFechaEmision').value = c.fecha_emision ? String(c.fecha_emision).slice(0,10) : '';
  document.getElementById('cmpFechaVto').value = c.fecha_vto ? String(c.fecha_vto).slice(0,10) : '';
  const _mon = c.moneda || 'ARS';
  const _tc = parseFloat(c.tc) || 1;
  const _oval = function(origen, ars){ if (origen != null) return origen; return (_mon === 'USD' && _tc > 0) ? (parseFloat(ars) / _tc) : ars; };
  document.getElementById('cmpNeto').value = c.neto != null ? _oval(c.neto_origen, c.neto) : '';
  document.getElementById('cmpIva').value = c.iva != null ? _oval(c.iva_origen, c.iva) : '';
  document.getElementById('cmpPercep').value = c.percepciones != null ? _oval(c.percepciones_origen, c.percepciones) : '';
  document.getElementById('cmpOtros').value = c.otros_imp != null ? _oval(c.otros_origen, c.otros_imp) : '';
  document.getElementById('cmpTotal').value = c.total != null ? _oval(c.total_origen, c.total) : '';
  _cmpFmtMoneyFields();
  const monEl = document.getElementById('cmpMoneda'); if (monEl) monEl.value = _mon;
  if (_mon === 'USD') { const tcEl = document.getElementById('cmpTc'); if (tcEl) tcEl.value = _fmtMoneyStr(String(_tc)); }
  cmpOnMoneda();
  document.getElementById('cmpCae').value = c.cae || '';
  document.getElementById('cmpFirmado').value = c.firmado_por || '';
  document.getElementById('cmpObs').value = c.observaciones || '';
  CMP_ADJUNTO_PATH = c.adjunto_path || null;
  document.getElementById('cmpAdjEstado').innerHTML = CMP_ADJUNTO_PATH ? ('<a href="#" onclick="cmpVerAdjunto(\'' + esc(CMP_ADJUNTO_PATH) + '\');return false;" style="color:var(--c-sand)"><i class="ti ti-file-text"></i> Ver archivo adjunto</a>') : '';
  try {
    const d = await api('comprobante_distribuciones?comprobante_id=eq.' + id + '&select=local,cuenta_id,monto,monto_origen') || [];
    CMP_DIST = d.length ? d.map(function(x){ return { local: x.local || '', cuenta_id: x.cuenta_id || '', monto: (x.monto_origen != null ? x.monto_origen : (x.monto != null ? x.monto : '')) }; }) : [{ local:'', cuenta_id:'', monto:'' }];
  } catch (e) { CMP_DIST = [{ local:'', cuenta_id:'', monto:'' }]; }
  try { await ensureFirmantes(); } catch (e) {}
  renderDistComprobante();
  // Detalle de insumos (si tiene)
  CMP_INSUMOS = [];
  const _io = document.getElementById('cmpInsumosOn');
  if (c.tiene_insumos) {
    try {
      await cmpInsCargarCache();
      const rows = await api('comprobante_insumos?comprobante_id=eq.' + id + '&select=*&order=id.asc') || [];
      CMP_INSUMOS = rows.map(function(r){ return { articulo_id: r.articulo_id || null, nombre_factura: r.nombre_factura || '', cantidad: r.cantidad, precio: r.precio_unit, estado: r.articulo_id ? 'ok' : 'pendiente' }; });
    } catch (e) {}
    if (_io) { _io.checked = true; }
    const depSel = document.getElementById('cmpInsumosDep'); if (depSel) { depSel.dataset.filled = ''; }
    await cmpInsToggle();
    const depSel2 = document.getElementById('cmpInsumosDep'); if (depSel2 && c.deposito_insumos) depSel2.value = c.deposito_insumos;
  } else if (_io) { _io.checked = false; document.getElementById('cmpInsumosWrap').style.display = 'none'; }
  document.getElementById('cmpBorrarBtn').style.display = puedeComprobantes() ? '' : 'none';
  const _mc = document.getElementById('modalComprobante');
  _mc.classList.add('show');
  _cmpScrollTop(_mc);
};
window.closeComprobante = function() { document.getElementById('modalComprobante').classList.remove('show'); };

// ============================================
// DETALLE DE INSUMOS DEL COMPROBANTE (Fase 1: carga manual asistida)
// Un comprobante -> un deposito. Los renglones ENLAZADOS al Maestro impactan stock.
// ============================================
let CMP_INSUMOS = [], CMP_INS_ARTS = [], CMP_INS_CARGADO = false;
async function cmpInsCargarCache(){
  if (CMP_INS_CARGADO) return;
  try { CMP_INS_ARTS = await apiAll('maestro_articulos?activo=eq.true&select=id,nombre,formato,unidad_base,cant_por_envase,costo_envase,costo_unidad_base,subcuenta_id&order=nombre.asc') || []; CMP_INS_CARGADO = true; } catch (e) { CMP_INS_ARTS = []; }
}
function _cmpInsDepositos(){
  // En principio solo el Deposito Central; dejamos tambien los sub-depositos por si se usa a futuro.
  const deps = (typeof stockDepositos === 'function') ? stockDepositos() : [];
  if (deps.indexOf('DEPOSITO') === -1) deps.unshift('DEPOSITO');
  return deps;
}
function _cmpDepLabel(d){ return (typeof stockDepLabel === 'function') ? stockDepLabel(d) : (d === 'DEPOSITO' ? 'Depósito Central' : (localLabel(d) || d)); }
window.cmpInsToggle = async function(){
  const on = document.getElementById('cmpInsumosOn').checked;
  const wrap = document.getElementById('cmpInsumosWrap');
  wrap.style.display = on ? 'block' : 'none';
  // Al cargar insumos, la distribución se arma sola desde la subcuenta de cada insumo: se oculta la manual.
  const dw = document.getElementById('cmpDistWrap'); if (dw) dw.style.display = on ? 'none' : '';
  if (!on) return;
  await cmpInsCargarCache();
  // depósito
  const sel = document.getElementById('cmpInsumosDep');
  if (sel && !sel.dataset.filled) {
    const deps = _cmpInsDepositos();
    sel.innerHTML = deps.map(function(d){ return '<option value="' + esc(d) + '">' + esc(_cmpDepLabel(d)) + '</option>'; }).join('');
    sel.dataset.filled = '1';
  }
  document.getElementById('cmpInsDatalist').innerHTML = CMP_INS_ARTS.map(function(a){ return '<option value="' + esc(_insLabel(a)) + '"></option>'; }).join('');
  if (!CMP_INSUMOS.length) CMP_INSUMOS = [{ articulo_id: null, nombre_factura: '', cantidad: '', precio: '', estado: 'pendiente' }];
  cmpInsRender();
};
window.cmpInsAgregar = function(){ CMP_INSUMOS.push({ articulo_id: null, nombre_factura: '', cantidad: '', precio: '', estado: 'pendiente' }); cmpInsRender(); };
window.cmpInsQuitar = function(i){ CMP_INSUMOS.splice(i, 1); if (!CMP_INSUMOS.length) CMP_INSUMOS.push({ articulo_id: null, nombre_factura: '', cantidad: '', precio: '', estado: 'pendiente' }); cmpInsRender(); };
window.cmpInsSetNombre = function(i, v){
  CMP_INSUMOS[i].nombre_factura = v;
  const a = _insResolve(CMP_INS_ARTS, v);
  if (a) { CMP_INSUMOS[i].articulo_id = a.id; CMP_INSUMOS[i].estado = 'ok'; if (!CMP_INSUMOS[i].precio && a.costo_envase) CMP_INSUMOS[i].precio = a.costo_envase; }
  else { CMP_INSUMOS[i].articulo_id = null; CMP_INSUMOS[i].estado = 'pendiente'; }
  cmpInsRender();
};
window.cmpInsSetCant = function(i, v){ CMP_INSUMOS[i].cantidad = _parseMoney(v); cmpInsSuma(); };
window.cmpInsSetPrecio = function(i, v){ CMP_INSUMOS[i].precio = _parseMoney(v); cmpInsSuma(); };
function cmpInsSuma(){
  const t = CMP_INSUMOS.reduce(function(s, it){ return s + (parseFloat(it.cantidad) || 0) * (parseFloat(it.precio) || 0); }, 0);
  const pend = CMP_INSUMOS.filter(function(it){ return !it.articulo_id && ((it.nombre_factura || '').trim() || parseFloat(it.cantidad) > 0); }).length;
  const el = document.getElementById('cmpInsSuma'); if (el) el.innerHTML = 'Total insumos: <b>' + _cmpMoney(t) + '</b>' + (pend ? ' · <span style="color:var(--c-warning,#c8862b)">' + pend + ' sin enlazar</span>' : '');
}
function cmpInsRender(){
  const cont = document.getElementById('cmpInsumosLista'); if (!cont) return;
  cont.innerHTML = CMP_INSUMOS.map(function(it, i){
    const a = it.articulo_id ? CMP_INS_ARTS.find(function(x){ return x.id === it.articulo_id; }) : null;
    const estado = a ? '<span style="color:#3BA55D;font-size:10.5px"><i class="ti ti-check"></i> ' + esc(a.nombre) + (a.formato ? ' · ' + esc(a.formato) : '') + '</span>' : '<span style="color:var(--c-warning,#c8862b);font-size:10.5px"><i class="ti ti-alert-triangle"></i> sin enlazar al Maestro</span>';
    return '<div style="border:1px solid var(--c-cream-border);border-radius:8px;padding:7px;margin-bottom:6px">' +
      '<input list="cmpInsDatalist" placeholder="Insumo (como figura en la factura)…" value="' + esc(it.nombre_factura || '') + '" onchange="cmpInsSetNombre(' + i + ',this.value)" style="width:100%;padding:5px 7px;font-size:12.5px">' +
      '<div style="margin:3px 0 5px">' + estado + '</div>' +
      '<div style="display:flex;gap:6px;align-items:center">' +
        '<input type="text" inputmode="decimal" placeholder="Cant." value="' + esc(it.cantidad) + '" oninput="cmpInsSetCant(' + i + ',this.value)" style="flex:0 0 70px;padding:5px;font-size:12px">' +
        '<span style="font-size:11px;color:var(--c-muted)">unid. ×</span>' +
        '<input type="text" inputmode="decimal" placeholder="Precio" value="' + esc(_fmtMoneyStr(it.precio)) + '" oninput="cmpInsSetPrecio(' + i + ',this.value)" onfocus="moneyFocus(this)" onblur="moneyBlur(this)" style="flex:1;padding:5px;font-size:12px">' +
        '<span style="flex:0 0 96px;text-align:right;font-weight:700;font-size:12px">' + _cmpMoney((parseFloat(it.cantidad) || 0) * (parseFloat(it.precio) || 0)) + '</span>' +
        '<button type="button" class="btn-ghost" style="padding:4px 7px;color:var(--c-error)" onclick="cmpInsQuitar(' + i + ')"><i class="ti ti-x"></i></button>' +
      '</div></div>';
  }).join('');
  cmpInsSuma();
}
// Aplica (o re-aplica) el impacto en stock de los insumos de un comprobante.
// prevRows = renglones anteriores (para revertir si se está editando).
async function cmpInsAplicarStock(cmpId, dep, nowRows, prevRows, numero, esNC){
  // Una factura de compra SUMA stock (ingreso). Una Nota de Crédito con insumos es una devolución/salida: DESCUENTA stock (egreso).
  const col = esNC ? 'egresos' : 'ingresos';
  const movTipo = esNC ? 'egreso_factura' : 'ingreso_factura';
  const etiqueta = esNC ? 'NC' : 'Factura';
  // 1) Revertir efecto previo (si habia)
  try {
    const rev = {};
    (prevRows || []).forEach(function(r){ if (r.articulo_id) rev[r.articulo_id] = (rev[r.articulo_id] || 0) + (parseFloat(r.cantidad) || 0); });
    const prevDep = (prevRows && prevRows._dep) || dep;
    const ids = Object.keys(rev);
    if (ids.length) {
      const est = await api('stock_estado?articulo_id=in.(' + ids.join(',') + ')&deposito=eq.' + encodeURIComponent(prevDep) + '&select=id,articulo_id,ingresos,egresos') || [];
      for (let i = 0; i < est.length; i++) { const e = est[i]; const cur = parseFloat(e[col]) || 0; const patch = { actualizado_en: new Date().toISOString() }; patch[col] = cur - (rev[e.articulo_id] || 0); await api('stock_estado?id=eq.' + e.id, { method: 'PATCH', body: JSON.stringify(patch) }); }
    }
    await api('stock_movimientos?referencia_id=eq.' + cmpId + '&tipo=in.(ingreso_factura,egreso_factura)', { method: 'DELETE', headers: { 'Prefer': 'return=minimal' } });
  } catch (e) {}
  // 2) Aplicar efecto nuevo (solo renglones enlazados)
  try {
    const add = {};
    (nowRows || []).forEach(function(r){ if (r.articulo_id && (parseFloat(r.cantidad) || 0) > 0) add[r.articulo_id] = (add[r.articulo_id] || 0) + (parseFloat(r.cantidad) || 0); });
    const ids = Object.keys(add);
    if (ids.length) {
      const est = await api('stock_estado?articulo_id=in.(' + ids.join(',') + ')&deposito=eq.' + encodeURIComponent(dep) + '&select=id,articulo_id,ingresos,egresos') || [];
      const byArt = {}; est.forEach(function(e){ byArt[e.articulo_id] = e; });
      const now = new Date().toISOString(); const movs = [];
      for (let k = 0; k < ids.length; k++) {
        const artId = ids[k], qty = add[artId], e = byArt[artId];
        if (e) { const patch = { actualizado_en: now }; patch[col] = (parseFloat(e[col]) || 0) + qty; await api('stock_estado?id=eq.' + e.id, { method: 'PATCH', body: JSON.stringify(patch) }); }
        else { const nr = { articulo_id: parseInt(artId, 10), deposito: dep, saldo_inicial: 0 }; nr[col] = qty; await api('stock_estado', { method: 'POST', headers: { 'Prefer': 'return=minimal' }, body: JSON.stringify(nr) }); }
        movs.push({ articulo_id: parseInt(artId, 10), deposito: dep, tipo: movTipo, cantidad: qty, fecha: now, detalle: numero ? (etiqueta + ' ' + numero) : etiqueta, referencia_id: cmpId, creado_por: currentUser ? currentUser.id : null });
      }
      if (movs.length) await api('stock_movimientos', { method: 'POST', headers: { 'Prefer': 'return=minimal' }, body: JSON.stringify(movs) });
    }
  } catch (e) {}
}

window.cmpOnArchivo = async function(input) {
  const file = input.files && input.files[0]; if (!file) return;
  const est = document.getElementById('cmpAdjEstado');
  est.innerHTML = '<span style="color:var(--c-muted)"><i class="ti ti-loader"></i> Subiendo...</span>';
  let adjHtml = '';
  try {
    const path = await cmpSubirArchivo(file);
    CMP_ADJUNTO_PATH = path;
    adjHtml = '<a href="#" onclick="cmpVerAdjunto(\'' + esc(path) + '\');return false;" style="color:var(--c-sand)"><i class="ti ti-file-text"></i> Archivo adjunto ✓ (ver)</a>';
    est.innerHTML = adjHtml + ' · <span style="color:var(--c-muted)">leyendo QR…</span>';
  } catch (e) { est.innerHTML = '<span style="color:var(--c-error)">No se pudo subir: ' + esc((e && e.message) || e) + '</span>'; return; }
  // Precarga inteligente por QR de AFIP
  try {
    const texto = await cmpLeerQR(file);
    const j = texto ? cmpParseQR(texto) : null;
    if (j) {
      const r = cmpAplicarQR(j);
      let msg = '<span style="color:#4CAF7A">✓ datos precargados del QR</span>';
      if (r.provSinCatalogo) msg += ' <span style="color:#EF9F27">(CUIT ' + esc(r.provSinCatalogo) + ' no está en Proveedores)</span>';
      est.innerHTML = adjHtml + ' · ' + msg;
    } else {
      est.innerHTML = adjHtml + ' · <span style="color:var(--c-muted)">sin QR legible — cargá los datos a mano</span>';
    }
  } catch (e) { est.innerHTML = adjHtml + ' · <span style="color:var(--c-muted)">no se pudo leer el QR (' + esc((((e && e.message) || e) + '').slice(0, 70)) + ')</span>'; }
  // IA de visión: completa neto/IVA/percepciones/detalle (y todo lo que falte, en comprobantes sin QR)
  if (CMP_ADJUNTO_PATH) {
    const prev = est.innerHTML;
    est.innerHTML = prev + ' · <span style="color:var(--c-muted)">leyendo con IA…</span>';
    try {
      const ia = await cmpExtraerIA(CMP_ADJUNTO_PATH);
      cmpAplicarIA(ia);
      est.innerHTML = prev + ' · <span style="color:#4CAF7A">✓ completado con IA</span>';
    } catch (e) { est.innerHTML = prev; }
  }
  cmpPrefillDist();
};
window.cmpNuevaRazon = async function() {
  const nombre = (window.prompt('Nombre de la razón social:') || '').trim();
  if (!nombre) return;
  const cuit = (window.prompt('CUIT (opcional):') || '').trim() || null;
  try {
    const r = await api('razones_sociales', { method: 'POST', body: JSON.stringify({ nombre: nombre, cuit: cuit }) });
    const nuevo = Array.isArray(r) ? r[0] : r;
    CMP_RAZONES.push(nuevo);
    const sel = document.getElementById('cmpRazon');
    sel.innerHTML += '<option value="' + nuevo.id + '" selected>' + esc(nombre) + '</option>';
    toast('✓ Razón social agregada', 'success');
  } catch (e) { toast('No se pudo agregar: ' + ((e && e.message) || e), 'error'); }
};
// Alta rápida de proveedor desde el formulario del comprobante (ajuste pendiente).
window.cmpNuevoProveedor = async function() {
  const sugerido = (document.getElementById('cmpProv').value || '').trim();
  const razon = (window.prompt('Razón social del proveedor:', sugerido) || '').trim();
  if (!razon) return;
  const cuit = (window.prompt('CUIT (opcional, solo números):') || '').trim().replace(/[^0-9]/g, '') || null;
  try {
    const rec = { razon_social: razon, cuit: cuit, creado_por: currentUser ? currentUser.id : null };
    const r = await api('proveedores', { method: 'POST', body: JSON.stringify(rec) });
    const nuevo = Array.isArray(r) ? r[0] : r;
    CMP_PROVEEDORES.push(nuevo);
    CMP_PROV_MAP[nuevo.id] = nuevo;
    const dl = document.getElementById('cmpProvList');
    if (dl) dl.innerHTML += '<option value="' + esc(razon) + '"></option>';
    document.getElementById('cmpProv').value = razon;
    toast('✓ Proveedor agregado', 'success');
  } catch (e) { toast('No se pudo agregar: ' + ((e && e.message) || e), 'error'); }
};
window.guardarComprobante = async function() {
  const err = document.getElementById('cmpError'); err.textContent = '';
  const provTexto = document.getElementById('cmpProv').value.trim();
  const prov = CMP_PROVEEDORES.find(function(p){ return (p.razon_social || '').toLowerCase() === provTexto.toLowerCase(); });
  if (!prov) { err.textContent = 'Elegí un proveedor de la lista (o cargalo antes en Administración → Proveedores).'; return; }
  const moneda = (document.getElementById('cmpMoneda') || {}).value || 'ARS';
  const tc = moneda === 'USD' ? (_parseMoney(document.getElementById('cmpTc').value) || 0) : 1;
  if (moneda === 'USD' && !(tc > 0)) { err.textContent = 'Ingresá el tipo de cambio (TC) para un comprobante en dólares.'; return; }
  const conv = function(x){ return moneda === 'USD' ? Math.round((x || 0) * tc) : x; };
  const _insOn = !!(document.getElementById('cmpInsumosOn') && document.getElementById('cmpInsumosOn').checked);
  // dist: monto en moneda de origen (lo que se tipeó). El ARS se calcula con el TC.
  let dist;
  if (_insOn) {
    // Con "Carga de insumos", la distribución se arma SOLA: cada insumo va a la subcuenta de su Maestro,
    // en el local del depósito que recibe. No se completa la distribución manual.
    const depLocal = (document.getElementById('cmpInsumosDep') || {}).value || 'DEPOSITO';
    const bySub = {};
    (CMP_INSUMOS || []).forEach(function(it){
      if (!it.articulo_id) return;
      const a = CMP_INS_ARTS.find(function(x){ return x.id === it.articulo_id; });
      const sub = a && a.subcuenta_id; if (!sub) return;
      const monto = (parseFloat(it.cantidad) || 0) * (parseFloat(it.precio) || 0);
      if (monto > 0) bySub[sub] = (bySub[sub] || 0) + monto;
    });
    dist = Object.keys(bySub).map(function(sub){ return { local: depLocal, cuenta_id: parseInt(sub, 10), monto: Math.round(bySub[sub]) }; });
    const pend = (CMP_INSUMOS || []).filter(function(it){ return !it.articulo_id && ((it.nombre_factura || '').trim() || (parseFloat(it.cantidad) || 0) > 0); }).length;
    if (!dist.length) { err.textContent = 'Detallá al menos un insumo enlazado al Maestro, o destildá "Carga de insumos".'; return; }
    if (pend) { err.textContent = 'Hay ' + pend + ' insumo(s) sin enlazar al Maestro. Enlazalos o quitalos antes de guardar (la distribución sale de su subcuenta).'; return; }
  } else {
    _leerDist();
    dist = CMP_DIST.map(function(d){ return { local: d.local || null, cuenta_id: d.cuenta_id ? parseInt(d.cuenta_id, 10) : null, monto: parseFloat(d.monto) || 0 }; }).filter(function(d){ return d.monto > 0; });
    if (!dist.length) { err.textContent = 'Agregá al menos una línea de distribución (local + cuenta + monto).'; return; }
  }
  const _socioIds = PLAN_CUENTAS.filter(function(c){ return c.grupo === 'SOCIOS'; }).map(function(c){ return c.id; });
  for (let i = 0; i < dist.length; i++) {
    if (!dist[i].cuenta_id) { err.textContent = 'Cada línea necesita una cuenta.'; return; }
    // Otros Egresos (fuera del P&L) no lleva local; el resto sí.
    if (!dist[i].local && _socioIds.indexOf(dist[i].cuenta_id) < 0) { err.textContent = 'Cada línea (salvo Otros Egresos) necesita un local.'; return; }
    // (El Depósito Central puede imputar a cualquier subcuenta: compra mercadería para transferir y también sus propios gastos —limpieza, descartables, etc.)
    // Compra interna (proveedor = Depósito Central): sí solo Costo de Mercadería (es la "venta" de mercadería del DC al local).
    if (prov.es_deposito) { const cc = PLAN_CUENTAS.find(function(c){ return String(c.id) === String(dist[i].cuenta_id); }); if (!cc || cc.grupo !== 'CM') { err.textContent = 'Una compra al Depósito Central solo puede imputarse a Costo de Mercadería.'; return; } }
  }
  const num = function(id){ return _parseMoney(document.getElementById(id).value); };
  const rec = {
    tipo: document.getElementById('cmpTipo').value || null,
    proveedor_id: prov.id,
    razon_social_id: document.getElementById('cmpRazon').value ? parseInt(document.getElementById('cmpRazon').value, 10) : null,
    punto_venta: document.getElementById('cmpPtoVenta').value.trim() || null,
    numero: document.getElementById('cmpNumero').value.trim() || null,
    fecha_emision: document.getElementById('cmpFechaEmision').value || null,
    fecha_vto: document.getElementById('cmpFechaVto').value || null,
    neto: conv(num('cmpNeto')), iva: conv(num('cmpIva')), percepciones: conv(num('cmpPercep')), otros_imp: conv(num('cmpOtros')), total: conv(num('cmpTotal')),
    moneda: moneda, tc: tc,
    neto_origen: num('cmpNeto'), iva_origen: num('cmpIva'), percepciones_origen: num('cmpPercep'), otros_origen: num('cmpOtros'), total_origen: num('cmpTotal'),
    cae: document.getElementById('cmpCae').value.trim() || null,
    firmado_por: document.getElementById('cmpFirmado').value.trim() || null,
    observaciones: document.getElementById('cmpObs').value.trim() || null,
    adjunto_path: CMP_ADJUNTO_PATH || null,
    es_socios: (function(){ const ids = PLAN_CUENTAS.filter(function(c){ return c.grupo === 'SOCIOS'; }).map(function(c){ return c.id; }); return dist.some(function(d){ return ids.indexOf(d.cuenta_id) >= 0; }); })(),
    es_interno: !!prov.es_deposito,  // compra interna al Depósito Central (se netea en el consolidado)
    tiene_insumos: !!(document.getElementById('cmpInsumosOn') && document.getElementById('cmpInsumosOn').checked),
    deposito_insumos: (document.getElementById('cmpInsumosOn') && document.getElementById('cmpInsumosOn').checked) ? ((document.getElementById('cmpInsumosDep') || {}).value || 'DEPOSITO') : null,
    actualizado_en: new Date().toISOString()
  };
  // Bloqueo de duplicados: mismo proveedor + mismo punto de venta + mismo número (la identidad de la factura, sin importar el importe).
  if (rec.numero) {
    try {
      const dups = await api('comprobantes?proveedor_id=eq.' + prov.id + '&estado=neq.anulado&select=id,total,punto_venta,numero,estado,es_socios,fecha_emision,tipo') || [];
      const norm = function(v){ return String(v || '').trim().replace(/^0+/, ''); };
      const hit = dups.find(function(x){ return (!CMP_EDIT_ID || x.id !== CMP_EDIT_ID) && norm(x.numero) === norm(rec.numero) && norm(x.punto_venta) === norm(rec.punto_venta); });
      if (hit) {
        const soyAdmin = isMaster() || isAdmin();
        if (hit.es_socios && !soyAdmin) {
          // La factura existe pero es de una cuenta reservada (Cta Cte Socios) que el editor NO ve en su listado:
          // sin este aviso parece un bug ("me bloquea pero no lo encuentro").
          err.textContent = 'Esta factura ya fue cargada por Administración en una cuenta reservada que no figura en tu listado. No hace falta cargarla de nuevo; si creés que es un error, avisale a Paula o Silvina.';
        } else {
          const estLbl = (CMP_ESTADOS[hit.estado] && CMP_ESTADOS[hit.estado].label) || hit.estado || '';
          const fe = hit.fecha_emision ? (' · emitido ' + String(hit.fecha_emision).slice(8, 10) + '/' + String(hit.fecha_emision).slice(5, 7) + '/' + String(hit.fecha_emision).slice(0, 4)) : '';
          err.textContent = 'Ya existe este comprobante: ' + (hit.tipo ? hit.tipo + ' ' : '') + (hit.punto_venta ? hit.punto_venta + '-' : '') + hit.numero + ' (estado: ' + estLbl + fe + '). No se cargó para evitar duplicados; buscalo en el listado por ese número.';
        }
        return;
      }
    } catch (e) { /* si la verificación falla, seguimos */ }
  }
  const btn = document.getElementById('cmpGuardarBtn'); btn.disabled = true; const t = btn.textContent; btn.textContent = 'Guardando...';
  try {
    let cmpId;
    if (CMP_EDIT_ID) {
      // Si estaba "Sin firma" y ahora tiene un firmante autorizado (o es Otros Egresos), pasa a Pendiente de pago.
      const _cur = CMP_LISTA.find(function(x){ return x.id === CMP_EDIT_ID; });
      if (_cur && _cur.estado === 'sin_firma') {
        try { await ensureFirmantes(); } catch (e) {}
        rec.estado = (rec.es_socios || _firmaAutorizada(rec.firmado_por, dist.map(function(d){ return d.local; }).filter(Boolean))) ? 'pendiente_pago' : 'sin_firma';
      }
      await api('comprobantes?id=eq.' + CMP_EDIT_ID, { method: 'PATCH', body: JSON.stringify(rec) });
      cmpId = CMP_EDIT_ID;
      await api('comprobante_distribuciones?comprobante_id=eq.' + cmpId, { method: 'DELETE' });
    } else {
      try { await ensureFirmantes(); } catch (e) {}
      const _locsFirma = dist.map(function(d){ return d.local; }).filter(Boolean);
      // Otros Egresos (confidencial, nivel sociedad) queda exento de la firma del responsable.
      rec.estado = (rec.es_socios || _firmaAutorizada(rec.firmado_por, _locsFirma)) ? 'pendiente_pago' : 'sin_firma';
      rec.creado_por = currentUser ? currentUser.id : null;
      const r = await api('comprobantes', { method: 'POST', body: JSON.stringify(rec) });
      const nuevo = Array.isArray(r) ? r[0] : r;
      cmpId = nuevo.id;
    }
    const filas = dist.map(function(d){ return { comprobante_id: cmpId, local: d.local, cuenta_id: d.cuenta_id, monto: conv(d.monto), monto_origen: d.monto }; });
    await api('comprobante_distribuciones', { method: 'POST', body: JSON.stringify(filas) });
    // ---- Detalle de insumos + impacto en stock ----
    try {
      const insOn = rec.tiene_insumos;
      // renglones anteriores (para revertir stock si se está editando)
      let prevRows = [];
      if (CMP_EDIT_ID) { try { prevRows = await api('comprobante_insumos?comprobante_id=eq.' + cmpId + '&select=articulo_id,cantidad') || []; } catch (e) {} }
      const _cur = CMP_LISTA.find(function(x){ return x.id === cmpId; });
      prevRows._dep = (_cur && _cur.deposito_insumos) || rec.deposito_insumos;
      // borrar detalle anterior
      try { await api('comprobante_insumos?comprobante_id=eq.' + cmpId, { method: 'DELETE', headers: { 'Prefer': 'return=minimal' } }); } catch (e) {}
      let nowRows = [];
      if (insOn) {
        nowRows = (CMP_INSUMOS || []).filter(function(it){ return (it.nombre_factura || '').trim() || (parseFloat(it.cantidad) || 0) > 0; }).map(function(it){
          const cant = parseFloat(it.cantidad) || 0, pre = parseFloat(it.precio) || 0;
          return { comprobante_id: cmpId, articulo_id: it.articulo_id || null, nombre_factura: (it.nombre_factura || '').trim() || null, cantidad: cant, precio_unit: pre, monto: Math.round(cant * pre * 100) / 100, estado: it.articulo_id ? 'ok' : 'pendiente' };
        });
        if (nowRows.length) await api('comprobante_insumos', { method: 'POST', headers: { 'Prefer': 'return=minimal' }, body: JSON.stringify(nowRows) });
      }
      // aplicar/revertir stock
      await cmpInsAplicarStock(cmpId, rec.deposito_insumos || 'DEPOSITO', nowRows, prevRows, rec.numero, cmpEsNC(rec.tipo));
      try { await api('comprobantes?id=eq.' + cmpId, { method: 'PATCH', body: JSON.stringify({ insumos_aplicado: insOn && nowRows.some(function(r){ return r.articulo_id; }) }) }); } catch (e) {}
    } catch (e) { /* el detalle de insumos no frena el guardado del comprobante */ }
    // Aprendizaje: si el proveedor no tiene cuenta por defecto y el comprobante va a una sola cuenta, la guardamos.
    try {
      const cuentasUnicas = Array.from(new Set(dist.map(function(d){ return d.cuenta_id; })));
      if (!prov.cuenta_default_id && cuentasUnicas.length === 1) {
        await api('proveedores?id=eq.' + prov.id, { method: 'PATCH', body: JSON.stringify({ cuenta_default_id: cuentasUnicas[0] }) });
        prov.cuenta_default_id = cuentasUnicas[0];
      }
    } catch (e) { /* aprendizaje best-effort */ }
    closeComprobante();
    await openComprobantes();
    toast('✓ Comprobante guardado', 'success');
  } catch (e) {
    const msg = ((e && e.message) || String(e) || '');
    if (/duplicate key|23505|uq_comprobante/i.test(msg)) { err.textContent = 'Ya existe un comprobante de este proveedor con el mismo punto de venta y número. No se cargó para evitar duplicados.'; }
    else { err.textContent = 'No se pudo guardar: ' + msg; }
  }
  finally { btn.disabled = false; btn.textContent = t; }
};
window.eliminarComprobante = async function(id, refresh) {
  const esAdmin = isMaster() || isAdmin();
  if (!(esAdmin || (currentUser && currentUser.editor_comprobantes))) return;
  // Detectar dependencias (orden de pago y conciliación) para avisar y limpiar de forma segura.
  let ocs = [];
  try { ocs = await api('orden_pago_comprobantes?comprobante_id=eq.' + id + '&select=orden_pago_id,importe_saldado') || []; } catch (e) {}
  const opIds = Array.from(new Set(ocs.map(function(o){ return o.orden_pago_id; }).filter(function(x){ return x != null; })));
  let movs = [];
  try { movs = movs.concat(await api('movimientos_bancarios?comprobante_id=eq.' + id + '&select=id') || []); } catch (e) {}
  if (opIds.length) { try { movs = movs.concat(await api('movimientos_bancarios?orden_pago_id=in.(' + opIds.join(',') + ')&select=id') || []); } catch (e) {} }
  const hayPago = opIds.length > 0, hayConc = movs.length > 0;
  // Un comprobante que ya tiene pago/conciliación solo lo anula un administrador.
  if ((hayPago || hayConc) && !esAdmin) { toast('Este comprobante ya tiene un pago asociado. Pedile a un administrador que lo anule.', 'error'); return; }
  let msg = 'Se va a eliminar el comprobante y su distribución. ¿Confirmás?';
  if (hayPago || hayConc) {
    msg = 'Este comprobante tiene un pago asociado. Al anularlo se lo saca de su orden de pago (si la OP queda vacía, se elimina)';
    if (hayConc) msg += ', se vuelve a dejar pendiente el movimiento bancario conciliado';
    msg += ', y se borra el comprobante y su distribución. Esto no se puede deshacer. ¿Confirmás?';
  }
  const ok = await showConfirm({ title: 'Anular comprobante', msg: msg, type: 'warning', okLabel: 'Sí, anular', cancelLabel: 'Cancelar' });
  if (!ok) return;
  try {
    if (opIds.length) {
      await api('orden_pago_comprobantes?comprobante_id=eq.' + id, { method: 'DELETE' });
      for (let i = 0; i < opIds.length; i++) {
        const opId = opIds[i];
        const rest = await api('orden_pago_comprobantes?orden_pago_id=eq.' + opId + '&select=importe_saldado') || [];
        if (!rest.length) {
          try { await api('movimientos_bancarios?orden_pago_id=eq.' + opId, { method: 'PATCH', body: JSON.stringify({ orden_pago_id: null, estado: 'pendiente', nota: null }) }); } catch (e) {}
          try { await api('orden_pago_medios?orden_pago_id=eq.' + opId, { method: 'DELETE' }); } catch (e) {}
          try { await api('ordenes_pago?id=eq.' + opId, { method: 'DELETE' }); } catch (e) {}
        } else {
          const nuevoTotal = rest.reduce(function(s, r){ return s + (parseFloat(r.importe_saldado) || 0); }, 0);
          try { await api('ordenes_pago?id=eq.' + opId, { method: 'PATCH', body: JSON.stringify({ total: nuevoTotal }) }); } catch (e) {}
        }
      }
    }
    try { await api('movimientos_bancarios?comprobante_id=eq.' + id, { method: 'PATCH', body: JSON.stringify({ comprobante_id: null, estado: 'pendiente' }) }); } catch (e) {}
    // Revertir impacto de insumos en el stock (si tenía)
    try {
      const _c = CMP_LISTA.find(function(x){ return x.id === id; });
      if (_c && _c.tiene_insumos) {
        const prev = await api('comprobante_insumos?comprobante_id=eq.' + id + '&select=articulo_id,cantidad') || [];
        prev._dep = _c.deposito_insumos || 'DEPOSITO';
        await cmpInsAplicarStock(id, _c.deposito_insumos || 'DEPOSITO', [], prev, null, cmpEsNC(_c.tipo));
      }
    } catch (e) {}
    await api('comprobante_distribuciones?comprobante_id=eq.' + id, { method: 'DELETE' });
    await api('comprobantes?id=eq.' + id, { method: 'DELETE' });
    toast('✓ Comprobante anulado', 'success');
    if (refresh === 'pagos') await openPagos(); else await openComprobantes();
  } catch (e) { toast('No se pudo anular: ' + ((e && e.message) || e), 'error'); }
};
// Firmar un comprobante "Sin firma": lo autoriza quien está logueado y pasa a Pendiente de pago.
window.firmarComprobante = async function(id, refresh) {
  if (!(isMaster() || isAdmin())) return;
  const nombre = (currentUser && (currentUser.nombre || currentUser.usuario)) || 'Responsable';
  const ok = await showConfirm({ title: 'Firmar comprobante', msg: 'Vas a firmar este comprobante como "' + nombre + '". Pasa a Pendiente de pago y entra al circuito de pagos. ¿Confirmás?', type: 'info', okLabel: 'Sí, firmar', cancelLabel: 'Cancelar' });
  if (!ok) return;
  try {
    await api('comprobantes?id=eq.' + id, { method: 'PATCH', body: JSON.stringify({ firmado_por: nombre, estado: 'pendiente_pago', actualizado_en: new Date().toISOString() }) });
    toast('✓ Comprobante firmado', 'success');
    if (refresh === 'pagos') await openPagos(); else await openComprobantes();
  } catch (e) { toast('No se pudo firmar: ' + ((e && e.message) || e), 'error'); }
};
// Rechazar un comprobante "Sin firma": pasa a "Con observación" y sale del circuito de pagos.
window.rechazarComprobante = async function(id, refresh) {
  if (!(isMaster() || isAdmin())) return;
  const ok = await showConfirm({ title: 'Rechazar comprobante', msg: 'El comprobante pasa a "Con observación" y sale del circuito de pagos. Podés detallar el motivo editando sus observaciones. ¿Confirmás?', type: 'warning', okLabel: 'Sí, rechazar', cancelLabel: 'Cancelar' });
  if (!ok) return;
  const c = (CMP_LISTA.find(function(x){ return x.id === id; })) || ((PAGOS_LISTA || []).find(function(x){ return x.id === id; })) || {};
  const nombre = (currentUser && (currentUser.nombre || currentUser.usuario)) || 'Responsable';
  const nota = '[Rechazado por ' + nombre + ' el ' + hoyStr() + ']' + (c.observaciones ? ' ' + c.observaciones : '');
  try {
    await api('comprobantes?id=eq.' + id, { method: 'PATCH', body: JSON.stringify({ estado: 'con_observacion', observaciones: nota, actualizado_en: new Date().toISOString() }) });
    toast('✓ Comprobante rechazado', 'success');
    if (refresh === 'pagos') await openPagos(); else await openComprobantes();
  } catch (e) { toast('No se pudo rechazar: ' + ((e && e.message) || e), 'error'); }
};

// ============================================
// PAGOS — Bandeja y programación de pagos (Fase A)
// ============================================
let PAGOS_LISTA = [], PAGOS_DIST = {}, PAGOS_MEDIOS = [], PAGOS_SEL = {}, PAGOS_SORT = 'vto', PAGOS_FILTRO = 'por_pagar', PAGOS_Q = '', PAGOS_OPS = [], PAGOS_RZ = '', PAGOS_RAZONES = [], PAGOS_FDESDE = '', PAGOS_FHASTA = '', PAGOS_SALDADO = {}, PAGOS_OP_CONC = {}, PAGOS_OP_SOLO_SINCONC = false;
const PAGOS_TOPE = 400;
function puedePagos() { return isMaster() || isAdmin(); }
function _pagoFecha(f) { return f ? f.slice(0, 10).split('-').reverse().join('/') : '—'; }
function _pagoLocales(id) { const ds = PAGOS_DIST[id] || []; return Array.from(new Set(ds.map(function(d){ return d.local; }).filter(Boolean))).map(function(s){ return localLabel(s); }); }
function _pagoCuentas(id) { const ds = PAGOS_DIST[id] || []; return Array.from(new Set(ds.map(function(d){ return d.cuenta_id; }).filter(Boolean))).map(function(c){ return _nombreCuenta(c); }).filter(Boolean); }
function _pagoSigno(c) { return cmpEsNC(c.tipo) ? -1 : 1; }
function _nombreMedio(id) { const m = PAGOS_MEDIOS.find(function(x){ return String(x.id) === String(id); }); return m ? m.nombre : ''; }
function _cmpVencida(c) {
  if (!c.fecha_vto) return false;
  if (['pago_confirmado', 'pago_completado', 'anulado'].indexOf(c.estado) >= 0) return false;
  return String(c.fecha_vto).slice(0, 10) < hoyStr();
}
// Fila para exportar un comprobante a Excel (reutilizable en Pagos y Comprobantes).
function _filaCmpExcel(c, distMap) {
  const p = CMP_PROV_MAP[c.proveedor_id];
  const ds = (distMap && distMap[c.id]) || [];
  const locs = Array.from(new Set(ds.map(function(d){ return localLabel(d.local); }).filter(Boolean))).join(', ');
  const ctas = Array.from(new Set(ds.map(function(d){ return _nombreCuenta(d.cuenta_id); }).filter(Boolean))).join(' | ');
  const est = CMP_ESTADOS[c.estado] || { label: c.estado || '' };
  const sg = _pagoSigno(c); // Notas de Crédito en negativo
  return {
    'Proveedor': p ? p.razon_social : '',
    'Tipo': c.tipo || '',
    'Pto venta': c.punto_venta || '',
    'Número': c.numero || '',
    'Fecha comprobante': _pagoFecha(c.fecha_emision),
    'Vencimiento': _pagoFecha(c.fecha_vto),
    'Locales': locs,
    'Cuentas': ctas,
    'Neto': sg * Math.round(parseFloat(c.neto) || 0),
    'IVA': sg * Math.round(parseFloat(c.iva) || 0),
    'Percepciones': sg * Math.round(parseFloat(c.percepciones) || 0),
    'Otros': sg * Math.round(parseFloat(c.otros_imp) || 0),
    'Total': sg * Math.round(parseFloat(c.total) || 0),
    'Estado': est.label,
    'Fecha de pago': _pagoFecha(c.fecha_pago),
    'Medio de pago': c.medio_pago_id ? _nombreMedio(c.medio_pago_id) : ''
  };
}
window.descargarPagosExcel = async function() {
  try { await ensureXLSX(); } catch (e) { toast('No se pudo cargar el exportador de Excel', 'error'); return; }
  const arr = _pagosFiltradas();
  if (!arr.length) { toast('No hay comprobantes para exportar', 'error'); return; }
  const filas = arr.map(function(c){ return _filaCmpExcel(c, PAGOS_DIST); });
  exportarAExcel('Pagos_AZUCA_' + hoyStr() + '.xlsx', [{ nombre: 'Pagos', filas: filas }]);
};
window.descargarComprobantesExcel = async function() {
  try { await ensureXLSX(); } catch (e) { toast('No se pudo cargar el exportador de Excel', 'error'); return; }
  const lista = _comprobantesFiltrados();
  if (!lista.length) { toast('No hay comprobantes para exportar con esos filtros', 'error'); return; }
  // Los medios de pago solo se cargan en Pagos; acá los traemos si faltan (si no, la columna sale vacía).
  if (!PAGOS_MEDIOS || !PAGOS_MEDIOS.length) { try { PAGOS_MEDIOS = await api('medios_pago?order=razon_social_id,nombre') || []; } catch (e) {} }
  const ids = lista.map(function(c){ return c.id; });
  let distMap = {};
  try { const ds = await apiAll('comprobante_distribuciones?comprobante_id=in.(' + ids.join(',') + ')&select=comprobante_id,local,cuenta_id,monto') || []; ds.forEach(function(d){ (distMap[d.comprobante_id] = distMap[d.comprobante_id] || []).push(d); }); } catch (e) {}
  const filas = lista.map(function(c){ return _filaCmpExcel(c, distMap); });
  exportarAExcel('Comprobantes_AZUCA_' + hoyStr() + '.xlsx', [{ nombre: 'Comprobantes', filas: filas }]);
};

async function openPagos() {
  if (!puedePagos()) { showDashboard(); return; }
  showView('vPagos');
  const cont = document.getElementById('pagosLista');
  cont.innerHTML = '<div class="loading">Cargando...</div>';
  try {
    if (!PLAN_CUENTAS.length) { try { PLAN_CUENTAS = await api('plan_cuentas?order=grupo,orden,nombre') || []; } catch (e) {} }
    CMP_RAZONES = await api('razones_sociales?order=nombre.asc') || [];
    PAGOS_MEDIOS = await api('medios_pago?activo=eq.true&order=razon_social_id,nombre') || [];
    // Pendientes/en circuito + simples aprobados (pago_completado con es_simple) para que figuren en la solapa Simples.
    PAGOS_LISTA = await apiAll('comprobantes?select=*&or=(estado.in.(sin_firma,pendiente_pago,pagado_parcial,pago_programado,pago_emitido,pago_confirmado),and(estado.eq.pago_completado,es_simple.is.true))&order=fecha_vto.asc') || [];
    PAGOS_OPS = await api('ordenes_pago?select=*&order=creado_en.desc&limit=300') || [];
    // Estado de conciliación por OP: 'sin' | 'parcial' | 'full' (según lo conciliado de sus medios)
    PAGOS_OP_CONC = {};
    try {
      const med = await apiAll('orden_pago_medios?select=orden_pago_id,importe,importe_conciliado,conciliado') || [];
      const agg = {};
      med.forEach(function(x){
        if (x.orden_pago_id == null) return;
        const a = agg[x.orden_pago_id] || (agg[x.orden_pago_id] = { tot: 0, conc: 0 });
        const imp = parseFloat(x.importe) || 0;
        let c = parseFloat(x.importe_conciliado);
        if (isNaN(c)) c = x.conciliado ? imp : 0;
        a.tot += imp; a.conc += c;
      });
      Object.keys(agg).forEach(function(opId){
        const a = agg[opId];
        PAGOS_OP_CONC[opId] = (a.conc <= 1) ? 'sin' : (a.conc >= a.tot - 1 ? 'full' : 'parcial');
      });
    } catch (e) {}
    const pids = Array.from(new Set(PAGOS_LISTA.map(function(c){ return c.proveedor_id; }).concat(PAGOS_OPS.map(function(o){ return o.proveedor_id; })).filter(Boolean)));
    if (pids.length) { const ps = await api('proveedores?id=in.(' + pids.join(',') + ')&select=id,razon_social') || []; ps.forEach(function(p){ CMP_PROV_MAP[p.id] = p; }); }
    PAGOS_DIST = {};
    const cids = PAGOS_LISTA.map(function(c){ return c.id; });
    if (cids.length) {
      const ds = await apiAll('comprobante_distribuciones?comprobante_id=in.(' + cids.join(',') + ')&select=comprobante_id,local,cuenta_id,monto') || [];
      ds.forEach(function(d){ (PAGOS_DIST[d.comprobante_id] = PAGOS_DIST[d.comprobante_id] || []).push(d); });
    }
    // Saldado por comprobante (suma de importes de OP) para mostrar el saldo pendiente.
    PAGOS_SALDADO = {};
    if (cids.length) {
      try { const sd = await apiAll('orden_pago_comprobantes?comprobante_id=in.(' + cids.join(',') + ')&select=comprobante_id,importe_saldado') || []; sd.forEach(function(r){ PAGOS_SALDADO[r.comprobante_id] = (PAGOS_SALDADO[r.comprobante_id] || 0) + Math.abs(parseFloat(r.importe_saldado) || 0); }); } catch (e) {}
    }
  } catch (e) { cont.innerHTML = '<div class="empty-list" style="color:var(--c-error)">No se pudieron cargar los pagos. ¿Corriste pagos_fase_a.sql?</div>'; return; }
  PAGOS_SEL = {};
  renderPagos();
}
window.openPagos = openPagos;

window.onPagoFiltro = function(v) { PAGOS_FILTRO = v; PAGOS_SEL = {}; renderPagos(); };
window.onPagoSort = function(v) { PAGOS_SORT = v; renderPagos(); };
window.onPagoRazon = function(v) { PAGOS_RZ = v; PAGOS_SEL = {}; renderPagos(); };
window.onPagoFecha = function() {
  PAGOS_FDESDE = (document.getElementById('pagoFDesde') || {}).value || '';
  PAGOS_FHASTA = (document.getElementById('pagoFHasta') || {}).value || '';
  PAGOS_SEL = {}; renderPagos();
};
window.limpiarFechaPago = function() { PAGOS_FDESDE = ''; PAGOS_FHASTA = ''; PAGOS_SEL = {}; renderPagos(); };
window.onPagoBuscar = function(v) { PAGOS_Q = (v || '').trim().toLowerCase(); renderPagos(); };
window.togglePagoSel = function(id) { if (PAGOS_SEL[id]) delete PAGOS_SEL[id]; else PAGOS_SEL[id] = true; renderPagos(); };
// Estados pagables: se puede generar una OP directamente (sin paso de "programar").
function _pagoSeleccionable(c) { return c.estado === 'pendiente_pago' || c.estado === 'pagado_parcial' || c.estado === 'pago_programado'; }
window.pagosSeleccionarTodo = function() {
  const arr = _pagosFiltradas().filter(_pagoSeleccionable);
  const todosSel = arr.length && arr.every(function(c){ return PAGOS_SEL[c.id]; });
  if (todosSel) { arr.forEach(function(c){ delete PAGOS_SEL[c.id]; }); }
  else { arr.forEach(function(c){ PAGOS_SEL[c.id] = true; }); }
  renderPagos();
};

function _pagosFiltradas() {
  let arr = PAGOS_LISTA.slice();
  if (PAGOS_RZ) arr = arr.filter(function(c){ return String(c.razon_social_id) === String(PAGOS_RZ); });
  if (PAGOS_FDESDE || PAGOS_FHASTA) {
    arr = arr.filter(function(c){
      const f = c.fecha_emision ? String(c.fecha_emision).slice(0, 10) : '';
      if (!f) return false;
      if (PAGOS_FDESDE && f < PAGOS_FDESDE) return false;
      if (PAGOS_FHASTA && f > PAGOS_FHASTA) return false;
      return true;
    });
  }
  if (PAGOS_FILTRO === 'sin_firma') arr = arr.filter(function(c){ return c.estado === 'sin_firma'; });
  else if (PAGOS_FILTRO === 'por_pagar') arr = arr.filter(function(c){ return c.estado === 'pendiente_pago' || c.estado === 'pagado_parcial' || c.estado === 'pago_programado'; });
  else if (PAGOS_FILTRO === 'simples') arr = arr.filter(function(c){ return c.es_simple === true; });
  else arr = arr.filter(function(c){ return c.estado !== 'pago_completado' && c.estado !== 'sin_firma'; }); // "Todos": sin completados ni sin firma
  if (PAGOS_Q) {
    arr = arr.filter(function(c){
      const p = CMP_PROV_MAP[c.proveedor_id];
      const hay = ((p && p.razon_social || '') + ' ' + (c.punto_venta || '') + ' ' + (c.numero || '')).toLowerCase();
      return hay.indexOf(PAGOS_Q) >= 0;
    });
  }
  const prov = function(c){ const p = CMP_PROV_MAP[c.proveedor_id]; return (p && p.razon_social || '').toLowerCase(); };
  arr.sort(function(a, b){
    if (PAGOS_SORT === 'proveedor') return prov(a).localeCompare(prov(b));
    if (PAGOS_SORT === 'importe') return (b.total || 0) - (a.total || 0);
    if (PAGOS_SORT === 'fecha') return (a.fecha_emision || '').localeCompare(b.fecha_emision || '');
    return (a.fecha_vto || '9999').localeCompare(b.fecha_vto || '9999'); // vto
  });
  return arr;
}

function renderPagos() {
  const cont = document.getElementById('pagosLista');
  const ctrl = document.getElementById('pagosControles');
  if (!cont || !ctrl) return;
  const chip = function(v, lbl){ return '<button class="btn-ghost" style="padding:5px 11px;border-radius:14px;font-size:12px;' + (PAGOS_FILTRO === v ? 'background:var(--c-cream);color:#2b2017;font-weight:700' : '') + '" onclick="onPagoFiltro(\'' + v + '\')">' + lbl + '</button>'; };
  if (PAGOS_FILTRO === 'ordenes') { renderOrdenes(chip); return; }
  const arr = _pagosFiltradas();
  const selec = arr.filter(_pagoSeleccionable);
  const todosSel = selec.length && selec.every(function(c){ return PAGOS_SEL[c.id]; });
  const totalVista = arr.reduce(function(s, c){ return s + _pagoSigno(c) * (parseFloat(c.total) || 0); }, 0);
  ctrl.innerHTML = '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:8px">' +
    chip('sin_firma', 'Sin firma') + chip('por_pagar', 'Por pagar') + chip('simples', 'Simples') + chip('todos', 'Todos') + chip('ordenes', 'Órdenes') +
    '<span style="margin-left:auto;font-size:12px;color:var(--c-sand)">Ordenar: </span>' +
    '<select onchange="onPagoSort(this.value)" style="padding:5px 8px;border-radius:8px;font-size:12px">' +
      '<option value="vto"' + (PAGOS_SORT === 'vto' ? ' selected' : '') + '>Vencimiento</option>' +
      '<option value="fecha"' + (PAGOS_SORT === 'fecha' ? ' selected' : '') + '>Fecha comprobante</option>' +
      '<option value="proveedor"' + (PAGOS_SORT === 'proveedor' ? ' selected' : '') + '>Proveedor</option>' +
      '<option value="importe"' + (PAGOS_SORT === 'importe' ? ' selected' : '') + '>Importe</option>' +
    '</select>' +
    '<select onchange="onPagoRazon(this.value)" style="padding:5px 8px;border-radius:8px;font-size:12px;margin-left:6px" title="Filtrar por razón social"><option value="">Todas las RS</option>' +
      (CMP_RAZONES || []).map(function(r){ return '<option value="' + r.id + '"' + (String(PAGOS_RZ) === String(r.id) ? ' selected' : '') + '>' + esc(r.nombre) + '</option>'; }).join('') +
    '</select></div>' +
    '<div style="display:flex;align-items:flex-end;gap:6px;margin-bottom:8px">' +
      '<label class="field" style="margin:0;flex:1"><span class="field-label" style="font-size:10.5px;display:flex;align-items:center;gap:3px"><i class="ti ti-calendar"></i> Emisión desde</span>' +
        '<input type="date" id="pagoFDesde" value="' + esc(PAGOS_FDESDE) + '" onchange="onPagoFecha()" style="padding:5px 8px;border-radius:8px;font-size:12px"></label>' +
      '<label class="field" style="margin:0;flex:1"><span class="field-label" style="font-size:10.5px">hasta</span>' +
        '<input type="date" id="pagoFHasta" value="' + esc(PAGOS_FHASTA) + '" onchange="onPagoFecha()" style="padding:5px 8px;border-radius:8px;font-size:12px"></label>' +
      (PAGOS_FDESDE || PAGOS_FHASTA ? '<button class="btn-ghost" style="padding:6px 9px;font-size:12px" onclick="limpiarFechaPago()" title="Limpiar fechas"><i class="ti ti-x"></i></button>' : '') +
    '</div>' +
    '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px">' +
      '<span style="font-size:12px;color:var(--c-sand)"><b style="color:var(--c-cream)">' + arr.length + '</b> comprob. · ' + _cmpMoney(totalVista) + '</span>' +
      '<span style="display:flex;gap:6px">' +
        (selec.length ? '<button class="btn-ghost" style="padding:4px 10px;font-size:12px" onclick="pagosSeleccionarTodo()">' + (todosSel ? 'Quitar selección' : 'Seleccionar todo') + '</button>' : '') +
        '<button class="btn-ghost" style="padding:4px 10px;font-size:12px" onclick="descargarPagosExcel()"><i class="ti ti-file-spreadsheet"></i> Excel</button>' +
      '</span>' +
    '</div>';

  if (!arr.length) { cont.innerHTML = '<div class="empty-list">No hay comprobantes en esta vista.</div>'; _pagosFooter(); return; }

  const recortado = arr.length > PAGOS_TOPE;
  const vis = recortado ? arr.slice(0, PAGOS_TOPE) : arr;
  const cards = vis.map(function(c){
    const p = CMP_PROV_MAP[c.proveedor_id];
    const est = CMP_ESTADOS[c.estado] || { label: c.estado, color: '#888' };
    const locs = _pagoLocales(c.id), ctas = _pagoCuentas(c.id);
    const nc = cmpEsNC(c.tipo);
    const sel = !!PAGOS_SEL[c.id];
    const programado = c.estado === 'pago_programado';
    const seleccionable = _pagoSeleccionable(c);
    const nro = [c.punto_venta, c.numero].filter(Boolean).join('-');
    const vencida = _cmpVencida(c);
    const imputa = [locs.join(', '), ctas.join(' · ')].filter(Boolean).join('  ·  ');
    const vtoTxt = c.fecha_vto
      ? ('vto <b style="color:' + (vencida ? '#E5534B' : 'var(--c-cream)') + '">' + _pagoFecha(c.fecha_vto) + (vencida ? ' ⚠' : '') + '</b>')
      : 'sin vto';
    return '<div class="ped-card" style="padding:8px 10px;margin-bottom:6px;border-left:3px solid ' + est.color + ';' + (sel ? 'outline:2px solid var(--c-cream)' : '') + '">' +
      '<div style="display:flex;align-items:center;gap:8px">' +
        (seleccionable ? '<input type="checkbox" ' + (sel ? 'checked' : '') + ' onclick="togglePagoSel(' + c.id + ')" style="width:17px;height:17px;flex:0 0 auto">' : '<span style="width:17px;flex:0 0 auto"></span>') +
        '<span style="font-weight:700;color:var(--c-cream);min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(p ? p.razon_social : '(prov s/d)') + '</span>' +
        '<span style="font-weight:800;font-size:15px;white-space:nowrap;color:' + (nc ? '#4CAF7A' : 'var(--c-cream)') + '">' + (nc ? '− ' : '') + _cmpMoney(c.total) + '</span>' +
      '</div>' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:4px;padding-left:25px">' +
        '<span style="font-size:11.5px;color:var(--c-sand);white-space:nowrap;flex:0 0 auto">emis. <b style="color:var(--c-cream)">' + _pagoFecha(c.fecha_emision) + '</b> · ' + vtoTxt + '</span>' +
        '<span style="display:flex;gap:2px;flex:0 0 auto;align-items:center">' +
          '<span style="font-size:10px;font-weight:700;padding:2px 7px;border-radius:9px;background:' + est.color + ';color:#fff;white-space:nowrap">' + est.label + '</span>' +
          (c.adjunto_path ? '<button class="btn-ghost" style="padding:3px 7px" title="Ver PDF" onclick="cmpVerAdjunto(\'' + esc(c.adjunto_path) + '\')"><i class="ti ti-file-text"></i></button>' : '') +
          (programado ? '<button class="btn-ghost" style="padding:3px 7px;color:var(--c-error)" title="Volver a Pendiente de pago" onclick="desprogramarPago(' + c.id + ')"><i class="ti ti-arrow-back-up"></i></button>' : '') +
          (c.estado === 'sin_firma' ? '<button class="btn-ghost" style="padding:3px 7px;color:#3BA55D" title="Firmar" onclick="firmarComprobante(' + c.id + ', \'pagos\')"><i class="ti ti-signature"></i></button><button class="btn-ghost" style="padding:3px 7px;color:var(--c-error)" title="Rechazar" onclick="rechazarComprobante(' + c.id + ', \'pagos\')"><i class="ti ti-ban"></i></button>' : '') +
          (c.es_simple ? '<button class="btn-ghost" style="padding:3px 7px;color:var(--c-error)" title="Anular" onclick="eliminarComprobante(' + c.id + ', \'pagos\')"><i class="ti ti-trash"></i></button>' : '') +
        '</span>' +
      '</div>' +
      '<div title="' + esc(imputa) + '" style="font-size:11px;color:var(--c-sand);margin-top:2px;padding-left:25px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(c.tipo || '') + (nro ? ' · ' + esc(nro) : '') + (nc ? ' · ' : '') + (nc ? '<span style="color:#4CAF7A">NC</span>' : '') + (imputa ? ' · ' + esc(imputa) : '') + '</div>' +
      ((PAGOS_SALDADO[c.id] || 0) > 0 && ['pendiente_pago', 'pagado_parcial', 'pago_programado'].indexOf(c.estado) >= 0 && (Math.abs(parseFloat(c.total) || 0) - (PAGOS_SALDADO[c.id] || 0)) > 1 ? '<div style="font-size:11px;color:#C87A2C;margin-top:2px;padding-left:25px">Saldo pendiente: <b>' + _cmpMoney(Math.max(0, Math.abs(parseFloat(c.total) || 0) - (PAGOS_SALDADO[c.id] || 0))) + '</b> · pagado ' + _cmpMoney(PAGOS_SALDADO[c.id] || 0) + ' de ' + _cmpMoney(Math.abs(parseFloat(c.total) || 0)) + '</div>' : '') +
      (programado ? '<div style="font-size:11px;color:#3E86C7;margin-top:2px;padding-left:25px">Pago: ' + _pagoFecha(c.fecha_pago) + (c.medio_pago_id ? ' · ' + esc(_nombreMedio(c.medio_pago_id)) : '') + '</div>' : '') +
      (['pago_emitido', 'pago_confirmado', 'pago_completado'].indexOf(c.estado) >= 0 && c.fecha_pago ? '<div style="font-size:11px;color:#3BA55D;margin-top:2px;padding-left:25px">Pagado: ' + _pagoFecha(c.fecha_pago) + (c.medio_pago_id ? ' · ' + esc(_nombreMedio(c.medio_pago_id)) : '') + (c.es_simple ? ' · simple' : '') + '</div>' : '') +
    '</div>';
  }).join('');
  const nota = recortado ? '<div class="cierre-hint" style="margin-top:10px"><i class="ti ti-info-circle"></i> Mostrando ' + PAGOS_TOPE + ' de ' + arr.length + '. Usá el buscador o los filtros para acotar.</div>' : '';
  cont.innerHTML = cards + nota;
  _pagosFooter();
}

function _pagosFooter() {
  let bar = document.getElementById('pagosFooter');
  const ids = Object.keys(PAGOS_SEL);
  const total = PAGOS_LISTA.filter(function(c){ return PAGOS_SEL[c.id]; }).reduce(function(s, c){ return s + _pagoSigno(c) * (parseFloat(c.total) || 0); }, 0);
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'pagosFooter';
    bar.style.cssText = 'position:sticky;bottom:0;left:0;right:0;background:var(--c-ink);border-top:1px solid var(--c-cream-border);padding:10px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;z-index:5';
    const v = document.getElementById('pagosLista');
    if (v && v.parentNode) v.parentNode.appendChild(bar);
  }
  if (!ids.length) { bar.style.display = 'none'; return; }
  bar.style.display = 'flex';
  const btn = '<button class="btn-primary" style="padding:8px 16px" onclick="abrirGenerarOP()"><i class="ti ti-file-dollar"></i> Generar orden de pago</button>';
  bar.innerHTML = '<span style="font-size:13px;color:var(--c-cream)"><b>' + ids.length + '</b> sel. · ' + _cmpMoney(total) + '</span>' + btn;
}

window.abrirProgramarPago = function() {
  const ids = Object.keys(PAGOS_SEL);
  if (!ids.length) return;
  const selComp = PAGOS_LISTA.filter(function(c){ return PAGOS_SEL[c.id]; });
  // Razones sociales involucradas en la selección: los medios se filtran por ellas.
  const rzIds = Array.from(new Set(selComp.map(function(c){ return c.razon_social_id; }).filter(function(x){ return x != null; })));
  const rzName = {}; CMP_RAZONES.forEach(function(r){ rzName[r.id] = r.nombre; });
  let medios = PAGOS_MEDIOS;
  if (rzIds.length) medios = PAGOS_MEDIOS.filter(function(m){ return rzIds.indexOf(m.razon_social_id) >= 0; });
  let opts = '<option value="">—</option>';
  if (rzIds.length <= 1) {
    // Una sola razón social (o comprobantes sin razón): lista simple, sin duplicar.
    opts += medios.map(function(m){ return '<option value="' + m.id + '">' + esc(m.nombre) + '</option>'; }).join('');
  } else {
    // La selección mezcla razones sociales: agrupamos para que quede claro cuál es cuál.
    rzIds.forEach(function(rid){
      opts += '<optgroup label="' + esc(rzName[rid] || 'General') + '">' + medios.filter(function(m){ return m.razon_social_id === rid; }).map(function(m){ return '<option value="' + m.id + '">' + esc(m.nombre) + '</option>'; }).join('') + '</optgroup>';
    });
  }
  document.getElementById('progMedio').innerHTML = opts;
  document.getElementById('progFecha').value = new Date().toISOString().slice(0, 10);
  const rzTxt = rzIds.length === 1 ? (' · ' + (rzName[rzIds[0]] || '')) : (rzIds.length > 1 ? ' · varias razones sociales' : '');
  document.getElementById('progResumen').textContent = ids.length + ' comprobante(s)' + rzTxt + '.';
  document.getElementById('progError').textContent = '';
  document.getElementById('modalProgramarPago').classList.add('show');
};
window.closeProgramarPago = function() { document.getElementById('modalProgramarPago').classList.remove('show'); };
window.confirmarProgramarPago = async function() {
  const err = document.getElementById('progError'); err.textContent = '';
  const fecha = document.getElementById('progFecha').value;
  const medio = document.getElementById('progMedio').value;
  if (!fecha) { err.textContent = 'Elegí la fecha de pago.'; return; }
  const ids = Object.keys(PAGOS_SEL).map(function(x){ return parseInt(x, 10); });
  if (!ids.length) return;
  const btn = document.getElementById('progBtn'); btn.disabled = true; const t = btn.textContent; btn.textContent = 'Guardando...';
  try {
    const patch = { estado: 'pago_programado', fecha_pago: fecha, medio_pago_id: medio ? parseInt(medio, 10) : null, actualizado_en: new Date().toISOString() };
    await api('comprobantes?id=in.(' + ids.join(',') + ')', { method: 'PATCH', body: JSON.stringify(patch) });
    closeProgramarPago();
    toast('✓ ' + ids.length + ' pago(s) programado(s)', 'success');
    await openPagos();
  } catch (e) { err.textContent = 'No se pudo programar: ' + ((e && e.message) || e); }
  finally { btn.disabled = false; btn.textContent = t; }
};
window.desprogramarPago = async function(id) {
  const ok = await showConfirm({ title: 'Volver a Pendiente', msg: 'El comprobante vuelve a “Pendiente de pago” y se borra la fecha/medio programado. ¿Confirmás?', type: 'warning', okLabel: 'Sí', cancelLabel: 'Cancelar' });
  if (!ok) return;
  try {
    await api('comprobantes?id=eq.' + id, { method: 'PATCH', body: JSON.stringify({ estado: 'pendiente_pago', fecha_pago: null, medio_pago_id: null, actualizado_en: new Date().toISOString() }) });
    toast('✓ Actualizado', 'success'); await openPagos();
  } catch (e) { toast('No se pudo: ' + ((e && e.message) || e), 'error'); }
};

// ---- Orden de Pago (Silvina) ----
let OP_COMPS = [], OP_MEDIOS = [], OP_BENEF = null, OP_TC = 0;
// Total en pesos de un comprobante de la OP: si es USD, se recalcula con el TC del pago (OP_TC).
function opCompTotalARS(c) {
  if (c && c.moneda === 'USD' && OP_TC > 0 && c.total_origen != null) return Math.round((parseFloat(c.total_origen) || 0) * OP_TC);
  return parseFloat(c.total) || 0;
}
// Monto a pagar (magnitud, ARS) de un comprobante dentro de la OP: por defecto su saldo pendiente.
function opCompPagar(c) { return (c && c._pagar != null) ? (parseFloat(c._pagar) || 0) : Math.abs(opCompTotalARS(c)); }
function _opTotalOP() { return OP_COMPS.reduce(function(s, c){ return s + _pagoSigno(c) * opCompPagar(c); }, 0); }
// Suma ya saldada (magnitud) por comprobante, a partir de las OP existentes.
async function _opSaldadoPrevio(ids) {
  const map = {};
  if (!ids.length) return map;
  try {
    const rows = await apiAll('orden_pago_comprobantes?comprobante_id=in.(' + ids.join(',') + ')&select=comprobante_id,importe_saldado') || [];
    rows.forEach(function(r){ map[r.comprobante_id] = (map[r.comprobante_id] || 0) + Math.abs(parseFloat(r.importe_saldado) || 0); });
  } catch (e) {}
  return map;
}
function opRenderComps() {
  const cont = document.getElementById('opComps'); if (!cont) return;
  cont.innerHTML = OP_COMPS.map(function(c, i){
    const nc = cmpEsNC(c.tipo);
    const saldo = (c._saldo != null) ? c._saldo : Math.abs(opCompTotalARS(c));
    const usdNote = (c.moneda === 'USD') ? ' · <span style="font-size:10px;color:var(--c-sand)">US$ ' + _fmtMoneyStr(String(c.total_origen != null ? c.total_origen : '')) + (OP_TC > 0 ? ' · TC ' + _pvMoney(OP_TC) : '') + '</span>' : '';
    return '<div style="padding:5px 0;border-bottom:1px solid var(--c-cream-border)">' +
      '<div style="display:flex;justify-content:space-between;gap:8px;font-size:12px">' +
        '<span style="color:var(--c-sand);min-width:0;overflow:hidden;text-overflow:ellipsis">' + esc(c.tipo || '') + ' ' + esc([c.punto_venta, c.numero].filter(Boolean).join('-')) + '</span>' +
        '<span style="white-space:nowrap;color:var(--c-sand)">saldo ' + (nc ? '− ' : '') + _cmpMoney(saldo) + usdNote + '</span>' +
      '</div>' +
      '<div style="display:flex;align-items:center;gap:6px;margin-top:3px">' +
        '<span style="font-size:11px;color:var(--c-muted)">Paga:</span>' +
        '<input type="text" inputmode="decimal" value="' + esc(_fmtMoneyStr(String(opCompPagar(c)))) + '" oninput="opSetPagar(' + i + ',this.value)" onfocus="moneyFocus(this)" onblur="moneyBlur(this)" style="flex:1;padding:4px 6px;font-size:12px">' +
        '<button type="button" class="btn-ghost" style="padding:3px 8px;font-size:11px" onclick="opPagarTodo(' + i + ')">Todo</button>' +
      '</div>' +
    '</div>';
  }).join('');
}
window.opSetPagar = function(i, v) {
  OP_COMPS[i]._pagar = _parseMoney(v);
  if (OP_MEDIOS.length === 1) OP_MEDIOS[0].importe = Math.round(_opTotalOP() * 100) / 100;
  _opRenderMedios();
};
window.opPagarTodo = function(i) {
  OP_COMPS[i]._pagar = (OP_COMPS[i]._saldo != null) ? OP_COMPS[i]._saldo : Math.abs(opCompTotalARS(OP_COMPS[i]));
  if (OP_MEDIOS.length === 1) OP_MEDIOS[0].importe = Math.round(_opTotalOP() * 100) / 100;
  opRenderComps(); _opRenderMedios();
};
window.opRecalcUSD = function(){
  OP_TC = _parseMoney((document.getElementById('opTc') || {}).value) || 0;
  // Recalcular el saldo pendiente de los comprobantes en USD con el nuevo TC.
  OP_COMPS.forEach(function(c){
    if (c.moneda === 'USD') { const tot = Math.abs(opCompTotalARS(c)); c._saldo = Math.max(0, Math.round(tot - (c._prevSaldado || 0))); c._pagar = c._saldo; }
  });
  opRenderComps();
  if (OP_MEDIOS.length === 1) OP_MEDIOS[0].importe = Math.round(_opTotalOP() * 100) / 100;
  _opRenderMedios();
  const info = document.getElementById('opTcInfo');
  if (info) info.innerHTML = OP_TC > 0 ? 'Los importes en USD se recalculan a este TC. Total OP: <b>' + _cmpMoney(_opTotalOP()) + '</b>' : 'Ingresá el TC del día del pago.';
};
async function _opAplicarTcComp(c, tcPago) {
  const r = function(x){ return Math.round((parseFloat(x) || 0) * tcPago); };
  await api('comprobantes?id=eq.' + c.id, { method: 'PATCH', body: JSON.stringify({ tc: tcPago, neto: r(c.neto_origen), iva: r(c.iva_origen), percepciones: r(c.percepciones_origen), otros_imp: r(c.otros_origen), total: r(c.total_origen), actualizado_en: new Date().toISOString() }) });
  const ds = await api('comprobante_distribuciones?comprobante_id=eq.' + c.id + '&select=id,monto_origen') || [];
  for (let i = 0; i < ds.length; i++) { await api('comprobante_distribuciones?id=eq.' + ds[i].id, { method: 'PATCH', body: JSON.stringify({ monto: r(ds[i].monto_origen) }) }); }
}
function _opMediosRaz(rzId) { return PAGOS_MEDIOS.filter(function(m){ return rzId == null || m.razon_social_id === rzId; }); }
window.abrirGenerarOP = async function() {
  const comps = PAGOS_LISTA.filter(function(c){ return PAGOS_SEL[c.id] && (c.estado === 'pendiente_pago' || c.estado === 'pagado_parcial' || c.estado === 'pago_programado'); });
  if (!comps.length) { toast('Seleccioná comprobantes para pagar', 'error'); return; }
  const provIds = Array.from(new Set(comps.map(function(c){ return c.proveedor_id; })));
  const rzIds = Array.from(new Set(comps.map(function(c){ return c.razon_social_id; })));
  if (provIds.length > 1) { toast('Una orden de pago es por proveedor. Seleccioná comprobantes de un solo proveedor.', 'error'); return; }
  if (rzIds.length > 1) { toast('Los comprobantes son de distintas razones sociales. Seleccioná de una sola.', 'error'); return; }
  OP_COMPS = comps;
  const rzId = rzIds[0];
  // Datos del beneficiario (proveedor) incluyendo email
  let prov = null;
  try { const r = await api('proveedores?id=eq.' + provIds[0] + '&select=id,razon_social,cuit,email'); prov = Array.isArray(r) ? r[0] : r; } catch (e) {}
  OP_BENEF = prov || CMP_PROV_MAP[provIds[0]] || { razon_social: '(proveedor)' };
  const rz = CMP_RAZONES.find(function(r){ return r.id === rzId; });
  // TC del pago para comprobantes en USD: sugerir el oficial (venta) del día, editable.
  const hayUSD = comps.some(function(c){ return c.moneda === 'USD'; });
  document.getElementById('opTcCard').style.display = hayUSD ? '' : 'none';
  OP_TC = 0;
  const _tcEl = document.getElementById('opTc'); if (_tcEl) _tcEl.value = '';
  if (hayUSD) { const v = await tcOficialVenta(); OP_TC = v || 0; if (_tcEl && v) _tcEl.value = _fmtMoneyStr(String(v)); const info = document.getElementById('opTcInfo'); if (info) info.innerHTML = v ? 'TC oficial (venta) sugerido — editable.' : 'No se pudo traer el TC. Cargalo a mano.'; }
  // Saldo pendiente por comprobante (total − ya saldado en OP anteriores). Por defecto se paga todo el saldo.
  const _prevSaldado = await _opSaldadoPrevio(OP_COMPS.map(function(c){ return c.id; }));
  OP_COMPS.forEach(function(c){
    const tot = Math.abs(opCompTotalARS(c));
    const yap = _prevSaldado[c.id] || 0;
    c._prevSaldado = yap;
    c._saldo = Math.max(0, Math.round(tot - yap));
    c._pagar = c._saldo;
  });
  const total = _opTotalOP();
  // Prefill de medios: uno por cada medio distinto ya programado; si no, uno vacío con el total
  const medioComp = comps.find(function(c){ return c.medio_pago_id; });
  OP_MEDIOS = [{ medio_pago_id: medioComp ? medioComp.medio_pago_id : '', documento: '', vencimiento: (comps.find(function(c){ return c.fecha_pago; }) || {}).fecha_pago || '', importe: Math.round(total * 100) / 100 }];
  document.getElementById('opBenef').innerHTML =
    '<b style="color:var(--c-cream)">' + esc(OP_BENEF.razon_social || '') + '</b>' + (OP_BENEF.cuit ? ' · CUIT ' + esc(OP_BENEF.cuit) : '') +
    '<br><span style="color:var(--c-sand)">Paga: ' + esc(rz ? rz.nombre : '—') + ' · ' + (OP_BENEF.email ? esc(OP_BENEF.email) : '<span style="color:#E5534B">sin email cargado</span>') + '</span>';
  opRenderComps();
  document.getElementById('opRazon').value = rzId || '';
  document.getElementById('opFecha').value = hoyStr();
  document.getElementById('opEmail').checked = !!OP_BENEF.email;
  document.getElementById('opObs').value = '';
  document.getElementById('opError').textContent = '';
  _opRenderMedios();
  document.getElementById('modalGenerarOP').classList.add('show');
};
window.closeGenerarOP = function() { document.getElementById('modalGenerarOP').classList.remove('show'); };
function _opRenderMedios() {
  const rzId = OP_COMPS.length ? OP_COMPS[0].razon_social_id : null;
  const medios = _opMediosRaz(rzId);
  const total = _opTotalOP();
  const sumMed = OP_MEDIOS.reduce(function(s, m){ return s + (parseFloat(m.importe) || 0); }, 0);
  const cont = document.getElementById('opMedios');
  cont.innerHTML = OP_MEDIOS.map(function(m, i){
    const esCheque = (function(){ const md = PAGOS_MEDIOS.find(function(x){ return String(x.id) === String(m.medio_pago_id); }); return md && (md.tipo === 'cheque_propio' || md.tipo === 'cheque_tercero'); })();
    return '<div style="border:1px solid var(--c-cream-border);border-radius:8px;padding:8px;margin-bottom:6px">' +
      '<div style="display:flex;gap:6px;align-items:center">' +
        '<select onchange="opSetMedio(' + i + ',this.value)" style="flex:1;padding:5px;font-size:12px"><option value="">Medio…</option>' +
          medios.map(function(md){ return '<option value="' + md.id + '"' + (String(md.id) === String(m.medio_pago_id) ? ' selected' : '') + '>' + esc(md.nombre) + '</option>'; }).join('') +
        '</select>' +
        (OP_MEDIOS.length > 1 ? '<button class="btn-ghost" style="padding:4px 8px;color:var(--c-error)" onclick="opQuitarMedio(' + i + ')"><i class="ti ti-x"></i></button>' : '') +
      '</div>' +
      '<div style="display:flex;gap:6px;margin-top:6px">' +
        '<input type="text" placeholder="' + (esCheque ? 'N° cheque' : 'N° / referencia') + '" value="' + esc(m.documento || '') + '" oninput="opSetDoc(' + i + ',this.value)" style="flex:1;padding:5px;font-size:12px">' +
        '<input type="date" value="' + esc(m.vencimiento ? String(m.vencimiento).slice(0,10) : '') + '" onchange="opSetVto(' + i + ',this.value)" title="Fecha de pago" style="padding:5px;font-size:12px">' +
        '<input type="text" inputmode="decimal" placeholder="Importe" value="' + esc(_fmtMoneyStr(m.importe)) + '" oninput="opSetImp(' + i + ',this.value)" onfocus="moneyFocus(this)" onblur="moneyBlur(this)" style="width:120px;padding:5px;font-size:12px">' +
      '</div></div>';
  }).join('');
  const dif = Math.round(total - sumMed);
  document.getElementById('opTotal').innerHTML = 'Total OP: <b style="color:var(--c-cream)">' + _cmpMoney(total) + '</b>' +
    (Math.abs(dif) > 1 ? ' · <span style="color:#E5534B">medios suman ' + _cmpMoney(sumMed) + ' (dif ' + _cmpMoney(dif) + ')</span>' : ' · <span style="color:#4CAF7A">medios OK</span>');
}
window.opSetMedio = function(i, v) { OP_MEDIOS[i].medio_pago_id = v; _opRenderMedios(); };
window.opSetDoc = function(i, v) { OP_MEDIOS[i].documento = v; };
window.opSetVto = function(i, v) { OP_MEDIOS[i].vencimiento = v; };
window.opSetImp = function(i, v) { OP_MEDIOS[i].importe = _parseMoney(v); _opActualizarDif(); };
function _opActualizarDif() {
  const total = _opTotalOP();
  const sumMed = OP_MEDIOS.reduce(function(s, m){ return s + (parseFloat(m.importe) || 0); }, 0);
  const dif = Math.round(total - sumMed);
  document.getElementById('opTotal').innerHTML = 'Total OP: <b style="color:var(--c-cream)">' + _cmpMoney(total) + '</b>' +
    (Math.abs(dif) > 1 ? ' · <span style="color:#E5534B">medios suman ' + _cmpMoney(sumMed) + ' (dif ' + _cmpMoney(dif) + ')</span>' : ' · <span style="color:#4CAF7A">medios OK</span>');
}
window.opAgregarMedio = function() { OP_MEDIOS.push({ medio_pago_id: '', documento: '', vencimiento: '', importe: '' }); _opRenderMedios(); };
window.opQuitarMedio = function(i) { OP_MEDIOS.splice(i, 1); _opRenderMedios(); };
window.confirmarGenerarOP = async function() {
  const err = document.getElementById('opError'); err.textContent = '';
  if (!OP_COMPS.length) return;
  const fecha = document.getElementById('opFecha').value;
  if (!fecha) { err.textContent = 'Elegí la fecha de la orden de pago.'; return; }
  const medios = OP_MEDIOS.filter(function(m){ return m.medio_pago_id && (parseFloat(m.importe) || 0) !== 0; });
  if (!medios.length) { err.textContent = 'Cargá al menos un medio de pago con importe.'; return; }
  const hayUSD = OP_COMPS.some(function(c){ return c.moneda === 'USD'; });
  if (hayUSD) { OP_TC = _parseMoney((document.getElementById('opTc') || {}).value) || 0; if (!(OP_TC > 0)) { err.textContent = 'Ingresá el TC del pago para los comprobantes en USD.'; return; } }
  const total = _opTotalOP();
  if (total === 0) { err.textContent = 'El total a pagar es cero. Cargá cuánto se paga de cada comprobante.'; return; }
  const sobre = OP_COMPS.find(function(c){ return opCompPagar(c) > (c._saldo != null ? c._saldo : Math.abs(opCompTotalARS(c))) + 1; });
  if (sobre) { err.textContent = 'No podés pagar más que el saldo pendiente de un comprobante.'; return; }
  // Lo que se salda a los comprobantes debe coincidir con lo que se paga con los medios.
  // (Si no, se saldaría más de lo que realmente se paga y el comprobante quedaría "pagado" de más.)
  const _sumMedios = medios.reduce(function(s, m){ return s + (parseFloat(m.importe) || 0); }, 0);
  if (Math.abs(total - _sumMedios) > 1) {
    err.textContent = 'Los medios de pago suman ' + _cmpMoney(_sumMedios) + ', pero estás saldando ' + _cmpMoney(total) + '. Tienen que coincidir. Si es un pago parcial, ajustá cuánto pagás de cada comprobante (arriba) para que dé lo mismo que los medios.';
    return;
  }
  const rzId = OP_COMPS[0].razon_social_id;
  const btn = document.getElementById('opBtn'); btn.disabled = true; const t = btn.textContent; btn.textContent = 'Generando...';
  try {
    const cab = { razon_social_id: rzId || null, proveedor_id: OP_BENEF.id || OP_COMPS[0].proveedor_id, fecha: fecha, estado: 'emitida', total: total, observaciones: document.getElementById('opObs').value.trim() || null, creado_por: currentUser ? currentUser.id : null };
    const r = await api('ordenes_pago', { method: 'POST', body: JSON.stringify(cab) });
    const op = Array.isArray(r) ? r[0] : r;
    const numero = 'OP-' + String(op.id).padStart(5, '0');
    await api('ordenes_pago?id=eq.' + op.id, { method: 'PATCH', body: JSON.stringify({ numero: numero }) });
    // Comprobantes de la OP (importe saldado con el TC del pago para los USD)
    const filasC = OP_COMPS.map(function(c){ return { orden_pago_id: op.id, comprobante_id: c.id, importe_saldado: _pagoSigno(c) * Math.round(opCompPagar(c)) }; });
    await api('orden_pago_comprobantes', { method: 'POST', body: JSON.stringify(filasC) });
    // Recalcular los comprobantes en USD con el TC del día del pago (actualiza su valor de referencia en pesos).
    if (hayUSD) { for (let i = 0; i < OP_COMPS.length; i++) { if (OP_COMPS[i].moneda === 'USD') { try { await _opAplicarTcComp(OP_COMPS[i], OP_TC); } catch (e) {} } } }
    // Medios de la OP
    const filasM = medios.map(function(m){ return { orden_pago_id: op.id, medio_pago_id: parseInt(m.medio_pago_id, 10), documento: m.documento || null, vencimiento: m.vencimiento || null, importe: parseFloat(m.importe) || 0 }; });
    await api('orden_pago_medios', { method: 'POST', body: JSON.stringify(filasM) });
    // Comprobantes: los que quedan saldados por completo -> Pago Emitido; los que quedan con saldo -> Pagado parcial (siguen pagables).
    const fechaPagoOP = (medios.find(function(m){ return m.vencimiento; }) || {}).vencimiento || fecha;
    const idsEmit = [], idsParc = [];
    OP_COMPS.forEach(function(c){
      const tot = Math.abs(opCompTotalARS(c));
      const nuevoSaldado = (c._prevSaldado || 0) + opCompPagar(c);
      if (nuevoSaldado >= tot - 1) idsEmit.push(c.id); else idsParc.push(c.id);
    });
    if (idsEmit.length) await api('comprobantes?id=in.(' + idsEmit.join(',') + ')', { method: 'PATCH', body: JSON.stringify({ estado: 'pago_emitido', fecha_pago: fechaPagoOP, actualizado_en: new Date().toISOString() }) });
    if (idsParc.length) await api('comprobantes?id=in.(' + idsParc.join(',') + ')', { method: 'PATCH', body: JSON.stringify({ estado: 'pagado_parcial', fecha_pago: fechaPagoOP, actualizado_en: new Date().toISOString() }) });
    // Email al proveedor (best-effort)
    let emailMsg = '';
    if (document.getElementById('opEmail').checked) {
      if (!OP_BENEF.email) { emailMsg = ' (sin email del proveedor, no se envió)'; }
      else {
        const ok = await _opEnviarEmail(op.id, numero, fecha, total, medios).catch(function(){ return false; });
        if (ok) { await api('ordenes_pago?id=eq.' + op.id, { method: 'PATCH', body: JSON.stringify({ email_enviado: true }) }); emailMsg = ' y avisado por email'; }
        else { emailMsg = ' (el email no se pudo enviar; revisá la config)'; }
      }
    }
    closeGenerarOP();
    toast('✓ ' + numero + ' generada' + emailMsg, 'success');
    await openPagos();
  } catch (e) { err.textContent = 'No se pudo generar: ' + ((e && e.message) || e); }
  finally { btn.disabled = false; btn.textContent = t; }
};
async function _opEnviarEmail(opId, numero, fecha, total, medios) {
  const rz = CMP_RAZONES.find(function(r){ return r.id === OP_COMPS[0].razon_social_id; });
  const payload = {
    to: OP_BENEF.email,
    numero: numero,
    proveedor: OP_BENEF.razon_social,
    razon_social: rz ? rz.nombre : '',
    fecha: _pagoFecha(fecha),
    total: Math.round(total),
    comprobantes: OP_COMPS.map(function(c){ return { detalle: (c.tipo || '') + ' ' + [c.punto_venta, c.numero].filter(Boolean).join('-'), importe: Math.round(_pagoSigno(c) * (parseFloat(c.total) || 0)) }; }),
    medios: medios.map(function(m){ return { nombre: _nombreMedio(m.medio_pago_id), documento: m.documento || '', vencimiento: m.vencimiento ? _pagoFecha(m.vencimiento) : '', importe: Math.round(parseFloat(m.importe) || 0) }; })
  };
  const res = await fetch(SUPABASE_URL + '/functions/v1/enviar-orden-pago', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY },
    body: JSON.stringify(payload)
  });
  const j = await res.json().catch(function(){ return {}; });
  return res.ok && j && j.ok;
}

// ---- Listado de Órdenes de Pago ----
function renderOrdenes(chip) {
  const cont = document.getElementById('pagosLista');
  const ctrl = document.getElementById('pagosControles');
  const bar = document.getElementById('pagosFooter'); if (bar) bar.style.display = 'none';
  const _pend = function(o){ const st = PAGOS_OP_CONC[o.id]; return st === 'sin' || st === 'parcial'; }; // falta conciliar (total o parcial)
  const ops = PAGOS_OPS.filter(function(o){
    if (PAGOS_OP_SOLO_SINCONC && !_pend(o)) return false;
    if (!PAGOS_Q) return true;
    const p = CMP_PROV_MAP[o.proveedor_id];
    return ((o.numero || '') + ' ' + (p && p.razon_social || '')).toLowerCase().indexOf(PAGOS_Q) >= 0;
  });
  const totalOps = ops.reduce(function(s, o){ return s + (parseFloat(o.total) || 0); }, 0);
  const nSinConc = PAGOS_OPS.filter(_pend).length;
  ctrl.innerHTML = '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:8px">' +
    chip('sin_firma', 'Sin firma') + chip('por_pagar', 'Por pagar') + chip('simples', 'Simples') + chip('todos', 'Todos') + chip('ordenes', 'Órdenes') + '</div>' +
    '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;flex-wrap:wrap">' +
      '<span style="font-size:12px;color:var(--c-sand)"><b style="color:var(--c-cream)">' + ops.length + '</b> OP · ' + _cmpMoney(totalOps) + '</span>' +
      '<div style="display:flex;gap:6px;align-items:center">' +
        '<button class="bib-chip ' + (PAGOS_OP_SOLO_SINCONC ? 'active' : '') + '" style="padding:4px 10px;font-size:12px" onclick="pagosToggleSinConc()"><i class="ti ti-alert-circle"></i> Falta conciliar' + (nSinConc ? ' (' + nSinConc + ')' : '') + '</button>' +
        '<button class="btn-ghost" style="padding:4px 10px;font-size:12px" onclick="descargarOrdenesExcel()"><i class="ti ti-file-spreadsheet"></i> Excel</button>' +
      '</div>' +
    '</div>';
  if (!ops.length) { cont.innerHTML = '<div class="empty-list">' + (PAGOS_OP_SOLO_SINCONC ? 'No hay órdenes pendientes de conciliar. 🎉' : 'Todavía no hay órdenes de pago.') + '</div>'; return; }
  cont.innerHTML = ops.map(function(o){
    const p = CMP_PROV_MAP[o.proveedor_id];
    const anul = o.estado === 'anulada';
    const st = PAGOS_OP_CONC[o.id]; // 'sin' | 'parcial' | 'full' | undefined
    const bcol = anul ? '#888' : (st === 'sin' ? '#C87A2C' : (st === 'parcial' ? '#C8A32C' : '#2E7D32'));
    const badge = (st === 'sin') ? '<span style="font-size:10px;font-weight:700;color:#C87A2C;border:1px solid #C87A2C;border-radius:6px;padding:1px 5px;white-space:nowrap">sin conciliar</span>'
      : (st === 'parcial') ? '<span style="font-size:10px;font-weight:700;color:#C8A32C;border:1px solid #C8A32C;border-radius:6px;padding:1px 5px;white-space:nowrap">conciliado parcial</span>' : '';
    return '<div class="ped-card" style="padding:8px 10px;margin-bottom:6px;border-left:3px solid ' + bcol + '">' +
      '<div style="display:flex;align-items:center;gap:8px">' +
        '<span style="font-weight:700;color:var(--c-cream)">' + esc(o.numero || ('OP ' + o.id)) + '</span>' +
        badge +
        '<span style="color:var(--c-sand);font-size:12px;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"> · ' + esc(p ? p.razon_social : '') + '</span>' +
        '<span style="font-weight:800;font-size:15px;white-space:nowrap;color:var(--c-cream)">' + _cmpMoney(o.total) + '</span>' +
      '</div>' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:3px">' +
        '<span style="font-size:11.5px;color:var(--c-sand)">' + _pagoFecha(o.fecha) + (anul ? ' · anulada' : '') + ' · ' + (o.email_enviado ? '<span style="color:#4CAF7A">email enviado</span>' : '<span style="color:#C87A2C">sin email</span>') + '</span>' +
        '<button class="btn-ghost" style="padding:3px 9px;font-size:12px" onclick="verOP(' + o.id + ')">Ver</button>' +
      '</div>' +
    '</div>';
  }).join('');
}
window.pagosToggleSinConc = function(){ PAGOS_OP_SOLO_SINCONC = !PAGOS_OP_SOLO_SINCONC; if (PAGOS_FILTRO !== 'ordenes') { PAGOS_FILTRO = 'ordenes'; } renderPagos(); };
let VER_OP = null;
window.verOP = async function(id) {
  const o = PAGOS_OPS.find(function(x){ return x.id === id; });
  if (!o) return;
  VER_OP = o;
  document.getElementById('verOpTitulo').textContent = o.numero || ('OP ' + id);
  const _adminOP = (isMaster() || isAdmin());
  const _elim = document.getElementById('verOpEliminarBtn'); if (_elim) _elim.style.display = _adminOP ? '' : 'none';
  const _edit = document.getElementById('verOpEditarBtn'); if (_edit) _edit.style.display = _adminOP ? '' : 'none';
  const body = document.getElementById('verOpBody');
  body.innerHTML = '<div class="loading">Cargando...</div>';
  document.getElementById('modalVerOP').classList.add('show');
  let comps = [], medios = [], provEmail = null;
  try {
    const oc = await api('orden_pago_comprobantes?orden_pago_id=eq.' + id + '&select=*') || [];
    const cids = oc.map(function(x){ return x.comprobante_id; });
    let cmap = {};
    if (cids.length) { const cs = await api('comprobantes?id=in.(' + cids.join(',') + ')&select=id,tipo,punto_venta,numero,total,fecha_emision') || []; cs.forEach(function(c){ cmap[c.id] = c; }); }
    comps = oc.map(function(x){ return { saldo: x.importe_saldado, c: cmap[x.comprobante_id] || {} }; });
    medios = await api('orden_pago_medios?orden_pago_id=eq.' + id + '&select=*') || [];
    const pr = await api('proveedores?id=eq.' + o.proveedor_id + '&select=email,cuit'); const prObj = (Array.isArray(pr) ? pr[0] : pr) || {}; provEmail = prObj.email; o._provCuit = prObj.cuit || '';
  } catch (e) {}
  const p = CMP_PROV_MAP[o.proveedor_id];
  const rz = CMP_RAZONES.find(function(r){ return r.id === o.razon_social_id; });
  VER_OP._comps = comps; VER_OP._medios = medios; VER_OP._prov = p; VER_OP._rz = rz; VER_OP._provEmail = provEmail;
  const thtd = 'padding:5px 7px;border-bottom:1px solid var(--c-cream-border);text-align:left';
  const thtdR = 'padding:5px 7px;border-bottom:1px solid var(--c-cream-border);text-align:right;white-space:nowrap';
  const docRows = comps.map(function(x){
    const c = x.c;
    return '<tr>' +
      '<td style="' + thtd + '">' + esc(c.tipo || '') + '</td>' +
      '<td style="' + thtd + '">' + esc([c.punto_venta, c.numero].filter(Boolean).join('-')) + '</td>' +
      '<td style="' + thtd + '">' + _pagoFecha(c.fecha_emision) + '</td>' +
      '<td style="' + thtdR + '">' + _money2(c.total) + '</td>' +
      '<td style="' + thtdR + ';color:' + (x.saldo < 0 ? '#4CAF7A' : 'var(--c-cream)') + '">' + _money2(x.saldo) + '</td>' +
    '</tr>';
  }).join('');
  const medRows = medios.map(function(m){
    return '<tr>' +
      '<td style="' + thtd + '">' + esc(_nombreMedio(m.medio_pago_id)) + '</td>' +
      '<td style="' + thtd + '">' + esc(m.documento || '—') + '</td>' +
      '<td style="' + thtd + '">' + (m.vencimiento ? _pagoFecha(m.vencimiento) : '—') + '</td>' +
      '<td style="' + thtdR + '">' + _money2(m.importe) + '</td>' +
    '</tr>';
  }).join('');
  body.innerHTML =
    '<div style="border:1px solid var(--c-cream-border);border-radius:10px;overflow:hidden">' +
      '<div style="background:var(--c-rust);color:#fff;padding:10px 12px;display:flex;justify-content:space-between;align-items:flex-start;gap:10px">' +
        '<div><div style="font-weight:800;font-size:15px;letter-spacing:.5px">AZUCA GRUPO GASTRONÓMICO</div>' +
          '<div style="font-size:11px;opacity:.9;margin-top:1px">Isla Nueva 6170, Carrodilla, Luján de Cuyo, Mendoza (CP 5505)</div>' +
          '<div style="font-size:12px;opacity:.95;margin-top:3px">Orden de Pago · ' + esc(o.numero || ('OP ' + o.id)) + '</div></div>' +
        '<div style="text-align:right;font-size:11px;opacity:.9;white-space:nowrap">Emitida<br><b style="font-size:13px">' + _pagoFecha(o.fecha) + '</b></div>' +
      '</div>' +
      '<div style="padding:11px 12px">' +
        '<div style="font-size:12px;color:var(--c-sand);margin-bottom:2px">Beneficiario</div>' +
        '<div style="font-weight:700;color:var(--c-cream)">' + esc(p ? p.razon_social : '') + (OP_PROV_CUIT(o) ? '</div><div style="font-size:12px;color:var(--c-sand)">CUIT ' + esc(OP_PROV_CUIT(o)) : '') + '</div>' +
        '<div style="font-size:12px;color:var(--c-sand)">' + (provEmail ? esc(provEmail) : '<span style="color:#E5534B">sin email</span>') + '</div>' +
        '<div style="font-size:12px;color:var(--c-sand);margin-top:2px">Razón social que paga: <b style="color:var(--c-cream)">' + esc(rz ? rz.nombre : '—') + '</b></div>' +

        '<div style="font-weight:700;color:var(--c-cream);margin:12px 0 4px">Documentos</div>' +
        '<table style="width:100%;border-collapse:collapse;font-size:12px">' +
          '<thead><tr style="color:var(--c-sand)"><th style="' + thtd + '">Tipo</th><th style="' + thtd + '">Número</th><th style="' + thtd + '">Fecha</th><th style="' + thtdR + '">Total doc.</th><th style="' + thtdR + '">Saldado</th></tr></thead>' +
          '<tbody>' + docRows + '</tbody>' +
        '</table>' +

        '<div style="font-weight:700;color:var(--c-cream);margin:12px 0 4px">Medios de pago</div>' +
        '<table style="width:100%;border-collapse:collapse;font-size:12px">' +
          '<thead><tr style="color:var(--c-sand)"><th style="' + thtd + '">Medio</th><th style="' + thtd + '">N° documento</th><th style="' + thtd + '">Fecha de Pago</th><th style="' + thtdR + '">Importe</th></tr></thead>' +
          '<tbody>' + medRows + '</tbody>' +
        '</table>' +

        '<div style="text-align:right;font-weight:800;font-size:16px;margin-top:10px;color:var(--c-cream)">TOTAL: ' + _money2(o.total) + '</div>' +
        (o.observaciones ? '<div style="font-size:12px;color:var(--c-sand);margin-top:8px;border-top:1px solid var(--c-cream-border);padding-top:6px">Obs.: ' + esc(o.observaciones) + '</div>' : '') +
      '</div>' +
    '</div>';
};
function OP_PROV_CUIT(o) { return (VER_OP && VER_OP._provCuit) || ''; }
window.closeVerOP = function() { document.getElementById('modalVerOP').classList.remove('show'); };
// Recalcula el estado de los comprobantes según lo que les quede saldado tras tocar una OP.
async function _opRecalcComprobantes(cids){
  const ids = Array.from(new Set((cids || []).filter(function(x){ return x != null; })));
  for (let k = 0; k < ids.length; k++) {
    const cid = ids[k]; let total = 0;
    try { const cr = await api('comprobantes?id=eq.' + cid + '&select=total'); const c0 = Array.isArray(cr) ? cr[0] : cr; total = Math.abs(parseFloat(c0 && c0.total) || 0); } catch (e) { continue; }
    const ocs = await api('orden_pago_comprobantes?comprobante_id=eq.' + cid + '&select=orden_pago_id,importe_saldado') || [];
    const saldado = ocs.reduce(function(s, o){ return s + Math.abs(parseFloat(o.importe_saldado) || 0); }, 0);
    const opIds = Array.from(new Set(ocs.map(function(o){ return o.orden_pago_id; }).filter(function(x){ return x != null; })));
    let estado; const patch = { actualizado_en: new Date().toISOString() };
    if (saldado <= 1) { estado = 'pendiente_pago'; patch.fecha_pago = null; }
    else if (saldado < total - 1) { estado = 'pagado_parcial'; }
    else { let pend = []; if (opIds.length) { try { pend = await api('orden_pago_medios?orden_pago_id=in.(' + opIds.join(',') + ')&conciliado=eq.false&select=id') || []; } catch (e) {} } estado = pend.length ? 'pago_emitido' : 'pago_completado'; }
    patch.estado = estado;
    try { await api('comprobantes?id=eq.' + cid, { method: 'PATCH', body: JSON.stringify(patch) }); } catch (e) {}
  }
}
// Revierte una OP (desvincula comprobantes, borra medios, desconcilia movimientos y borra la OP).
// Devuelve los ids de comprobante afectados. NO pide confirmación.
async function _opRevertir(id){
  let oc = [];
  try { oc = await api('orden_pago_comprobantes?orden_pago_id=eq.' + id + '&select=comprobante_id') || []; } catch (e) {}
  const cids = Array.from(new Set(oc.map(function(x){ return x.comprobante_id; }).filter(function(x){ return x != null; })));
  let movs = [];
  try { movs = await api('movimientos_bancarios?orden_pago_id=eq.' + id + '&select=id') || []; } catch (e) {}
  if (movs.length) { try { await api('movimientos_bancarios?orden_pago_id=eq.' + id, { method: 'PATCH', body: JSON.stringify({ orden_pago_id: null, estado: 'pendiente', nota: null }) }); } catch (e) {} }
  try { await api('orden_pago_comprobantes?orden_pago_id=eq.' + id, { method: 'DELETE' }); } catch (e) {}
  try { await api('orden_pago_medios?orden_pago_id=eq.' + id, { method: 'DELETE' }); } catch (e) {}
  try { await api('ordenes_pago?id=eq.' + id, { method: 'DELETE' }); } catch (e) {}
  await _opRecalcComprobantes(cids);
  return cids;
}
// Eliminar una Orden de Pago (solo admin).
window.eliminarOP = async function(id){
  if (id == null) return;
  if (!(isMaster() || isAdmin())) { toast('Solo un administrador puede eliminar una orden de pago', 'error'); return; }
  const o = (VER_OP && VER_OP.id === id) ? VER_OP : (PAGOS_OPS || []).find(function(x){ return x.id === id; });
  const num = (o && o.numero) || ('OP ' + id);
  let oc = [];
  try { oc = await api('orden_pago_comprobantes?orden_pago_id=eq.' + id + '&select=comprobante_id') || []; } catch (e) {}
  const nc = Array.from(new Set(oc.map(function(x){ return x.comprobante_id; }).filter(function(x){ return x != null; }))).length;
  let movs = [];
  try { movs = await api('movimientos_bancarios?orden_pago_id=eq.' + id + '&select=id') || []; } catch (e) {}
  const ok = await showConfirm({ title: 'Eliminar orden de pago', msg: 'Se va a eliminar la ' + num + '. Sus ' + nc + ' comprobante(s) vuelven a quedar pendientes de pago (o parciales)' + (movs.length ? ' y ' + movs.length + ' movimiento(s) bancario(s) conciliado(s) vuelven a quedar pendientes' : '') + '. Esta acción no se puede deshacer. ¿Confirmás?', type: 'warning', okLabel: 'Sí, eliminar', cancelLabel: 'Cancelar' });
  if (!ok) return;
  try {
    await _opRevertir(id);
    toast('✓ Orden de pago eliminada', 'success');
    closeVerOP();
    await openPagos();
  } catch (e) { toast('No se pudo eliminar: ' + ((e && e.message) || e), 'error'); }
};
// Editar una OP (solo admin) = eliminar y reabrir el armado con sus comprobantes y medios para regenerarla.
window.editarOP = async function(id){
  if (id == null) return;
  if (!(isMaster() || isAdmin())) { toast('Solo un administrador puede editar una orden de pago', 'error'); return; }
  const o = (VER_OP && VER_OP.id === id) ? VER_OP : (PAGOS_OPS || []).find(function(x){ return x.id === id; });
  const num = (o && o.numero) || ('OP ' + id);
  let oldMed = [];
  try { oldMed = await api('orden_pago_medios?orden_pago_id=eq.' + id + '&select=medio_pago_id,documento,vencimiento,importe') || []; } catch (e) {}
  const ok = await showConfirm({ title: 'Editar orden de pago', msg: 'Para editar la ' + num + ' se elimina y se reabre el armado con sus comprobantes y medios cargados, para que la generes de nuevo corregida. Los movimientos conciliados a esta OP vuelven a pendiente. ¿Continuar?', type: 'warning', okLabel: 'Sí, editar', cancelLabel: 'Cancelar' });
  if (!ok) return;
  try {
    const cids = await _opRevertir(id);
    closeVerOP();
    await openPagos();
    PAGOS_FILTRO = 'por_pagar'; PAGOS_SEL = {}; cids.forEach(function(cid){ PAGOS_SEL[cid] = true; });
    renderPagos();
    await abrirGenerarOP();
    if (oldMed.length) {
      OP_MEDIOS = oldMed.map(function(m){ return { medio_pago_id: m.medio_pago_id || '', documento: m.documento || '', vencimiento: m.vencimiento || '', importe: parseFloat(m.importe) || 0 }; });
      _opRenderMedios();
    }
    toast('Revisá los datos y volvé a generar la OP', 'info');
  } catch (e) { toast('No se pudo editar: ' + ((e && e.message) || e), 'error'); }
};
window.reenviarEmailOP = async function() {
  if (!VER_OP) return;
  const o = VER_OP;
  if (!o._provEmail) { toast('El proveedor no tiene email cargado', 'error'); return; }
  const payload = {
    to: o._provEmail, numero: o.numero, proveedor: o._prov ? o._prov.razon_social : '', razon_social: o._rz ? o._rz.nombre : '',
    fecha: _pagoFecha(o.fecha), total: Math.round(o.total || 0),
    comprobantes: (o._comps || []).map(function(c){ return { detalle: (c.c.tipo || '') + ' ' + [c.c.punto_venta, c.c.numero].filter(Boolean).join('-'), importe: Math.round(c.saldo || 0) }; }),
    medios: (o._medios || []).map(function(m){ return { nombre: _nombreMedio(m.medio_pago_id), documento: m.documento || '', vencimiento: m.vencimiento ? _pagoFecha(m.vencimiento) : '', importe: Math.round(m.importe || 0) }; })
  };
  const btn = document.getElementById('verOpReenviarBtn'); btn.disabled = true; const t = btn.textContent; btn.textContent = 'Enviando...';
  try {
    const res = await fetch(SUPABASE_URL + '/functions/v1/enviar-orden-pago', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY }, body: JSON.stringify(payload) });
    const j = await res.json().catch(function(){ return {}; });
    if (res.ok && j && j.ok) { await api('ordenes_pago?id=eq.' + o.id, { method: 'PATCH', body: JSON.stringify({ email_enviado: true }) }); o.email_enviado = true; toast('✓ Email enviado', 'success'); }
    else { toast('No se pudo enviar: ' + ((j && j.error) || res.status), 'error'); }
  } catch (e) { toast('No se pudo enviar: ' + ((e && e.message) || e), 'error'); }
  finally { btn.disabled = false; btn.textContent = t; }
};
window.descargarOrdenesExcel = async function() {
  try { await ensureXLSX(); } catch (e) { toast('No se pudo cargar el exportador de Excel', 'error'); return; }
  if (!PAGOS_OPS.length) { toast('No hay órdenes de pago para exportar', 'error'); return; }
  const rzName = {}; CMP_RAZONES.forEach(function(r){ rzName[r.id] = r.nombre; });
  const filas = PAGOS_OPS.map(function(o){
    const p = CMP_PROV_MAP[o.proveedor_id];
    return {
      'OP': o.numero || ('OP ' + o.id),
      'Proveedor': p ? p.razon_social : '',
      'Razón social': rzName[o.razon_social_id] || '',
      'Fecha': _pagoFecha(o.fecha),
      'Total': Math.round(parseFloat(o.total) || 0),
      'Estado': o.estado || '',
      'Email enviado': o.email_enviado ? 'Sí' : 'No'
    };
  });
  exportarAExcel('Ordenes_de_pago_AZUCA_' + hoyStr() + '.xlsx', [{ nombre: 'Órdenes de pago', filas: filas }]);
};

// ============================================
// ESTADO DE CUENTA POR PROVEEDOR
// ============================================
let EC_LISTA = [], EC_PROV = null;
async function openEstadoCuenta() {
  if (!(isMaster() || isAdmin())) { showDashboard(); return; }
  showView('vEstadoCuenta');
  try { await cmpAsegurarProveedores(); } catch (e) {}
  if (!PLAN_CUENTAS.length) { try { PLAN_CUENTAS = await api('plan_cuentas?order=grupo,orden,nombre') || []; } catch (e) {} }
  const dl = document.getElementById('ecProvList');
  if (dl) dl.innerHTML = CMP_PROVEEDORES.map(function(p){ return '<option value="' + esc(p.razon_social || '') + '"></option>'; }).join('');
  document.getElementById('ecResultado').innerHTML = '<div class="empty-list">Elegí un proveedor y tocá “Ver”.</div>';
}
window.openEstadoCuenta = openEstadoCuenta;
function _ecPagado(c){ return ['pago_completado', 'pago_confirmado'].indexOf(c.estado) >= 0; }
window.ecVer = async function() {
  const txt = (document.getElementById('ecProv').value || '').trim().toLowerCase();
  const prov = CMP_PROVEEDORES.find(function(p){ return (p.razon_social || '').toLowerCase() === txt; });
  const cont = document.getElementById('ecResultado');
  if (!prov) { cont.innerHTML = '<div class="empty-list" style="color:var(--c-error)">Elegí un proveedor de la lista.</div>'; return; }
  EC_PROV = prov;
  const desde = document.getElementById('ecDesde').value, hasta = document.getElementById('ecHasta').value;
  cont.innerHTML = '<div class="loading">Cargando...</div>';
  let q = 'comprobantes?proveedor_id=eq.' + prov.id + '&select=*&order=fecha_emision.asc';
  if (desde) q += '&fecha_emision=gte.' + desde;
  if (hasta) q += '&fecha_emision=lte.' + hasta;
  try { EC_LISTA = await apiAll(q) || []; } catch (e) { cont.innerHTML = '<div class="empty-list" style="color:var(--c-error)">No se pudo cargar.</div>'; return; }
  renderEstadoCuenta();
};
function _ecKpi(lbl, val, color){ return '<div style="flex:1;min-width:92px;background:rgba(255,255,255,.04);border:1px solid var(--c-cream-border);border-radius:8px;padding:7px 10px"><div style="font-size:11px;color:var(--c-sand)">' + lbl + '</div><div style="font-weight:800;font-size:15px;color:' + color + '">' + _money2(val) + '</div></div>'; }
function renderEstadoCuenta() {
  const cont = document.getElementById('ecResultado');
  if (!EC_LISTA.length) { cont.innerHTML = '<div class="empty-list">Sin comprobantes para este proveedor en el período.</div>'; return; }
  const totalFact = EC_LISTA.reduce(function(s, c){ return s + _pagoSigno(c) * (parseFloat(c.total) || 0); }, 0);
  const pagado = EC_LISTA.filter(_ecPagado).reduce(function(s, c){ return s + _pagoSigno(c) * (parseFloat(c.total) || 0); }, 0);
  const saldo = totalFact - pagado;
  let html = '<div style="font-weight:700;color:var(--c-cream);margin-bottom:8px">' + esc(EC_PROV.razon_social || '') + '</div>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">' +
      _ecKpi('Total', totalFact, 'var(--c-cream)') + _ecKpi('Pagado', pagado, '#3BA55D') + _ecKpi('Saldo', saldo, saldo > 0.5 ? '#C87A2C' : '#3BA55D') +
    '</div>' +
    '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><span style="font-size:12px;color:var(--c-sand)">' + EC_LISTA.length + ' comprobantes</span>' +
      '<button class="btn-ghost" style="padding:4px 10px;font-size:12px" onclick="descargarEstadoCuentaExcel()"><i class="ti ti-file-spreadsheet"></i> Excel</button></div>';
  html += EC_LISTA.map(function(c){
    const est = CMP_ESTADOS[c.estado] || { label: c.estado, color: '#888' };
    const nc = cmpEsNC(c.tipo);
    return '<div class="ped-card" style="padding:7px 10px;margin-bottom:5px;border-left:3px solid ' + est.color + '">' +
      '<div style="display:flex;align-items:center;gap:8px">' +
        '<span style="font-size:12px;color:var(--c-sand);flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc((c.tipo || '') + ' ' + [c.punto_venta, c.numero].filter(Boolean).join('-')) + ' · ' + _pagoFecha(c.fecha_emision) + '</span>' +
        '<span style="font-weight:700;white-space:nowrap;color:' + (nc ? '#4CAF7A' : 'var(--c-cream)') + '">' + (nc ? '− ' : '') + _money2(c.total) + '</span>' +
      '</div>' +
      '<div style="margin-top:2px"><span style="font-size:10px;font-weight:700;padding:2px 7px;border-radius:9px;background:' + est.color + ';color:#fff">' + est.label + '</span>' + (c.fecha_pago && _ecPagado(c) ? '<span style="font-size:11px;color:#3BA55D;margin-left:6px">Pagado ' + _pagoFecha(c.fecha_pago) + '</span>' : '') + '</div>' +
    '</div>';
  }).join('');
  cont.innerHTML = html;
}
window.descargarEstadoCuentaExcel = async function() {
  try { await ensureXLSX(); } catch (e) { toast('No se pudo cargar el exportador de Excel', 'error'); return; }
  if (!EC_LISTA.length) return;
  const filas = EC_LISTA.map(function(c){ return _filaCmpExcel(c, null); });
  const suf = ((EC_PROV && EC_PROV.razon_social) || 'prov').replace(/[^a-z0-9]/gi, '_').slice(0, 24);
  exportarAExcel('EstadoCuenta_' + suf + '_' + hoyStr() + '.xlsx', [{ nombre: 'Estado de cuenta', filas: filas }]);
};

// ============================================
// COMPROBANTE SIMPLE (Andy) + aprobación
// ============================================
let CS_ADJUNTO_PATH = null;
async function abrirCompSimple() {
  if (!(isMaster() || isAdmin() || (currentUser && currentUser.editor_comp_simple))) { showDashboard(); return; }
  // Asegurar que los locales estén cargados (si no, el selector de Local quedaría vacío).
  try { if (typeof getLocalesActivos !== 'function' || !getLocalesActivos().length) { const _l = await api('locales?order=orden.asc'); if (_l && _l.length) { LOCALES_DB = _l; LOCAL_LABELS = {}; LOCALES_DB.forEach(function(x){ LOCAL_LABELS[x.slug] = x.nombre; }); } } } catch (e) {}
  try { await cmpAsegurarProveedores(); } catch (e) {}
  if (!PLAN_CUENTAS.length) { try { PLAN_CUENTAS = await api('plan_cuentas?order=grupo,orden,nombre') || []; } catch (e) {} }
  CMP_RAZONES = await api('razones_sociales?activo=eq.true&order=nombre.asc') || [];
  if (!PAGOS_MEDIOS.length) { try { PAGOS_MEDIOS = await api('medios_pago?activo=eq.true&order=razon_social_id,nombre') || []; } catch (e) {} }
  document.getElementById('csProvList').innerHTML = CMP_PROVEEDORES.map(function(p){ return '<option value="' + esc(p.razon_social || '') + '"></option>'; }).join('');
  document.getElementById('csRazon').innerHTML = '<option value="">—</option>' + CMP_RAZONES.map(function(r){ return '<option value="' + r.id + '">' + esc(r.nombre) + '</option>'; }).join('');
  document.getElementById('csTipo').innerHTML = ['Factura', 'Remito valorizado', 'Recibo', 'Ticket', 'Otro'].map(function(t){ return '<option value="' + t + '">' + t + '</option>'; }).join('');
  document.getElementById('csLocal').innerHTML = _cmpLocalesOptions('');
  document.getElementById('csCuenta').innerHTML = _cuentaOptionsHTML('', 'Elegí la cuenta…');
  csMediosPorRazon();
  document.getElementById('csFecha').value = hoyStr();
  ['csProv', 'csPtoVenta', 'csNumero', 'csNeto', 'csIva', 'csPercep', 'csOtros', 'csImporte', 'csObs'].forEach(function(id){ const e = document.getElementById(id); if (e) e.value = ''; });
  document.getElementById('csError').textContent = '';
  CS_ADJUNTO_PATH = null; document.getElementById('csAdjEstado').innerHTML = '';
  const imp = document.getElementById('csImporte'); if (imp && !imp._mb) { imp.addEventListener('focus', function(){ moneyFocus(imp); }); imp.addEventListener('blur', function(){ moneyBlur(imp); }); imp._mb = true; }
  document.getElementById('modalCompSimple').classList.add('show');
}
window.abrirCompSimple = abrirCompSimple;
window.closeCompSimple = function(){ document.getElementById('modalCompSimple').classList.remove('show'); };
// Medios de la razón social elegida (sin duplicados): el medio corresponde a esa razón.
window.csMediosPorRazon = function(){
  const rz = document.getElementById('csRazon').value;
  const sel = document.getElementById('csMedio');
  if (!rz) { sel.innerHTML = '<option value="">— (elegí la razón social)</option>'; return; }
  const medios = PAGOS_MEDIOS.filter(function(m){ return String(m.razon_social_id) === String(rz); });
  sel.innerHTML = '<option value="">—</option>' + medios.map(function(m){ return '<option value="' + m.id + '">' + esc(m.nombre) + '</option>'; }).join('');
};
function _csEsCuentaSocios(cuentaVal){ if (!cuentaVal) return false; return PLAN_CUENTAS.some(function(c){ return String(c.id) === String(cuentaVal) && c.grupo === 'SOCIOS'; }); }
// Si la cuenta es Cta Cte Socios, el local no aplica (es un retiro de socio, no un gasto de local).
window.csCuentaChange = function(){
  const esSocio = _csEsCuentaSocios(document.getElementById('csCuenta').value);
  const localSel = document.getElementById('csLocal');
  if (esSocio) { localSel.value = ''; localSel.disabled = true; } else { localSel.disabled = false; }
  const hint = document.getElementById('csLocalHint'); if (hint) hint.style.display = esSocio ? '' : 'none';
};
window.csNuevoProveedor = async function() {
  const sugerido = (document.getElementById('csProv').value || '').trim();
  const razon = (window.prompt('Razón social del proveedor:', sugerido) || '').trim();
  if (!razon) return;
  const cuit = (window.prompt('CUIT (opcional, solo números):') || '').trim().replace(/[^0-9]/g, '') || null;
  try {
    const r = await api('proveedores', { method: 'POST', body: JSON.stringify({ razon_social: razon, cuit: cuit, creado_por: currentUser ? currentUser.id : null }) });
    const nuevo = Array.isArray(r) ? r[0] : r;
    CMP_PROVEEDORES.push(nuevo); CMP_PROV_MAP[nuevo.id] = nuevo;
    document.getElementById('csProvList').innerHTML += '<option value="' + esc(razon) + '"></option>';
    document.getElementById('csProv').value = razon;
    toast('✓ Proveedor agregado', 'success');
  } catch (e) { toast('No se pudo agregar: ' + ((e && e.message) || e), 'error'); }
};
window.csOnArchivo = async function(input) {
  const file = input.files && input.files[0]; if (!file) return;
  const est = document.getElementById('csAdjEstado');
  est.innerHTML = '<span style="color:var(--c-muted)">Subiendo...</span>';
  try { CS_ADJUNTO_PATH = await cmpSubirArchivo(file); est.innerHTML = '<span style="color:#3BA55D">✓ Archivo adjunto</span>'; }
  catch (e) { est.innerHTML = '<span style="color:var(--c-error)">No se pudo subir</span>'; }
};
window.guardarCompSimple = async function() {
  const err = document.getElementById('csError'); err.textContent = '';
  const provTxt = (document.getElementById('csProv').value || '').trim();
  const prov = CMP_PROVEEDORES.find(function(p){ return (p.razon_social || '').toLowerCase() === provTxt.toLowerCase(); });
  if (!prov) { err.textContent = 'Elegí un proveedor (o cargalo con “+ nuevo”).'; return; }
  const importe = _parseMoney(document.getElementById('csImporte').value);
  if (importe <= 0) { err.textContent = 'Cargá el importe.'; return; }
  const cuentaVal = document.getElementById('csCuenta').value;
  if (!cuentaVal) { err.textContent = 'Elegí la cuenta.'; return; }
  const esSocio = _csEsCuentaSocios(cuentaVal);
  const local = esSocio ? '' : document.getElementById('csLocal').value;
  if (!esSocio && !local) { err.textContent = 'Elegí el local.'; return; }
  const rz = document.getElementById('csRazon').value;
  const socioCuentaIds = PLAN_CUENTAS.filter(function(c){ return c.grupo === 'SOCIOS'; }).map(function(c){ return c.id; });
  const _n = function(id){ const e = document.getElementById(id); return e ? _parseMoney(e.value) : 0; };
  const rec = {
    tipo: document.getElementById('csTipo').value || 'Otro', proveedor_id: prov.id,
    razon_social_id: rz ? parseInt(rz, 10) : null, fecha_emision: document.getElementById('csFecha').value || null,
    punto_venta: (document.getElementById('csPtoVenta') || {}).value ? document.getElementById('csPtoVenta').value.trim() : null,
    numero: (document.getElementById('csNumero') || {}).value ? document.getElementById('csNumero').value.trim() : null,
    neto: _n('csNeto') || importe, iva: _n('csIva'), percepciones: _n('csPercep'), otros_imp: _n('csOtros'),
    total: importe, estado: 'aprobacion_pendiente', es_simple: true,
    es_socios: cuentaVal ? socioCuentaIds.indexOf(parseInt(cuentaVal, 10)) >= 0 : false,
    es_interno: !!(prov && prov.es_deposito),
    medio_pago_id: document.getElementById('csMedio').value ? parseInt(document.getElementById('csMedio').value, 10) : null,
    fecha_pago: document.getElementById('csFecha').value || null,
    adjunto_path: CS_ADJUNTO_PATH || null, observaciones: document.getElementById('csObs').value.trim() || null,
    creado_por: currentUser ? currentUser.id : null
  };
  const btn = document.getElementById('csGuardarBtn'); btn.disabled = true; const t = btn.textContent; btn.textContent = 'Guardando...';
  try {
    const r = await api('comprobantes', { method: 'POST', body: JSON.stringify(rec) });
    const nuevo = Array.isArray(r) ? r[0] : r;
    await api('comprobante_distribuciones', { method: 'POST', body: JSON.stringify([{ comprobante_id: nuevo.id, local: local || null, cuenta_id: parseInt(cuentaVal, 10), monto: importe }]) });
    closeCompSimple();
    toast('✓ Comprobante cargado (queda pendiente de aprobación)', 'success');
  } catch (e) { err.textContent = 'No se pudo guardar: ' + ((e && e.message) || e); }
  finally { btn.disabled = false; btn.textContent = t; }
};
window.cmpToggleSel = function(id, on){ if (on) CMP_SEL[id] = true; else delete CMP_SEL[id]; renderComprobantes(); };
window.cmpSelTodosSimples = function(on){
  CMP_SEL = {};
  if (on) {
    const esAdmin = isMaster() || isAdmin();
    CMP_LISTA.forEach(function(c){ if (esAdmin && c.es_simple === true && c.estado === 'aprobacion_pendiente') CMP_SEL[c.id] = true; });
  }
  renderComprobantes();
};
window.cmpAprobarSeleccionados = async function(){
  if (!(isMaster() || isAdmin())) return;
  const ids = Object.keys(CMP_SEL).map(function(x){ return parseInt(x, 10); }).filter(Boolean);
  if (!ids.length) { toast('No hay comprobantes seleccionados', 'error'); return; }
  // traigo imputaciones de todos de una sola vez
  let ds = [];
  try { ds = await apiAll('comprobante_distribuciones?comprobante_id=in.(' + ids.join(',') + ')&select=comprobante_id,local,cuenta_id') || []; } catch (e) {}
  const byId = {};
  ds.forEach(function(d){ (byId[d.comprobante_id] = byId[d.comprobante_id] || []).push(d); });
  const validos = [], sinImput = [];
  ids.forEach(function(id){
    const c = CMP_LISTA.find(function(x){ return x.id === id; });
    const dd = byId[id] || [];
    const esSoc = c && c.es_socios === true;
    const ok = dd.length && dd.every(function(d){ return d.cuenta_id && (d.local || esSoc); });
    if (ok) validos.push(id); else sinImput.push(id);
  });
  if (!validos.length) {
    toast('Ninguno tiene local + cuenta asignados. Editalos antes de aprobar.', 'error');
    return;
  }
  const extra = sinImput.length ? ' (se omiten ' + sinImput.length + ' sin local/cuenta, hay que editarlos)' : '';
  const ok = await showConfirm({
    title: 'Aprobar ' + validos.length + ' comprobante' + (validos.length > 1 ? 's' : ''),
    msg: 'Se aprueban ' + validos.length + ' comprobante(s) simple(s)' + extra + '. ¿Confirmás?',
    type: 'info', okLabel: 'Aprobar', cancelLabel: 'Cancelar'
  });
  if (!ok) return;
  try {
    await api('comprobantes?id=in.(' + validos.join(',') + ')', { method: 'PATCH', body: JSON.stringify({ estado: 'pago_completado', actualizado_en: new Date().toISOString() }) });
    CMP_SEL = {};
    toast('✓ ' + validos.length + ' aprobado(s)' + (sinImput.length ? ' · ' + sinImput.length + ' quedaron pendientes' : ''), 'success');
    await openComprobantes();
  } catch (e) { toast('No se pudo: ' + ((e && e.message) || e), 'error'); }
};
window.aprobarComprobante = async function(id) {
  if (!(isMaster() || isAdmin())) return;
  const c = CMP_LISTA.find(function(x){ return x.id === id; }); if (!c) return;
  let ds = []; try { ds = await api('comprobante_distribuciones?comprobante_id=eq.' + id + '&select=local,cuenta_id') || []; } catch (e) {}
  const faltan = !ds.length || ds.some(function(d){ return !d.cuenta_id || !d.local; });
  if (faltan) { toast('Asigná local y cuenta antes de aprobar (editá el comprobante).', 'error'); return; }
  const ok = await showConfirm({ title: 'Aprobar comprobante', msg: 'Se aprueba la imputación (local + cuenta) del comprobante. ¿Confirmás?', type: 'info', okLabel: 'Aprobar', cancelLabel: 'Cancelar' });
  if (!ok) return;
  try { await api('comprobantes?id=eq.' + id, { method: 'PATCH', body: JSON.stringify({ estado: 'pago_completado', actualizado_en: new Date().toISOString() }) }); toast('✓ Aprobado', 'success'); await openComprobantes(); }
  catch (e) { toast('No se pudo: ' + ((e && e.message) || e), 'error'); }
};

// ============================================
// CONCILIACIÓN BANCARIA (Fase B — tramo 1: importar extractos)
// ============================================
let CONC_PREVIEW = [], CONC_LISTA = [], CONC_MEDIOS = [], CONC_REGLAS = [], CONC_CAT_ID = null, CONC_VISTA = 'debitos', CONC_CRED_ID = null, CONC_ESTADO = 'pendiente', CONC_EXP_DESDE = '', CONC_EXP_HASTA = '';
const CONC_FUENTES = { credicoop: 'Banco Credicoop', macro: 'Banco Macro', mercadopago: 'Mercado Pago' };
const CONC_CRED_TIPOS = ['Acreditación de ventas (tarjetas/QR)', 'Propinas', 'Transferencia de cliente', 'Préstamo recibido', 'Reintegro', 'Otro'];
async function openConciliacion() {
  if (!(isMaster() || isAdmin())) { showDashboard(); return; }
  showView('vConciliacion');
  if (!PLAN_CUENTAS.length) { try { PLAN_CUENTAS = await api('plan_cuentas?order=grupo,orden,nombre') || []; } catch (e) {} }
  CMP_RAZONES = await api('razones_sociales?activo=eq.true&order=nombre.asc') || [];
  try { CONC_REGLAS = await api('reglas_conciliacion?activo=eq.true&select=*') || []; } catch (e) { CONC_REGLAS = []; }
  document.getElementById('concRazon').innerHTML = '<option value="">—</option>' + CMP_RAZONES.map(function(r){ return '<option value="' + r.id + '">' + esc(r.nombre) + '</option>'; }).join('');
  document.getElementById('concFuente').innerHTML = Object.keys(CONC_FUENTES).map(function(k){ return '<option value="' + k + '">' + CONC_FUENTES[k] + '</option>'; }).join('');
  CONC_PREVIEW = [];
  document.getElementById('concPreview').innerHTML = '';
  document.getElementById('concArchivo').value = '';
  concCargarLista();
}
window.openConciliacion = openConciliacion;
function _concDate(v) {
  if (v == null || v === '') return null;
  if (typeof v === 'number') { const d = new Date(Math.round((v - 25569) * 86400000)); return isNaN(d) ? null : d.toISOString().slice(0, 10); }
  const s = String(v).trim();
  let m = s.match(/(\d{4})-(\d{2})-(\d{2})/); if (m) return m[1] + '-' + m[2] + '-' + m[3];
  m = s.match(/(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})/);
  if (m) { let y = m[3]; if (y.length === 2) y = '20' + y; return y + '-' + String(m[2]).padStart(2, '0') + '-' + String(m[1]).padStart(2, '0'); }
  return null;
}
function _concCol(headers, keys) {
  for (let i = 0; i < headers.length; i++) { const h = String(headers[i] || '').toLowerCase().replace(/\s+/g, ''); for (let k = 0; k < keys.length; k++) { if (h.indexOf(keys[k]) >= 0) return i; } }
  return -1;
}
function _concParse(fuente, rows) {
  let hi = -1, headers = [];
  for (let i = 0; i < Math.min(rows.length, 30); i++) {
    const joined = (rows[i] || []).map(function(x){ return String(x || '').toLowerCase(); }).join('|');
    if (/fecha|date/.test(joined) && /(importe|debito|débito|credito|crédito|amount|monto|net)/.test(joined)) { hi = i; headers = rows[i]; break; }
  }
  if (hi < 0) return [];
  const cF = _concCol(headers, ['fecha', 'date']);
  const cDeb = _concCol(headers, ['debito', 'débito', 'debit']);
  const cCred = _concCol(headers, ['credito', 'crédito', 'credit']);
  let cImp = _concCol(headers, ['net']); if (cImp < 0) cImp = _concCol(headers, ['importe', 'amount', 'monto']);
  const cDesc = _concCol(headers, ['concepto', 'descrip', 'description', 'detalle', 'movimiento']);
  const cRef = _concCol(headers, ['referencia', 'comprobante', 'reference', 'cheque', 'operacion', 'nro', 'id']);
  const out = [];
  for (let i = hi + 1; i < rows.length; i++) {
    const r = rows[i]; if (!r || !r.length) continue;
    const fecha = _concDate(cF >= 0 ? r[cF] : null); if (!fecha) continue;
    let importe = 0;
    if (cDeb >= 0 || cCred >= 0) { importe = _parseMoney(cCred >= 0 ? r[cCred] : 0) - Math.abs(_parseMoney(cDeb >= 0 ? r[cDeb] : 0)); }
    else if (cImp >= 0) { importe = _parseMoney(r[cImp]); }
    if (!importe) continue;
    out.push({ fecha: fecha, descripcion: String(cDesc >= 0 ? r[cDesc] : '').trim().slice(0, 200), referencia: String(cRef >= 0 ? r[cRef] : '').trim().slice(0, 80), importe: importe, tipo: importe < 0 ? 'debito' : 'credito' });
  }
  return out;
}
window.concOnArchivo = async function(input) {
  const file = input.files && input.files[0]; if (!file) return;
  const prev = document.getElementById('concPreview');
  prev.innerHTML = '<div class="loading">Leyendo archivo...</div>';
  try {
    const XLSX = await ensureXLSX();
    const buf = await file.arrayBuffer();
    const wb = XLSX.read(buf, { type: 'array' });
    const ws = wb.Sheets[wb.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(ws, { header: 1, raw: true, defval: '' });
    CONC_PREVIEW = _concParse(document.getElementById('concFuente').value, rows);
    concRenderPreview();
  } catch (e) { prev.innerHTML = '<div class="empty-list" style="color:var(--c-error)">No se pudo leer: ' + esc((e && e.message) || e) + '</div>'; }
};
function _concRow(m) {
  const neg = m.importe < 0;
  return '<div style="display:flex;justify-content:space-between;gap:8px;font-size:12px;padding:5px 2px;border-bottom:1px solid var(--c-cream-border)">' +
    '<span style="color:var(--c-sand);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + _pagoFecha(m.fecha) + ' · ' + esc(m.descripcion || m.referencia || '—') + '</span>' +
    '<span style="white-space:nowrap;color:' + (neg ? '#E5534B' : '#3BA55D') + '">' + _money2(m.importe) + '</span></div>';
}
function concRenderPreview() {
  const prev = document.getElementById('concPreview');
  if (!CONC_PREVIEW.length) { prev.innerHTML = '<div class="empty-list">No se detectaron movimientos. Revisá la fuente elegida o el archivo.</div>'; return; }
  const deb = CONC_PREVIEW.filter(function(m){ return m.importe < 0; }).reduce(function(s, m){ return s + m.importe; }, 0);
  const cred = CONC_PREVIEW.filter(function(m){ return m.importe > 0; }).reduce(function(s, m){ return s + m.importe; }, 0);
  let html = '<div class="cierre-hint" style="margin:8px 0"><b>' + CONC_PREVIEW.length + '</b> movimientos · débitos ' + _money2(deb) + ' · créditos ' + _money2(cred) + '</div>';
  html += '<button class="btn-primary" style="width:100%;margin-bottom:10px" onclick="concImportar()"><i class="ti ti-download"></i> Importar ' + CONC_PREVIEW.length + ' movimientos</button>';
  html += CONC_PREVIEW.slice(0, 100).map(_concRow).join('');
  if (CONC_PREVIEW.length > 100) html += '<div class="cierre-hint">… y ' + (CONC_PREVIEW.length - 100) + ' más (se importan todos).</div>';
  prev.innerHTML = html;
}
function _concHash(m) { return (m.fecha || '') + '|' + Math.round(m.importe * 100) + '|' + (m.referencia || '').slice(0, 30) + '|' + (m.descripcion || '').slice(0, 30); }
window.concImportar = async function() {
  const razonId = document.getElementById('concRazon').value;
  if (!razonId) { toast('Elegí la razón social del extracto', 'error'); return; }
  if (!CONC_PREVIEW.length) return;
  const fuente = document.getElementById('concFuente').value;
  let existentes = new Set();
  try { const ex = await api('movimientos_bancarios?razon_social_id=eq.' + razonId + '&fuente=eq.' + fuente + '&select=hash&limit=100000') || []; ex.forEach(function(x){ existentes.add(x.hash); }); } catch (e) {}
  // La huella incluye un contador de repeticiones: dos movimientos idénticos (misma fecha/importe/concepto) conviven, y al re-subir el mismo extracto siguen deduplicándose.
  const vistos = {};
  const nuevos = CONC_PREVIEW.map(function(m){
    const base = _concHash(m); vistos[base] = (vistos[base] || 0) + 1;
    return { razon_social_id: parseInt(razonId, 10), fuente: fuente, fecha: m.fecha, descripcion: m.descripcion || null, referencia: m.referencia || null, importe: m.importe, tipo: m.tipo, estado: 'pendiente', hash: base + '#' + vistos[base], creado_por: currentUser ? currentUser.id : null };
  }).filter(function(m){ return !existentes.has(m.hash); });
  if (!nuevos.length) { toast('Esos movimientos ya estaban importados', 'info'); return; }
  try {
    // Upsert por (razon_social_id, hash) = la restricción única real de la tabla: si un movimiento ya existe (aunque el chequeo previo no lo haya visto), la base lo ignora en vez de cortar con error.
    let insertados = 0;
    for (let i = 0; i < nuevos.length; i += 200) {
      const r = await api('movimientos_bancarios?on_conflict=razon_social_id,hash', { method: 'POST', headers: { 'Prefer': 'return=representation,resolution=ignore-duplicates' }, body: JSON.stringify(nuevos.slice(i, i + 200)) });
      if (Array.isArray(r)) insertados += r.length;
    }
    if (!insertados) { toast('Esos movimientos ya estaban importados', 'info'); CONC_PREVIEW = []; document.getElementById('concPreview').innerHTML = ''; document.getElementById('concArchivo').value = ''; return; }
    const rep = CONC_PREVIEW.length - insertados;
    toast('✓ ' + insertados + ' movimientos importados' + (rep ? ' (' + rep + ' ya estaban)' : ''), 'success');
    CONC_PREVIEW = []; document.getElementById('concPreview').innerHTML = ''; document.getElementById('concArchivo').value = '';
    await concCargarLista();
  } catch (e) { toast('No se pudo importar: ' + ((e && e.message) || e), 'error'); }
};
async function concCargarLista() {
  const cont = document.getElementById('concLista'); if (!cont) return;
  cont.innerHTML = '<div class="loading">Cargando...</div>';
  const razonId = document.getElementById('concRazon').value;
  try {
    let q = 'movimientos_bancarios?select=*&order=fecha.desc,id.desc';
    if (razonId) q += '&razon_social_id=eq.' + razonId;
    CONC_LISTA = await apiAll(q) || [];
  } catch (e) { cont.innerHTML = '<div class="empty-list" style="color:var(--c-error)">No se pudo cargar. ¿Corriste conciliacion.sql?</div>'; return; }
  concRenderLista();
}
window.concCargarLista = concCargarLista;
function _concReglaMatch(m) {
  const txt = ((m.descripcion || '') + ' ' + (m.referencia || '')).toLowerCase();
  return CONC_REGLAS.find(function(r){
    if (!r.palabra_clave) return false;
    if (r.razon_social_id && String(r.razon_social_id) !== String(m.razon_social_id)) return false;
    return txt.indexOf(String(r.palabra_clave).toLowerCase()) >= 0;
  });
}
window.concSetVista = function(v){ CONC_VISTA = v; concRenderLista(); };
window.concSetEstado = function(v){ CONC_ESTADO = v; concRenderLista(); };
function _concEstadoToggle(arr){
  const p = arr.filter(function(m){ return m.estado === 'pendiente'; }).length;
  const c = arr.filter(function(m){ return m.estado === 'conciliado'; }).length;
  const b = function(v, lbl){ return '<button class="btn-ghost" style="padding:4px 11px;font-size:12px;border-radius:12px;' + (CONC_ESTADO === v ? 'background:var(--c-cream);color:#2b2017;font-weight:700' : '') + '" onclick="concSetEstado(\'' + v + '\')">' + lbl + '</button>'; };
  let html = '<div style="display:flex;gap:6px;margin-bottom:8px">' + b('pendiente', 'Pendientes (' + p + ')') + b('conciliado', 'Conciliados (' + c + ')') + '</div>';
  {
    html += '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:8px;background:rgba(255,255,255,.03);border:1px solid var(--c-cream-border);border-radius:8px;padding:7px 9px">' +
      '<span style="font-size:11.5px;color:var(--c-sand)">Reporte ' + (CONC_ESTADO === 'conciliado' ? 'de conciliados' : 'de pendientes') + ' por período:</span>' +
      '<input type="date" id="concExpDesde" value="' + esc(CONC_EXP_DESDE) + '" style="padding:4px 6px;font-size:12px">' +
      '<span style="font-size:11.5px;color:var(--c-sand)">a</span>' +
      '<input type="date" id="concExpHasta" value="' + esc(CONC_EXP_HASTA) + '" style="padding:4px 6px;font-size:12px">' +
      '<button class="btn-ghost" style="padding:4px 10px;font-size:12px" onclick="descargarConciliacionesExcel()"><i class="ti ti-file-spreadsheet"></i> Exportar Excel</button>' +
    '</div>';
  }
  return html;
}
window.descargarConciliacionesExcel = async function(){
  const de = (document.getElementById('concExpDesde') || {}).value || '';
  const ha = (document.getElementById('concExpHasta') || {}).value || '';
  CONC_EXP_DESDE = de; CONC_EXP_HASTA = ha;
  const _est = CONC_ESTADO; // 'conciliado' | 'pendiente'
  let rows = CONC_LISTA.filter(function(m){ return m.estado === _est; });
  if (de) rows = rows.filter(function(m){ return (m.fecha || '') >= de; });
  if (ha) rows = rows.filter(function(m){ return (m.fecha || '') <= ha; });
  if (!rows.length) { toast('No hay movimientos ' + (_est === 'conciliado' ? 'conciliados' : 'pendientes') + ' en ese período', 'error'); return; }
  rows.sort(function(a, b){ return (a.fecha || '').localeCompare(b.fecha || ''); });
  const rzMap = {}; (CMP_RAZONES || []).forEach(function(r){ rzMap[r.id] = r.nombre; });
  const filas = rows.map(function(m){
    const clasif = m.orden_pago_id ? (m.nota || 'Pago de orden') : (m.cuenta_id ? _nombreCuenta(m.cuenta_id) : (m.nota || ''));
    return {
      'Fecha': m.fecha || '',
      'Razón social': rzMap[m.razon_social_id] || '',
      'Tipo': (parseFloat(m.importe) || 0) < 0 ? 'Débito' : 'Crédito',
      'Descripción': m.descripcion || '',
      'Referencia': m.referencia || '',
      'Importe': Math.round((parseFloat(m.importe) || 0) * 100) / 100,
      'Clasificación': clasif,
      'Local': m.local ? (localLabel(m.local) || m.local) : '',
      'Nota': m.nota || ''
    };
  });
  const totDeb = rows.filter(function(m){ return m.importe < 0; }).reduce(function(s, m){ return s + (parseFloat(m.importe) || 0); }, 0);
  const totCred = rows.filter(function(m){ return m.importe > 0; }).reduce(function(s, m){ return s + (parseFloat(m.importe) || 0); }, 0);
  filas.push({});
  filas.push({ 'Fecha': 'TOTALES', 'Descripción': rows.length + ' movimientos', 'Importe': Math.round((totDeb + totCred) * 100) / 100, 'Clasificación': 'Débitos ' + Math.round(totDeb) + ' · Créditos ' + Math.round(totCred) });
  const nombre = (_est === 'conciliado' ? 'Conciliados_' : 'Pendientes_conciliar_') + (de || 'inicio') + '_a_' + (ha || 'hoy') + '.xlsx';
  try { await exportarAExcel(nombre, [{ nombre: 'Conciliaciones', filas: filas }]); }
  catch (e) { toast('No se pudo exportar: ' + ((e && e.message) || e), 'error'); }
};
function _concTabs() {
  const tab = function(v, lbl){ return '<button class="btn-ghost" style="padding:5px 14px;border-radius:14px;font-size:12px;' + (CONC_VISTA === v ? 'background:var(--c-cream);color:#2b2017;font-weight:700' : '') + '" onclick="concSetVista(\'' + v + '\')">' + lbl + '</button>'; };
  return '<div style="display:flex;gap:6px;margin:14px 0 8px">' + tab('debitos', 'Débitos (pagos/gastos)') + tab('creditos', 'Créditos (ingresos)') + '</div>';
}
function concRenderLista() {
  const cont = document.getElementById('concLista');
  if (!CONC_LISTA.length) { cont.innerHTML = '<div class="empty-list" style="margin-top:16px">Sin movimientos importados todavía. Subí un extracto arriba.</div>'; return; }
  cont.innerHTML = _concTabs() + (CONC_VISTA === 'creditos' ? _concRenderCreditos() : _concRenderDebitos());
}
function _concRenderDebitos() {
  const all = CONC_LISTA.filter(function(m){ return m.importe < 0; });
  if (!all.length) return '<div class="empty-list">Sin débitos.</div>';
  const conRegla = all.filter(function(m){ return m.estado === 'pendiente' && _concReglaMatch(m); }).length;
  const arr = all.filter(function(m){ return m.estado === CONC_ESTADO; });
  let html = _concEstadoToggle(all) +
    '<div style="display:flex;align-items:center;justify-content:flex-end;flex-wrap:wrap;margin:0 0 6px;gap:6px">' +
        (CONC_ESTADO === 'pendiente' ? '<button class="btn-ghost" style="padding:4px 10px;font-size:12px" onclick="concMatchearPagos()"><i class="ti ti-link"></i> Matchear pagos</button>' : '') +
        (CONC_ESTADO === 'pendiente' && conRegla ? '<button class="btn-ghost" style="padding:4px 10px;font-size:12px" onclick="concAplicarReglas()"><i class="ti ti-wand"></i> Aplicar reglas (' + conRegla + ')</button>' : '') +
        '<button class="btn-ghost" style="padding:4px 10px;font-size:12px" onclick="concAbrirReglas()"><i class="ti ti-adjustments"></i> Reglas</button>' +
    '</div>';
  if (!arr.length) return html + '<div class="empty-list">No hay débitos ' + (CONC_ESTADO === 'pendiente' ? 'pendientes' : 'conciliados') + '.</div>';
  html += arr.map(function(m){
    const estColor = m.estado === 'conciliado' ? '#3BA55D' : '#C87A2C';
    const regla = m.estado === 'pendiente' ? _concReglaMatch(m) : null;
    const catTxt = m.estado === 'conciliado' ? (m.orden_pago_id ? (m.nota || 'Pago de orden') : (m.cuenta_id ? (_nombreCuenta(m.cuenta_id) + (m.local ? ' · ' + localLabel(m.local) : '')) : (m.nota || ''))) : '';
    return '<div class="ped-card" style="padding:7px 10px;margin-bottom:5px;border-left:3px solid ' + estColor + '">' +
      '<div style="display:flex;justify-content:space-between;gap:8px">' +
        '<span style="font-size:12px;color:var(--c-sand);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + _pagoFecha(m.fecha) + ' · ' + esc(m.descripcion || m.referencia || '—') + '</span>' +
        '<span style="white-space:nowrap;font-weight:700;color:#E5534B">' + _money2(m.importe) + '</span>' +
      '</div>' +
      '<div style="margin-top:3px;display:flex;align-items:center;justify-content:space-between;gap:6px">' +
        '<span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' +
          '<span style="font-size:10px;font-weight:700;padding:2px 7px;border-radius:9px;background:' + estColor + ';color:#fff">' + (m.estado === 'conciliado' ? 'Conciliado' : 'Pendiente') + '</span>' +
          (catTxt ? '<span style="font-size:11px;color:#3BA55D;margin-left:6px">' + esc(catTxt) + '</span>' : '') +
          (regla ? '<span style="font-size:11px;color:#3E86C7;margin-left:6px">Regla: ' + esc(_nombreCuenta(regla.cuenta_id)) + '</span>' : '') +
        '</span>' +
        (m.estado === 'pendiente'
          ? '<span style="display:flex;gap:4px;flex:0 0 auto">' +
              '<button class="btn-ghost" style="padding:3px 8px;font-size:11.5px" title="Asociar a una OP ya generada" onclick="concAsociarOP(' + m.id + ')"><i class="ti ti-link"></i> OP</button>' +
              '<button class="btn-ghost" style="padding:3px 8px;font-size:11.5px" title="Sin impacto en resultados: solo conciliar" onclick="concMarcarNeutro(' + m.id + ')">Neutro</button>' +
              '<button class="btn-ghost" style="padding:3px 8px;font-size:11.5px" onclick="categorizarMov(' + m.id + ')">Categorizar</button>' +
            '</span>'
          : '<button class="btn-ghost" style="flex:0 0 auto;padding:3px 7px;font-size:12px;color:var(--c-error)" title="Volver a pendiente" onclick="desconciliarMov(' + m.id + ')"><i class="ti ti-arrow-back-up"></i></button>') +
      '</div>' +
    '</div>';
  }).join('');
  return html;
}
function _concRenderCreditos() {
  const all = CONC_LISTA.filter(function(m){ return m.importe > 0; });
  if (!all.length) return '<div class="empty-list">Sin créditos.</div>';
  const pend = all.filter(function(m){ return m.estado === 'pendiente'; }).length;
  const arr = all.filter(function(m){ return m.estado === CONC_ESTADO; });
  let html = '<div class="cierre-hint" style="margin-bottom:8px">Los créditos NO suman a ventas (las ventas salen solo de los cierres de caja). Acá se concilian para que cuadre el banco.</div>' +
    _concEstadoToggle(all) +
    (CONC_ESTADO === 'pendiente' && pend ? '<div style="display:flex;justify-content:flex-end;margin-bottom:6px"><button class="btn-ghost" style="padding:4px 10px;font-size:12px" onclick="concConciliarVentas()"><i class="ti ti-credit-card"></i> Conciliar pendientes como ventas</button></div>' : '');
  if (!arr.length) return html + '<div class="empty-list">No hay créditos ' + (CONC_ESTADO === 'pendiente' ? 'pendientes' : 'conciliados') + '.</div>';
  html += arr.map(function(m){
    const estColor = m.estado === 'conciliado' ? '#3BA55D' : '#C87A2C';
    return '<div class="ped-card" style="padding:7px 10px;margin-bottom:5px;border-left:3px solid ' + estColor + '">' +
      '<div style="display:flex;justify-content:space-between;gap:8px">' +
        '<span style="font-size:12px;color:var(--c-sand);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + _pagoFecha(m.fecha) + ' · ' + esc(m.descripcion || m.referencia || '—') + '</span>' +
        '<span style="white-space:nowrap;font-weight:700;color:#3BA55D">' + _money2(m.importe) + '</span>' +
      '</div>' +
      '<div style="margin-top:3px;display:flex;align-items:center;justify-content:space-between;gap:6px">' +
        '<span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' +
          '<span style="font-size:10px;font-weight:700;padding:2px 7px;border-radius:9px;background:' + estColor + ';color:#fff">' + (m.estado === 'conciliado' ? 'Conciliado' : 'Pendiente') + '</span>' +
          (m.estado === 'conciliado' && m.nota ? '<span style="font-size:11px;color:#3BA55D;margin-left:6px">' + esc(m.nota) + '</span>' : '') +
        '</span>' +
        (m.estado === 'pendiente'
          ? '<button class="btn-ghost" style="flex:0 0 auto;padding:3px 9px;font-size:12px" onclick="conciliarCredito(' + m.id + ')">Conciliar</button>'
          : '<button class="btn-ghost" style="flex:0 0 auto;padding:3px 7px;font-size:12px;color:var(--c-error)" title="Volver a pendiente" onclick="desconciliarMov(' + m.id + ')"><i class="ti ti-arrow-back-up"></i></button>') +
      '</div>' +
    '</div>';
  }).join('');
  return html;
}
// ---- Conciliar un crédito (ingreso): tipo + nota, sin impacto en el P&L ----
window.conciliarCredito = function(id) {
  const m = CONC_LISTA.find(function(x){ return x.id === id; }); if (!m) return;
  CONC_CRED_ID = id;
  document.getElementById('credMovInfo').innerHTML = _pagoFecha(m.fecha) + ' · ' + esc(m.descripcion || m.referencia || '—') + ' · <b style="color:#3BA55D">' + _money2(m.importe) + '</b>';
  document.getElementById('credTipo').innerHTML = CONC_CRED_TIPOS.map(function(t){ return '<option value="' + esc(t) + '">' + esc(t) + '</option>'; }).join('');
  document.getElementById('credNota').value = '';
  document.getElementById('credError').textContent = '';
  document.getElementById('modalCredito').classList.add('show');
};
window.closeCredito = function(){ document.getElementById('modalCredito').classList.remove('show'); };
window.guardarCredito = async function() {
  const m = CONC_LISTA.find(function(x){ return x.id === CONC_CRED_ID; }); if (!m) return;
  const tipo = document.getElementById('credTipo').value;
  const extra = document.getElementById('credNota').value.trim();
  const nota = tipo + (extra ? ' · ' + extra : '');
  const btn = document.getElementById('credBtn'); btn.disabled = true; const t = btn.textContent; btn.textContent = 'Guardando...';
  try {
    await api('movimientos_bancarios?id=eq.' + CONC_CRED_ID, { method: 'PATCH', body: JSON.stringify({ estado: 'conciliado', cuenta_id: null, local: null, nota: nota }) });
    closeCredito();
    toast('✓ Crédito conciliado', 'success');
    await concCargarLista();
  } catch (e) { document.getElementById('credError').textContent = 'No se pudo: ' + ((e && e.message) || e); }
  finally { btn.disabled = false; btn.textContent = t; }
};
window.concConciliarVentas = async function() {
  const pend = CONC_LISTA.filter(function(m){ return m.importe > 0 && m.estado === 'pendiente'; });
  if (!pend.length) return;
  const ok = await showConfirm({ title: 'Conciliar como ventas', msg: 'Se marcan ' + pend.length + ' créditos pendientes como "Acreditación de ventas" (no impactan el P&L). ¿Confirmás?', type: 'info', okLabel: 'Sí', cancelLabel: 'Cancelar' });
  if (!ok) return;
  let n = 0;
  for (let i = 0; i < pend.length; i++) {
    try { await api('movimientos_bancarios?id=eq.' + pend[i].id, { method: 'PATCH', body: JSON.stringify({ estado: 'conciliado', cuenta_id: null, local: null, nota: 'Acreditación de ventas' }) }); n++; } catch (e) {}
  }
  toast('✓ ' + n + ' créditos conciliados', 'success');
  await concCargarLista();
};
// ---- Tramo 2: matcheo de débitos con pagos emitidos (órdenes de pago) ----
let CONC_MATCHES = [];
function _diasEntre(a, b){ if (!a || !b) return 999; return Math.abs((new Date(a) - new Date(b)) / 86400000); }
function _soloDig(s){ return String(s || '').replace(/\D/g, ''); }
function _matchMedio(mov, medios, opMap) {
  const amt = Math.round(Math.abs(mov.importe) * 100);
  const ref = _soloDig((mov.referencia || '') + (mov.descripcion || ''));
  // 1) cheque: el nº de cheque aparece en la referencia/concepto del extracto
  for (let i = 0; i < medios.length; i++) { const md = medios[i]; const doc = _soloDig(md.documento); if (doc && doc.length >= 4 && ref.indexOf(doc) >= 0) return md; }
  // 2) por importe + fecha cercana (±5 días del vencimiento o la fecha de la OP)
  for (let i = 0; i < medios.length; i++) { const md = medios[i]; const op = opMap[md.orden_pago_id] || {}; if (Math.abs(Math.round((parseFloat(md.importe) || 0) * 100) - amt) <= 100 && _diasEntre(mov.fecha, md.vencimiento || op.fecha) <= 5) return md; }
  return null;
}
// Matchea un débito bancario contra un cheque emitido pendiente: por número en la descripción, o por importe exacto único.
function _matchCheque(m, cheques) {
  const imp = Math.abs(parseFloat(m.importe) || 0);
  const nums = ((m.descripcion || '') + ' ' + (m.referencia || '')).replace(/\D+/g, ' ').trim().split(/\s+/);
  let hit = cheques.find(function(c){ return c.numero && nums.indexOf(String(c.numero)) >= 0 && Math.abs((parseFloat(c.importe) || 0) - imp) < 1; });
  if (hit) return hit;
  hit = cheques.find(function(c){ return c.numero && nums.indexOf(String(c.numero)) >= 0; });
  if (hit) return hit;
  const byImp = cheques.filter(function(c){ return Math.abs((parseFloat(c.importe) || 0) - imp) < 1; });
  if (!byImp.length) return null;
  if (byImp.length === 1) return byImp[0];
  // Varios cheques con el mismo importe: sugerir el de fecha de débito más cercana al movimiento (la persona confirma).
  const md = String(m.fecha || '').slice(0, 10);
  byImp.sort(function(a, b){ return Math.abs(_diasEntre(a.fecha_vto, md)) - Math.abs(_diasEntre(b.fecha_vto, md)); });
  return byImp[0];
}
function _diasEntre(a, b){ const da = new Date(String(a || '').slice(0, 10) + 'T00:00:00'), db = new Date(String(b || '').slice(0, 10) + 'T00:00:00'); if (isNaN(da) || isNaN(db)) return 99999; return Math.round((da - db) / 86400000); }
// Regla de control (Paula): un CHEQUE usado como medio de pago no se puede conciliar con un movimiento
// si todavía no venció (su vencimiento es posterior a la fecha del movimiento del banco).
let _CONC_MEDIO_TIPOS = null;
async function _concTipoMedios(){ if (_CONC_MEDIO_TIPOS) return _CONC_MEDIO_TIPOS; let mp = []; try { mp = await api('medios_pago?select=id,tipo') || []; } catch (e) {} _CONC_MEDIO_TIPOS = {}; mp.forEach(function(x){ _CONC_MEDIO_TIPOS[x.id] = x.tipo; }); return _CONC_MEDIO_TIPOS; }
function _esChequeMedio(tipo){ return /cheque/i.test(tipo || ''); }
function _chequeNoVencido(md, tipos, movFecha){ if (!_esChequeMedio(tipos[md.medio_pago_id])) return false; const v = (md.vencimiento || '').slice(0, 10); const f = (movFecha || '').slice(0, 10); return v && f && v > f; }
window.concMatchearPagos = async function() {
  const razonId = document.getElementById('concRazon').value;
  if (!razonId) { toast('Elegí la razón social', 'error'); return; }
  const deb = CONC_LISTA.filter(function(m){ return m.importe < 0 && m.estado === 'pendiente'; });
  if (!deb.length) { toast('No hay débitos pendientes', 'info'); return; }
  let ops = [], medios = [];
  try {
    ops = await api('ordenes_pago?razon_social_id=eq.' + razonId + '&estado=eq.emitida&select=id,numero,fecha,proveedor_id,total') || [];
    if (ops.length) { const ids = ops.map(function(o){ return o.id; }); medios = await api('orden_pago_medios?orden_pago_id=in.(' + ids.join(',') + ')&conciliado=eq.false&select=*') || []; }
  } catch (e) { toast('No se pudieron cargar las órdenes de pago', 'error'); return; }
  const opMap = {}; ops.forEach(function(o){ opMap[o.id] = o; });
  const tipos = await _concTipoMedios();
  const usados = new Set(); CONC_MATCHES = [];
  if (medios.length) {
    deb.forEach(function(m){
      // No matchear cheques que todavía no vencieron para la fecha de este movimiento.
      const med = _matchMedio(m, medios.filter(function(x){ return !usados.has(x.id) && !_chequeNoVencido(x, tipos, m.fecha); }), opMap);
      if (med) { usados.add(med.id); CONC_MATCHES.push({ mov: m, medio: med, op: opMap[med.orden_pago_id] }); }
    });
  }
  // Cheques emitidos pendientes de débito (backlog): baja automática al detectar el débito.
  const usadosMov = new Set(CONC_MATCHES.map(function(x){ return x.mov.id; }));
  let cheques = [];
  try { cheques = await api('cheques_emitidos?razon_social_id=eq.' + razonId + '&debitado=eq.false&select=id,numero,importe,beneficiario,fecha_vto') || []; } catch (e) {}
  const usadosChq = new Set();
  deb.filter(function(m){ return !usadosMov.has(m.id); }).forEach(function(m){
    // Cheque emitido: solo matchea si ya venció para la fecha del movimiento (no antes de su fecha de débito).
    const mf = (m.fecha || '').slice(0, 10);
    const chq = _matchCheque(m, cheques.filter(function(c){ return !usadosChq.has(c.id) && !((c.fecha_vto || '').slice(0, 10) > mf); }));
    if (chq) { usadosChq.add(chq.id); CONC_MATCHES.push({ mov: m, cheque: chq }); }
  });
  if (!CONC_MATCHES.length) { toast('No se encontraron coincidencias', 'info'); return; }
  const provIds = Array.from(new Set(CONC_MATCHES.map(function(x){ return x.op && x.op.proveedor_id; }).filter(Boolean)));
  if (provIds.length) { try { const ps = await api('proveedores?id=in.(' + provIds.join(',') + ')&select=id,razon_social') || []; ps.forEach(function(p){ CMP_PROV_MAP[p.id] = p; }); } catch (e) {} }
  concRenderMatches();
  document.getElementById('modalMatcheos').classList.add('show');
};
function concRenderMatches() {
  document.getElementById('matchesLista').innerHTML = CONC_MATCHES.map(function(x, i){
    const p = CMP_PROV_MAP[x.op && x.op.proveedor_id];
    const destino = x.cheque
      ? ('Cheque N° ' + esc(x.cheque.numero || '') + (x.cheque.beneficiario ? ' · ' + esc(x.cheque.beneficiario) : ''))
      : (esc(x.op ? x.op.numero : 'OP') + (p ? ' · ' + esc(p.razon_social) : ''));
    return '<label style="display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid var(--c-cream-border)">' +
      '<input type="checkbox" checked data-i="' + i + '" style="width:17px;height:17px;flex:0 0 auto">' +
      '<span style="flex:1;min-width:0;font-size:12px">' +
        '<span style="color:var(--c-sand)">' + _pagoFecha(x.mov.fecha) + ' · ' + esc((x.mov.descripcion || x.mov.referencia || '').slice(0, 42)) + '</span><br>' +
        '<span style="color:var(--c-cream)">→ ' + destino + '</span>' +
      '</span>' +
      '<span style="white-space:nowrap;font-weight:700;color:#E5534B;flex:0 0 auto">' + _money2(x.mov.importe) + '</span>' +
    '</label>';
  }).join('');
}
window.closeMatcheos = function(){ document.getElementById('modalMatcheos').classList.remove('show'); };
window.aplicarMatcheos = async function() {
  const sel = [];
  document.querySelectorAll('#matchesLista input[type=checkbox]').forEach(function(c){ if (c.checked) sel.push(CONC_MATCHES[parseInt(c.getAttribute('data-i'), 10)]); });
  if (!sel.length) { closeMatcheos(); return; }
  const btn = document.getElementById('matchBtn'); btn.disabled = true; const t = btn.textContent; btn.textContent = 'Aplicando...';
  let n = 0;
  try {
    for (let i = 0; i < sel.length; i++) {
      const x = sel[i];
      if (x.cheque) {
        // Baja del cheque emitido + movimiento conciliado.
        await api('cheques_emitidos?id=eq.' + x.cheque.id, { method: 'PATCH', body: JSON.stringify({ debitado: true }) });
        await api('movimientos_bancarios?id=eq.' + x.mov.id, { method: 'PATCH', body: JSON.stringify({ estado: 'conciliado', nota: 'Cheque N° ' + (x.cheque.numero || '') + (x.cheque.beneficiario ? ' · ' + x.cheque.beneficiario : '') }) });
        n++;
        continue;
      }
      await api('orden_pago_medios?id=eq.' + x.medio.id, { method: 'PATCH', body: JSON.stringify({ conciliado: true, mov_id: x.mov.id }) });
      await api('movimientos_bancarios?id=eq.' + x.mov.id, { method: 'PATCH', body: JSON.stringify({ estado: 'conciliado', orden_pago_id: x.op.id, nota: 'Pago ' + (x.op ? x.op.numero : 'OP') }) });
      const ocs = await api('orden_pago_comprobantes?orden_pago_id=eq.' + x.op.id + '&select=comprobante_id') || [];
      await _concResolverComprobantes(ocs.map(function(o){ return o.comprobante_id; }), x.mov.fecha);
      n++;
    }
    MF_COMPROMISOS = null;
    closeMatcheos();
    toast('✓ ' + n + ' conciliados', 'success');
    await concCargarLista();
  } catch (e) { toast('No se pudo aplicar: ' + ((e && e.message) || e), 'error'); }
  finally { btn.disabled = false; btn.textContent = t; }
};
// ---- Categorizar un movimiento (cuenta + local + nota + adjunto) ----
let CONC_CAT_ADJ = null;
function _concLocalOptions(sel) {
  const locs = (typeof getLocalesActivos === 'function') ? getLocalesActivos() : Object.keys(LOCAL_LABELS || {});
  return '<option value="">— Sin local (gasto general) —</option>' + locs.map(function(l){ return '<option value="' + esc(l) + '"' + (sel === l ? ' selected' : '') + '>' + esc(localLabel(l)) + '</option>'; }).join('');
}
window.categorizarMov = function(id) {
  const m = CONC_LISTA.find(function(x){ return x.id === id; }); if (!m) return;
  CONC_CAT_ID = id; CONC_CAT_ADJ = m.adjunto_path || null;
  const regla = _concReglaMatch(m);
  document.getElementById('catMovInfo').innerHTML = _pagoFecha(m.fecha) + ' · ' + esc(m.descripcion || m.referencia || '—') + ' · <b style="color:' + (m.importe < 0 ? '#E5534B' : '#3BA55D') + '">' + _money2(m.importe) + '</b>';
  document.getElementById('catCuenta').innerHTML = _cuentaOptionsHTML(regla ? regla.cuenta_id : (m.cuenta_id || ''), 'Elegí la cuenta…');
  document.getElementById('catLocal').innerHTML = _concLocalOptions(regla ? regla.local : (m.local || ''));
  document.getElementById('catNota').value = m.nota || (regla ? regla.nota : '') || '';
  document.getElementById('catAdjEstado').innerHTML = CONC_CAT_ADJ ? '<a href="#" onclick="cmpVerAdjunto(\'' + esc(CONC_CAT_ADJ) + '\');return false;" style="color:var(--c-sand)">Ver adjunto</a>' : '';
  document.getElementById('catArchivo').value = '';
  document.getElementById('catRegla').checked = false;
  document.getElementById('catPalabra').value = _concSugerirPalabra(m);
  document.getElementById('catError').textContent = '';
  _concCuentaChange();
  document.getElementById('modalCategorizar').classList.add('show');
};
function _concSugerirPalabra(m){ const s = (m.descripcion || m.referencia || '').trim(); return s.split(/\s+/).slice(0, 2).join(' '); }
window.closeCategorizar = function(){ document.getElementById('modalCategorizar').classList.remove('show'); };
window._concCuentaChange = function(){
  const cuentaVal = document.getElementById('catCuenta').value;
  const esSocio = PLAN_CUENTAS.some(function(c){ return String(c.id) === String(cuentaVal) && c.grupo === 'SOCIOS'; });
  const loc = document.getElementById('catLocal');
  if (esSocio) { loc.value = ''; loc.disabled = true; } else { loc.disabled = false; }
};
window.catOnArchivo = async function(input){
  const file = input.files && input.files[0]; if (!file) return;
  const est = document.getElementById('catAdjEstado'); est.innerHTML = '<span style="color:var(--c-muted)">Subiendo...</span>';
  try { CONC_CAT_ADJ = await cmpSubirArchivo(file); est.innerHTML = '<span style="color:#3BA55D">✓ Adjunto cargado</span>'; }
  catch (e) { est.innerHTML = '<span style="color:var(--c-error)">No se pudo subir</span>'; }
};
window.guardarCategorizar = async function() {
  const err = document.getElementById('catError'); err.textContent = '';
  const m = CONC_LISTA.find(function(x){ return x.id === CONC_CAT_ID; }); if (!m) return;
  const cuentaVal = document.getElementById('catCuenta').value;
  if (!cuentaVal) { err.textContent = 'Elegí la cuenta del gasto.'; return; }
  const esSocio = PLAN_CUENTAS.some(function(c){ return String(c.id) === String(cuentaVal) && c.grupo === 'SOCIOS'; });
  const local = esSocio ? null : (document.getElementById('catLocal').value || null);
  const nota = document.getElementById('catNota').value.trim() || null;
  const btn = document.getElementById('catBtn'); btn.disabled = true; const t = btn.textContent; btn.textContent = 'Guardando...';
  try {
    await api('movimientos_bancarios?id=eq.' + CONC_CAT_ID, { method: 'PATCH', body: JSON.stringify({ estado: 'conciliado', cuenta_id: parseInt(cuentaVal, 10), local: local, nota: nota, adjunto_path: CONC_CAT_ADJ || null }) });
    if (document.getElementById('catRegla').checked) {
      const palabra = document.getElementById('catPalabra').value.trim();
      if (palabra) { await api('reglas_conciliacion', { method: 'POST', body: JSON.stringify({ razon_social_id: m.razon_social_id || null, palabra_clave: palabra, cuenta_id: parseInt(cuentaVal, 10), local: local, nota: nota }) }); CONC_REGLAS = await api('reglas_conciliacion?activo=eq.true&select=*') || []; }
    }
    closeCategorizar();
    toast('✓ Movimiento categorizado', 'success');
    await concCargarLista();
  } catch (e) { err.textContent = 'No se pudo guardar: ' + ((e && e.message) || e); }
  finally { btn.disabled = false; btn.textContent = t; }
};
window.desconciliarMov = async function(id) {
  const m = CONC_LISTA.find(function(x){ return x.id === id; });
  const ok = await showConfirm({ title: 'Volver a pendiente', msg: 'El movimiento vuelve a “Pendiente” y se deshace su conciliación. ¿Confirmás?', type: 'warning', okLabel: 'Sí', cancelLabel: 'Cancelar' });
  if (!ok) return;
  try {
    if (m && m.orden_pago_id) {
      // Deshacer el matcheo con la OP: liberar el medio (conciliado=false, mov_id=null y importe_conciliado=0)
      // y recalcular el estado de los comprobantes por saldo. Así el medio vuelve a quedar pendiente de conciliar.
      await api('orden_pago_medios?mov_id=eq.' + id, { method: 'PATCH', body: JSON.stringify({ conciliado: false, mov_id: null, importe_conciliado: 0 }) });
      const ocs = await api('orden_pago_comprobantes?orden_pago_id=eq.' + m.orden_pago_id + '&select=comprobante_id') || [];
      await _concResolverComprobantes(ocs.map(function(o){ return o.comprobante_id; }), null);
    }
    // Si el movimiento había dado de baja un cheque emitido (nota "Cheque N° XXXX"), reponerlo como no debitado.
    try { const mch = String((m && m.nota) || '').match(/cheque\s*n[°º]?\s*(\d{3,})/i); if (mch) await api('cheques_emitidos?numero=eq.' + encodeURIComponent(mch[1]), { method: 'PATCH', body: JSON.stringify({ debitado: false }) }); } catch (e) {}
    await api('movimientos_bancarios?id=eq.' + id, { method: 'PATCH', body: JSON.stringify({ estado: 'pendiente', cuenta_id: null, local: null, nota: null, orden_pago_id: null }) });
    MF_COMPROMISOS = null; // refrescar compromisos de Mis Finanzas
    toast('✓ Actualizado', 'success'); await concCargarLista();
  } catch (e) { toast('No se pudo: ' + ((e && e.message) || e), 'error'); }
};
// Recalcula el estado de cada comprobante según su saldo real (pagos parciales):
// saldado < total -> Pagado parcial; saldado completo y todas las OP conciliadas -> Pago completado; completo pero falta conciliar -> Pago emitido.
async function _concResolverComprobantes(cids, fechaMov) {
  const ids = Array.from(new Set((cids || []).filter(function(x){ return x != null; })));
  for (let k = 0; k < ids.length; k++) {
    const cid = ids[k];
    let total = 0;
    try { const cr = await api('comprobantes?id=eq.' + cid + '&select=total'); const c0 = Array.isArray(cr) ? cr[0] : cr; total = Math.abs(parseFloat(c0 && c0.total) || 0); } catch (e) { continue; }
    const ocs = await api('orden_pago_comprobantes?comprobante_id=eq.' + cid + '&select=orden_pago_id,importe_saldado') || [];
    const saldado = ocs.reduce(function(s, o){ return s + Math.abs(parseFloat(o.importe_saldado) || 0); }, 0);
    const opIds = Array.from(new Set(ocs.map(function(o){ return o.orden_pago_id; }).filter(function(x){ return x != null; })));
    let estado;
    if (saldado < total - 1) estado = 'pagado_parcial';
    else {
      let pend = [];
      if (opIds.length) { try { pend = await api('orden_pago_medios?orden_pago_id=in.(' + opIds.join(',') + ')&conciliado=eq.false&select=id') || []; } catch (e) {} }
      estado = pend.length ? 'pago_emitido' : 'pago_completado';
    }
    const patch = { estado: estado, actualizado_en: new Date().toISOString() };
    if (estado === 'pago_completado' && fechaMov) patch.fecha_pago = fechaMov;
    try { await api('comprobantes?id=eq.' + cid, { method: 'PATCH', body: JSON.stringify(patch) }); } catch (e) {}
  }
}
// Marcar un movimiento como NEUTRO (sin impacto en resultados): solo conciliar.
window.concMarcarNeutro = async function(id) {
  const m = CONC_LISTA.find(function(x){ return x.id === id; }); if (!m) return;
  const ok = await showConfirm({ title: 'Marcar neutro', msg: 'El movimiento se concilia como "sin impacto" (ej. transferencia entre cuentas propias). No genera comprobante ni toca el Estado de Resultados. ¿Confirmás?', type: 'info', okLabel: 'Sí, neutro', cancelLabel: 'Cancelar' });
  if (!ok) return;
  try {
    await api('movimientos_bancarios?id=eq.' + id, { method: 'PATCH', body: JSON.stringify({ estado: 'conciliado', cuenta_id: null, local: null, orden_pago_id: null, nota: 'Neutro (sin impacto)' }) });
    toast('✓ Marcado neutro', 'success'); await concCargarLista();
  } catch (e) { toast('No se pudo: ' + ((e && e.message) || e), 'error'); }
};
// ---- Asociación manual de un movimiento a una OP ya generada ----
let CONC_AOP_MOV = null, CONC_AOP_OPS = [], CONC_AOP_Q = '';
window.concAsociarOP = async function(movId) {
  const m = CONC_LISTA.find(function(x){ return x.id === movId; }); if (!m) return;
  CONC_AOP_MOV = m; CONC_AOP_Q = '';
  document.getElementById('aopMovInfo').innerHTML = _pagoFecha(m.fecha) + ' · ' + esc(m.descripcion || m.referencia || '—') + ' · <b style="color:#E5534B">' + _money2(m.importe) + '</b>';
  document.getElementById('aopBuscar').value = '';
  document.getElementById('aopLista').innerHTML = '<div class="loading">Cargando OP…</div>';
  document.getElementById('modalAsociarOP').classList.add('show');
  // OPs "abiertas" = las que tienen al menos un medio sin conciliar.
  let abiertas = new Set();
  try { const med = await apiAll('orden_pago_medios?conciliado=eq.false&select=orden_pago_id') || []; med.forEach(function(x){ if (x.orden_pago_id != null) abiertas.add(x.orden_pago_id); }); } catch (e) {}
  let ops = [];
  try { ops = await api('ordenes_pago?select=id,numero,proveedor_id,total,fecha&order=creado_en.desc&limit=300') || []; } catch (e) {}
  CONC_AOP_OPS = ops.filter(function(o){ return abiertas.has(o.id); });
  // nombres de proveedor
  const pids = Array.from(new Set(CONC_AOP_OPS.map(function(o){ return o.proveedor_id; }).filter(Boolean)));
  if (pids.length) { try { const ps = await api('proveedores?id=in.(' + pids.join(',') + ')&select=id,razon_social') || []; ps.forEach(function(p){ CMP_PROV_MAP[p.id] = p; }); } catch (e) {} }
  aopRenderLista();
};
window.closeAsociarOP = function(){ document.getElementById('modalAsociarOP').classList.remove('show'); };
window.onBuscarAOP = function(v){ CONC_AOP_Q = (v || '').trim().toLowerCase(); aopRenderLista(); };
function aopRenderLista() {
  const cont = document.getElementById('aopLista'); if (!cont) return;
  let lista = CONC_AOP_OPS;
  if (CONC_AOP_Q) {
    lista = CONC_AOP_OPS.filter(function(o){
      const p = CMP_PROV_MAP[o.proveedor_id];
      const hay = ((o.numero || '') + ' ' + (p && p.razon_social || '')).toLowerCase();
      return hay.indexOf(CONC_AOP_Q) >= 0;
    });
  }
  if (!lista.length) { cont.innerHTML = '<div class="empty-list">No hay órdenes de pago abiertas' + (CONC_AOP_Q ? ' que coincidan.' : '.') + '</div>'; return; }
  cont.innerHTML = lista.map(function(o){
    const p = CMP_PROV_MAP[o.proveedor_id];
    return '<div class="ped-card" style="padding:8px 10px;margin-bottom:5px;cursor:pointer" onclick="concConfirmarAsociarOP(' + o.id + ')">' +
      '<div style="display:flex;justify-content:space-between;gap:8px">' +
        '<span style="font-weight:700;color:var(--c-cream)">' + esc(o.numero || ('OP-' + o.id)) + '</span>' +
        '<span style="font-weight:700;color:var(--c-cream);white-space:nowrap">' + _cmpMoney(o.total) + '</span>' +
      '</div>' +
      '<div style="font-size:11.5px;color:var(--c-sand);margin-top:2px">' + esc(p ? p.razon_social : '(proveedor)') + ' · ' + _pagoFecha(o.fecha) + '</div>' +
    '</div>';
  }).join('');
}
window.concConfirmarAsociarOP = async function(opId) {
  const m = CONC_AOP_MOV; if (!m) return;
  const op = CONC_AOP_OPS.find(function(o){ return o.id === opId; }) || { id: opId };
  const ok = await showConfirm({ title: 'Asociar a ' + (op.numero || ('OP-' + opId)), msg: 'El movimiento del banco se concilia contra esta orden de pago. ¿Confirmás?', type: 'info', okLabel: 'Sí, asociar', cancelLabel: 'Cancelar' });
  if (!ok) return;
  try {
    // Repartir lo que entró/salió del banco entre los medios de la OP que aún tienen saldo
    // por conciliar. Un medio puede cubrirse con VARIAS transferencias (ej. pago de haberes en lotes).
    const amt = Math.abs(parseFloat(m.importe) || 0);
    const medios = await api('orden_pago_medios?orden_pago_id=eq.' + opId + '&conciliado=eq.false&select=id,importe,importe_conciliado,medio_pago_id,vencimiento&order=importe.desc') || [];
    const tipos = await _concTipoMedios();
    // Regla: no conciliar contra un cheque que todavía no venció (vencimiento posterior a la fecha del movimiento).
    const bloqueados = medios.filter(function(md){ return _chequeNoVencido(md, tipos, m.fecha) && ((parseFloat(md.importe) || 0) - (parseFloat(md.importe_conciliado) || 0)) > 1; });
    const disponibles = medios.filter(function(md){ return !_chequeNoVencido(md, tipos, m.fecha); });
    const saldoDisp = disponibles.reduce(function(s, md){ return s + Math.max(0, (parseFloat(md.importe) || 0) - (parseFloat(md.importe_conciliado) || 0)); }, 0);
    if (saldoDisp <= 1 && bloqueados.length) {
      const vto = (bloqueados[0].vencimiento || '').slice(0, 10);
      toast('No se puede conciliar: el cheque de esta OP todavía no venció' + (vto ? ' (vence el ' + _pagoFecha(vto) + ')' : '') + '. Se podrá conciliar a partir de su vencimiento.', 'error');
      return;
    }
    let rem = amt;
    for (let i = 0; i < disponibles.length && rem > 1; i++) {
      const md = disponibles[i];
      const yaConc = parseFloat(md.importe_conciliado) || 0;
      const falta = (parseFloat(md.importe) || 0) - yaConc;
      if (falta <= 1) continue;
      const aplica = Math.min(rem, falta);
      const nuevo = yaConc + aplica;
      const completo = nuevo >= (parseFloat(md.importe) || 0) - 1;
      await api('orden_pago_medios?id=eq.' + md.id, { method: 'PATCH', body: JSON.stringify({ importe_conciliado: Math.round(nuevo), conciliado: completo, mov_id: completo ? m.id : (md.mov_id || null) }) });
      rem -= aplica;
    }
    await api('movimientos_bancarios?id=eq.' + m.id, { method: 'PATCH', body: JSON.stringify({ estado: 'conciliado', orden_pago_id: opId, nota: 'Pago ' + (op.numero || ('OP-' + opId)) + (rem > 1 ? ' (sobrante sin asignar)' : '') + ' (manual)' }) });
    const ocs = await api('orden_pago_comprobantes?orden_pago_id=eq.' + opId + '&select=comprobante_id') || [];
    await _concResolverComprobantes(ocs.map(function(o){ return o.comprobante_id; }), m.fecha);
    closeAsociarOP();
    toast('✓ Movimiento asociado a ' + (op.numero || ('OP-' + opId)), 'success');
    await concCargarLista();
  } catch (e) { toast('No se pudo asociar: ' + ((e && e.message) || e), 'error'); }
};
window.concAplicarReglas = async function() {
  const pend = CONC_LISTA.filter(function(m){ return m.estado === 'pendiente'; });
  let n = 0;
  for (let i = 0; i < pend.length; i++) {
    const r = _concReglaMatch(pend[i]); if (!r) continue;
    try { await api('movimientos_bancarios?id=eq.' + pend[i].id, { method: 'PATCH', body: JSON.stringify({ estado: 'conciliado', cuenta_id: r.cuenta_id, local: r.local || null, nota: r.nota || null }) }); n++; } catch (e) {}
  }
  toast('✓ ' + n + ' movimientos categorizados por reglas', 'success');
  await concCargarLista();
};
// ---- Administración de reglas ----
window.concAbrirReglas = function(){ concRenderReglas(); document.getElementById('modalReglas').classList.add('show'); };
window.closeReglas = function(){ document.getElementById('modalReglas').classList.remove('show'); };
function concRenderReglas() {
  const cont = document.getElementById('reglasLista');
  const rzName = {}; CMP_RAZONES.forEach(function(r){ rzName[r.id] = r.nombre; });
  cont.innerHTML = (CONC_REGLAS.length ? CONC_REGLAS.map(function(r){
    return '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 0;border-bottom:1px solid var(--c-cream-border)">' +
      '<span style="font-size:12px;min-width:0;overflow:hidden;text-overflow:ellipsis"><b style="color:var(--c-cream)">“' + esc(r.palabra_clave) + '”</b> → ' + esc(_nombreCuenta(r.cuenta_id)) + (r.local ? ' · ' + esc(localLabel(r.local)) : '') + (r.razon_social_id ? ' <span style="color:var(--c-sand)">(' + esc(rzName[r.razon_social_id] || '') + ')</span>' : '') + '</span>' +
      '<button class="btn-ghost" style="flex:0 0 auto;padding:3px 7px;color:var(--c-error)" onclick="eliminarRegla(' + r.id + ')"><i class="ti ti-trash"></i></button>' +
    '</div>';
  }).join('') : '<div class="empty-list">Sin reglas todavía.</div>');
  document.getElementById('reglaRazon').innerHTML = '<option value="">Todas las razones</option>' + CMP_RAZONES.map(function(r){ return '<option value="' + r.id + '">' + esc(r.nombre) + '</option>'; }).join('');
  document.getElementById('reglaCuenta').innerHTML = _cuentaOptionsHTML('', 'Cuenta…');
  document.getElementById('reglaLocal').innerHTML = _concLocalOptions('');
}
window.guardarRegla = async function() {
  const palabra = document.getElementById('reglaPalabra').value.trim();
  const cuentaVal = document.getElementById('reglaCuenta').value;
  if (!palabra || !cuentaVal) { toast('Cargá la palabra clave y la cuenta', 'error'); return; }
  try {
    await api('reglas_conciliacion', { method: 'POST', body: JSON.stringify({ palabra_clave: palabra, cuenta_id: parseInt(cuentaVal, 10), local: document.getElementById('reglaLocal').value || null, razon_social_id: document.getElementById('reglaRazon').value ? parseInt(document.getElementById('reglaRazon').value, 10) : null }) });
    CONC_REGLAS = await api('reglas_conciliacion?activo=eq.true&select=*') || [];
    document.getElementById('reglaPalabra').value = '';
    concRenderReglas();
    toast('✓ Regla agregada', 'success');
  } catch (e) { toast('No se pudo: ' + ((e && e.message) || e), 'error'); }
};
window.eliminarRegla = async function(id) {
  try { await api('reglas_conciliacion?id=eq.' + id, { method: 'DELETE' }); CONC_REGLAS = CONC_REGLAS.filter(function(r){ return r.id !== id; }); concRenderReglas(); concRenderLista(); }
  catch (e) { toast('No se pudo eliminar: ' + ((e && e.message) || e), 'error'); }
};

// ============================================
// MIS FINANZAS (saldos + compromisos financieros)
// ============================================
let MF_CUENTAS = [], MF_SALDOS = [], MF_VISTA = 'saldos', MF_COMPROMISOS = null, MF_OPEN_M = null, MF_OPEN_W = null, MF_EMP = 'todas';
let MF_FLUJO_GRAN = 'semanas', MF_VENTA_DIARIA = null, MF_INGRESOS = null;
const MF_SIMB = { ARS: '$', USD: 'US$', BRL: 'R$', EUR: '€' };
function _mfMoney(v, mon){ const n = parseFloat(v) || 0; return (MF_SIMB[mon] || '$') + n.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
async function openMisFinanzas() {
  if (!(isMaster() || isAdmin())) { showDashboard(); return; }
  showView('vMisFinanzas');
  const cont = document.getElementById('mfCont'); cont.innerHTML = '<div class="loading">Cargando...</div>';
  try {
    MF_CUENTAS = await api('cuentas_financieras?activo=eq.true&order=grupo,orden,nombre') || [];
    MF_SALDOS = await apiAll('saldos_diarios?select=*&order=fecha.desc,id.desc') || [];
  } catch (e) { cont.innerHTML = '<div class="empty-list" style="color:var(--c-error)">No se pudo cargar. ¿Corriste mis_finanzas.sql?</div>'; return; }
  MF_COMPROMISOS = null; MF_EMP = 'todas';
  MF_VENTA_DIARIA = null; MF_INGRESOS = null; MF_FLUJO_GRAN = 'semanas';
  MF_OPEN_M = new Set([hoyStr().slice(0, 7)]); // mes actual abierto por defecto
  MF_OPEN_W = new Set();
  mfRender();
}
window.openMisFinanzas = openMisFinanzas;
window.mfSetEmp = function(e){ MF_EMP = e; mfRenderCompromisos(); };
// Helpers de fechas para el árbol de compromisos
function _mfMonthAdd(mk, n){ let p = mk.split('-'); let y = parseInt(p[0], 10), m = parseInt(p[1], 10) - 1 + n; y += Math.floor(m / 12); m = ((m % 12) + 12) % 12; return y + '-' + String(m + 1).padStart(2, '0'); }
function _mfMonday(iso){ const d = new Date(iso + 'T00:00:00'); const off = (d.getDay() + 6) % 7; d.setDate(d.getDate() - off); return d.toISOString().slice(0, 10); }
function _mfAddDays(iso, n){ const d = new Date(iso + 'T00:00:00'); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); }
const MF_MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
function _mfMesNombre(mk){ const p = mk.split('-'); return MF_MESES[parseInt(p[1], 10) - 1] + ' ' + p[0]; }
function _mfDDMM(iso){ return iso.slice(8) + '/' + iso.slice(5, 7); }
window.mfToggleMes = function(mk){ if (MF_OPEN_M.has(mk)) MF_OPEN_M.delete(mk); else MF_OPEN_M.add(mk); mfRenderCompromisos(); };
window.mfToggleSem = function(wk){ if (MF_OPEN_W.has(wk)) MF_OPEN_W.delete(wk); else MF_OPEN_W.add(wk); mfRenderCompromisos(); };
window.mfSetVista = function(v){ MF_VISTA = v; mfRender(); };
function _mfTabs() {
  const tab = function(v, lbl){ return '<button class="btn-ghost" style="padding:5px 14px;border-radius:14px;font-size:12px;' + (MF_VISTA === v ? 'background:var(--c-cream);color:#2b2017;font-weight:700' : '') + '" onclick="mfSetVista(\'' + v + '\')">' + lbl + '</button>'; };
  return '<div style="display:flex;gap:6px;margin-bottom:12px;flex-wrap:wrap">' + tab('saldos', 'Saldos') + tab('compromisos', 'Compromisos') + tab('flujo', 'Flujo de fondos') + '</div>';
}
function mfRender() {
  const cont = document.getElementById('mfCont');
  if (MF_VISTA === 'compromisos') { cont.innerHTML = _mfTabs() + '<div id="mfComprom"></div>'; mfRenderCompromisos(); return; }
  if (MF_VISTA === 'flujo') { cont.innerHTML = _mfTabs() + '<div id="mfFlujo"></div>'; mfRenderFlujo(); return; }
  cont.innerHTML = _mfTabs() + mfRenderSaldos();
}
// ---- Saldos ----
function _mfFechas() { return Array.from(new Set(MF_SALDOS.map(function(s){ return s.fecha; }))).sort().reverse().slice(0, 3); }
function _mfSaldoMap() { const m = {}; MF_SALDOS.forEach(function(s){ (m[s.cuenta_id] = m[s.cuenta_id] || {})[s.fecha] = s.saldo; }); return m; }
function _mfUltSaldo(cuentaId, smap) { const m = smap[cuentaId]; if (!m) return null; const fs = Object.keys(m).sort(); return fs.length ? m[fs[fs.length - 1]] : null; }
function mfRenderSaldos() {
  let botones = '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px">' +
    '<button class="btn-primary" style="padding:8px 14px" onclick="mfCargarSaldos()"><i class="ti ti-pencil-plus"></i> Cargar saldos de hoy</button>' +
    '<button class="btn-ghost" style="padding:5px 11px;font-size:12px" onclick="mfEditarCuentas()"><i class="ti ti-settings"></i> Editar cuentas</button>' +
  '</div>';
  if (!MF_CUENTAS.length) return botones + '<div class="empty-list">No hay cuentas cargadas. Tocá “Editar cuentas”.</div>';
  const smap = _mfSaldoMap();
  const grupos = Array.from(new Set(MF_CUENTAS.map(function(c){ return c.grupo; })));
  grupos.sort(function(a, b){ if (a === 'Caja') return -1; if (b === 'Caja') return 1; return 0; }); // Caja primero
  const nombres = Array.from(new Set(MF_CUENTAS.map(function(c){ return c.nombre; })));
  const cmap = {}; MF_CUENTAS.forEach(function(c){ cmap[c.grupo + '|' + c.nombre] = c; });
  const ultF = _mfFechas()[0];
  const fechaLbl = ultF ? (' · al ' + ultF.slice(8) + '/' + ultF.slice(5, 7)) : '';
  const th = 'padding:7px 9px;white-space:nowrap';
  let html = botones + '<div style="font-size:12px;color:var(--c-sand);margin-bottom:6px">Último saldo cargado por cuenta' + fechaLbl + '</div>';
  html += '<div style="overflow-x:auto;border:1px solid var(--c-cream-border);border-radius:9px"><table style="border-collapse:collapse;font-size:12px;min-width:100%">';
  html += '<thead><tr style="background:rgba(255,255,255,.05)"><th style="' + th + ';text-align:left;color:var(--c-sand);position:sticky;left:0;background:#241f1b">Cuenta</th>' +
    grupos.map(function(g){ return '<th style="' + th + ';text-align:right;color:var(--c-cream);font-weight:700">' + esc(g) + '</th>'; }).join('') + '</tr></thead><tbody>';
  const totales = {}; // por grupo, solo ARS
  nombres.forEach(function(nom){
    html += '<tr><td style="' + th + ';text-align:left;color:var(--c-cream);position:sticky;left:0;background:#1f1b18">' + esc(nom) + '</td>' +
      grupos.map(function(g){
        const c = cmap[g + '|' + nom];
        if (!c) return '<td style="' + th + ';text-align:right;color:var(--c-sand)"></td>';
        const v = _mfUltSaldo(c.id, smap);
        if (c.moneda === 'ARS' && v != null) totales[g] = (totales[g] || 0) + (parseFloat(v) || 0);
        return '<td style="' + th + ';text-align:right;color:' + (v != null ? 'var(--c-cream)' : 'var(--c-sand)') + '">' + (v != null ? _mfMoney(v, c.moneda) : '—') + '</td>';
      }).join('') + '</tr>';
  });
  html += '<tr style="border-top:2px solid var(--c-cream-border)"><td style="' + th + ';text-align:left;font-weight:700;color:var(--c-cream);position:sticky;left:0;background:#1f1b18">Total ARS</td>' +
    grupos.map(function(g){ return '<td style="' + th + ';text-align:right;font-weight:700;color:var(--c-cream)">' + (totales[g] != null ? _mfMoney(totales[g], 'ARS') : '—') + '</td>'; }).join('') + '</tr>';
  html += '</tbody></table></div>';
  return html;
}
window.mfCargarSaldos = function() {
  const hoy = hoyStr(); const smap = _mfSaldoMap();
  const grupos = Array.from(new Set(MF_CUENTAS.map(function(c){ return c.grupo; })));
  let html = '<div class="cierre-hint" style="margin-bottom:8px">Ingresá el saldo de cierre de cada cuenta al ' + hoy.slice(8) + '/' + hoy.slice(5, 7) + '. Lo vacío se omite.</div>';
  grupos.forEach(function(g){
    html += '<div style="font-weight:700;color:var(--c-cream);margin:10px 0 4px">' + esc(g) + '</div>';
    MF_CUENTAS.filter(function(c){ return c.grupo === g; }).forEach(function(c){
      const prev = (smap[c.id] && (smap[c.id][hoy] != null ? smap[c.id][hoy] : smap[c.id][_mfFechas()[0]]));
      html += '<div style="display:flex;align-items:center;gap:8px;margin-bottom:5px"><span style="flex:1;font-size:13px;color:var(--c-cream)">' + esc(c.nombre) + ' <span style="color:var(--c-sand);font-size:11px">' + c.moneda + '</span></span>' +
        '<input type="text" inputmode="decimal" data-cuenta="' + c.id + '" value="' + (prev != null ? esc(_parseMoney(prev) === 0 ? '$0,00' : _fmtMoneyStr(prev)) : '') + '" placeholder="—" onfocus="moneyFocus(this)" onblur="moneyBlur(this)" style="width:150px;padding:6px;font-size:13px;text-align:right"></div>';
    });
  });
  document.getElementById('mfSaldosForm').innerHTML = html;
  document.getElementById('mfSaldosError').textContent = '';
  document.getElementById('modalCargarSaldos').classList.add('show');
};
window.closeCargarSaldos = function(){ document.getElementById('modalCargarSaldos').classList.remove('show'); };
window.guardarSaldos = async function() {
  const hoy = hoyStr();
  const rows = [];
  document.querySelectorAll('#mfSaldosForm input[data-cuenta]').forEach(function(el){
    const val = el.value.trim(); if (val === '') return;
    rows.push({ cuenta_id: parseInt(el.getAttribute('data-cuenta'), 10), fecha: hoy, saldo: _parseMoney(val), creado_por: currentUser ? currentUser.id : null });
  });
  if (!rows.length) { document.getElementById('mfSaldosError').textContent = 'Cargá al menos un saldo.'; return; }
  const btn = document.getElementById('mfSaldosBtn'); btn.disabled = true; const t = btn.textContent; btn.textContent = 'Guardando...';
  try {
    await api('saldos_diarios?fecha=eq.' + hoy, { method: 'DELETE' });
    await api('saldos_diarios', { method: 'POST', body: JSON.stringify(rows) });
    closeCargarSaldos();
    toast('✓ Saldos del día guardados', 'success');
    await openMisFinanzas();
  } catch (e) { document.getElementById('mfSaldosError').textContent = 'No se pudo guardar: ' + ((e && e.message) || e); }
  finally { btn.disabled = false; btn.textContent = t; }
};
// ---- Compromisos ----
async function mfAsegurarCompromisos() {
  if (MF_COMPROMISOS) return true;
  try {
    const medios = await api('orden_pago_medios?conciliado=eq.false&select=*') || [];
    const opIds = Array.from(new Set(medios.map(function(m){ return m.orden_pago_id; }).filter(Boolean)));
    let opMap = {};
    if (opIds.length) { const ops = await api('ordenes_pago?id=in.(' + opIds.join(',') + ')&select=id,numero,proveedor_id,razon_social_id') || []; ops.forEach(function(o){ opMap[o.id] = o; }); }
    // Solo comprobantes con FECHA DE PAGO asignada (programados u OP): los "por pagar" sin fecha no impactan el flujo (pedido de Paula).
    const comps = await api('comprobantes?estado=in.(pagado_parcial,pago_programado)&fecha_pago=not.is.null&select=id,proveedor_id,razon_social_id,tipo,numero,total,fecha_vto,fecha_pago,estado') || [];
    const rzMap = {}; (await api('razones_sociales?select=id,nombre') || []).forEach(function(r){ rzMap[r.id] = r.nombre; });
    const pids = Array.from(new Set(medios.map(function(m){ return opMap[m.orden_pago_id] && opMap[m.orden_pago_id].proveedor_id; }).concat(comps.map(function(c){ return c.proveedor_id; })).filter(Boolean)));
    if (pids.length) { const ps = await api('proveedores?id=in.(' + pids.join(',') + ')&select=id,razon_social') || []; ps.forEach(function(p){ CMP_PROV_MAP[p.id] = p; }); }
    const items = [];
    medios.forEach(function(m){ const rem = (parseFloat(m.importe) || 0) - (parseFloat(m.importe_conciliado) || 0); if (rem <= 1) return; /* ya conciliado (total o resto) */ const op = opMap[m.orden_pago_id] || {}; const p = CMP_PROV_MAP[op.proveedor_id]; const emp = rzMap[op.razon_social_id] || '(sin empresa)'; items.push({ fecha: m.vencimiento, tipo: 'comprometido', emp: emp, detalle: emp + ' · ' + (op.numero || 'OP') + (p ? ' · ' + p.razon_social : '') + (m.documento ? ' · chq ' + m.documento : ''), importe: rem }); });
    comps.forEach(function(c){ const p = CMP_PROV_MAP[c.proveedor_id]; const emp = rzMap[c.razon_social_id] || '(sin empresa)'; items.push({ fecha: c.fecha_pago, tipo: 'previsto', emp: emp, detalle: emp + ' · ' + (p ? p.razon_social : '') + ' · ' + (c.tipo || '') + ' ' + (c.numero || ''), importe: parseFloat(c.total) || 0 }); });
    // Cheques emitidos aún no debitados (cargados por Excel): egreso comprometido en su fecha de débito.
    const chqs = await api('cheques_emitidos?debitado=eq.false&select=id,razon_social_id,fecha_vto,beneficiario,numero,importe') || [];
    chqs.forEach(function(ch){ const emp = rzMap[ch.razon_social_id] || '(sin empresa)'; items.push({ fecha: ch.fecha_vto, tipo: 'comprometido', emp: emp, chequeId: ch.id, detalle: emp + ' · chq ' + (ch.numero || '') + (ch.beneficiario ? ' · ' + ch.beneficiario : ''), importe: parseFloat(ch.importe) || 0 }); });
    // Vencidos no conciliados: no desaparecen. Se traen a hoy (siguen pendientes hasta que se concilien).
    const _hoyMf = hoyStr();
    items.forEach(function(it){ if (it.fecha && it.fecha < _hoyMf) { it.vencido = true; it.fecha = _hoyMf; it.detalle = '⚠ vencido · ' + it.detalle; } });
    items.sort(function(a, b){ return (a.fecha || '9999').localeCompare(b.fecha || '9999'); });
    MF_COMPROMISOS = items; return true;
  } catch (e) { MF_COMPROMISOS = null; return false; }
}
window.mfMarcarChequePagado = async function(id){
  if (!id) return;
  const ok = await showConfirm({ title: 'Marcar cheque como pagado', msg: 'El cheque se marca como debitado (pagado) y sale de los compromisos pendientes. ¿Confirmás?', type: 'info', okLabel: 'Sí, pagado', cancelLabel: 'Cancelar' });
  if (!ok) return;
  try {
    await api('cheques_emitidos?id=eq.' + id, { method: 'PATCH', body: JSON.stringify({ debitado: true }) });
    MF_COMPROMISOS = null; // refrescar cache
    toast('✓ Cheque marcado como pagado', 'success');
    mfRenderCompromisos();
  } catch (e) { toast('No se pudo: ' + ((e && e.message) || e), 'error'); }
};
async function mfRenderCompromisos() {
  const cont = document.getElementById('mfComprom'); if (!cont) return;
  cont.innerHTML = '<div class="loading">Cargando...</div>';
  if (!(await mfAsegurarCompromisos())) { cont.innerHTML = '<div class="empty-list" style="color:var(--c-error)">No se pudo cargar.</div>'; return; }
  const emps = Array.from(new Set(MF_COMPROMISOS.map(function(x){ return x.emp; }).filter(Boolean))).sort();
  const items = MF_COMPROMISOS.filter(function(x){ return x.fecha && (MF_EMP === 'todas' || x.emp === MF_EMP); });
  const hoy = hoyStr(); const curMk = hoy.slice(0, 7); const lunHoy = _mfMonday(hoy);
  const chipE = function(v, lbl){ return '<button class="btn-ghost" style="padding:4px 11px;border-radius:12px;font-size:12px;' + (MF_EMP === v ? 'background:var(--c-cream);color:#2b2017;font-weight:700' : '') + '" onclick="mfSetEmp(\'' + String(v).replace(/'/g, "\\'") + '\')">' + esc(lbl) + '</button>'; };
  const chipsEmp = emps.length ? ('<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">' + chipE('todas', 'Todas') + emps.map(function(e){ return chipE(e, e); }).join('') + '</div>') : '';
  // Semanas completas (lun-vie) desde la semana en curso. Cada semana pertenece ENTERA a un mes:
  // el mes donde caen más de sus días hábiles (la semana en curso va al mes actual).
  const weeks = []; const wkIndex = {};
  let wm = lunHoy;
  for (let i = 0; i < 31; i++) {
    const bus = []; for (let k = 0; k < 5; k++) bus.push(_mfAddDays(wm, k));
    const cnt = {}; bus.forEach(function(d){ const mk = d.slice(0, 7); cnt[mk] = (cnt[mk] || 0) + 1; });
    let mes = null, best = -1; Object.keys(cnt).forEach(function(mk){ if (cnt[mk] > best) { best = cnt[mk]; mes = mk; } });
    if (wm === lunHoy) mes = curMk; // la semana en curso siempre al mes actual
    const w = { wk: wm, bus: bus, mes: mes, comp: 0, prev: 0, days: {} };
    weeks.push(w); wkIndex[wm] = w; wm = _mfAddDays(wm, 7);
  }
  // Agregar movimientos a su semana
  items.forEach(function(x){
    if (x.fecha < hoy) return;
    const w = wkIndex[_mfMonday(x.fecha)]; if (!w) return;
    const campo = x.tipo === 'comprometido' ? 'comp' : 'prev';
    w[campo] += x.importe;
    const D = w.days[x.fecha] || (w.days[x.fecha] = { comp: 0, prev: 0, items: [] });
    D[campo] += x.importe; D.items.push(x);
  });
  // Totales por mes (según la semana a la que pertenece)
  const mesTot = {};
  weeks.forEach(function(w){ const t = mesTot[w.mes] || (mesTot[w.mes] = { comp: 0, prev: 0, weeks: [] }); t.comp += w.comp; t.prev += w.prev; t.weeks.push(w); });
  // Saldo disponible (último ARS) — total y por empresa
  const smap = _mfSaldoMap(); let dispo = 0; const grSaldo = {};
  MF_CUENTAS.forEach(function(c){ if (c.moneda === 'ARS') { grSaldo[c.grupo] = grSaldo[c.grupo] || 0; const v = _mfUltSaldo(c.id, smap); if (v != null) { dispo += parseFloat(v) || 0; grSaldo[c.grupo] += parseFloat(v) || 0; } } });
  const grOrden = Object.keys(grSaldo).sort(function(a, b){ if (a === 'Caja') return -1; if (b === 'Caja') return 1; return 0; });

  const monto = function(comp, prev){ return (comp ? '<span style="color:#E5534B;font-weight:700">' + _mfMoney(comp, 'ARS') + '</span>' : '') + (comp && prev ? '&nbsp;·&nbsp;' : '') + (prev ? '<span style="color:#C87A2C;font-weight:700">' + _mfMoney(prev, 'ARS') + '</span>' : '') + (!comp && !prev ? '<span style="color:var(--c-sand)">—</span>' : ''); };
  const fin = _mfAddDays(_mfMonthAdd(curMk, 1) + '-01', -1);
  const cur = mesTot[curMk] || { comp: 0, prev: 0, weeks: [] };

  // Ficha del mes actual (con filtro de empresa arriba)
  let html = chipsEmp + '<div style="background:rgba(255,255,255,.04);border:1px solid var(--c-cream-border);border-radius:10px;padding:11px 13px;margin-bottom:8px">' +
    '<div style="font-weight:800;color:var(--c-cream);font-size:15px">' + _mfMesNombre(curMk) + ' <span style="font-weight:400;color:var(--c-sand);font-size:12px">· ' + _mfDDMM(hoy) + ' al ' + _mfDDMM(fin) + '</span></div>' +
    '<div style="display:flex;gap:16px;flex-wrap:wrap;margin-top:6px;font-size:13px">' +
      '<span><span style="color:var(--c-sand);font-size:11px">Comprometido</span><br><b style="color:#E5534B;font-size:15px">' + _mfMoney(cur.comp, 'ARS') + '</b></span>' +
      '<span><span style="color:var(--c-sand);font-size:11px">Previsto</span><br><b style="color:#C87A2C;font-size:15px">' + _mfMoney(cur.prev, 'ARS') + '</b></span>' +
    '</div>' +
    '<div style="margin-top:8px;border-top:1px solid var(--c-cream-border);padding-top:7px">' +
      '<div style="font-size:11px;color:var(--c-sand);margin-bottom:3px">Saldo disponible por empresa (ARS)</div>' +
      '<div style="display:flex;gap:14px;flex-wrap:wrap;font-size:12px">' +
        grOrden.map(function(g){ return '<span style="color:var(--c-sand)">' + esc(g) + ' <b style="color:var(--c-cream)">' + _mfMoney(grSaldo[g], 'ARS') + '</b></span>'; }).join('') +
        '<span style="color:var(--c-sand);border-left:1px solid var(--c-cream-border);padding-left:14px">Total <b style="color:var(--c-cream)">' + _mfMoney(dispo, 'ARS') + '</b></span>' +
      '</div>' +
    '</div></div>' +
    '<div class="cierre-hint" style="margin-bottom:8px"><span style="color:#E5534B">■</span> Comprometido (cheque/OP emitida) &nbsp; <span style="color:#C87A2C">■</span> Programado (con fecha de pago asignada). Los comprobantes por pagar sin fecha de pago aún no impactan.</div>';

  // Render de las semanas de un mes (ya asignadas), con días hábiles al desplegar
  const renderSemanas = function(mk){
    const t = mesTot[mk]; if (!t || !t.weeks.length) return '<div class="cierre-hint" style="margin:0 0 8px 12px">Sin semanas.</div>';
    return t.weeks.map(function(w){
      const open = MF_OPEN_W.has(w.wk);
      let dias = w.bus.filter(function(d){ return d >= hoy; });
      Object.keys(w.days).forEach(function(d){ if (d >= hoy && dias.indexOf(d) < 0) dias.push(d); });
      dias.sort(); if (!dias.length) dias = w.bus.slice();
      const lbl = _mfDDMM(dias[0]) + ' al ' + _mfDDMM(dias[dias.length - 1]);
      let h = '<div onclick="mfToggleSem(\'' + w.wk + '\')" style="cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;margin:4px 0 0 10px;border-left:2px solid var(--c-cream-border)">' +
        '<span style="font-size:12px;color:var(--c-cream)"><i class="ti ti-' + (open ? 'chevron-down' : 'chevron-right') + '" style="font-size:12px"></i> S ' + lbl + '</span>' +
        '<span style="font-size:12px">' + monto(w.comp, w.prev) + '</span></div>';
      if (open) {
        h += dias.map(function(d){
          const D = w.days[d] || { comp: 0, prev: 0, items: [] };
          return '<div style="margin:3px 0 3px 22px;padding:5px 9px;border-left:2px solid var(--c-cream-border)">' +
            '<div style="display:flex;justify-content:space-between;gap:8px"><b style="font-size:12px;color:' + (D.items.length ? 'var(--c-cream)' : 'var(--c-sand)') + '">' + _pagoFecha(d) + '</b><span style="font-size:12px">' + monto(D.comp, D.prev) + '</span></div>' +
            D.items.map(function(x){ const col = x.tipo === 'comprometido' ? '#E5534B' : '#C87A2C'; const btn = x.chequeId ? '<button class="btn-ghost" style="padding:1px 6px;font-size:10px;margin-left:6px;color:#4CAF7A;flex:0 0 auto" title="Marcar cheque como pagado/debitado" onclick="event.stopPropagation();mfMarcarChequePagado(' + x.chequeId + ')">✓ pagado</button>' : ''; return '<div style="display:flex;justify-content:space-between;gap:8px;font-size:11.5px;color:var(--c-sand);margin-top:2px"><span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(x.detalle) + btn + '</span><span style="white-space:nowrap;color:' + col + '">' + _mfMoney(x.importe, 'ARS') + '</span></div>'; }).join('') +
          '</div>';
        }).join('');
      }
      return h;
    }).join('');
  };

  // Semanas del mes actual (siempre desplegadas)
  html += renderSemanas(curMk);

  // Próximos 6 meses (colapsables)
  html += '<div style="font-size:12px;color:var(--c-sand);margin:14px 0 4px">Próximos meses</div>';
  for (let i = 1; i <= 6; i++) {
    const mk = _mfMonthAdd(curMk, i); const M = mesTot[mk] || { comp: 0, prev: 0, weeks: [] }; const open = MF_OPEN_M.has(mk);
    html += '<div onclick="mfToggleMes(\'' + mk + '\')" style="cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;margin-top:5px;background:rgba(255,255,255,.03);border:1px solid var(--c-cream-border);border-radius:8px">' +
      '<span style="font-weight:700;color:var(--c-cream);font-size:13px"><i class="ti ti-' + (open ? 'chevron-down' : 'chevron-right') + '"></i> ' + _mfMesNombre(mk) + '</span>' +
      '<span style="font-size:12px">' + monto(M.comp, M.prev) + '</span></div>';
    if (open) html += renderSemanas(mk);
  }
  cont.innerHTML = html;
}
// ---- Flujo de fondos (proyección de caja) ----
function _mfDiffDays(a, b){ return Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 86400000); }
async function mfCalcVentaDiaria() {
  const hoy = hoyStr(); const desde = _mfAddDays(hoy, -60);
  try {
    const ci = await apiAll('cierres_caja?fecha=gte.' + desde + '&fecha=lt.' + hoy + '&select=*') || [];
    let bruto = 0; ci.forEach(function(c){ bruto += (salonPesos(c) || 0) + (mostradorPesos(c) || 0); });
    return Math.round(bruto / 60);
  } catch (e) { return 0; }
}
function _mfPeriodos(gran){
  const hoy = hoyStr(); const out = [];
  if (gran === 'meses') {
    let mk = hoy.slice(0, 7);
    for (let i = 0; i < 6; i++) { const mStart = mk + '-01'; const mEnd = _mfAddDays(_mfMonthAdd(mk, 1) + '-01', -1); const ini = (mStart < hoy) ? hoy : mStart; out.push({ label: _mfMesNombre(mk), start: ini, end: mEnd, dias: _mfDiffDays(ini, mEnd) + 1 }); mk = _mfMonthAdd(mk, 1); }
  } else {
    let wm = _mfMonday(hoy);
    for (let i = 0; i < 12; i++) { const end = _mfAddDays(wm, 6); const ini = (wm < hoy) ? hoy : wm; out.push({ label: 'S ' + _mfDDMM(ini) + ' al ' + _mfDDMM(end), start: ini, end: end, dias: _mfDiffDays(ini, end) + 1 }); wm = _mfAddDays(wm, 7); }
  }
  return out;
}
async function mfRenderFlujo() {
  const cont = document.getElementById('mfFlujo'); if (!cont) return;
  cont.innerHTML = '<div class="loading">Cargando...</div>';
  if (!(await mfAsegurarCompromisos())) { cont.innerHTML = '<div class="empty-list" style="color:var(--c-error)">No se pudo cargar.</div>'; return; }
  if (MF_VENTA_DIARIA === null) MF_VENTA_DIARIA = await mfCalcVentaDiaria();
  if (MF_INGRESOS === null) { try { MF_INGRESOS = await api('ingresos_previstos?select=*&order=fecha.asc') || []; } catch (e) { MF_INGRESOS = []; } }
  mfPintarFlujo();
}
window.mfSetGran = function(g){ MF_FLUJO_GRAN = g; mfPintarFlujo(); };
window.mfSetVentaDiaria = function(v){ MF_VENTA_DIARIA = _parseMoney(v); mfPintarFlujo(); };
window.mfAgregarIngreso = async function() {
  const fecha = (window.prompt('Fecha del ingreso (AAAA-MM-DD):', hoyStr()) || '').trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) { if (fecha) toast('Fecha inválida', 'error'); return; }
  const imp = _parseMoney(window.prompt('Importe:') || '');
  if (imp <= 0) return;
  const desc = (window.prompt('Descripción (opcional):') || '').trim() || null;
  try {
    const r = await api('ingresos_previstos', { method: 'POST', body: JSON.stringify({ fecha: fecha, importe: imp, descripcion: desc, creado_por: currentUser ? currentUser.id : null }) });
    MF_INGRESOS.push(Array.isArray(r) ? r[0] : r);
    toast('✓ Ingreso agregado', 'success'); mfPintarFlujo();
  } catch (e) { toast('No se pudo: ' + ((e && e.message) || e), 'error'); }
};
window.mfEliminarIngreso = async function(id) {
  try { await api('ingresos_previstos?id=eq.' + id, { method: 'DELETE' }); MF_INGRESOS = MF_INGRESOS.filter(function(g){ return g.id !== id; }); mfPintarFlujo(); }
  catch (e) { toast('No se pudo eliminar: ' + ((e && e.message) || e), 'error'); }
};
function mfPintarFlujo() {
  const cont = document.getElementById('mfFlujo'); if (!cont) return;
  const hoy = hoyStr();
  const smap = _mfSaldoMap(); let saldoHoy = 0;
  MF_CUENTAS.forEach(function(c){ if (c.moneda === 'ARS') { const v = _mfUltSaldo(c.id, smap); if (v != null) saldoHoy += parseFloat(v) || 0; } });
  const vd = parseFloat(MF_VENTA_DIARIA) || 0;
  const periodos = _mfPeriodos(MF_FLUJO_GRAN);
  let saldoIni = saldoHoy, minSaldo = saldoHoy;
  const th = 'padding:6px 8px;white-space:nowrap';
  let filas = '<tr><td style="' + th + ';text-align:left;color:var(--c-sand)">Hoy</td><td style="' + th + ';text-align:right;color:var(--c-sand)">—</td><td style="' + th + ';text-align:right;color:var(--c-sand)">—</td><td style="' + th + ';text-align:right;font-weight:700;color:var(--c-cream)">' + _mfMoney(saldoHoy, 'ARS') + '</td></tr>';
  periodos.forEach(function(p){
    const egr = MF_COMPROMISOS.filter(function(x){ return x.fecha && x.fecha >= p.start && x.fecha <= p.end; }).reduce(function(s, x){ return s + x.importe; }, 0);
    const ingV = vd * p.dias;
    const ingM = (MF_INGRESOS || []).filter(function(g){ return g.fecha >= p.start && g.fecha <= p.end; }).reduce(function(s, g){ return s + (parseFloat(g.importe) || 0); }, 0);
    const ing = ingV + ingM;
    const saldoFin = saldoIni + ing - egr;
    if (saldoFin < minSaldo) minSaldo = saldoFin;
    filas += '<tr>' +
      '<td style="' + th + ';text-align:left;color:var(--c-cream)">' + esc(p.label) + '</td>' +
      '<td style="' + th + ';text-align:right;color:#3BA55D">+' + _mfMoney(ing, 'ARS') + '</td>' +
      '<td style="' + th + ';text-align:right;color:#E5534B">−' + _mfMoney(egr, 'ARS') + '</td>' +
      '<td style="' + th + ';text-align:right;font-weight:700;color:' + (saldoFin < 0 ? '#E5534B' : 'var(--c-cream)') + '">' + _mfMoney(saldoFin, 'ARS') + '</td></tr>';
    saldoIni = saldoFin;
  });
  const gchip = function(v, lbl){ return '<button class="btn-ghost" style="padding:4px 11px;border-radius:12px;font-size:12px;' + (MF_FLUJO_GRAN === v ? 'background:var(--c-cream);color:#2b2017;font-weight:700' : '') + '" onclick="mfSetGran(\'' + v + '\')">' + lbl + '</button>'; };
  let html = '<div style="display:flex;gap:6px;margin-bottom:10px">' + gchip('semanas', 'Por semana') + gchip('meses', 'Por mes') + '</div>';
  html += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">' +
    '<div style="flex:1;min-width:120px;background:rgba(255,255,255,.04);border:1px solid var(--c-cream-border);border-radius:8px;padding:7px 10px"><div style="font-size:11px;color:var(--c-sand)">Saldo hoy (ARS)</div><div style="font-weight:800;font-size:15px;color:var(--c-cream)">' + _mfMoney(saldoHoy, 'ARS') + '</div></div>' +
    '<div style="flex:1;min-width:120px;background:' + (minSaldo < 0 ? 'rgba(229,83,75,.12)' : 'rgba(59,165,93,.12)') + ';border:1px solid ' + (minSaldo < 0 ? '#E5534B' : '#3BA55D') + ';border-radius:8px;padding:7px 10px"><div style="font-size:11px;color:var(--c-sand)">Piso de caja (mínimo)</div><div style="font-weight:800;font-size:15px;color:' + (minSaldo < 0 ? '#E5534B' : '#3BA55D') + '">' + _mfMoney(minSaldo, 'ARS') + '</div></div>' +
  '</div>';
  html += '<label class="field" style="margin-bottom:10px"><span class="field-label">Venta diaria estimada (editable) — prom. últimos 60 días</span>' +
    '<input type="text" inputmode="decimal" value="' + esc(_fmtMoneyStr(vd)) + '" onfocus="moneyFocus(this)" onblur="moneyBlur(this)" onchange="mfSetVentaDiaria(this.value)" style="text-align:right"></label>';
  html += '<div style="overflow-x:auto;border:1px solid var(--c-cream-border);border-radius:9px"><table style="border-collapse:collapse;font-size:12px;min-width:100%">' +
    '<thead><tr style="background:rgba(255,255,255,.05)"><th style="' + th + ';text-align:left;color:var(--c-sand)">Período</th><th style="' + th + ';text-align:right;color:var(--c-sand)">Ingresos</th><th style="' + th + ';text-align:right;color:var(--c-sand)">Egresos</th><th style="' + th + ';text-align:right;color:var(--c-sand)">Saldo proyectado</th></tr></thead>' +
    '<tbody>' + filas + '</tbody></table></div>';
  // Ingresos extraordinarios (manuales)
  html += '<div style="display:flex;align-items:center;justify-content:space-between;margin:14px 0 4px"><span style="font-weight:700;color:var(--c-cream);font-size:13px">Ingresos extraordinarios</span><button class="btn-ghost" style="padding:4px 10px;font-size:12px" onclick="mfAgregarIngreso()"><i class="ti ti-plus"></i> Agregar</button></div>';
  const futuros = (MF_INGRESOS || []).filter(function(g){ return g.fecha >= hoy; });
  html += futuros.length ? futuros.map(function(g){ return '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;padding:5px 0;border-bottom:1px solid var(--c-cream-border)"><span style="color:var(--c-sand)">' + _pagoFecha(g.fecha) + ' · ' + esc(g.descripcion || '') + '</span><span style="display:flex;gap:8px;align-items:center"><b style="color:#3BA55D">' + _mfMoney(g.importe, 'ARS') + '</b><button class="btn-ghost" style="padding:2px 6px;color:var(--c-error)" onclick="mfEliminarIngreso(' + g.id + ')"><i class="ti ti-trash"></i></button></span></div>'; }).join('') : '<div class="cierre-hint">Sin ingresos extraordinarios. Las ventas estimadas ya están contempladas arriba.</div>';
  html += '<div class="cierre-hint" style="margin-top:10px">El <b>Piso de caja</b> es el saldo proyectado más bajo del horizonte: aproxima cuánto podrías invertir o retirar sin quedar corto. Ingresos = ventas estimadas + extraordinarios. Egresos = compromisos (pagos emitidos + vencimientos).</div>';
  cont.innerHTML = html;
}

// ---- Editar catálogo de cuentas ----
window.mfEditarCuentas = function() {
  let html = (MF_CUENTAS.length ? MF_CUENTAS.map(function(c){
    return '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:5px 0;border-bottom:1px solid var(--c-cream-border)">' +
      '<span style="font-size:12px"><b style="color:var(--c-cream)">' + esc(c.grupo) + '</b> · ' + esc(c.nombre) + ' <span style="color:var(--c-sand)">(' + c.moneda + ')</span></span>' +
      '<button class="btn-ghost" style="flex:0 0 auto;padding:3px 7px;color:var(--c-error)" onclick="mfEliminarCuenta(' + c.id + ')"><i class="ti ti-trash"></i></button>' +
    '</div>';
  }).join('') : '<div class="empty-list">Sin cuentas.</div>');
  document.getElementById('mfCuentasLista').innerHTML = html;
  document.getElementById('mfcGrupo').value = ''; document.getElementById('mfcNombre').value = '';
  document.getElementById('mfcMoneda').innerHTML = ['ARS', 'USD', 'BRL', 'EUR'].map(function(m){ return '<option value="' + m + '">' + m + '</option>'; }).join('');
  document.getElementById('mfcTipo').innerHTML = ['banco', 'fci', 'billetera', 'efectivo'].map(function(t){ return '<option value="' + t + '">' + t + '</option>'; }).join('');
  document.getElementById('modalCuentasFin').classList.add('show');
};
window.closeCuentasFin = function(){ document.getElementById('modalCuentasFin').classList.remove('show'); };
window.mfAgregarCuenta = async function() {
  const grupo = document.getElementById('mfcGrupo').value.trim(), nombre = document.getElementById('mfcNombre').value.trim();
  if (!grupo || !nombre) { toast('Cargá grupo y nombre', 'error'); return; }
  try {
    const r = await api('cuentas_financieras', { method: 'POST', body: JSON.stringify({ grupo: grupo, nombre: nombre, tipo: document.getElementById('mfcTipo').value, moneda: document.getElementById('mfcMoneda').value, orden: MF_CUENTAS.filter(function(c){ return c.grupo === grupo; }).length + 1 }) });
    const nuevo = Array.isArray(r) ? r[0] : r; MF_CUENTAS.push(nuevo);
    mfEditarCuentas(); toast('✓ Cuenta agregada', 'success');
  } catch (e) { toast('No se pudo: ' + ((e && e.message) || e), 'error'); }
};
window.mfEliminarCuenta = async function(id) {
  const ok = await showConfirm({ title: 'Eliminar cuenta', msg: 'Se elimina la cuenta y sus saldos cargados. ¿Confirmás?', type: 'warning', okLabel: 'Sí, eliminar', cancelLabel: 'Cancelar' });
  if (!ok) return;
  try { await api('cuentas_financieras?id=eq.' + id, { method: 'DELETE' }); MF_CUENTAS = MF_CUENTAS.filter(function(c){ return c.id !== id; }); mfEditarCuentas(); }
  catch (e) { toast('No se pudo eliminar: ' + ((e && e.message) || e), 'error'); }
};

window.showDashboard = showDashboard;
window.showChangePass = function() {
  document.getElementById('voluntaryPassError').textContent = '';
  document.getElementById('currentPass').value = '';
  document.getElementById('voluntaryPass1').value = '';
  document.getElementById('voluntaryPass2').value = '';
  showView('vChangePassVoluntary');
};

// Nota: el cierre por click afuera se maneja arriba (solo para el diálogo de confirmación).
// Los demás modales NO cierran al clickear afuera, para no perder lo cargado.

// ============================================
// INICIALIZACIÓN
// ============================================
async function init() {
  const savedUser = loadSession();

  if (savedUser) {
    try {
      const fresh = await api(`roster_usuarios?id=eq.${savedUser.id}&select=*`);
      if (fresh && fresh[0] && fresh[0].activo) {
        currentUser = fresh[0];
        saveSession(currentUser);

        // Cargar lista de locales antes de mostrar nada
        await cargarLocalesDesdeBase();

        if (currentUser.debe_cambiar_password) {
          showView('vChangePass');
        } else {
          showDashboard();
        }
        return;
      }
    } catch(e) {
      console.warn('No se pudo verificar sesión:', e);
    }
    clearSession();
  }

  showView('vLogin');

  // Actualizar fecha cada minuto
  setInterval(() => {
    const dt = document.getElementById('datetime');
    if (dt && currentUser) {
      dt.textContent = fmtDateTime(new Date());
    }
  }, 60000);
}

// ============================================
// MÓDULO: BIBLIOTECA
// ============================================

let BIB_CATEGORIAS = [];     // cache de categorías
let BIB_CONTENIDOS = [];     // cache de contenidos visibles
let BIB_FILTRO_CAT = null;   // null = "Todas", o id de categoría
let BIB_EDITANDO_CONT = null; // contenido que se está editando (o null = nuevo)
let BIB_EDITANDO_CAT = null;  // categoría que se está editando (o null = nueva)
let BIB_TIPO_SEL = 'pdf';    // tipo seleccionado en modal
let BIB_LOCALES_SEL = [];    // locales seleccionados en modal
let BIB_ICONO_SEL = 'ti-folder'; // ícono seleccionado en modal categoría

// Definición de tipos de contenido
const BIB_TIPOS = [
  { key: 'pdf',   label: 'PDF',   icon: 'ti-file-text',        cls: 'bib-icon-pdf' },
  { key: 'doc',   label: 'Doc',   icon: 'ti-file-description', cls: 'bib-icon-doc' },
  { key: 'video', label: 'Video', icon: 'ti-brand-youtube',    cls: 'bib-icon-video' },
  { key: 'audio', label: 'Audio', icon: 'ti-brand-spotify',    cls: 'bib-icon-audio' }
];

// Íconos disponibles para categorías
const BIB_ICONOS_CAT = [
  'ti-folder', 'ti-building-bank', 'ti-school', 'ti-clipboard-list',
  'ti-shield', 'ti-sparkles', 'ti-chef-hat', 'ti-tools',
  'ti-heart', 'ti-flame', 'ti-bell', 'ti-bookmark',
  'ti-star', 'ti-bulb', 'ti-trophy', 'ti-coffee',
  'ti-map', 'ti-camera', 'ti-music', 'ti-message',
  'ti-calendar', 'ti-target', 'ti-rocket', 'ti-leaf'
];

// ¿Puede el usuario administrar la biblioteca?
function puedeAdminBib() {
  return isMaster() || isAdmin() || (currentUser && currentUser.editor_biblioteca === true);
}

// ¿Puede gestionar categorías y borrar? (solo Admin/Master)
function puedeAdminBibCat() {
  return isMaster() || isAdmin();
}

// Locales del usuario actual (o todos si es master/admin)
function localesUsuarioActual() {
  if (isMaster() || isAdmin()) return getLocalesActivos();
  return currentUser.locales_asignados || [];
}

// ============================================
// VISTA USUARIO: Mi Biblioteca
// ============================================
async function openMiBiblioteca() {
  showView('vBiblioteca');
  const cont = document.getElementById('bibContenido');
  const chips = document.getElementById('bibChips');
  cont.innerHTML = '<div class="loading">Cargando biblioteca...</div>';
  chips.innerHTML = '';

  // Cargar categorías y contenidos en paralelo
  try {
    const [cats, conts] = await Promise.all([
      api('biblioteca_categorias?activo=eq.true&order=orden.asc'),
      api('biblioteca_contenidos?activo=neq.false&order=creado_en.desc')
    ]);
    BIB_CATEGORIAS = cats || [];
    BIB_CONTENIDOS = conts || [];
  } catch (e) {
    cont.innerHTML = '<div class="loading" style="color:var(--c-error)">Error al cargar biblioteca</div>';
    return;
  }

  // Filtrar contenidos por locales del usuario
  const localesUser = localesUsuarioActual();
  const esEditor = !!(currentUser && currentUser.editor_biblioteca);
  const transversalSlug = (() => {
    const t = LOCALES_DB.find(x => /transversal/i.test(x.nombre || '') || /transversal/i.test(x.slug || ''));
    return t ? t.slug : null;
  })();
  const visibles = BIB_CONTENIDOS.filter(c => {
    if (isMaster() || isAdmin()) return true;
    // contenido sin locales = transversal, visible para todos
    if (!c.locales || c.locales.length === 0) return true;
    // contenido marcado como transversal
    if (transversalSlug && c.locales.includes(transversalSlug)) return true;
    // Si no es editor de biblioteca, ve el contenido de sus locales también
    if (!esEditor) return c.locales.some(loc => localesUser.includes(loc));
    return c.locales.some(loc => localesUser.includes(loc));
  });

  // Render chips de categorías
  renderBibChips(visibles);
  renderBibContenidos(visibles);
}

function renderBibChips(visibles) {
  const chips = document.getElementById('bibChips');
  // Solo mostrar categorías que tengan al menos un contenido visible
  const catsConContenido = BIB_CATEGORIAS.filter(cat =>
    visibles.some(c => c.categoria_id === cat.id)
  );

  // Academia chip siempre al inicio
  let html = `<button class="bib-chip bib-chip-academia" onclick="openAcademia()">
    <i class="ti ti-school"></i> Academia
  </button>`;
  html += `<button class="bib-chip ${BIB_FILTRO_CAT === null ? 'active' : ''}" onclick="filtrarBibCat(null)">Todas</button>`;
  catsConContenido.forEach(cat => {
    html += `<button class="bib-chip ${BIB_FILTRO_CAT === cat.id ? 'active' : ''}" onclick="filtrarBibCat(${cat.id})">
      <i class="ti ${esc(cat.icono || 'ti-folder')}"></i>${esc(cat.nombre)}
    </button>`;
  });
  chips.innerHTML = html;
}

function filtrarBibCat(catId) {
  BIB_FILTRO_CAT = catId;
  // Re-render con filtro aplicado
  const localesUser = localesUsuarioActual();
  const visibles = BIB_CONTENIDOS.filter(c => {
    if (isMaster() || isAdmin()) return true;
    if (!c.locales || c.locales.length === 0) return false;
    return c.locales.some(loc => localesUser.includes(loc));
  });
  renderBibChips(visibles);
  renderBibContenidos(visibles);
}

function renderBibContenidos(visibles) {
  const cont = document.getElementById('bibContenido');
  const filtrados = BIB_FILTRO_CAT === null
    ? visibles
    : visibles.filter(c => c.categoria_id === BIB_FILTRO_CAT);

  let html = '';

  // ===== BOTÓN DE GESTIÓN (solo Editor con permiso, Admin o Master) =====
  if (puedeAdminBib()) {
    html += `
      <button class="btn-gestion" onclick="openAdminBiblioteca()">
        <i class="ti ti-settings"></i> GESTIÓN DE BIBLIOTECA
      </button>`;
  }

  if (filtrados.length === 0) {
    html += `
      <div class="bib-empty">
        <i class="ti ti-books-off"></i>
        <div class="bib-empty-title">No hay contenido disponible</div>
        <div class="bib-empty-desc">${BIB_FILTRO_CAT === null
          ? 'Cuando se cargue material, aparecerá acá.'
          : 'No hay material en esta categoría para tus locales.'}</div>
      </div>`;
    cont.innerHTML = html;
    return;
  }

  html += '<div class="bib-grid">';
  filtrados.forEach(c => {
    const tipo = BIB_TIPOS.find(t => t.key === c.tipo) || BIB_TIPOS[0];
    const cat = BIB_CATEGORIAS.find(k => k.id === c.categoria_id);
    html += `
      <a class="bib-card" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer" onclick="registrarVistaBib(${c.id})">
        <div class="bib-card-top">
          <div class="bib-card-icon ${tipo.cls}"><i class="ti ${tipo.icon}"></i></div>
          <span class="bib-card-tipo">${tipo.label}</span>
        </div>
        <div class="bib-card-titulo">${esc(c.titulo)}</div>
        <div class="bib-card-cat">
          <i class="ti ${esc(cat ? cat.icono : 'ti-folder')}"></i>
          ${esc(cat ? cat.nombre : 'Sin categoría')}
        </div>
      </a>`;
  });
  html += '</div>';
  cont.innerHTML = html;
}

// Registro de vista de documento (fire-and-forget: nunca frena ni molesta al usuario)
window.registrarVistaBib = function(contId) {
  try {
    api('biblioteca_vistas', { method: 'POST', body: JSON.stringify({
      contenido_id: contId,
      user_id: (currentUser && currentUser.id) || null,
      local: (currentUser && currentUser.local) || null,
      visto_en: new Date().toISOString()
    }) }).catch(function(){});
  } catch (e) {}
};

// ============================================
// VISTA ADMIN: Administrar Biblioteca
// ============================================
async function openAdminBiblioteca() {
  if (!puedeAdminBib()) {
    toast('No tenés permiso', 'error');
    return;
  }
  showView('vAdminBiblioteca');

  // Tab de categorías solo visible para Admin/Master
  document.getElementById('bibTabCategorias').style.display =
    puedeAdminBibCat() ? 'inline-flex' : 'none';
  // Tab Academia siempre visible para Admin/Master
  document.getElementById('bibTabAcademia').style.display =
    (isMaster() || isAdmin()) ? 'inline-flex' : 'none';

  // Subtítulo según rol
  document.getElementById('adminBibSubtitle').textContent =
    puedeAdminBibCat() ? 'Gestión de contenidos y categorías' : 'Gestión de contenidos';

  // Mostrar tab contenidos por defecto
  switchBibTab('contenidos');

  // Cargar datos
  await recargarBibAdmin();
}

async function recargarBibAdmin() {
  try {
    const [cats, conts] = await Promise.all([
      api('biblioteca_categorias?activo=eq.true&order=orden.asc'),
      api('biblioteca_contenidos?order=creado_en.desc')
    ]);
    BIB_CATEGORIAS = cats || [];
    BIB_CONTENIDOS = conts || [];
  } catch (e) {
    toast('Error al cargar datos: ' + ((e && e.message) || e), 'error');
    return;
  }
  renderBibAdminLista();
  renderBibAdminCategorias();
}

function switchBibTab(tab) {
  const tabCont  = document.getElementById('bibTabContenidos');
  const tabCat   = document.getElementById('bibTabCategorias');
  const tabAcad  = document.getElementById('bibTabAcademia');
  const panCont  = document.getElementById('bibPanelContenidos');
  const panCat   = document.getElementById('bibPanelCategorias');
  const panAcad  = document.getElementById('bibPanelAcademia');

  // Reset all
  [tabCont, tabCat, tabAcad].forEach(t => t && t.classList.remove('active'));
  [panCont, panCat, panAcad].forEach(p => p && (p.style.display = 'none'));

  if (tab === 'contenidos') {
    tabCont.classList.add('active');
    panCont.style.display = 'block';
  } else if (tab === 'categorias') {
    tabCat.classList.add('active');
    panCat.style.display = 'block';
  } else if (tab === 'academia') {
    tabAcad && tabAcad.classList.add('active');
    panAcad.style.display = 'block';
    renderAdminPapersList();
  }
}

function renderBibAdminLista() {
  const cont = document.getElementById('bibAdminLista');
  if (BIB_CONTENIDOS.length === 0) {
    cont.innerHTML = `
      <div class="bib-empty">
        <i class="ti ti-files-off"></i>
        <div class="bib-empty-title">No hay contenidos cargados</div>
        <div class="bib-empty-desc">Tocá "Agregar contenido" para sumar el primero.</div>
      </div>`;
    return;
  }

  let html = '';
  BIB_CONTENIDOS.forEach(c => {
    const tipo = BIB_TIPOS.find(t => t.key === c.tipo) || BIB_TIPOS[0];
    const cat = BIB_CATEGORIAS.find(k => k.id === c.categoria_id);
    const locTxt = (!c.locales || c.locales.length === 0)
      ? 'Todos los locales'
      : (c.locales.length === getLocalesActivos().length
          ? 'Todos los locales'
          : c.locales.length + ' local' + (c.locales.length > 1 ? 'es' : ''));

    const inactivo = c.activo === false;
    const btnDelete = puedeAdminBibCat()
      ? `<button class="bib-btn-delete" onclick="borrarContenido(${c.id})" title="Borrar"><i class="ti ti-trash"></i></button>`
      : '';
    const btnActivar = (inactivo && puedeAdminBibCat())
      ? `<button class="bib-btn-activar" onclick="activarContenido(${c.id})" title="Activar"><i class="ti ti-eye"></i></button>`
      : '';
    const badgeInactivo = inactivo
      ? `<span class="bib-badge-inactivo">Inactivo</span>`
      : '';

    html += `
      <div class="bib-admin-item${inactivo ? ' bib-admin-item--inactivo' : ''}">
        <div class="bib-admin-item-icon ${tipo.cls}"><i class="ti ${tipo.icon}"></i></div>
        <div class="bib-admin-item-info">
          <div class="bib-admin-item-titulo">${esc(c.titulo)}${badgeInactivo}</div>
          <div class="bib-admin-item-meta">${esc(cat ? cat.nombre : 'Sin categoría')} · ${locTxt}</div>
        </div>
        <div class="bib-admin-item-actions">
          ${btnActivar}
          <button class="bib-btn-edit" onclick="openModalContenido(${c.id})" title="Editar"><i class="ti ti-edit"></i></button>
          ${btnDelete}
        </div>
      </div>`;
  });
  cont.innerHTML = html;
}

function renderBibAdminCategorias() {
  const cont = document.getElementById('bibAdminCategorias');
  if (BIB_CATEGORIAS.length === 0) {
    cont.innerHTML = `
      <div class="bib-empty">
        <i class="ti ti-folder-off"></i>
        <div class="bib-empty-title">No hay categorías</div>
        <div class="bib-empty-desc">Creá la primera categoría para empezar a organizar el contenido.</div>
      </div>`;
    return;
  }

  let html = '';
  BIB_CATEGORIAS.forEach(cat => {
    const count = BIB_CONTENIDOS.filter(c => c.categoria_id === cat.id).length;
    html += `
      <div class="bib-cat-item">
        <div class="bib-cat-icon-box"><i class="ti ${esc(cat.icono || 'ti-folder')}"></i></div>
        <div class="bib-cat-nombre">${esc(cat.nombre)}</div>
        <div class="bib-cat-count">${count} contenido${count !== 1 ? 's' : ''}</div>
        <div class="bib-admin-item-actions">
          <button class="bib-btn-edit" onclick="openModalCategoria(${cat.id})" title="Editar"><i class="ti ti-edit"></i></button>
          <button class="bib-btn-delete" onclick="borrarCategoria(${cat.id})" title="Borrar"><i class="ti ti-trash"></i></button>
        </div>
      </div>`;
  });
  cont.innerHTML = html;
}

// ============================================
// MODAL: AGREGAR / EDITAR CONTENIDO
// ============================================
function openModalContenido(contId) {
  BIB_EDITANDO_CONT = contId;
  const c = contId ? BIB_CONTENIDOS.find(x => x.id === contId) : null;

  document.getElementById('modalContenidoTitle').textContent = c ? 'Editar contenido' : 'Nuevo contenido';
  document.getElementById('contTitulo').value = c ? c.titulo : '';
  document.getElementById('contUrl').value = c ? c.url : '';

  // Categorías
  const selectCat = document.getElementById('contCategoria');
  selectCat.innerHTML = BIB_CATEGORIAS.map(cat =>
    `<option value="${cat.id}">${esc(cat.nombre)}</option>`
  ).join('');
  if (c) selectCat.value = c.categoria_id;
  else if (BIB_CATEGORIAS.length) selectCat.value = BIB_CATEGORIAS[0].id;

  // Tipo
  BIB_TIPO_SEL = c ? c.tipo : 'pdf';
  renderTipoGrid();
  actualizarHintUrl();

  // Locales
  BIB_LOCALES_SEL = c && c.locales ? c.locales.slice() : [];
  renderLocalesChips();

  document.getElementById('modalContenido').style.display = 'flex';
}

function closeModalContenido() {
  document.getElementById('modalContenido').style.display = 'none';
  BIB_EDITANDO_CONT = null;
}

function renderTipoGrid() {
  const cont = document.getElementById('contTipoGrid');
  cont.innerHTML = BIB_TIPOS.map(t => `
    <button class="tipo-btn ${BIB_TIPO_SEL === t.key ? 'active' : ''}" onclick="selectTipo('${t.key}')">
      <i class="ti ${t.icon}"></i>${t.label}
    </button>
  `).join('');
}

function selectTipo(key) {
  BIB_TIPO_SEL = key;
  renderTipoGrid();
  actualizarHintUrl();
}

function actualizarHintUrl() {
  const hint = document.getElementById('contUrlHint');
  const placeholders = {
    pdf:   'Ej: link de Google Drive, Dropbox o cualquier PDF online',
    doc:   'Ej: link de Google Docs, Word online o similar',
    video: 'Ej: link de YouTube o Vimeo',
    audio: 'Ej: link de Spotify, Apple Podcasts, etc.'
  };
  hint.textContent = placeholders[BIB_TIPO_SEL] || 'Pegá el link completo';
}

function renderLocalesChips() {
  const cont = document.getElementById('contLocales');
  cont.innerHTML = getLocalesActivos().map(loc => {
    const activo = BIB_LOCALES_SEL.includes(loc);
    return `<button class="loc-chip ${activo ? 'active' : ''}" onclick="toggleLocalChip('${loc}')">
      ${activo ? '<i class="ti ti-check"></i>' : ''}${esc(LOCAL_LABELS[loc] || loc)}
    </button>`;
  }).join('');
}

function toggleLocalChip(loc) {
  const idx = BIB_LOCALES_SEL.indexOf(loc);
  if (idx >= 0) BIB_LOCALES_SEL.splice(idx, 1);
  else BIB_LOCALES_SEL.push(loc);
  renderLocalesChips();
}

async function guardarContenido() {
  const titulo = document.getElementById('contTitulo').value.trim();
  const url = document.getElementById('contUrl').value.trim();
  const categoria_id = parseInt(document.getElementById('contCategoria').value, 10);

  if (!titulo) { toast('Falta el título', 'error'); return; }
  if (!url) { toast('Falta el link', 'error'); return; }
  if (!/^https?:\/\//i.test(url)) { toast('El link debe empezar con http:// o https://', 'error'); return; }
  if (!categoria_id) { toast('Elegí una categoría', 'error'); return; }
  if (BIB_LOCALES_SEL.length === 0) { toast('Elegí al menos un local', 'error'); return; }

  const btn = document.getElementById('btnGuardarContenido');
  btn.disabled = true;
  btn.textContent = 'Guardando...';

  // Si eligieron el local "TODOS" (transversal), guardar locales=null para que aparezca en todos
  const transversalSlugGuardar = (() => {
    const t = LOCALES_DB.find(x => /transversal/i.test(x.nombre || '') || /transversal/i.test(x.slug || ''));
    return t ? t.slug : null;
  })();
  const localesParaGuardar = (transversalSlugGuardar && BIB_LOCALES_SEL.includes(transversalSlugGuardar))
    ? []
    : BIB_LOCALES_SEL;

  const body = {
    titulo,
    categoria_id,
    tipo: BIB_TIPO_SEL,
    url,
    locales: localesParaGuardar,
    activo: true,
    actualizado_en: new Date().toISOString()
  };

  try {
    if (BIB_EDITANDO_CONT) {
      // UPDATE
      await api(`biblioteca_contenidos?id=eq.${BIB_EDITANDO_CONT}`, {
        method: 'PATCH',
        body: JSON.stringify(body)
      });
      toast('Contenido actualizado');
    } else {
      // INSERT
      body.creado_por = currentUser.id;
      await api('biblioteca_contenidos', {
        method: 'POST',
        body: JSON.stringify(body)
      });
      toast('Contenido agregado');
    }
    closeModalContenido();
    await recargarBibAdmin();
  } catch (e) {
    toast('Error al guardar: ' + ((e && e.message) || e), 'error');
  } finally {
    btn.disabled = false;
    btn.textContent = 'Guardar';
  }
}

async function activarContenido(id) {
  try {
    await api(`biblioteca_contenidos?id=eq.${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ activo: true })
    });
    toast('Contenido activado');
    await recargarBibAdmin();
  } catch (e) {
    toast('Error al activar: ' + ((e && e.message) || e), 'error');
  }
}
window.activarContenido = activarContenido;

async function borrarContenido(id) {
  const c = BIB_CONTENIDOS.find(x => x.id === id);
  if (!c) return;
  const ok = await showConfirm({
    title: '¿Borrar contenido?',
    msg: `Vas a eliminar "${c.titulo}".\n\nEsta acción no se puede deshacer.`,
    type: 'danger',
    danger: true,
    okLabel: 'Borrar',
    cancelLabel: 'Cancelar'
  });
  if (!ok) return;

  try {
    // Soft delete
    await api(`biblioteca_contenidos?id=eq.${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ activo: false, actualizado_en: new Date().toISOString() })
    });
    toast('Contenido borrado');
    await recargarBibAdmin();
  } catch (e) {
    toast('Error al borrar: ' + ((e && e.message) || e), 'error');
  }
}

// ============================================
// MODAL: AGREGAR / EDITAR CATEGORÍA
// ============================================
function openModalCategoria(catId) {
  if (!puedeAdminBibCat()) return;
  BIB_EDITANDO_CAT = catId;
  const c = catId ? BIB_CATEGORIAS.find(x => x.id === catId) : null;

  document.getElementById('modalCategoriaTitle').textContent = c ? 'Editar categoría' : 'Nueva categoría';
  document.getElementById('catNombre').value = c ? c.nombre : '';

  BIB_ICONO_SEL = c ? (c.icono || 'ti-folder') : 'ti-folder';
  renderIconPicker();

  document.getElementById('modalCategoria').style.display = 'flex';
}

function closeModalCategoria() {
  document.getElementById('modalCategoria').style.display = 'none';
  BIB_EDITANDO_CAT = null;
}

function renderIconPicker() {
  const cont = document.getElementById('catIconPicker');
  cont.innerHTML = BIB_ICONOS_CAT.map(ic => `
    <div class="icon-opt ${BIB_ICONO_SEL === ic ? 'active' : ''}" onclick="selectIcono('${ic}')">
      <i class="ti ${ic}"></i>
    </div>
  `).join('');
}

function selectIcono(ic) {
  BIB_ICONO_SEL = ic;
  renderIconPicker();
}

async function guardarCategoria() {
  const nombre = document.getElementById('catNombre').value.trim();
  if (!nombre) { toast('Falta el nombre', 'error'); return; }

  const btn = document.getElementById('btnGuardarCategoria');
  btn.disabled = true;
  btn.textContent = 'Guardando...';

  const body = { nombre, icono: BIB_ICONO_SEL };

  try {
    if (BIB_EDITANDO_CAT) {
      await api(`biblioteca_categorias?id=eq.${BIB_EDITANDO_CAT}`, {
        method: 'PATCH',
        body: JSON.stringify(body)
      });
      toast('Categoría actualizada');
    } else {
      // Orden = el siguiente al máximo actual
      const maxOrden = BIB_CATEGORIAS.reduce((m, c) => Math.max(m, c.orden || 0), 0);
      body.orden = maxOrden + 1;
      await api('biblioteca_categorias', {
        method: 'POST',
        body: JSON.stringify(body)
      });
      toast('Categoría creada');
    }
    closeModalCategoria();
    await recargarBibAdmin();
  } catch (e) {
    toast('Error al guardar: ' + ((e && e.message) || e), 'error');
  } finally {
    btn.disabled = false;
    btn.textContent = 'Guardar';
  }
}

async function borrarCategoria(id) {
  const cat = BIB_CATEGORIAS.find(c => c.id === id);
  if (!cat) return;

  const contCount = BIB_CONTENIDOS.filter(c => c.categoria_id === id).length;
  if (contCount > 0) {
    await showAlert({
      title: 'No se puede borrar',
      msg: `La categoría "${cat.nombre}" tiene ${contCount} contenido(s) asignado(s).\n\nMové o borrá esos contenidos primero.`,
      type: 'warning',
      okLabel: 'Entendido'
    });
    return;
  }

  const ok = await showConfirm({
    title: '¿Borrar categoría?',
    msg: `Vas a eliminar la categoría "${cat.nombre}".\n\nEsta acción no se puede deshacer.`,
    type: 'danger',
    danger: true,
    okLabel: 'Borrar',
    cancelLabel: 'Cancelar'
  });
  if (!ok) return;

  try {
    await api(`biblioteca_categorias?id=eq.${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ activo: false })
    });
    toast('Categoría borrada');
    await recargarBibAdmin();
  } catch (e) {
    toast('Error al borrar: ' + ((e && e.message) || e), 'error');
  }
}

// Exponer funciones globalmente (para onclick desde HTML)
window.openMiBiblioteca = openMiBiblioteca;
window.openAdminBiblioteca = openAdminBiblioteca;
window.filtrarBibCat = filtrarBibCat;
window.switchBibTab = switchBibTab;
window.openModalContenido = openModalContenido;
window.closeModalContenido = closeModalContenido;
window.selectTipo = selectTipo;
window.toggleLocalChip = toggleLocalChip;
window.guardarContenido = guardarContenido;
window.borrarContenido = borrarContenido;
window.openModalCategoria = openModalCategoria;
window.closeModalCategoria = closeModalCategoria;
window.selectIcono = selectIcono;
window.guardarCategoria = guardarCategoria;
window.borrarCategoria = borrarCategoria;

// ============================================
// ADMIN: GESTIÓN DE LOCALES
// ============================================

let LOCAL_EDITANDO = null;   // slug del local que se está editando
let LOCAL_ACTIVO_SEL = true; // estado seleccionado en el modal

async function openAdminLocales() {
  if (!isMaster()) {
    toast('Solo Master puede gestionar locales', 'error');
    showDashboard();
    return;
  }
  showView('vAdminLocales');
  await recargarLocalesAdmin();
}

async function recargarLocalesAdmin() {
  // Refrescar caché en memoria
  await cargarLocalesDesdeBase();
  renderLocalesAdmin();
}

function renderLocalesAdmin() {
  const cont = document.getElementById('localesAdminLista');
  const count = document.getElementById('localesAdminCount');

  const activos = LOCALES_DB.filter(l => l.activo).length;
  count.textContent = `${activos} activo${activos !== 1 ? 's' : ''} de ${LOCALES_DB.length}`;

  if (LOCALES_DB.length === 0) {
    cont.innerHTML = `<div class="bib-empty">
      <i class="ti ti-building-skyscraper"></i>
      <div class="bib-empty-title">No hay locales cargados</div>
      <div class="bib-empty-desc">Algo raro pasó con la base. Avisá al equipo técnico.</div>
    </div>`;
    return;
  }

  let html = '';
  LOCALES_DB.forEach(l => {
    const cls = 'local-admin-item' + (l.activo ? '' : ' inactivo');
    const badgeCls = l.activo ? 'activo' : 'inactivo';
    const badgeTxt = l.activo ? 'Activo' : 'Oculto';
    const icon = l.activo ? 'ti-building-store' : 'ti-building-store';
    html += `
      <div class="${cls}">
        <div class="local-admin-item-icon"><i class="ti ${icon}"></i></div>
        <div class="local-admin-item-info">
          <div class="local-admin-item-nombre">
            ${esc(l.nombre)}
            <span class="local-badge ${badgeCls}">${badgeTxt}</span>
          </div>
          <div class="local-admin-item-slug">${esc(l.slug)}</div>
        </div>
        <div class="bib-admin-item-actions">
          <button class="bib-btn-edit" onclick="openModalLocal('${esc(l.slug).replace(/'/g, "\\'")}')" title="Editar">
            <i class="ti ti-edit"></i>
          </button>
        </div>
      </div>`;
  });
  cont.innerHTML = html;
}

function openModalLocal(slug) {
  const l = LOCALES_DB.find(x => x.slug === slug);
  if (!l) { toast('Local no encontrado', 'error'); return; }

  LOCAL_EDITANDO = slug;
  LOCAL_ACTIVO_SEL = l.activo;

  document.getElementById('localSlug').value = l.slug;
  document.getElementById('localNombre').value = l.nombre;
  actualizarToggleLocal();
  document.getElementById('modalLocal').style.display = 'flex';
}

function closeModalLocal() {
  document.getElementById('modalLocal').style.display = 'none';
  LOCAL_EDITANDO = null;
}

function setLocalActivo(val) {
  LOCAL_ACTIVO_SEL = val;
  actualizarToggleLocal();
}

function actualizarToggleLocal() {
  const btnAct = document.getElementById('localToggleActivo');
  const btnIna = document.getElementById('localToggleInactivo');
  const hint = document.getElementById('localEstadoHint');

  btnAct.classList.toggle('active', LOCAL_ACTIVO_SEL);
  btnIna.classList.toggle('active-off', !LOCAL_ACTIVO_SEL);

  hint.textContent = LOCAL_ACTIVO_SEL
    ? 'Cuando está activo, aparece en toda la app.'
    : 'Oculto: no aparece en ningún selector de la app.';
}

async function guardarLocal() {
  if (!LOCAL_EDITANDO) return;
  const nombre = document.getElementById('localNombre').value.trim();
  if (!nombre) { toast('Falta el nombre', 'error'); return; }

  const btn = document.getElementById('btnGuardarLocal');
  btn.disabled = true;
  btn.textContent = 'Guardando...';

  try {
    await api(`locales?slug=eq.${encodeURIComponent(LOCAL_EDITANDO)}`, {
      method: 'PATCH',
      body: JSON.stringify({
        nombre,
        activo: LOCAL_ACTIVO_SEL,
        actualizado_en: new Date().toISOString()
      })
    });
    toast('Local actualizado');
    closeModalLocal();
    await recargarLocalesAdmin();
  } catch (e) {
    toast('Error al guardar: ' + ((e && e.message) || e), 'error');
  } finally {
    btn.disabled = false;
    btn.textContent = 'Guardar';
  }
}

// Exponer funciones globalmente
window.openAdminLocales = openAdminLocales;
window.openModalLocal = openModalLocal;
window.closeModalLocal = closeModalLocal;
window.setLocalActivo = setLocalActivo;
window.guardarLocal = guardarLocal;

// ============================================
// ADMIN: INSUMOS (catálogo de ingredientes)
// ============================================

let INSUMOS_DB = [];          // cache completo de insumos cargados
let INSUMOS_FILTRO_TEXTO = '';
let INSUMOS_FILTRO_SUBFAMILIA = '';
let INSUMOS_FILTRO_PROVEEDOR = '';
let INSUMOS_FILTRO_ESTADO = '';
let INSUMOS_PAGE = 0;
const INSUMOS_PAGE_SIZE = 30;
let INSUMO_EDITANDO = null;   // null = nuevo, o id del insumo
let INSUMOS_SUBFAMILIAS_CACHE = []; // subfamilias únicas del catálogo
let INSUMOS_PROVEEDORES_CACHE = []; // proveedores únicos del catálogo
let INSUMOS_BUSCAR_TIMEOUT = null;

// ¿Quién puede gestionar insumos?
function puedeGestionarInsumos() {
  return isMaster() || isAdmin() || (currentUser && currentUser.editor_insumos === true);
}
function puedeEditarInsumos() {
  return isMaster() || isAdmin();
}

// Volver desde Insumos: Admin/Master -> panel Administración; editor de Compras -> inicio
window.volverDeInsumos = function() {
  if (isMaster() || isAdmin()) openAdministracion();
  else showDashboard();
};

async function openAdminInsumos() {
  if (!puedeGestionarInsumos()) {
    toast('Solo Master/Admin puede gestionar insumos', 'error');
    showDashboard();
    return;
  }

  showView('vAdminInsumos');

  const _nb = document.getElementById('insumoNuevoBtn');
  if (_nb) _nb.style.display = puedeEditarInsumos() ? '' : 'none';
  const _gb = document.getElementById('insumoGearBtn');
  if (_gb) _gb.style.display = puedeEditarInsumos() ? '' : 'none';
  const _xb = document.getElementById('insumoExportBtn');
  if (_xb) _xb.style.display = puedeEditarInsumos() ? '' : 'none';

  // Reset filtros si es primera vez
  document.getElementById('insumoBuscar').value = INSUMOS_FILTRO_TEXTO;
  document.getElementById('insumoEstado').value = INSUMOS_FILTRO_ESTADO;

  document.getElementById('insumosLista').innerHTML = '<div class="loading">Cargando insumos...</div>';
  document.getElementById('insumosCount').textContent = 'Cargando...';

  await cargarInsumos();
  await cargarSubfamiliasUnicas();
  renderInsumosLista();
}

// Carga TODOS los insumos activos (con paginación local después)
async function cargarInsumos() {
  try {
    // En lugar de traer 7295, traemos los activos (1015)
    // Si llega a ser lento, podemos hacer paginación server-side
    const data = await api('ingredientes?activo=eq.true&order=nombre.asc');
    INSUMOS_DB = data || [];
  } catch (e) {
    console.error('Error cargando insumos:', e);
    document.getElementById('insumosLista').innerHTML =
      '<div class="loading" style="color:var(--c-error)">Error al cargar insumos</div>';
    INSUMOS_DB = [];
  }
}

async function cargarOpcionesUnicas() {
  // Subfamilias únicas
  const subsUnicas = [...new Set(INSUMOS_DB.map(i => i.subfamilia).filter(Boolean))].sort();
  INSUMOS_SUBFAMILIAS_CACHE = subsUnicas;

  // Proveedores únicos
  const provsUnicos = [...new Set(INSUMOS_DB.map(i => i.proveedor).filter(Boolean))].sort();
  INSUMOS_PROVEEDORES_CACHE = provsUnicos;

  // Llenar datalist del filtro de subfamilia
  const dataListFiltro = document.getElementById('insumoSubfamiliaList');
  if (dataListFiltro) {
    dataListFiltro.innerHTML = subsUnicas.map(s => `<option value="${esc(s)}">`).join('');
  }

  // Llenar datalist del filtro de proveedor
  const dataListProvFiltro = document.getElementById('insumoProveedorList');
  if (dataListProvFiltro) {
    dataListProvFiltro.innerHTML = provsUnicos.map(p => `<option value="${esc(p)}">`).join('');
  }
}

// Mantener nombre viejo por compatibilidad
async function cargarSubfamiliasUnicas() {
  return cargarOpcionesUnicas();
}

function actualizarDatalistsInsumos() {
  const norm = s => (s || '').toString().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const subF = norm(INSUMOS_FILTRO_SUBFAMILIA);
  const provF = norm(INSUMOS_FILTRO_PROVEEDOR);
  // Proveedores que tienen insumos en la subfamilia elegida
  const provs = [...new Set(INSUMOS_DB
    .filter(i => !subF || norm(i.subfamilia).includes(subF))
    .map(i => i.proveedor).filter(Boolean))].sort();
  // Subfamilias que tiene el proveedor elegido
  const subs = [...new Set(INSUMOS_DB
    .filter(i => !provF || norm(i.proveedor).includes(provF))
    .map(i => i.subfamilia).filter(Boolean))].sort();
  const dlProv = document.getElementById('insumoProveedorList');
  if (dlProv) dlProv.innerHTML = provs.map(p => `<option value="${esc(p)}">`).join('');
  const dlSub = document.getElementById('insumoSubfamiliaList');
  if (dlSub) dlSub.innerHTML = subs.map(s => `<option value="${esc(s)}">`).join('');
}

function insumosFiltrados() {
  const txt = INSUMOS_FILTRO_TEXTO.toLowerCase().trim();
  // Normalizamos para tolerancia a tildes y mayúsculas
  const norm = s => (s || '').toString().toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const txtN = norm(txt);

  return INSUMOS_DB.filter(i => {
    // Filtro estado
    if (INSUMOS_FILTRO_ESTADO === 'validado' && !i.validado) return false;
    if (INSUMOS_FILTRO_ESTADO === 'pendiente' && i.validado) return false;
    // Filtro subfamilia (búsqueda parcial, tolerante a tildes)
    if (INSUMOS_FILTRO_SUBFAMILIA) {
      const filtroN = norm(INSUMOS_FILTRO_SUBFAMILIA);
      const subN = norm(i.subfamilia);
      if (!subN.includes(filtroN)) return false;
    }
    // Filtro proveedor (búsqueda parcial, tolerante a tildes)
    if (INSUMOS_FILTRO_PROVEEDOR) {
      const filtroN = norm(INSUMOS_FILTRO_PROVEEDOR);
      const provN = norm(i.proveedor);
      if (!provN.includes(filtroN)) return false;
    }
    // Filtro texto (en nombre o proveedor)
    if (txtN) {
      const enNombre = norm(i.nombre).includes(txtN);
      const enProveedor = norm(i.proveedor).includes(txtN);
      if (!enNombre && !enProveedor) return false;
    }
    return true;
  });
}

// Exportar Insumos a Excel (3 hojas, respeta los filtros activos)
window.exportarInsumosExcel = function() {
  const items = insumosFiltrados();
  if (!items.length) {
    toast('No hay insumos para exportar con esos filtros', 'error');
    return;
  }

  // Hoja 1: Insumos
  const filasInsumos = items.map(i => ({
    'Nombre': i.nombre || '',
    'Formato': i.formato || '',
    'Unidad': i.unidad || '',
    'Cantidad por envase': parseFloat(i.cantidad_por_presentacion || 0),
    'Costo envase': parseFloat(i.costo || 0),
    'Costo por unidad': Math.round(costoUnitarioInsumo(i) * 100) / 100,
    'Proveedor': i.proveedor || '',
    'Subfamilia': i.subfamilia || '',
    'Código HiOPOS': i.codigo_hiopos || '',
    'Estado': i.validado ? 'Validado' : 'Pendiente',
    'Actualizado': i.actualizado_en ? String(i.actualizado_en).substring(0, 10) : ''
  }));

  // Hoja 2: Subfamilias (conteo dentro de lo filtrado)
  const subMap = {};
  items.forEach(i => {
    const s = i.subfamilia || '(sin subfamilia)';
    subMap[s] = (subMap[s] || 0) + 1;
  });
  const filasSub = Object.keys(subMap).sort((a, b) => a.localeCompare(b, 'es'))
    .map(s => ({ 'Subfamilia': s, 'Cantidad de insumos': subMap[s] }));

  // Hoja 3: Proveedores (conteo dentro de lo filtrado)
  const provMap = {};
  items.forEach(i => {
    const p = i.proveedor || '(sin proveedor)';
    provMap[p] = (provMap[p] || 0) + 1;
  });
  const filasProv = Object.keys(provMap).sort((a, b) => a.localeCompare(b, 'es'))
    .map(p => ({ 'Proveedor': p, 'Cantidad de insumos': provMap[p] }));

  exportarAExcel('Insumos_AZUCA_' + hoyStr() + '.xlsx', [
    { nombre: 'Insumos', filas: filasInsumos },
    { nombre: 'Subfamilias', filas: filasSub },
    { nombre: 'Proveedores', filas: filasProv }
  ]);
  toast('\u2713 Excel generado (' + items.length + ' insumos)', 'success');
};

function renderInsumosLista() {
  const cont = document.getElementById('insumosLista');
  const countEl = document.getElementById('insumosCount');
  const filtrados = insumosFiltrados();

  const textoCount = filtrados.length === INSUMOS_DB.length
    ? `${INSUMOS_DB.length} insumos`
    : `${filtrados.length} de ${INSUMOS_DB.length} insumos`;
  countEl.textContent = textoCount;
  const inlineEl = document.getElementById('insumosCountInline');
  if (inlineEl) inlineEl.textContent = textoCount;

  if (filtrados.length === 0) {
    cont.innerHTML = `
      <div class="bib-empty">
        <i class="ti ti-package-off"></i>
        <div class="bib-empty-title">No hay insumos para mostrar</div>
        <div class="bib-empty-desc">Ajustá los filtros o agregá un insumo nuevo.</div>
      </div>`;
    document.getElementById('insumosPager').innerHTML = '';
    return;
  }

  // Paginar localmente
  const totalPages = Math.ceil(filtrados.length / INSUMOS_PAGE_SIZE);
  if (INSUMOS_PAGE >= totalPages) INSUMOS_PAGE = 0;
  const desde = INSUMOS_PAGE * INSUMOS_PAGE_SIZE;
  const hasta = desde + INSUMOS_PAGE_SIZE;
  const pageItems = filtrados.slice(desde, hasta);

  let html = '';
  pageItems.forEach(i => {
    const cls = 'insumo-card ' + (i.validado ? 'validado' : 'pendiente');
    const badgeCls = i.validado ? 'validado' : 'pendiente';
    const badgeTxt = i.validado ? '✓ Validado' : '⏳ Pendiente';

    const costoBase = costoUnitarioInsumo(i);
    const costoEnvase = parseFloat(i.costo || 0);
    const cantidad = parseFloat(i.cantidad_por_presentacion || 0);
    const unidad = i.unidad || '';

    html += `
      <div class="${cls}">
        <div class="insumo-icon"><i class="ti ti-package"></i></div>
        <div class="insumo-info">
          <div class="insumo-top">
            <div class="insumo-nombre">${esc(i.nombre)}</div>
            <span class="insumo-badge ${badgeCls}">${badgeTxt}</span>
          </div>
          <div class="insumo-meta">
            ${i.formato ? `<strong>${esc(i.formato)}</strong>` : '<em style="color:#888780">(sin formato)</em>'}
            ${i.proveedor ? ` · ${esc(i.proveedor)}` : ''}
          </div>
          <div class="insumo-precio">
            ${costoEnvase > 0 ? `<span>Envase: <span class="insumo-precio-monto">$${formatNumber(costoEnvase)}</span></span>` : ''}
            ${cantidad > 0 ? `<span>${formatNumber(cantidad)} ${esc(unidad)}</span>` : ''}
            ${costoBase > 0 ? `<span>· <span class="insumo-precio-monto">$${formatNumber(costoBase)}/${esc(unidad)}</span></span>` : ''}
          </div>
          ${i.subfamilia ? `<div class="insumo-meta" style="margin-top:6px"><i class="ti ti-tag" style="font-size:11px;vertical-align:-1px"></i> ${esc(i.subfamilia)}</div>` : ''}
        </div>
        ${puedeEditarInsumos() ? `<div class="insumo-actions">
          <button class="bib-btn-edit" onclick="openModalInsumo(${i.id})" title="Editar">
            <i class="ti ti-edit"></i>
          </button>
          <button class="bib-btn-delete" onclick="borrarInsumo(${i.id})" title="Borrar">
            <i class="ti ti-trash"></i>
          </button>
        </div>` : ''}
      </div>`;
  });
  cont.innerHTML = html;

  renderPagerInsumos(filtrados.length, totalPages);
}

function renderPagerInsumos(total, totalPages) {
  const pag = document.getElementById('insumosPager');
  if (totalPages <= 1) { pag.innerHTML = ''; return; }

  let html = '';
  // Botón anterior
  html += `<button class="pager-btn" onclick="irPaginaInsumo(${INSUMOS_PAGE - 1})" ${INSUMOS_PAGE === 0 ? 'disabled' : ''}><i class="ti ti-chevron-left"></i></button>`;

  // Info "Página X de Y"
  html += `<span class="pager-info">Página ${INSUMOS_PAGE + 1} de ${totalPages}</span>`;

  // Botón siguiente
  html += `<button class="pager-btn" onclick="irPaginaInsumo(${INSUMOS_PAGE + 1})" ${INSUMOS_PAGE === totalPages - 1 ? 'disabled' : ''}><i class="ti ti-chevron-right"></i></button>`;

  pag.innerHTML = html;
}

function irPaginaInsumo(p) {
  INSUMOS_PAGE = p;
  renderInsumosLista();
  // Scroll al top
  document.getElementById('vAdminInsumos').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Calcula costo por unidad base
function costoUnitarioInsumo(ins) {
  const costo = parseFloat(ins.costo || 0);
  const cant = parseFloat(ins.cantidad_por_presentacion || 0);
  if (!costo || !cant) return 0;
  return costo / cant;
}

// Buscador con debounce
function onBuscarInsumo() {
  if (INSUMOS_BUSCAR_TIMEOUT) clearTimeout(INSUMOS_BUSCAR_TIMEOUT);
  INSUMOS_BUSCAR_TIMEOUT = setTimeout(() => {
    INSUMOS_FILTRO_TEXTO = document.getElementById('insumoBuscar').value;
    INSUMOS_PAGE = 0;
    renderInsumosLista();
  }, 250);
}

function onFiltroInsumo() {
  if (INSUMOS_BUSCAR_TIMEOUT) clearTimeout(INSUMOS_BUSCAR_TIMEOUT);
  INSUMOS_BUSCAR_TIMEOUT = setTimeout(() => {
    INSUMOS_FILTRO_SUBFAMILIA = document.getElementById('insumoSubfamilia').value;
    INSUMOS_FILTRO_PROVEEDOR  = document.getElementById('insumoProveedor').value;
    INSUMOS_FILTRO_ESTADO     = document.getElementById('insumoEstado').value;
    actualizarDatalistsInsumos();
    INSUMOS_PAGE = 0;
    renderInsumosLista();
  }, 200);
}

// Limpiar todos los filtros y volver a ver todos los insumos
window.limpiarFiltrosInsumos = function() {
  INSUMOS_FILTRO_TEXTO = '';
  INSUMOS_FILTRO_SUBFAMILIA = '';
  INSUMOS_FILTRO_PROVEEDOR = '';
  INSUMOS_FILTRO_ESTADO = '';
  ['insumoBuscar', 'insumoSubfamilia', 'insumoProveedor', 'insumoEstado'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  actualizarDatalistsInsumos();
  INSUMOS_PAGE = 0;
  renderInsumosLista();
};

// ============================================
// MODAL: CREAR / EDITAR INSUMO
// ============================================
function openModalInsumo(id) {
  if (!puedeEditarInsumos()) { toast('Solo Master/Admin puede editar insumos', 'error'); return; }
  INSUMO_EDITANDO = id;
  const ins = id ? INSUMOS_DB.find(x => x.id === id) : null;

  document.getElementById('modalInsumoTitle').textContent = ins ? 'Editar insumo' : 'Nuevo insumo';

  document.getElementById('insNombre').value = ins ? (ins.nombre || '') : '';
  document.getElementById('insFormato').value = ins ? (ins.formato || '') : '';
  document.getElementById('insUnidad').value = ins ? (ins.unidad || 'kg') : 'kg';
  document.getElementById('insCantidad').value = ins ? (ins.cantidad_por_presentacion || '') : '1';
  setMoneyVal('insCosto', ins ? ins.costo : '');
  document.getElementById('insProveedor').value = ins ? (ins.proveedor || '') : '';
  document.getElementById('insCodigo').value = ins ? (ins.codigo_hiopos || '') : '';

  // Subfamilias en el datalist
  const dataList = document.getElementById('insSubfamiliaList');
  dataList.innerHTML = INSUMOS_SUBFAMILIAS_CACHE
    .map(s => `<option value="${esc(s)}">`)
    .join('');
  document.getElementById('insSubfamilia').value = ins && ins.subfamilia ? ins.subfamilia : '';

  // Subcuenta (plan de cuentas) — obligatoria; se enlaza al Maestro
  insCargarSubcuentas('');
  if (ins) {
    (async function(){
      try {
        const r = await api('ingredientes?id=eq.' + ins.id + '&select=maestro_articulo_id') || [];
        const mId = r[0] && r[0].maestro_articulo_id;
        if (mId) {
          const mr = await api('maestro_articulos?id=eq.' + mId + '&select=subcuenta_id') || [];
          const sc = mr[0] && mr[0].subcuenta_id;
          const sel = document.getElementById('insSubcuenta');
          if (sc && sel) sel.value = String(sc);
        }
      } catch (e) { /* preselección best-effort */ }
    })();
  }

  // Proveedores en el datalist
  const dataListProv = document.getElementById('insProveedorList');
  if (dataListProv) {
    dataListProv.innerHTML = INSUMOS_PROVEEDORES_CACHE
      .map(p => `<option value="${esc(p)}">`)
      .join('');
  }

  // Calcular costo unidad inicial
  actualizarCostoUnidad();

  // Si está validado, el botón "Validar" muestra "Re-validar"
  const btnVal = document.getElementById('btnInsumoValidar');
  if (ins && ins.validado) {
    btnVal.innerHTML = '✓ Guardar como validado';
  } else {
    btnVal.innerHTML = '✓ Validar';
  }

  // Listeners para recalcular costo en vivo
  document.getElementById('insCosto').oninput = actualizarCostoUnidad;
  document.getElementById('insCantidad').oninput = actualizarCostoUnidad;

  document.getElementById('modalInsumo').style.display = 'flex';
}

function closeModalInsumo() {
  document.getElementById('modalInsumo').style.display = 'none';
  INSUMO_EDITANDO = null;
}

function actualizarCostoUnidad() {
  const costo = parseMiles(document.getElementById('insCosto').value) || 0;
  const cant = parseFloat(document.getElementById('insCantidad').value) || 0;
  const unidad = document.getElementById('insUnidad').value || '';
  const box = document.getElementById('insCostoUnidad');
  if (costo > 0 && cant > 0) {
    box.value = `$${formatNumber(costo / cant)} / ${unidad}`;
  } else {
    box.value = '';
  }
}

// Llena el selector de Subcuenta del formulario de Insumos desde el plan de cuentas vigente.
async function insCargarSubcuentas(selectedId, selId) {
  const sel = document.getElementById(selId || 'insSubcuenta'); if (!sel) return;
  if (!PLAN_CUENTAS || !PLAN_CUENTAS.length) { try { PLAN_CUENTAS = await api('plan_cuentas?order=grupo,orden,nombre') || []; } catch (e) {} }
  const plan = PLAN_CUENTAS || [];
  const cmap = {}; plan.filter(function(c){ return !c.parent_id; }).forEach(function(c){ cmap[c.id] = c; });
  const subs = plan.filter(function(c){ return c.parent_id && c.vigente !== false; });
  subs.sort(function(a, b){ const ca = cmap[a.parent_id], cb = cmap[b.parent_id]; return ((ca && ca.nombre) || '').localeCompare((cb && cb.nombre) || '') || (a.nombre || '').localeCompare(b.nombre || ''); });
  let html = '<option value="">— Elegí la subcuenta —</option>';
  subs.forEach(function(s){ const c = cmap[s.parent_id]; const lbl = (c ? c.nombre + ' / ' : '') + s.nombre; html += '<option value="' + s.id + '"' + (String(selectedId) === String(s.id) ? ' selected' : '') + '>' + esc(lbl) + '</option>'; });
  sel.innerHTML = html;
}
// Busca el artículo del Maestro por nombre; si no existe, lo crea con su subcuenta y CUA. Devuelve su id.
async function insVincularMaestro(nombre, unidad, costoUnit, proveedor, subId) {
  const nom = (nombre || '').trim();
  let found = null;
  try { const r = await api('maestro_articulos?nombre=ilike.' + encodeURIComponent(nom) + '&select=id,subcuenta_id&limit=1') || []; found = r[0]; } catch (e) {}
  if (found) {
    if (!found.subcuenta_id && subId) { try { await api('maestro_articulos?id=eq.' + found.id, { method: 'PATCH', body: JSON.stringify({ subcuenta_id: parseInt(subId, 10) }) }); } catch (e) {} }
    return found.id;
  }
  if (!MAESTRO_PREFIX || !Object.keys(MAESTRO_PREFIX).length) { try { if (!PLAN_CUENTAS || !PLAN_CUENTAS.length) PLAN_CUENTAS = await api('plan_cuentas?order=grupo,orden,nombre') || []; maConstruirPrefijos(); } catch (e) {} }
  const payload = { nombre: nom, unidad_base: unidad || null, cant_por_envase: 1, costo_envase: costoUnit || null, costo_unidad_base: costoUnit || null, proveedor: proveedor || null, subcuenta_id: parseInt(subId, 10), activo: true, creado_por: currentUser ? currentUser.id : null, creado_en: new Date().toISOString(), actualizado_en: new Date().toISOString() };
  const prefijo = MAESTRO_PREFIX[subId];
  if (prefijo) { try { payload.cua = await maProximoCua(prefijo); } catch (e) {} }
  const r = await api('maestro_articulos', { method: 'POST', body: JSON.stringify(payload) });
  const nuevo = Array.isArray(r) ? r[0] : r;
  return nuevo && nuevo.id;
}
async function guardarInsumo(validar) {
  if (!puedeEditarInsumos()) { toast('Solo Master/Admin puede editar insumos', 'error'); return; }
  const nombre = document.getElementById('insNombre').value.trim();
  const formato = document.getElementById('insFormato').value.trim();
  const unidad = document.getElementById('insUnidad').value;
  const cantidad = parseFloat(document.getElementById('insCantidad').value);
  const costo = parseMiles(document.getElementById('insCosto').value);
  const proveedor = document.getElementById('insProveedor').value.trim();
  const codigo = document.getElementById('insCodigo').value.trim();
  const subfamilia = document.getElementById('insSubfamilia').value;
  const subId = (document.getElementById('insSubcuenta') || {}).value || '';

  if (!nombre) { toast('Falta el nombre', 'error'); return; }
  if (!unidad) { toast('Falta la unidad base', 'error'); return; }
  if (isNaN(cantidad) || cantidad <= 0) { toast('Cantidad por envase inválida', 'error'); return; }
  if (isNaN(costo) || costo < 0) { toast('Costo inválido', 'error'); return; }
  if (!subId) { toast('Elegí la subcuenta: es obligatoria para reflejar el insumo en el EERR', 'error'); return; }

  const btnVal = document.getElementById('btnInsumoValidar');
  const btnSin = document.getElementById('btnInsumoSinValidar');
  btnVal.disabled = true;
  btnSin.disabled = true;

  const body = {
    nombre,
    formato: formato || null,
    unidad,
    cantidad_por_presentacion: cantidad,
    costo,
    proveedor: proveedor || null,
    codigo_hiopos: codigo || null,
    subfamilia: subfamilia || null,
    familia: 'INSUMOS',
    activo: true,
    validado: validar,
    actualizado_en: new Date().toISOString()
  };
  if (validar) {
    body.validado_por = currentUser.id;
    body.validado_en = new Date().toISOString();
  }

  try {
    // El Maestro manda: enlazamos (o creamos) el artículo del Maestro con su subcuenta.
    const costoUnit = (cantidad > 0) ? Math.round((costo / cantidad) * 100) / 100 : costo;
    try {
      const maestroId = await insVincularMaestro(nombre, unidad, costoUnit, proveedor, subId);
      if (maestroId) body.maestro_articulo_id = maestroId;
    } catch (e) { console.warn('No se pudo vincular al Maestro:', e); }
    if (INSUMO_EDITANDO) {
      await api(`ingredientes?id=eq.${INSUMO_EDITANDO}`, {
        method: 'PATCH',
        body: JSON.stringify(body)
      });
      toast(validar ? '✓ Validado — disponible para cocina' : 'Guardado sin validar');
    } else {
      // Insumo nuevo
      await api('ingredientes', {
        method: 'POST',
        body: JSON.stringify(body)
      });
      toast(validar ? '✓ Insumo creado y validado' : 'Insumo creado sin validar');
    }
    closeModalInsumo();
    // Recargar lista
    await cargarInsumos();
    await cargarSubfamiliasUnicas();
    renderInsumosLista();
  } catch (e) {
    toast('Error al guardar: ' + ((e && e.message) || e), 'error');
    console.error(e);
  } finally {
    btnVal.disabled = false;
    btnSin.disabled = false;
  }
}

async function borrarInsumo(id) {
  if (!puedeEditarInsumos()) { toast('Solo Master/Admin puede editar insumos', 'error'); return; }
  const ins = INSUMOS_DB.find(x => x.id === id);
  if (!ins) return;

  // Antes de borrar, chequear si está siendo usado en alguna receta
  try {
    const usos = await api(`receta_componentes?ingrediente_id=eq.${id}&select=receta_id&limit=1`);
    if (usos && usos.length > 0) {
      await showAlert({
        title: 'No se puede borrar',
        msg: `El insumo "${ins.nombre}" está siendo usado en al menos una receta. Primero quitalo de las recetas que lo usan.`,
        type: 'warning',
        okLabel: 'Entendido'
      });
      return;
    }
  } catch (e) {
    console.warn('No se pudo verificar uso del insumo:', e);
  }

  const ok = await showConfirm({
    title: '¿Borrar insumo?',
    msg: `Vas a eliminar "${ins.nombre}".\n\nNo se puede deshacer.`,
    type: 'danger',
    danger: true,
    okLabel: 'Borrar',
    cancelLabel: 'Cancelar'
  });
  if (!ok) return;

  try {
    // Soft delete del insumo (catálogo)
    await api(`ingredientes?id=eq.${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ activo: false, actualizado_en: new Date().toISOString() })
    });
    // También desactivar el artículo del Maestro enlazado, si ningún otro insumo activo lo usa, para que desaparezca del Stock/inventario.
    if (ins.maestro_articulo_id) {
      try {
        const otros = await api(`ingredientes?maestro_articulo_id=eq.${ins.maestro_articulo_id}&activo=eq.true&id=neq.${id}&select=id&limit=1`);
        if (!otros || !otros.length) await api(`maestro_articulos?id=eq.${ins.maestro_articulo_id}`, { method: 'PATCH', body: JSON.stringify({ activo: false, actualizado_en: new Date().toISOString() }) });
      } catch (e) {}
    }
    toast('Insumo borrado');
    await cargarInsumos();
    renderInsumosLista();
  } catch (e) {
    toast('Error al borrar: ' + ((e && e.message) || e), 'error');
  }
}

// ============================================
// GESTIÓN DE SUBFAMILIAS
// ============================================

let SUBFAM_RENOMBRANDO = null; // subfamilia original que se está renombrando

function openGestionSubfamilias() {
  if (!puedeGestionarInsumos()) return;
  renderSubfamilias();
  document.getElementById('modalSubfamilias').style.display = 'flex';
}

function closeGestionSubfamilias() {
  document.getElementById('modalSubfamilias').style.display = 'none';
}

function renderSubfamilias() {
  const cont = document.getElementById('subfamiliasLista');

  // Calcular cantidad de insumos por subfamilia
  const counts = {};
  INSUMOS_DB.forEach(i => {
    const s = i.subfamilia || '(sin subfamilia)';
    counts[s] = (counts[s] || 0) + 1;
  });
  const subs = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);

  if (subs.length === 0) {
    cont.innerHTML = '<div class="bib-empty"><i class="ti ti-tags-off"></i><div class="bib-empty-title">No hay subfamilias</div></div>';
    return;
  }

  let html = '';
  subs.forEach(s => {
    const esSinSubfam = (s === '(sin subfamilia)');
    const safeName = esc(s).replace(/'/g, "\\'");
    const accionRenombrar = esSinSubfam ? '' : `
      <button class="bib-btn-edit" onclick="openRenombrarSubfam('${safeName}')" title="Renombrar o fusionar">
        <i class="ti ti-edit"></i>
      </button>`;
    const accionBorrar = esSinSubfam ? '' : `
      <button class="bib-btn-delete" onclick="borrarSubfamilia('${safeName}')" title="Borrar (insumos quedan sin subfamilia)">
        <i class="ti ti-trash"></i>
      </button>`;

    html += `
      <div class="subfam-row">
        <div class="subfam-icon-box"><i class="ti ti-tag"></i></div>
        <div class="subfam-info">
          <div class="subfam-nombre">${esc(s)}</div>
          <div class="subfam-count">${counts[s]} insumo${counts[s] !== 1 ? 's' : ''}</div>
        </div>
        <div class="subfam-actions">
          ${accionRenombrar}
          ${accionBorrar}
        </div>
      </div>`;
  });
  cont.innerHTML = html;
}

function openRenombrarSubfam(nombreOriginal) {
  SUBFAM_RENOMBRANDO = nombreOriginal;

  const count = INSUMOS_DB.filter(i => i.subfamilia === nombreOriginal).length;

  document.getElementById('subfamOriginal').value = nombreOriginal;
  document.getElementById('subfamNuevo').value = nombreOriginal;
  document.getElementById('subfamCount').textContent =
    `Se actualizarán ${count} insumo${count !== 1 ? 's' : ''}.`;

  // Listener para detectar si se va a fusionar
  const hint = document.getElementById('subfamHint');
  const updateHint = () => {
    const nuevo = document.getElementById('subfamNuevo').value.trim();
    if (!nuevo || nuevo === nombreOriginal) {
      hint.textContent = 'Si el nuevo nombre ya existe, las subfamilias se fusionan.';
      hint.style.color = '';
    } else if (INSUMOS_SUBFAMILIAS_CACHE.includes(nuevo)) {
      hint.textContent = `⚠ "${nuevo}" ya existe. Se fusionarán las dos.`;
      hint.style.color = '#EF9F27';
    } else {
      hint.textContent = `Se renombra "${nombreOriginal}" → "${nuevo}".`;
      hint.style.color = '#5DCAA5';
    }
  };
  document.getElementById('subfamNuevo').oninput = updateHint;
  updateHint();

  document.getElementById('modalRenombrarSubfam').style.display = 'flex';
}

function closeRenombrarSubfam() {
  document.getElementById('modalRenombrarSubfam').style.display = 'none';
  SUBFAM_RENOMBRANDO = null;
}

async function guardarRenombrarSubfam() {
  if (!SUBFAM_RENOMBRANDO) return;
  const nuevo = document.getElementById('subfamNuevo').value.trim();

  if (!nuevo) { toast('Falta el nombre nuevo', 'error'); return; }
  if (nuevo === SUBFAM_RENOMBRANDO) { toast('El nombre no cambió', 'warning'); return; }

  const yaExiste = INSUMOS_SUBFAMILIAS_CACHE.includes(nuevo);
  const accion = yaExiste ? 'fusionar' : 'renombrar';
  const count = INSUMOS_DB.filter(i => i.subfamilia === SUBFAM_RENOMBRANDO).length;

  const ok = await showConfirm({
    title: yaExiste ? `¿Fusionar subfamilias?` : `¿Renombrar subfamilia?`,
    msg: yaExiste
      ? `Vas a fusionar "${SUBFAM_RENOMBRANDO}" con "${nuevo}".\n\n${count} insumo(s) pasarán a "${nuevo}".`
      : `Vas a renombrar "${SUBFAM_RENOMBRANDO}" a "${nuevo}".\n\nAfecta a ${count} insumo(s).`,
    type: yaExiste ? 'warning' : 'info',
    okLabel: yaExiste ? 'Fusionar' : 'Renombrar',
    cancelLabel: 'Cancelar'
  });
  if (!ok) return;

  const btn = document.getElementById('btnRenombrarSubfam');
  btn.disabled = true;
  btn.textContent = 'Aplicando...';

  try {
    // UPDATE masivo en ingredientes
    await api(`ingredientes?subfamilia=eq.${encodeURIComponent(SUBFAM_RENOMBRANDO)}`, {
      method: 'PATCH',
      body: JSON.stringify({
        subfamilia: nuevo,
        actualizado_en: new Date().toISOString()
      })
    });

    toast(yaExiste ? `Subfamilias fusionadas (${count} insumos)` : `Renombrada (${count} insumos)`);
    closeRenombrarSubfam();

    // Recargar y refrescar UI
    await cargarInsumos();
    await cargarSubfamiliasUnicas();
    renderInsumosLista();
    renderSubfamilias();
  } catch (e) {
    toast('Error al actualizar: ' + ((e && e.message) || e), 'error');
    console.error(e);
  } finally {
    btn.disabled = false;
    btn.textContent = 'Aplicar';
  }
}

async function borrarSubfamilia(nombre) {
  const count = INSUMOS_DB.filter(i => i.subfamilia === nombre).length;

  const ok = await showConfirm({
    title: '¿Borrar subfamilia?',
    msg: `Vas a borrar la subfamilia "${nombre}".\n\nLos ${count} insumo(s) asociados quedarán sin subfamilia (no se borran).`,
    type: 'warning',
    danger: true,
    okLabel: 'Borrar',
    cancelLabel: 'Cancelar'
  });
  if (!ok) return;

  try {
    await api(`ingredientes?subfamilia=eq.${encodeURIComponent(nombre)}`, {
      method: 'PATCH',
      body: JSON.stringify({
        subfamilia: null,
        actualizado_en: new Date().toISOString()
      })
    });

    toast(`Subfamilia eliminada (${count} insumos sin subfamilia)`);

    await cargarInsumos();
    await cargarSubfamiliasUnicas();
    renderInsumosLista();
    renderSubfamilias();
  } catch (e) {
    toast('Error al borrar: ' + ((e && e.message) || e), 'error');
  }
}

// ============================================
// MENÚ DE GESTIÓN (subfamilias / proveedores)
// ============================================

function openMenuGestion() {
  if (!puedeGestionarInsumos()) return;
  document.getElementById('modalMenuGestion').style.display = 'flex';
}

function closeMenuGestion() {
  document.getElementById('modalMenuGestion').style.display = 'none';
}

// ============================================
// GESTIÓN DE PROVEEDORES
// ============================================

let PROV_RENOMBRANDO = null;

function openGestionProveedores() {
  if (!puedeGestionarInsumos()) return;
  renderProveedores();
  document.getElementById('modalProveedores').style.display = 'flex';
}

function closeGestionProveedores() {
  document.getElementById('modalProveedores').style.display = 'none';
}

function renderProveedores() {
  const cont = document.getElementById('proveedoresLista');

  const counts = {};
  INSUMOS_DB.forEach(i => {
    const p = i.proveedor || '(sin proveedor)';
    counts[p] = (counts[p] || 0) + 1;
  });
  const provs = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);

  if (provs.length === 0) {
    cont.innerHTML = '<div class="bib-empty"><i class="ti ti-truck-off"></i><div class="bib-empty-title">No hay proveedores</div></div>';
    return;
  }

  let html = '';
  provs.forEach(p => {
    const esSinProv = (p === '(sin proveedor)');
    const safeName = esc(p).replace(/'/g, "\\'");
    const accionRenombrar = esSinProv ? '' : `
      <button class="bib-btn-edit" onclick="openRenombrarProv('${safeName}')" title="Renombrar o fusionar">
        <i class="ti ti-edit"></i>
      </button>`;
    const accionBorrar = esSinProv ? '' : `
      <button class="bib-btn-delete" onclick="borrarProveedor('${safeName}')" title="Borrar (insumos quedan sin proveedor)">
        <i class="ti ti-trash"></i>
      </button>`;

    html += `
      <div class="subfam-row">
        <div class="subfam-icon-box" style="background:rgba(239,159,39,0.15);color:#EF9F27;">
          <i class="ti ti-truck"></i>
        </div>
        <div class="subfam-info">
          <div class="subfam-nombre">${esc(p)}</div>
          <div class="subfam-count">${counts[p]} insumo${counts[p] !== 1 ? 's' : ''}</div>
        </div>
        <div class="subfam-actions">
          ${accionRenombrar}
          ${accionBorrar}
        </div>
      </div>`;
  });
  cont.innerHTML = html;
}

function openRenombrarProv(nombreOriginal) {
  PROV_RENOMBRANDO = nombreOriginal;

  const count = INSUMOS_DB.filter(i => i.proveedor === nombreOriginal).length;

  document.getElementById('provOriginal').value = nombreOriginal;
  document.getElementById('provNuevo').value = nombreOriginal;
  document.getElementById('provCount').textContent =
    `Se actualizarán ${count} insumo${count !== 1 ? 's' : ''}.`;

  const hint = document.getElementById('provHint');
  const updateHint = () => {
    const nuevo = document.getElementById('provNuevo').value.trim();
    if (!nuevo || nuevo === nombreOriginal) {
      hint.textContent = 'Si el nuevo nombre ya existe, los proveedores se fusionan.';
      hint.style.color = '';
    } else if (INSUMOS_PROVEEDORES_CACHE.includes(nuevo)) {
      hint.textContent = `⚠ "${nuevo}" ya existe. Se fusionarán los dos.`;
      hint.style.color = '#EF9F27';
    } else {
      hint.textContent = `Se renombra "${nombreOriginal}" → "${nuevo}".`;
      hint.style.color = '#5DCAA5';
    }
  };
  document.getElementById('provNuevo').oninput = updateHint;
  updateHint();

  document.getElementById('modalRenombrarProv').style.display = 'flex';
}

function closeRenombrarProv() {
  document.getElementById('modalRenombrarProv').style.display = 'none';
  PROV_RENOMBRANDO = null;
}

async function guardarRenombrarProv() {
  if (!PROV_RENOMBRANDO) return;
  const nuevo = document.getElementById('provNuevo').value.trim();

  if (!nuevo) { toast('Falta el nombre nuevo', 'error'); return; }
  if (nuevo === PROV_RENOMBRANDO) { toast('El nombre no cambió', 'warning'); return; }

  const yaExiste = INSUMOS_PROVEEDORES_CACHE.includes(nuevo);
  const count = INSUMOS_DB.filter(i => i.proveedor === PROV_RENOMBRANDO).length;

  const ok = await showConfirm({
    title: yaExiste ? `¿Fusionar proveedores?` : `¿Renombrar proveedor?`,
    msg: yaExiste
      ? `Vas a fusionar "${PROV_RENOMBRANDO}" con "${nuevo}".\n\n${count} insumo(s) pasarán a "${nuevo}".`
      : `Vas a renombrar "${PROV_RENOMBRANDO}" a "${nuevo}".\n\nAfecta a ${count} insumo(s).`,
    type: yaExiste ? 'warning' : 'info',
    okLabel: yaExiste ? 'Fusionar' : 'Renombrar',
    cancelLabel: 'Cancelar'
  });
  if (!ok) return;

  const btn = document.getElementById('btnRenombrarProv');
  btn.disabled = true;
  btn.textContent = 'Aplicando...';

  try {
    await api(`ingredientes?proveedor=eq.${encodeURIComponent(PROV_RENOMBRANDO)}`, {
      method: 'PATCH',
      body: JSON.stringify({
        proveedor: nuevo,
        actualizado_en: new Date().toISOString()
      })
    });

    toast(yaExiste ? `Proveedores fusionados (${count} insumos)` : `Renombrado (${count} insumos)`);
    closeRenombrarProv();

    await cargarInsumos();
    await cargarOpcionesUnicas();
    renderInsumosLista();
    renderProveedores();
  } catch (e) {
    toast('Error al actualizar: ' + ((e && e.message) || e), 'error');
    console.error(e);
  } finally {
    btn.disabled = false;
    btn.textContent = 'Aplicar';
  }
}

async function borrarProveedor(nombre) {
  const count = INSUMOS_DB.filter(i => i.proveedor === nombre).length;

  const ok = await showConfirm({
    title: '¿Borrar proveedor?',
    msg: `Vas a borrar el proveedor "${nombre}".\n\nLos ${count} insumo(s) asociados quedarán sin proveedor (no se borran).`,
    type: 'warning',
    danger: true,
    okLabel: 'Borrar',
    cancelLabel: 'Cancelar'
  });
  if (!ok) return;

  try {
    await api(`ingredientes?proveedor=eq.${encodeURIComponent(nombre)}`, {
      method: 'PATCH',
      body: JSON.stringify({
        proveedor: null,
        actualizado_en: new Date().toISOString()
      })
    });

    toast(`Proveedor eliminado (${count} insumos sin proveedor)`);

    await cargarInsumos();
    await cargarOpcionesUnicas();
    renderInsumosLista();
    renderProveedores();
  } catch (e) {
    toast('Error al borrar: ' + ((e && e.message) || e), 'error');
  }
}

// Exponer al window
window.openAdminInsumos = openAdminInsumos;
window.openModalInsumo = openModalInsumo;
window.closeModalInsumo = closeModalInsumo;
window.guardarInsumo = guardarInsumo;
window.borrarInsumo = borrarInsumo;
window.onBuscarInsumo = onBuscarInsumo;
window.onFiltroInsumo = onFiltroInsumo;
window.irPaginaInsumo = irPaginaInsumo;
window.openGestionSubfamilias = openGestionSubfamilias;
window.closeGestionSubfamilias = closeGestionSubfamilias;
window.openRenombrarSubfam = openRenombrarSubfam;
window.closeRenombrarSubfam = closeRenombrarSubfam;
window.guardarRenombrarSubfam = guardarRenombrarSubfam;
window.borrarSubfamilia = borrarSubfamilia;
window.openMenuGestion = openMenuGestion;
window.closeMenuGestion = closeMenuGestion;
window.openGestionProveedores = openGestionProveedores;
window.closeGestionProveedores = closeGestionProveedores;
window.openRenombrarProv = openRenombrarProv;
window.closeRenombrarProv = closeRenombrarProv;
window.guardarRenombrarProv = guardarRenombrarProv;
window.borrarProveedor = borrarProveedor;


// ============================================
// GESTIÓN DE ROSTERS (Admin / Master / editor_rosters)
// ============================================
function puedeGestionarRosters() {
  return isMaster() || isAdmin() || (currentUser && currentUser.editor_rosters === true);
}
function rostLocalesPermitidos() {
  const activos = getLocalesActivos();
  if (isMaster() || isAdmin()) return activos;
  const mios = (currentUser && currentUser.locales_asignados) || [];
  return activos.filter(l => mios.indexOf(l) !== -1);
}
function rostNombreEmp(e) {
  const pila = e.nombre_p || e.nombre || '';
  const ap = e.apellido || '';
  if (ap && pila) return ap + ', ' + pila;
  return (ap || pila || 'Sin nombre');
}

let ROST_LOCAL = null, ROST_LUNES = null, ROST_SEMANA = null;
let ROST_EMPLEADOS = [], ROST_TURNOS = {}, ROST_EMP_EDIT = null, ROST_PLANTILLAS = [];
let ROST_SECTOR_FILTRO = '', ROST_ALL_EMP = [], ROST_EMP_ASIG = {};

async function openGestionRosters() {
  if (!puedeGestionarRosters()) return;
  showView('vGestionRosters');
  const locs = rostLocalesPermitidos();
  const sel = document.getElementById('rostLocal');
  sel.innerHTML = locs.map(l => '<option value="' + esc(l) + '">' + esc(LOCAL_LABELS[l] || l) + '</option>').join('');
  if (!locs.length) {
    document.getElementById('rostWeekLabel').textContent = '—';
    document.getElementById('rostLista').innerHTML = '<div class="empty-list">No tenés locales asignados para gestionar rosters.</div>';
    return;
  }
  let def = locs[0];
  if (currentEmpleado && currentEmpleado.local && locs.indexOf(currentEmpleado.local) !== -1) def = currentEmpleado.local;
  sel.value = def;
  ROST_LOCAL = def;
  ROST_LUNES = addDays(getLunes(hoyStr()), 7);  // por defecto la semana siguiente (la que hay que editar)
  await cargarPlantillasRoster();
  await cargarEmpleadosRoster();
  await cargarRosterSemana();
}
window.onChangeLocalRoster = function() {
  ROST_LOCAL = document.getElementById('rostLocal').value;
  cargarRosterSemana();
};
window.cambiarSemanaRoster = function(n) {
  ROST_LUNES = addDays(ROST_LUNES, n * 7);
  cargarRosterSemana();
};

async function cargarPlantillasRoster() {
  try {
    ROST_PLANTILLAS = await api('turnos_estandar?activo=eq.true&select=*&order=nombre') || [];
  } catch (e) {
    ROST_PLANTILLAS = [];
    console.warn('No se pudieron cargar plantillas:', e);
  }
}

async function cargarEmpleadosRoster() {
  try {
    ROST_ALL_EMP = await api('empleados?activo=eq.true&select=*') || [];
    const users = await api('roster_usuarios?empleado_id=not.is.null&select=empleado_id,locales_asignados') || [];
    ROST_EMP_ASIG = {};
    users.forEach(u => { if (u.empleado_id != null) ROST_EMP_ASIG[u.empleado_id] = u.locales_asignados || []; });
  } catch (e) { console.warn('No se pudieron cargar empleados:', e); ROST_ALL_EMP = ROST_ALL_EMP || []; }
}
function poblarSectorRoster() {
  const sel = document.getElementById('rostSector');
  if (!sel) return;
  const sectores = Array.from(new Set(ROST_EMPLEADOS.map(e => e.sector).filter(Boolean))).sort((a, b) => a.localeCompare(b, 'es'));
  const prev = ROST_SECTOR_FILTRO;
  sel.innerHTML = '<option value="">Todos los sectores</option>' + sectores.map(s => '<option value="' + esc(s) + '">' + esc(s) + '</option>').join('');
  if (sectores.indexOf(prev) !== -1) sel.value = prev; else { sel.value = ''; ROST_SECTOR_FILTRO = ''; }
}
window.onChangeSectorRoster = function() {
  ROST_SECTOR_FILTRO = document.getElementById('rostSector').value;
  renderRosterLista();
};

async function cargarRosterSemana() {
  const lista = document.getElementById('rostLista');
  document.getElementById('rostWeekLabel').textContent = fmtSemana(ROST_LUNES);
  lista.innerHTML = '<div class="loading">Cargando...</div>';
  try {
    const sem = await api('roster_semanas?local=eq.' + encodeURIComponent(ROST_LOCAL) + '&fecha_lunes=eq.' + ROST_LUNES + '&select=*');
    ROST_SEMANA = (sem && sem.length) ? sem[0] : null;
    document.getElementById('rostNota').value = ROST_SEMANA ? (ROST_SEMANA.comentario_general || '') : '';

    ROST_EMPLEADOS = (ROST_ALL_EMP || []).filter(e =>
      e.local === ROST_LOCAL ||
      (e.es_multilocal && (ROST_EMP_ASIG[e.id] || []).indexOf(ROST_LOCAL) !== -1)
    );
    ROST_EMPLEADOS.sort((a, b) => rostNombreEmp(a).localeCompare(rostNombreEmp(b), 'es'));
    poblarSectorRoster();

    ROST_TURNOS = {};
    if (ROST_SEMANA) {
      const tts = await api('roster_turnos?semana_id=eq.' + ROST_SEMANA.id + '&select=*') || [];
      tts.forEach(t => {
        if (!ROST_TURNOS[t.empleado_id]) ROST_TURNOS[t.empleado_id] = {};
        ROST_TURNOS[t.empleado_id][t.dia] = t;
      });
    }
    renderRosterLista();
  } catch (e) {
    lista.innerHTML = '<div class="loading" style="color:var(--c-error)">Error al cargar la semana</div>';
    console.error(e);
  }
}

function renderRosterLista() {
  const lista = document.getElementById('rostLista');
  let emps = ROST_EMPLEADOS;
  if (ROST_SECTOR_FILTRO) emps = emps.filter(e => e.sector === ROST_SECTOR_FILTRO);
  if (!emps.length) {
    lista.innerHTML = '<div class="empty-list">No hay empleados ' + (ROST_SECTOR_FILTRO ? 'de ese sector ' : '') + 'en este local.</div>';
    return;
  }
  const dias = diasDeSemana(ROST_LUNES);
  const cortos = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'];
  lista.innerHTML = emps.map(e => {
    const chips = dias.map((d, i) => {
      const t = (ROST_TURNOS[e.id] || {})[d];
      let txt = '—', cls = 'rost-chip';
      if (t) {
        if (t.es_off) { txt = 'OFF'; cls += ' off'; }
        else if (t.es_flex) { txt = t.hora_entrada ? 'F ' + t.hora_entrada.slice(0, 5) : 'FLEX'; cls += ' flex'; }
        else if (t.hora_entrada) { txt = t.hora_entrada.slice(0, 5); cls += ' on'; }
        else { txt = 'Trabaja'; cls += ' on'; }
      }
      return '<div class="rost-chip-wrap"><span class="rost-dia-lbl">' + cortos[i] + ' ' + Number(d.slice(8, 10)) + '</span><span class="' + cls + '">' + esc(txt) + '</span></div>';
    }).join('');
    return '<div class="rost-emp" onclick="abrirEditarTurnosEmp(' + e.id + ')">' +
      '<div class="rost-emp-top"><span class="rost-emp-nom">' + esc(rostNombreEmp(e)) + '</span><i class="ti ti-chevron-right"></i></div>' +
      '<div class="rost-chips">' + chips + '</div></div>';
  }).join('');
}

window.abrirEditarTurnosEmp = function(empId) {
  const e = ROST_EMPLEADOS.find(x => x.id === empId);
  if (!e) return;
  ROST_EMP_EDIT = empId;
  document.getElementById('rostEmpNombre').textContent = rostNombreEmp(e);
  document.getElementById('rostEmpSemana').textContent = (LOCAL_LABELS[ROST_LOCAL] || ROST_LOCAL) + ' · ' + fmtSemana(ROST_LUNES);
  document.getElementById('rostError').textContent = '';

  const dias = diasDeSemana(ROST_LUNES);
  const empT = ROST_TURNOS[empId] || {};
  const estados = [['trabaja', 'Trabaja'], ['off', 'OFF'], ['flex', 'FLEX'], ['', '—']];
  document.getElementById('rostDias').innerHTML = dias.map((d, i) => {
    const t = empT[d];
    let est = '';
    if (t) { if (t.es_off) est = 'off'; else if (t.es_flex) est = 'flex'; else est = 'trabaja'; }
    const hora = t && t.hora_entrada ? t.hora_entrada.slice(0, 5) : '';
    const coment = t && t.comentario ? t.comentario : '';
    const btns = estados.map(p => '<button type="button" class="rost-est' + (est === p[0] ? ' activo' : '') + '" data-est="' + p[0] + '">' + p[1] + '</button>').join('');
    const showHora = (est === 'trabaja' || est === 'flex');
    return '<div class="rost-dia" data-dia="' + d + '" data-est="' + est + '">' +
      '<div class="rost-dia-head"><strong>' + DIAS_LARGO[i] + '</strong> <span>' + fmtFechaCorta(d) + '</span></div>' +
      '<div class="rost-estados">' + btns + '</div>' +
      '<div class="rost-dia-extra">' +
        '<input type="time" class="rost-hora" value="' + hora + '"' + (showHora ? '' : ' style="display:none;"') + '>' +
        '<input type="text" class="rost-coment" placeholder="Nota solo para esta persona (opcional)" value="' + esc(coment) + '">' +
      '</div></div>';
  }).join('');

  document.querySelectorAll('#rostDias .rost-dia').forEach(block => {
    block.querySelectorAll('.rost-est').forEach(btn => {
      btn.addEventListener('click', () => {
        block.querySelectorAll('.rost-est').forEach(b => b.classList.remove('activo'));
        btn.classList.add('activo');
        const est = btn.dataset.est;
        block.dataset.est = est;
        block.querySelector('.rost-hora').style.display = (est === 'trabaja' || est === 'flex') ? '' : 'none';
      });
    });
  });

  // Plantillas disponibles para este local (o 'TODOS')
  const dispo = ROST_PLANTILLAS.filter(p => p.local === ROST_LOCAL || p.local === 'TODOS');
  const selP = document.getElementById('rostPlantilla');
  selP.innerHTML = '<option value="">Aplicar una plantilla\u2026</option>' +
    dispo.map(p => '<option value="' + p.id + '">' + esc(p.nombre) +
      ' (' + esc(p.local === 'TODOS' ? 'Todos' : (LOCAL_LABELS[p.local] || p.local)) + ')</option>').join('');
  document.getElementById('rostPlantillaRow').style.display = dispo.length ? 'flex' : 'none';

  document.getElementById('modalEditarTurnos').classList.add('show');
};
window.closeEditarTurnosModal = function() {
  document.getElementById('modalEditarTurnos').classList.remove('show');
};

window.aplicarPlantilla = function() {
  const id = parseInt(document.getElementById('rostPlantilla').value, 10);
  if (!id) return;
  const tpl = ROST_PLANTILLAS.find(p => p.id === id);
  if (!tpl) return;
  const dayKeys = ['lun', 'mar', 'mie', 'jue', 'vie', 'sab', 'dom'];
  const blocks = document.querySelectorAll('#rostDias .rost-dia');
  blocks.forEach((block, i) => {
    const hora = tpl[dayKeys[i]];
    const flex = !!tpl[dayKeys[i] + '_flex'];
    let est = null;
    if (flex) est = 'flex';
    else if (hora && String(hora).trim()) est = 'trabaja';
    if (!est) return; // día vacío en la plantilla → no se toca
    block.querySelectorAll('.rost-est').forEach(b => b.classList.toggle('activo', b.dataset.est === est));
    block.dataset.est = est;
    const horaEl = block.querySelector('.rost-hora');
    horaEl.style.display = '';
    horaEl.value = hora ? String(hora).slice(0, 5) : '';
  });
  toast('Plantilla aplicada — revisá y guardá', 'success');
};

async function asegurarSemanaRoster() {
  if (ROST_SEMANA) return ROST_SEMANA;
  const ins = await api('roster_semanas', {
    method: 'POST',
    body: JSON.stringify({ local: ROST_LOCAL, fecha_lunes: ROST_LUNES, creado_por: currentUser ? currentUser.id : null })
  });
  ROST_SEMANA = Array.isArray(ins) ? ins[0] : ins;
  return ROST_SEMANA;
}

async function chequearConflictoMultilocal(empId, dias) {
  try {
    if (!dias || !dias.length) return;
    const turnos = await api('roster_turnos?empleado_id=eq.' + empId +
      '&dia=in.(' + dias.join(',') + ')&es_off=eq.false&select=dia,hora_entrada,semana_id') || [];
    if (!turnos.length) return;
    const semIds = Array.from(new Set(turnos.map(t => t.semana_id).filter(Boolean)));
    if (!semIds.length) return;
    const sems = await api('roster_semanas?id=in.(' + semIds.join(',') + ')&select=id,local') || [];
    const locOf = {}; sems.forEach(s => { locOf[s.id] = s.local; });
    const conf = turnos.filter(t => locOf[t.semana_id] && locOf[t.semana_id] !== ROST_LOCAL);
    if (!conf.length) return;
    conf.sort((a, b) => String(a.dia).localeCompare(String(b.dia)));
    const lineas = conf.map(t => {
      const loc = LOCAL_LABELS[locOf[t.semana_id]] || locOf[t.semana_id];
      const h = t.hora_entrada ? (' a las ' + String(t.hora_entrada).slice(0, 5)) : '';
      return '\u2022 ' + fmtFechaCorta(t.dia) + ': ' + loc + h;
    }).join('\n');
    await showAlert({
      title: '\u26a0\ufe0f Ya tiene turno en otro local',
      msg: 'Esta persona, adem\u00e1s de ac\u00e1, ya tiene turno asignado en:\n\n' + lineas + '\n\nSi entra en dos locales el mismo d\u00eda en horarios distintos est\u00e1 bien; solo revis\u00e1 que no se superpongan.',
      type: 'warning'
    });
  } catch (e) { console.warn('conflicto multilocal:', e); }
}
window.guardarTurnosEmp = async function() {
  const err = document.getElementById('rostError');
  err.textContent = '';
  const empId = ROST_EMP_EDIT;
  if (!empId) return;
  const btn = document.getElementById('rostGuardarBtn');
  btn.disabled = true; const txt = btn.textContent; btn.textContent = 'Guardando...';
  try {
    const semana = await asegurarSemanaRoster();
    const empT = ROST_TURNOS[empId] || {};
    const blocks = document.querySelectorAll('#rostDias .rost-dia');
    const aInsertar = [];
    const diasTrabaja = [];
    for (const block of blocks) {
      const dia = block.dataset.dia;
      const est = block.dataset.est || '';
      const hora = block.querySelector('.rost-hora').value || null;
      const coment = block.querySelector('.rost-coment').value.trim() || null;
      const existente = empT[dia];

      if (!est) {
        if (existente) {
          await api('roster_turnos?id=eq.' + existente.id, { method: 'DELETE' });
          delete empT[dia];
        }
        continue;
      }
      const payload = {
        semana_id: semana.id,
        empleado_id: empId,
        dia: dia,
        hora_entrada: (est === 'off') ? null : hora,
        es_off: est === 'off',
        es_flex: est === 'flex',
        comentario: coment
      };
      if (est !== 'off') diasTrabaja.push(dia);
      if (existente) {
        const upd = await api('roster_turnos?id=eq.' + existente.id, { method: 'PATCH', body: JSON.stringify(payload) });
        empT[dia] = (Array.isArray(upd) && upd.length) ? upd[0] : Object.assign({}, existente, payload);
      } else {
        aInsertar.push(payload);
      }
    }
    if (aInsertar.length) {
      const inserted = await api('roster_turnos', { method: 'POST', body: JSON.stringify(aInsertar) });
      (Array.isArray(inserted) ? inserted : [inserted]).forEach(t => { if (t && t.dia) empT[t.dia] = t; });
    }
    ROST_TURNOS[empId] = empT;
    await chequearConflictoMultilocal(empId, diasTrabaja);
    closeEditarTurnosModal();
    renderRosterLista();
    toast('\u2713 Turnos guardados', 'success');
  } catch (e) {
    err.textContent = 'No se pudo guardar: ' + (e.message || e);
  } finally {
    btn.disabled = false; btn.textContent = txt;
  }
};

window.guardarNotaSemana = async function() {
  try {
    const nota = document.getElementById('rostNota').value.trim() || null;
    const semana = await asegurarSemanaRoster();
    await api('roster_semanas?id=eq.' + semana.id, { method: 'PATCH', body: JSON.stringify({ comentario_general: nota }) });
    ROST_SEMANA.comentario_general = nota;
    toast('\u2713 Nota guardada', 'success');
  } catch (e) {
    toast('No se pudo guardar la nota: ' + ((e && e.message) || e), 'error');
  }
};



// ============================================
// ADMIN: PLANTILLAS DE ROSTERS (turnos_estandar)
// ============================================
let PLANTILLAS_CACHE = [], PLANTILLA_EDIT_ID = null;
const PL_DIAS = ['lun', 'mar', 'mie', 'jue', 'vie', 'sab', 'dom'];

async function openPlantillasRosters() {
  if (!isMaster() && !isAdmin()) { showDashboard(); return; }
  showView('vPlantillasRosters');
  await recargarPlantillas();
}
async function recargarPlantillas() {
  const cont = document.getElementById('plantillasLista');
  cont.innerHTML = '<div class="loading">Cargando...</div>';
  try {
    PLANTILLAS_CACHE = await api('turnos_estandar?select=*&order=local,nombre') || [];
    renderPlantillasLista();
  } catch (e) {
    cont.innerHTML = '<div class="loading" style="color:var(--c-error)">Error al cargar las plantillas</div>';
    console.error(e);
  }
}
function renderPlantillasLista() {
  const cont = document.getElementById('plantillasLista');
  const count = document.getElementById('plantillasCount');
  const activas = PLANTILLAS_CACHE.filter(p => p.activo).length;
  count.textContent = activas + ' activa' + (activas !== 1 ? 's' : '') + ' de ' + PLANTILLAS_CACHE.length;
  if (!PLANTILLAS_CACHE.length) {
    cont.innerHTML = '<div class="empty-list">Todav\u00eda no hay plantillas. Cre\u00e1 la primera con el bot\u00f3n de arriba.</div>';
    return;
  }
  const cortos = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'S\u00e1', 'Do'];
  cont.innerHTML = PLANTILLAS_CACHE.map(p => {
    const chips = PL_DIAS.map((k, i) => {
      const hora = p[k]; const flex = !!p[k + '_flex'];
      let txt = '\u2014', cls = 'rost-chip';
      if (flex) { txt = hora ? 'F ' + String(hora).slice(0, 5) : 'FLEX'; cls += ' flex'; }
      else if (hora) { txt = String(hora).slice(0, 5); cls += ' on'; }
      return '<div class="rost-chip-wrap"><span class="rost-dia-lbl">' + cortos[i] + '</span><span class="' + cls + '">' + esc(txt) + '</span></div>';
    }).join('');
    const localTxt = p.local === 'TODOS' ? 'Todos' : (LOCAL_LABELS[p.local] || p.local);
    const inact = p.activo ? '' : ' <span style="color:var(--c-muted);font-weight:400;font-size:11px;">(inactiva)</span>';
    return '<div class="rost-emp' + (p.activo ? '' : ' inactive') + '" onclick="abrirEditarPlantilla(' + p.id + ')">' +
      '<div class="rost-emp-top"><span class="rost-emp-nom">' + esc(p.nombre) + inact + '</span>' +
      '<span style="font-size:11px;color:var(--c-muted);">' + esc(localTxt) + '</span></div>' +
      '<div class="rost-chips">' + chips + '</div></div>';
  }).join('');
}

function llenarLocalSelectPlantilla(sel) {
  const todos = getLocalesActivos().slice();
  if (sel && sel !== 'TODOS' && todos.indexOf(sel) === -1) todos.unshift(sel);
  const opts = ['<option value="TODOS"' + (sel === 'TODOS' || !sel ? ' selected' : '') + '>Todos los locales</option>']
    .concat(todos.map(l => '<option value="' + esc(l) + '"' + (l === sel ? ' selected' : '') + '>' + esc(LOCAL_LABELS[l] || l) + '</option>'));
  document.getElementById('plLocal').innerHTML = opts.join('');
}
function renderPlantillaDias(p) {
  const estados = [['trabaja', 'Trabaja'], ['flex', 'FLEX'], ['', '\u2014']];
  document.getElementById('plDias').innerHTML = PL_DIAS.map((k, i) => {
    let est = '', hora = '';
    if (p) {
      const flex = !!p[k + '_flex']; const h = p[k];
      if (flex) est = 'flex'; else if (h) est = 'trabaja';
      hora = h ? String(h).slice(0, 5) : '';
    }
    const btns = estados.map(e => '<button type="button" class="rost-est' + (est === e[0] ? ' activo' : '') + '" data-est="' + e[0] + '">' + e[1] + '</button>').join('');
    const showHora = (est === 'trabaja' || est === 'flex');
    return '<div class="rost-dia" data-key="' + k + '" data-est="' + est + '">' +
      '<div class="rost-dia-head"><strong>' + DIAS_LARGO[i] + '</strong></div>' +
      '<div class="rost-estados">' + btns + '</div>' +
      '<div class="rost-dia-extra"><input type="time" class="rost-hora" value="' + hora + '"' + (showHora ? '' : ' style="display:none;"') + '></div>' +
      '</div>';
  }).join('');
  document.querySelectorAll('#plDias .rost-dia').forEach(block => {
    block.querySelectorAll('.rost-est').forEach(btn => {
      btn.addEventListener('click', () => {
        block.querySelectorAll('.rost-est').forEach(b => b.classList.remove('activo'));
        btn.classList.add('activo');
        const est = btn.dataset.est; block.dataset.est = est;
        block.querySelector('.rost-hora').style.display = (est === 'trabaja' || est === 'flex') ? '' : 'none';
      });
    });
  });
}

window.abrirNuevaPlantilla = function() {
  PLANTILLA_EDIT_ID = null;
  document.getElementById('plantillaModalTitulo').textContent = 'Nueva plantilla';
  document.getElementById('plNombre').value = '';
  document.getElementById('plActivo').checked = true;
  llenarLocalSelectPlantilla(null);
  renderPlantillaDias(null);
  document.getElementById('plError').textContent = '';
  document.getElementById('modalPlantilla').classList.add('show');
};
window.abrirEditarPlantilla = function(id) {
  const p = PLANTILLAS_CACHE.find(x => x.id === id);
  if (!p) return;
  PLANTILLA_EDIT_ID = id;
  document.getElementById('plantillaModalTitulo').textContent = 'Editar plantilla';
  document.getElementById('plNombre').value = p.nombre || '';
  document.getElementById('plActivo').checked = !!p.activo;
  llenarLocalSelectPlantilla(p.local);
  renderPlantillaDias(p);
  document.getElementById('plError').textContent = '';
  document.getElementById('modalPlantilla').classList.add('show');
};
window.closePlantillaModal = function() {
  document.getElementById('modalPlantilla').classList.remove('show');
};
window.guardarPlantilla = async function() {
  const err = document.getElementById('plError'); err.textContent = '';
  const nombre = document.getElementById('plNombre').value.trim();
  if (!nombre) { err.textContent = 'Pon\u00e9 un nombre para la plantilla.'; return; }
  const payload = {
    nombre: nombre,
    local: document.getElementById('plLocal').value,
    activo: document.getElementById('plActivo').checked
  };
  document.querySelectorAll('#plDias .rost-dia').forEach(block => {
    const k = block.dataset.key; const est = block.dataset.est || '';
    const hora = block.querySelector('.rost-hora').value || null;
    payload[k] = (est === '') ? null : hora;
    payload[k + '_flex'] = (est === 'flex');
  });
  const btn = document.getElementById('plGuardarBtn');
  btn.disabled = true; const txt = btn.textContent; btn.textContent = 'Guardando...';
  try {
    if (PLANTILLA_EDIT_ID) {
      await api('turnos_estandar?id=eq.' + PLANTILLA_EDIT_ID, { method: 'PATCH', body: JSON.stringify(payload) });
    } else {
      payload.creado_por = currentUser ? currentUser.id : null;
      await api('turnos_estandar', { method: 'POST', body: JSON.stringify(payload) });
    }
    closePlantillaModal();
    await recargarPlantillas();
    toast('\u2713 Plantilla guardada', 'success');
  } catch (e) {
    err.textContent = 'No se pudo guardar: ' + (e.message || e);
  } finally {
    btn.disabled = false; btn.textContent = txt;
  }
};



// ============================================
// MIS PEDIDOS (requerimientos + requerimiento_items)
// ============================================
function puedeGestionarPedidos() {
  return isMaster() || isAdmin() || (currentUser && currentUser.editor_pedidos === true);
}
function pedLocalesPermitidos() {
  const tv = getSlugTransversal();
  const activos = getLocalesActivos().filter(l => l !== tv);
  if (isMaster() || isAdmin()) return activos;
  const mios = (currentUser && currentUser.locales_asignados) || [];
  if (mios.indexOf(tv) !== -1) return activos; // TRANSVERSAL = todos los locales
  return activos.filter(l => mios.indexOf(l) !== -1);
}
const PED_ESTADOS = {
  borrador:   { label: 'Borrador',   color: '#B4B2A9' },
  pendiente:  { label: 'Pendiente',  color: '#EF9F27' },
  confirmado: { label: 'Confirmado', color: '#378ADD' },
  completado: { label: 'Completado', color: '#1D9E75' }
};
function pedFecha(x) { return x ? fmtFechaCorta(String(x).slice(0, 10)) : ''; }
function fmtFechaHora(iso) { if (!iso) return ''; try { return new Date(iso).toLocaleString('es-AR', { day:'2-digit', month:'2-digit', year:'2-digit', hour:'2-digit', minute:'2-digit' }); } catch(e){ return ''; } }

let PED_LOCAL_FILTRO = '', PED_ESTADO_FILTRO = '';
let PED_SEL_MODE = false, PED_SELEC = {};
let PED_LISTA = [], PED_INSUMOS = [], PED_UNIDADES = [];
let PED_ACTUAL = null, PED_ITEMS = [];
// Listas de compra + historial (última vez / frecuencia) del local en curso
let PED_HIST = {};          // ingrediente_id -> { cantidad, unidad, fecha }
let PED_FREQ = {};          // ingrediente_id -> cantidad de pedidos (últimos 60 días)
let PED_LISTAS = [];        // listas (cabecera) del local en curso: [{id,nombre,...}]
let PED_CTX_LOCAL = '';     // local para el que se cargó el contexto
async function cargarContextoPedido(local) {
  PED_HIST = {}; PED_FREQ = {}; PED_LISTAS = []; PED_CTX_LOCAL = local || '';
  if (!local) return;
  try {
    PED_LISTAS = await api('listas_compra?local=eq.' + encodeURIComponent(local) + '&select=*&order=orden.asc,id.asc') || [];
    const reqs = await apiAll('requerimientos?local=eq.' + encodeURIComponent(local) + '&activo=eq.true&select=id,fecha_creacion&order=fecha_creacion.desc&limit=300') || [];
    const fechaBy = {}; reqs.forEach(function(r){ fechaBy[r.id] = (r.fecha_creacion || '').slice(0, 10); });
    const ids = reqs.map(function(r){ return r.id; });
    if (ids.length) {
      const its = await apiAll('requerimiento_items?requerimiento_id=in.(' + ids.join(',') + ')&select=requerimiento_id,ingrediente_id,cantidad_pedida,unidad') || [];
      const limite = _mfAddDays(hoyStr(), -60); const seen = {};
      its.forEach(function(it){
        const f = fechaBy[it.requerimiento_id]; if (!f || it.ingrediente_id == null) return;
        if (!PED_HIST[it.ingrediente_id] || f > PED_HIST[it.ingrediente_id].fecha) PED_HIST[it.ingrediente_id] = { cantidad: it.cantidad_pedida, unidad: it.unidad, fecha: f };
        if (f >= limite) { (seen[it.ingrediente_id] = seen[it.ingrediente_id] || {})[it.requerimiento_id] = 1; }
      });
      Object.keys(seen).forEach(function(k){ PED_FREQ[k] = Object.keys(seen[k]).length; });
    }
  } catch (e) { /* contexto best-effort */ }
}
function pedUltimaVezTxt(ingId) {
  const h = PED_HIST[ingId]; if (!h || h.cantidad == null) return '';
  return 'Última vez: ' + fmtCant(h.cantidad) + ' ' + (h.unidad || '') + ' · ' + pedFecha(h.fecha);
}
// Costo por unidad sugerido del artículo (último costo del envase / cantidad por presentación).
function pedCostoSugerido(ingId) {
  const ins = PED_INSUMOS.find(function(x){ return x.id === ingId; });
  if (!ins) return '';
  const c = parseFloat(ins.costo) || 0, cp = parseFloat(ins.cantidad_por_presentacion) || 1;
  if (!c) return '';
  return Math.round((c / cp) * 100) / 100;
}

async function openMisPedidos() {
  if (!puedeGestionarPedidos()) { showDashboard(); return; }
  showView('vMisPedidos');
  const locs = pedLocalesPermitidos();
  const sel = document.getElementById('pedLocalFiltro');
  sel.innerHTML = '<option value="">Todos mis locales</option>' +
    locs.map(l => '<option value="' + esc(l) + '">' + esc(LOCAL_LABELS[l] || l) + '</option>').join('');
  document.getElementById('pedNuevoBtn').style.display = locs.length ? '' : 'none';
  await cargarCatalogosPedidos();
  await cargarPedidos();
}
window.openMisPedidos = openMisPedidos;
async function cargarCatalogosPedidos() {
  try {
    if (!PED_INSUMOS.length) PED_INSUMOS = await api('ingredientes?activo=eq.true&select=id,nombre,unidad,costo,cantidad_por_presentacion&order=nombre.asc') || [];
    if (!PED_UNIDADES.length) PED_UNIDADES = await api('unidades_pedido?activo=eq.true&select=*&order=orden.asc') || [];
  } catch (e) { console.warn('catalogos pedidos:', e); }
}
window.onFiltroPedidos = function() {
  PED_LOCAL_FILTRO = document.getElementById('pedLocalFiltro').value;
  PED_ESTADO_FILTRO = document.getElementById('pedEstadoFiltro').value;
  cargarPedidos();
};
async function cargarPedidos() {
  const lista = document.getElementById('pedidosLista');
  lista.innerHTML = '<div class="loading">Cargando pedidos...</div>';
  const locs = pedLocalesPermitidos();
  try {
    let q = 'requerimientos?activo=eq.true&select=*&order=fecha_creacion.desc';
    if (PED_LOCAL_FILTRO) {
      q += '&local=eq.' + encodeURIComponent(PED_LOCAL_FILTRO);
    } else if (!isMaster() && !isAdmin()) {
      if (!locs.length) { lista.innerHTML = '<div class="empty-list">No ten\u00e9s locales asignados.</div>'; return; }
      q += '&local=in.(' + locs.map(encodeURIComponent).join(',') + ')';
    }
    if (PED_ESTADO_FILTRO) q += '&estado=eq.' + PED_ESTADO_FILTRO;
    PED_LISTA = await api(q) || [];
    const _ids = PED_LISTA.map(p => p.id);
    if (_ids.length) {
      try {
        const _its = await apiAll('requerimiento_items?requerimiento_id=in.(' + _ids.join(',') + ')&select=requerimiento_id,ingrediente_id,cantidad_pedida,unidad,orden&order=requerimiento_id.asc,orden.asc,id.asc') || [];
        const _by = {};
        _its.forEach(it => { (_by[it.requerimiento_id] = _by[it.requerimiento_id] || []).push(it); });
        PED_LISTA.forEach(p => { p._items = _by[p.id] || []; });
      } catch (e) { PED_LISTA.forEach(p => { p._items = []; }); }
    }
    renderPedidos();
  } catch (e) {
    lista.innerHTML = '<div class="empty-list" style="color:var(--c-error)">No se pudieron cargar los pedidos.<br><span style="font-size:11px;opacity:.7">' + esc(String((e && e.message) || e)) + '</span></div>';
  }
}
window.exportarPedidosExcel = async function(idsOverride) {
  try {
    const sel = Array.isArray(idsOverride) && idsOverride.length;
    let q = 'requerimientos?activo=eq.true&select=*&order=local.asc,fecha_comprometida.asc';
    if (sel) q += '&id=in.(' + idsOverride.join(',') + ')';
    else q += '&estado=eq.confirmado';
    const locs = pedLocalesPermitidos();
    if (!isMaster() && !isAdmin()) {
      if (!locs.length) { toast('No tenés locales asignados', 'error'); return; }
      q += '&local=in.(' + locs.map(encodeURIComponent).join(',') + ')';
    }
    const pedidos = await api(q) || [];
    if (!pedidos.length) { toast(sel ? 'No se encontraron esos pedidos' : 'No hay pedidos confirmados para exportar', 'warning'); return; }
    await cargarCatalogosPedidos();  // asegura PED_INSUMOS para los nombres
    const ids = pedidos.map(function(p){ return p.id; });
    let items = [];
    if (ids.length) {
      items = await apiAll('requerimiento_items?requerimiento_id=in.(' + ids.join(',') + ')&select=requerimiento_id,ingrediente_id,cantidad_pedida,unidad,stock_actual,comentario_pedido,orden&order=requerimiento_id.asc,orden.asc,id.asc') || [];
    }
    const porPedido = {};
    items.forEach(function(it){ (porPedido[it.requerimiento_id] = porPedido[it.requerimiento_id] || []).push(it); });
    function dstr(x){ return x ? String(x).slice(0, 10) : ''; }
    function num(x){ return (x != null && x !== '') ? Number(x) : ''; }
    function fila(p, it){
      return {
        'Local': LOCAL_LABELS[p.local] || p.local || '',
        'Pedido N°': p.id,
        'Fecha comprometida': dstr(p.fecha_comprometida),
        'Fecha deseada': dstr(p.fecha_deseada),
        'Insumo': it ? pedInsumoNombre(it.ingrediente_id) : '',
        'Cantidad': it ? num(it.cantidad_pedida) : '',
        'Unidad': it ? (it.unidad || '') : '',
        'Stock hoy': it ? num(it.stock_actual) : '',
        'Comentario': it ? (it.comentario_pedido || '') : '',
        'Fecha pedido': dstr(p.fecha_creacion),
        'Observaciones': p.observaciones_generales || ''
      };
    }
    const filas = [];
    pedidos.forEach(function(p){
      const its = porPedido[p.id] || [];
      if (!its.length) { filas.push(fila(p, null)); }
      else { its.forEach(function(it){ filas.push(fila(p, it)); }); }
    });
    exportarAExcel('Pedidos_AZUCA_' + hoyStr() + '.xlsx', [{ nombre: 'Pedidos', filas: filas }]);
    toast('✓ Excel generado (' + pedidos.length + ' pedido' + (pedidos.length === 1 ? '' : 's') + ')', 'success');
  } catch (e) {
    toast('No se pudo exportar: ' + ((e && e.message) || e), 'error');
  }
};

window.pedToggleSelMode = function(){ PED_SEL_MODE = !PED_SEL_MODE; if (!PED_SEL_MODE) PED_SELEC = {}; renderPedidos(); };
window.pedToggleSel = function(id){ if (PED_SELEC[id]) delete PED_SELEC[id]; else PED_SELEC[id] = true; renderPedidos(); };
function renderPedidos() {
  const lista = document.getElementById('pedidosLista');
  if (!PED_LISTA.length) { lista.innerHTML = '<div class="empty-list">No hay pedidos con ese criterio.</div>'; return; }
  let head = '';
  if (PED_SEL_MODE) {
    const n = Object.keys(PED_SELEC).length;
    head = '<div style="display:flex;gap:8px;align-items:center;margin-bottom:10px">' +
      '<button class="btn-primary" style="flex:1;padding:9px" ' + (n ? '' : 'disabled') + ' onclick="descargarPedidosSeleccionados()"><i class="ti ti-file-spreadsheet"></i> Descargar ' + n + ' seleccionado' + (n === 1 ? '' : 's') + '</button>' +
      '<button class="btn-ghost" style="padding:9px 12px" onclick="pedToggleSelMode()">Cancelar</button>' +
    '</div>';
  }
  lista.innerHTML = head + PED_LISTA.map(p => {
    const est = PED_ESTADOS[p.estado] || { label: p.estado || '\u2014', color: '#8A8278' };
    const partes = [];
    if (p.fecha_deseada) partes.push('Para ' + pedFecha(p.fecha_deseada));
    if (p.fecha_comprometida) partes.push('Entrega ' + pedFecha(p.fecha_comprometida));
    const sub = partes.length ? partes.join(' \u00b7 ') : ('Creado ' + pedFecha(p.fecha_creacion));
    const its = p._items || [];
    let itemsHtml = '';
    if (its.length) {
      const names = its.slice(0, 5).map(it => esc(pedInsumoNombre(it.ingrediente_id)));
      const extra = its.length > 5 ? (' +' + (its.length - 5) + ' m\u00e1s') : '';
      itemsHtml = '<div class="ped-card-items">' + names.join(' \u00b7 ') + extra + '</div>';
    }
    const sel = !!PED_SELEC[p.id];
    const onclick = PED_SEL_MODE ? ('pedToggleSel(' + p.id + ')') : ('abrirPedido(' + p.id + ')');
    return '<div class="ped-card" onclick="' + onclick + '" style="' + (sel ? 'outline:2px solid var(--c-rust)' : '') + '">' +
      '<div class="ped-card-top" style="align-items:center">' +
      (PED_SEL_MODE ? '<input type="checkbox" ' + (sel ? 'checked' : '') + ' style="width:17px;height:17px;flex:0 0 auto;margin-right:8px" onclick="event.stopPropagation();pedToggleSel(' + p.id + ')">' : '') +
      '<span class="ped-local" style="flex:1">' + esc(LOCAL_LABELS[p.local] || p.local) + '</span>' +
      '<span class="ped-estado" style="background:' + est.color + '22;color:' + est.color + '">' + esc(est.label) + '</span></div>' +
      '<div class="ped-card-sub">' + esc(sub) + '</div>' + itemsHtml + '</div>';
  }).join('');
}
window.descargarPedidosSeleccionados = function(){
  const ids = Object.keys(PED_SELEC).map(function(x){ return parseInt(x, 10); });
  if (!ids.length) { toast('Eleg\u00ed al menos un pedido', 'warning'); return; }
  exportarPedidosExcel(ids);
};

window.abrirNuevoPedido = async function() {
  const locs = pedLocalesPermitidos();
  if (!locs.length) return;
  PED_ACTUAL = { id: null, local: locs[0], estado: 'borrador', fecha_deseada: '', fecha_comprometida: '', observaciones_generales: '' };
  PED_ITEMS = [];
  showView('vPedidoEditor');
  renderEditorPedido();
  await cargarContextoPedido(PED_ACTUAL.local);
  renderEditorPedido();
};
window.abrirPedido = async function(id) {
  try {
    const r = await api('requerimientos?id=eq.' + id + '&select=*');
    if (!r || !r.length) { toast('No se encontr\u00f3 el pedido', 'error'); return; }
    PED_ACTUAL = r[0];
    PED_ITEMS = await api('requerimiento_items?requerimiento_id=eq.' + id + '&select=*&order=orden.asc') || [];
    showView('vPedidoEditor');
    renderEditorPedido();
    await cargarContextoPedido(PED_ACTUAL.local);
    renderEditorPedido();
  } catch (e) { toast('Error al abrir el pedido: ' + ((e && e.message) || e), 'error'); }
};
window.pedCambioLocal = async function(local) {
  PED_ACTUAL.local = local;
  renderEditorPedido();
  await cargarContextoPedido(local);
  renderEditorPedido();
};
window.abrirCargarLista = function() {
  leerHeaderDesdeDOM(); leerItemsDesdeDOM();
  if (!PED_LISTAS.length) { toast('Este local todav\u00eda no tiene listas. Arm\u00e1 una en \u201cListas de compra\u201d.', 'info'); return; }
  if (PED_LISTAS.length === 1) { cargarListaEnPedido(PED_LISTAS[0].id); return; }
  document.getElementById('clLista').innerHTML = PED_LISTAS.map(function(l){
    return '<button class="btn-ghost" style="width:100%;text-align:left;margin-bottom:6px;padding:10px 12px" onclick="cargarListaEnPedido(' + l.id + ')"><i class="ti ti-clipboard-list"></i> ' + esc(l.nombre || 'Lista') + '</button>';
  }).join('');
  document.getElementById('modalCargarLista').classList.add('show');
};
window.closeCargarLista = function(){ document.getElementById('modalCargarLista').classList.remove('show'); };
window.cargarListaEnPedido = async function(listaId) {
  closeCargarLista();
  let items = [];
  try { items = await api('lista_compra_items?lista_id=eq.' + listaId + '&select=*&order=orden.asc,id.asc') || []; } catch (e) {}
  const existentes = {}; PED_ITEMS.forEach(function(it){ if (it.ingrediente_id != null) existentes[it.ingrediente_id] = true; });
  let n = 0;
  items.forEach(function(l){
    if (existentes[l.ingrediente_id]) return;
    const ing = PED_INSUMOS.find(function(x){ return x.id === l.ingrediente_id; }) || {};
    const h = PED_HIST[l.ingrediente_id];
    PED_ITEMS.push({ ingrediente_id: l.ingrediente_id, cantidad_pedida: '', unidad: l.unidad || (h && h.unidad) || ing.unidad || '', stock_actual: '', comentario_pedido: '' });
    n++;
  });
  renderEditorPedido();
  toast(n ? ('\u2713 ' + n + ' art\u00edculos cargados') : 'Ya ten\u00edas todos esos art\u00edculos', 'success');
};
// ---- Listas de compra (varias por local, con nombre) ----
let LC_LOCAL = '', LC_LISTA = null, LC_ITEMS_BY = {};
window.openListaCompra = async function() {
  if (!puedeGestionarPedidos()) { showDashboard(); return; }
  showView('vListaCompra');
  await cargarCatalogosPedidos();
  const locs = pedLocalesPermitidos();
  const sel = document.getElementById('lcLocal');
  sel.innerHTML = locs.map(function(l){ return '<option value="' + esc(l) + '">' + esc(LOCAL_LABELS[l] || l) + '</option>'; }).join('');
  LC_LOCAL = locs[0] || ''; LC_LISTA = null;
  document.getElementById('lcInsList').innerHTML = PED_INSUMOS.map(function(x){ return '<option value="' + esc(x.nombre) + '"></option>'; }).join('');
  await lcCargar();
};
window.lcCambioLocal = async function(l){ LC_LOCAL = l; LC_LISTA = null; await lcCargar(); };
async function lcCargar() {
  const c = document.getElementById('lcCont'); if (c) c.innerHTML = '<div class="loading">Cargando...</div>';
  await cargarContextoPedido(LC_LOCAL); // PED_LISTAS (cabeceras) + PED_HIST + PED_FREQ
  LC_ITEMS_BY = {};
  const ids = PED_LISTAS.map(function(l){ return l.id; });
  if (ids.length) { try { const its = await apiAll('lista_compra_items?lista_id=in.(' + ids.join(',') + ')&select=*&order=orden.asc,id.asc') || []; its.forEach(function(it){ (LC_ITEMS_BY[it.lista_id] = LC_ITEMS_BY[it.lista_id] || []).push(it); }); } catch (e) {} }
  if (LC_LISTA && !PED_LISTAS.find(function(l){ return l.id === LC_LISTA; })) LC_LISTA = null;
  if (LC_LISTA) lcRenderEditor(); else lcRenderListas();
}
function lcRenderListas() {
  const cont = document.getElementById('lcCont'); if (!cont) return;
  let html = '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px"><span class="ped-section-title">Listas de ' + esc(LOCAL_LABELS[LC_LOCAL] || LC_LOCAL) + '</span><button class="btn-primary" style="padding:7px 12px" onclick="lcNuevaLista()"><i class="ti ti-plus"></i> Nueva lista</button></div>';
  html += PED_LISTAS.length ? PED_LISTAS.map(function(l){
    const n = (LC_ITEMS_BY[l.id] || []).length;
    return '<div class="ped-card" style="padding:10px 12px;margin-bottom:6px;display:flex;align-items:center;justify-content:space-between;gap:8px">' +
      '<span onclick="lcEditarLista(' + l.id + ')" style="flex:1;min-width:0;cursor:pointer"><b style="color:var(--c-cream)">' + esc(l.nombre || 'Lista') + '</b> <span style="color:var(--c-sand);font-size:12px">\u00b7 ' + n + ' art\u00edculos</span></span>' +
      '<span style="display:flex;gap:4px;flex:0 0 auto"><button class="btn-ghost" style="padding:4px 9px;font-size:12px" onclick="lcEditarLista(' + l.id + ')">Editar</button>' +
        '<button class="btn-ghost" style="padding:4px 7px;color:var(--c-error)" onclick="lcEliminarLista(' + l.id + ')"><i class="ti ti-trash"></i></button></span>' +
    '</div>';
  }).join('') : '<div class="empty-list">Este local no tiene listas. Cre\u00e1 la primera (ej. Verduler\u00eda, Bebidas, Limpieza).</div>';
  cont.innerHTML = html;
}
window.lcNuevaLista = async function() {
  const nombre = (window.prompt('Nombre de la lista (ej. Verduler\u00eda):') || '').trim();
  if (!nombre) return;
  try { await api('listas_compra', { method: 'POST', body: JSON.stringify({ local: LC_LOCAL, nombre: nombre, orden: PED_LISTAS.length + 1, creado_por: currentUser ? currentUser.id : null }) }); await lcCargar(); toast('\u2713 Lista creada', 'success'); }
  catch (e) { toast('No se pudo crear: ' + ((e && e.message) || e), 'error'); }
};
window.lcEditarLista = function(id){ LC_LISTA = id; lcRenderEditor(); };
window.lcVolver = function(){ LC_LISTA = null; lcRenderListas(); };
window.lcEliminarLista = async function(id) {
  const ok = await showConfirm({ title: 'Eliminar lista', msg: 'Se elimina la lista y sus art\u00edculos. \u00bfConfirm\u00e1s?', type: 'warning', okLabel: 'S\u00ed, eliminar', cancelLabel: 'Cancelar' });
  if (!ok) return;
  try { await api('listas_compra?id=eq.' + id, { method: 'DELETE' }); if (LC_LISTA === id) LC_LISTA = null; await lcCargar(); }
  catch (e) { toast('No se pudo eliminar: ' + ((e && e.message) || e), 'error'); }
};
function lcRenderEditor() {
  const cont = document.getElementById('lcCont'); if (!cont) return;
  const lista = PED_LISTAS.find(function(l){ return l.id === LC_LISTA; }) || {};
  const items = LC_ITEMS_BY[LC_LISTA] || [];
  const enLista = {}; items.forEach(function(it){ enLista[it.ingrediente_id] = it; });
  const lim60 = _mfAddDays(hoyStr(), -60);
  let html = '<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px"><button class="btn-ghost" style="padding:4px 9px" onclick="lcVolver()"><i class="ti ti-arrow-left"></i></button><span class="ped-section-title" style="margin:0">' + esc(lista.nombre || 'Lista') + ' (' + items.length + ')</span></div>';
  html += items.length ? items.map(function(it){
    const h = PED_HIST[it.ingrediente_id]; const viejo = h && h.fecha < lim60;
    return '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 0;border-bottom:1px solid var(--c-cream-border)">' +
      '<span style="min-width:0;font-size:13px"><b style="color:var(--c-cream)">' + esc(pedInsumoNombre(it.ingrediente_id)) + '</b>' +
        (h ? '<span style="color:var(--c-sand);font-size:11px"> \u00b7 \u00falt. ' + pedFecha(h.fecha) + '</span>' : '<span style="color:#C87A2C;font-size:11px"> \u00b7 nunca pedido</span>') +
        (viejo ? ' <span style="color:#C87A2C;font-size:11px">\u00b7 +60 d\u00edas</span>' : '') +
      '</span>' +
      '<button class="btn-ghost" style="flex:0 0 auto;padding:3px 7px;color:var(--c-error)" onclick="lcQuitarItem(' + it.id + ')"><i class="ti ti-trash"></i></button>' +
    '</div>';
  }).join('') : '<div class="empty-list">Lista vac\u00eda. Agreg\u00e1 art\u00edculos abajo.</div>';
  html += '<div style="margin-top:12px;display:flex;gap:8px"><input id="lcAddInput" list="lcInsList" placeholder="Busc\u00e1 un insumo\u2026" style="flex:1" autocomplete="off"><button class="btn-primary" style="padding:8px 14px" onclick="lcAgregarDesdeInput()">Agregar</button></div>';
  const sug = Object.keys(PED_FREQ).filter(function(id){ return PED_FREQ[id] >= 2 && !enLista[id]; }).sort(function(a, b){ return PED_FREQ[b] - PED_FREQ[a]; });
  if (sug.length) {
    html += '<div class="ped-section-title" style="margin-top:16px;margin-bottom:4px">Sugerencias: lo ped\u00eds seguido y no est\u00e1 en esta lista</div>';
    html += sug.slice(0, 20).map(function(id){ return '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:5px 0;border-bottom:1px solid var(--c-cream-border)"><span style="font-size:13px;color:var(--c-cream)">' + esc(pedInsumoNombre(parseInt(id, 10))) + ' <span style="color:var(--c-sand);font-size:11px">\u00b7 ' + PED_FREQ[id] + ' pedidos (60d)</span></span><button class="btn-ghost" style="flex:0 0 auto;padding:3px 9px;font-size:12px;color:#3BA55D" onclick="lcAgregarItem(' + id + ')">+ Agregar</button></div>'; }).join('');
  }
  cont.innerHTML = html;
}
window.lcAgregarItem = async function(ingId) {
  ingId = parseInt(ingId, 10); if (!LC_LISTA) return;
  const ing = PED_INSUMOS.find(function(x){ return x.id === ingId; }) || {};
  const items = LC_ITEMS_BY[LC_LISTA] || [];
  try { await api('lista_compra_items', { method: 'POST', body: JSON.stringify({ lista_id: LC_LISTA, ingrediente_id: ingId, unidad: ing.unidad || null, orden: items.length + 1, creado_por: currentUser ? currentUser.id : null }) }); await lcCargar(); }
  catch (e) { toast('No se pudo agregar (\u00bfya est\u00e1 en esta lista?)', 'error'); }
};
window.lcAgregarDesdeInput = function() {
  const v = (document.getElementById('lcAddInput').value || '').trim().toLowerCase();
  const ing = PED_INSUMOS.find(function(x){ return (x.nombre || '').toLowerCase() === v; });
  if (!ing) { toast('Eleg\u00ed un insumo de la lista', 'error'); return; }
  lcAgregarItem(ing.id);
};
window.lcQuitarItem = async function(id) {
  try { await api('lista_compra_items?id=eq.' + id, { method: 'DELETE' }); await lcCargar(); }
  catch (e) { toast('No se pudo quitar: ' + ((e && e.message) || e), 'error'); }
};
// ---- Distribución valorizada por local (Depósito C1) ----
let DIST_DATA = [];
async function openDistribucion() {
  if (!(isMaster() || isAdmin())) { showDashboard(); return; }
  showView('vDistribucion');
  await cargarCatalogosPedidos();
  const hoy = hoyStr();
  document.getElementById('distDesde').value = hoy.slice(0, 8) + '01';
  document.getElementById('distHasta').value = hoy;
  document.getElementById('distResultado').innerHTML = '<div class="empty-list">Elegí el período y tocá “Ver”.</div>';
}
window.openDistribucion = openDistribucion;
window.distVer = async function() {
  const desde = document.getElementById('distDesde').value, hasta = document.getElementById('distHasta').value;
  const cont = document.getElementById('distResultado'); cont.innerHTML = '<div class="loading">Cargando...</div>';
  try {
    let q = 'requerimientos?activo=eq.true&estado=in.(confirmado,completado)&select=id,local,fecha_comprometida';
    if (desde) q += '&fecha_comprometida=gte.' + desde;
    if (hasta) q += '&fecha_comprometida=lte.' + hasta;
    const reqs = await apiAll(q) || [];
    const ids = reqs.map(function(r){ return r.id; }); const locBy = {}; reqs.forEach(function(r){ locBy[r.id] = r.local; });
    let items = [];
    if (ids.length) items = await apiAll('requerimiento_items?requerimiento_id=in.(' + ids.join(',') + ')&cantidad_recibida=not.is.null&select=requerimiento_id,ingrediente_id,cantidad_recibida,costo_unitario,unidad') || [];
    DIST_DATA = items.map(function(it){ const cant = parseFloat(it.cantidad_recibida) || 0, costo = parseFloat(it.costo_unitario) || 0; return { local: locBy[it.requerimiento_id], ingrediente_id: it.ingrediente_id, cant: cant, costo: costo, unidad: it.unidad, valor: cant * costo }; });
    renderDistribucion();
  } catch (e) { cont.innerHTML = '<div class="empty-list" style="color:var(--c-error)">No se pudo cargar.</div>'; }
};
function renderDistribucion() {
  const cont = document.getElementById('distResultado');
  if (!DIST_DATA.length) { cont.innerHTML = '<div class="empty-list">Sin recepciones valorizadas en el período. Se cuenta lo recibido en los pedidos (con costo cargado).</div>'; return; }
  const porLocal = {}; DIST_DATA.forEach(function(d){ porLocal[d.local] = (porLocal[d.local] || 0) + d.valor; });
  const total = DIST_DATA.reduce(function(s, d){ return s + d.valor; }, 0);
  const sinCosto = DIST_DATA.filter(function(d){ return !d.costo; }).length;
  let html = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b style="color:var(--c-cream)">Costo recibido por local</b><button class="btn-ghost" style="padding:4px 10px;font-size:12px" onclick="descargarDistribucionExcel()"><i class="ti ti-file-spreadsheet"></i> Excel</button></div>';
  html += Object.keys(porLocal).sort().map(function(l){ return '<div class="ped-card" style="padding:9px 12px;margin-bottom:6px;display:flex;justify-content:space-between;gap:8px"><span style="color:var(--c-cream);font-weight:600">' + esc(localLabel(l) || l) + '</span><span style="font-weight:800;color:var(--c-cream)">' + _money2(porLocal[l]) + '</span></div>'; }).join('');
  html += '<div style="text-align:right;font-weight:800;margin-top:6px;color:var(--c-cream)">Total: ' + _money2(total) + '</div>';
  if (sinCosto) html += '<div class="cierre-hint" style="margin-top:10px"><i class="ti ti-info-circle"></i> ' + sinCosto + ' renglón(es) recibidos sin costo cargado (no suman valor). Cargá el costo en la recepción del pedido o el costo del artículo en Insumos.</div>';
  cont.innerHTML = html;
}
window.descargarDistribucionExcel = async function() {
  try { await ensureXLSX(); } catch (e) { toast('No se pudo cargar el exportador de Excel', 'error'); return; }
  if (!DIST_DATA.length) return;
  const filas = DIST_DATA.map(function(d){ return { 'Local': localLabel(d.local) || d.local, 'Artículo': pedInsumoNombre(d.ingrediente_id), 'Cantidad recibida': d.cant, 'Unidad': d.unidad || '', 'Costo x unidad': Math.round(d.costo * 100) / 100, 'Valor': Math.round(d.valor * 100) / 100 }; });
  exportarAExcel('Distribucion_valorizada_' + hoyStr() + '.xlsx', [{ nombre: 'Distribución', filas: filas }]);
};
async function recargarPedidoActual() {
  const r = await api('requerimientos?id=eq.' + PED_ACTUAL.id + '&select=*');
  if (r && r.length) PED_ACTUAL = r[0];
  PED_ITEMS = await api('requerimiento_items?requerimiento_id=eq.' + PED_ACTUAL.id + '&select=*&order=orden.asc') || [];
}

function pedInsumoNombre(id) {
  const ins = PED_INSUMOS.find(x => x.id === id);
  return ins ? ins.nombre : ('Insumo #' + id);
}
function pedInsumoOptions(sel) {
  return '<option value="">\u2014 Eleg\u00ed un insumo \u2014</option>' +
    PED_INSUMOS.map(ins => '<option value="' + ins.id + '"' + (ins.id === sel ? ' selected' : '') + '>' + esc(ins.nombre) + '</option>').join('');
}
function pedUnidadOptions(sel) {
  const us = PED_UNIDADES.map(u => u.nombre);
  if (sel && us.indexOf(sel) === -1) us.unshift(sel);
  return '<option value="">\u2014 unidad \u2014</option>' +
    us.map(u => '<option value="' + esc(u) + '"' + (u === sel ? ' selected' : '') + '>' + esc(u) + '</option>').join('');
}

// --- Buscador de insumos con texto para cada linea de pedido (Bug: Maira no podia buscar) ---
function pedInsumoPicker(it, i) {
  var sel = (it.ingrediente_id != null) ? (PED_INSUMOS.find(function(x){ return x.id === it.ingrediente_id; }) || {}) : {};
  var nom = sel.nombre || '';
  return '<div class="ped-ins-wrap">' +
    '<input type="hidden" class="ped-ins" value="' + (it.ingrediente_id != null ? it.ingrediente_id : '') + '">' +
    '<input type="text" class="ped-ins-search" placeholder="Buscá un insumo..." value="' + esc(nom) + '" autocomplete="off" ' +
      'onfocus="pedFiltrarInsumos(this)" oninput="pedFiltrarInsumos(this)" onblur="pedOcultarInsumos(this)">' +
    '<div class="ped-ins-opts" style="display:none"></div>' +
  '</div>';
}
window.pedFiltrarInsumos = function(input) {
  var wrap = input.closest('.ped-ins-wrap');
  if (!wrap) return;
  var opts = wrap.querySelector('.ped-ins-opts');
  if (!opts) return;
  var q = (input.value || '').toLowerCase().trim();
  var lista = q
    ? PED_INSUMOS.filter(function(x){ return (x.nombre || '').toLowerCase().indexOf(q) !== -1; })
    : PED_INSUMOS.slice(0, 40);
  if (!lista.length) {
    opts.innerHTML = '<div class="ped-ins-no-result">Sin resultados</div>';
  } else {
    opts.innerHTML = lista.map(function(x){
      return '<div class="ped-ins-opt" data-id="' + x.id + '" data-nombre="' + esc(x.nombre) + '" onclick="pedSelInsumo(this)">' + esc(x.nombre) + '</div>';
    }).join('');
  }
  opts.style.display = 'block';
};
window.pedSelInsumo = function(el) {
  var wrap = el.closest('.ped-ins-wrap');
  if (!wrap) return;
  var hid = wrap.querySelector('.ped-ins');
  var srch = wrap.querySelector('.ped-ins-search');
  var opts = wrap.querySelector('.ped-ins-opts');
  if (hid) hid.value = el.dataset.id;
  if (srch) srch.value = el.dataset.nombre || '';
  if (opts) opts.style.display = 'none';
  // Actualiza la línea "última vez" de este renglón
  const item = wrap.closest('.ped-item'); const uvEl = item && item.querySelector('.ped-uv');
  if (uvEl) { const uv = pedUltimaVezTxt(parseInt(el.dataset.id, 10)); uvEl.textContent = uv; uvEl.style.display = uv ? '' : 'none'; }
};
window.pedOcultarInsumos = function(input) {
  var wrap = input.closest('.ped-ins-wrap');
  if (!wrap) return;
  var opts = wrap.querySelector('.ped-ins-opts');
  setTimeout(function(){ if (opts) opts.style.display = 'none'; }, 400);
};
// --- Historial: modulo aun no implementado (activa:false). Stub para evitar ReferenceError. ---
window.onFiltroHistorial = function() { /* pendiente: implementar carga/filtro de historial */ };

function renderItemPedido(it, i, editable, recepcion, completado) {
  if (editable) {
    const uv = (it.ingrediente_id != null) ? pedUltimaVezTxt(it.ingrediente_id) : '';
    return '<div class="ped-item" data-idx="' + i + '">' +
      '<div class="ped-item-head">' + pedInsumoPicker(it, i) +
      '<button class="ped-item-del" onclick="quitarItemPedido(' + i + ')" aria-label="Quitar"><i class="ti ti-trash"></i></button></div>' +
      '<div class="ped-uv" style="color:var(--c-sand);font-size:11px;margin:-2px 0 4px;' + (uv ? '' : 'display:none') + '">' + esc(uv) + '</div>' +
      '<div class="ped-item-row">' +
        '<input class="ped-stock" type="number" step="any" min="0" placeholder="Stock hoy (opc.)" value="' + (it.stock_actual != null ? it.stock_actual : '') + '">' +
        '<input class="ped-cant" type="number" step="any" min="0" placeholder="Cantidad a pedir" value="' + (it.cantidad_pedida != null ? it.cantidad_pedida : '') + '"></div>' +
      '<div class="ped-item-row">' +
        '<select class="ped-unidad">' + pedUnidadOptions(it.unidad) + '</select>' +
        '<input class="ped-coment" type="text" placeholder="Comentario (opc.)" value="' + esc(it.comentario_pedido || '') + '"></div>' +
      '</div>';
  }
  if (recepcion || completado) {
    const recep = [['correcto', 'Recibido correcto'], ['observacion', 'Recibido con observación'], ['no_recibido', 'No recibido']];
    const er = it.estado_recepcion || '';
    const recibido = it.cantidad_recibida != null ? it.cantidad_recibida : '';
    const dis = completado ? ' disabled' : '';
    return '<div class="ped-item" data-idx="' + i + '" data-itemid="' + it.id + '">' +
      '<div class="ped-item-head"><strong>' + esc(pedInsumoNombre(it.ingrediente_id)) + '</strong></div>' +
      '<div class="ped-item-sub">Pedido: ' + fmtCant(it.cantidad_pedida || 0) + ' ' + esc(it.unidad || '') + '</div>' +
      '<div class="ped-item-row">' +
        '<input class="ped-recibido" type="number" step="any" min="0" placeholder="Recibido" value="' + recibido + '"' + dis + '>' +
        '<select class="ped-recep-estado"' + dis + '><option value="">\u2014 estado \u2014</option>' +
          recep.map(r => '<option value="' + r[0] + '"' + (er === r[0] ? ' selected' : '') + '>' + r[1] + '</option>').join('') + '</select></div>' +
      '<div class="ped-item-row">' +
        '<input class="ped-recep-costo" type="number" step="any" min="0" placeholder="Costo x unidad (valorizaci\u00f3n)" value="' + (it.costo_unitario != null ? it.costo_unitario : pedCostoSugerido(it.ingrediente_id)) + '"' + dis + '>' +
        '<span style="font-size:11px;color:var(--c-sand);align-self:center">Valor = recibido \u00d7 costo</span></div>' +
      '<input class="ped-recep-coment" type="text" placeholder="Comentario recepci\u00f3n (opc.)" value="' + esc(it.comentario_recepcion || '') + '"' + dis + '>' +
      (it.recibido_en ? '<div style="font-size:11px;color:var(--c-muted);margin-top:6px">Estado actualizado: ' + fmtFechaHora(it.recibido_en) + '</div>' : '') +
      '</div>';
  }
  return '<div class="ped-item" data-idx="' + i + '">' +
    '<div class="ped-item-head"><strong>' + esc(pedInsumoNombre(it.ingrediente_id)) + '</strong></div>' +
    '<div class="ped-item-sub">' + fmtCant(it.cantidad_pedida || 0) + ' ' + esc(it.unidad || '') + (it.comentario_pedido ? (' \u00b7 ' + esc(it.comentario_pedido)) : '') + '</div></div>';
}

function renderEditorPedido() {
  const p = PED_ACTUAL;
  const est = p.estado || 'borrador';
  const estInfo = PED_ESTADOS[est] || { label: est, color: '#8A8278' };
  const soyAdmin = isMaster() || isAdmin();
  const esNuevo = !p.id;
  const editable = (est === 'borrador');
  const recepcion = (est === 'confirmado');
  const completado = (est === 'completado');
  const editaItems = editable || (soyAdmin && est === 'pendiente');

  document.getElementById('pedEditorTitulo').textContent = esNuevo ? 'Nuevo pedido' : ('Pedido \u00b7 ' + (LOCAL_LABELS[p.local] || p.local));
  document.getElementById('pedEditorSub').innerHTML = '<span class="ped-estado" style="background:' + estInfo.color + '22;color:' + estInfo.color + '">' + esc(estInfo.label) + '</span>';

  let html = '<div class="ped-section">';
  if (esNuevo) {
    const locs = pedLocalesPermitidos();
    const varios = locs.length > 1;
    html += '<label class="field"><span class="field-label">Local' + (varios ? ' <span style="color:#EF9F27">— verificá que sea el correcto</span>' : '') + '</span><select id="pedLocal" onchange="pedCambioLocal(this.value)"' + (varios ? ' style="border:1.5px solid #EF9F27"' : '') + '>' +
      locs.map(l => '<option value="' + esc(l) + '"' + (l === p.local ? ' selected' : '') + '>' + esc(LOCAL_LABELS[l] || l) + '</option>').join('') + '</select></label>';
  }
  const fd = p.fecha_deseada ? String(p.fecha_deseada).slice(0, 10) : '';
  if (editable) html += '<label class="field"><span class="field-label">Fecha que lo necesit\u00e1s</span><input type="date" id="pedFechaDeseada" onclick="if(this.showPicker)this.showPicker()" value="' + fd + '"></label>';
  else if (fd) html += '<div class="ped-info"><span>Fecha deseada</span><strong>' + pedFecha(p.fecha_deseada) + '</strong></div>';

  const fc = p.fecha_comprometida ? String(p.fecha_comprometida).slice(0, 10) : '';
  if (soyAdmin && est === 'pendiente') html += '<label class="field"><span class="field-label">Fecha comprometida (entrega)</span><input type="date" id="pedFechaComprometida" onclick="if(this.showPicker)this.showPicker()" value="' + fc + '"></label>';
  else if (fc) html += '<div class="ped-info"><span>Fecha comprometida</span><strong>' + pedFecha(p.fecha_comprometida) + '</strong></div>';

  const obs = p.observaciones_generales || '';
  if (editable || (soyAdmin && est === 'pendiente')) html += '<label class="field"><span class="field-label">Observaciones</span><textarea id="pedObs" rows="2" placeholder="Opcional">' + esc(obs) + '</textarea></label>';
  else if (obs) html += '<div class="ped-info"><span>Observaciones</span><strong>' + esc(obs) + '</strong></div>';
  html += '</div>';

  html += '<div class="ped-section"><div class="ped-section-title">Insumos</div>';
  if (!PED_ITEMS.length && !editaItems) html += '<div class="empty-list">Este pedido no tiene insumos.</div>';
  html += '<div id="pedItems">';
  PED_ITEMS.forEach((it, i) => { html += renderItemPedido(it, i, editaItems, recepcion, completado); });
  html += '</div>';
  if (editaItems) html += '<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap">' +
    '<button class="btn-ghost" style="flex:1;min-width:150px" onclick="abrirCargarLista()"><i class="ti ti-clipboard-list"></i> Cargar lista</button>' +
    '<button class="btn-ghost" style="flex:1;min-width:150px" onclick="agregarItemPedido()"><i class="ti ti-plus"></i> Agregar insumo</button>' +
  '</div>';
  html += '</div>';

  if (recepcion) html += '<div class="ped-recep-hint">“Guardar sin cerrar” guarda lo que recibiste y deja el pedido abierto para seguir cargando más tarde. “Cerrar pedido (recibido)” lo da por recibido y finalizado (ya no se edita).</div>';
  html += '<div class="ped-actions">';
  if (editable) {
    html += '<button class="btn-ghost" onclick="guardarPedido(false)">Guardar borrador</button>';
    html += '<button class="btn-primary" onclick="guardarPedido(true)">Enviar pedido</button>';
    if (!esNuevo) html += '<button class="btn-ghost ped-danger" onclick="eliminarPedido()">Eliminar</button>';
  } else if (est === 'pendiente') {
    if (soyAdmin) {
      html += '<button class="btn-ghost" onclick="devolverPedido()">Devolver a borrador</button>';
      html += '<button class="btn-primary" onclick="confirmarPedido()">Confirmar</button>';
    } else {
      html += '<div class="ped-info" style="width:100%"><span>Estado</span><strong>Esperando confirmaci\u00f3n de un Admin</strong></div>';
    }
  } else if (recepcion) {
    html += '<button class="btn-ghost" onclick="guardarRecepcion(false)">Guardar sin cerrar</button>';
    html += '<button class="btn-primary" onclick="guardarRecepcion(true)">Cerrar pedido (recibido)</button>';
  }
  html += '</div>';

  document.getElementById('pedEditorBody').innerHTML = html;
}

function leerItemsDesdeDOM() {
  const cont = document.getElementById('pedItems');
  if (!cont) return;
  cont.querySelectorAll('.ped-item').forEach(b => {
    const idx = parseInt(b.dataset.idx, 10);
    if (isNaN(idx) || !PED_ITEMS[idx]) return;
    const insEl = b.querySelector('.ped-ins');
    if (insEl) {
      PED_ITEMS[idx].ingrediente_id = insEl.value ? parseInt(insEl.value, 10) : null;
      PED_ITEMS[idx].cantidad_pedida = b.querySelector('.ped-cant').value;
      PED_ITEMS[idx].unidad = b.querySelector('.ped-unidad').value;
      PED_ITEMS[idx].stock_actual = b.querySelector('.ped-stock').value;
      PED_ITEMS[idx].comentario_pedido = b.querySelector('.ped-coment').value;
    }
  });
}
function leerHeaderDesdeDOM() {
  const localEl = document.getElementById('pedLocal');
  if (localEl) PED_ACTUAL.local = localEl.value;
  const fdEl = document.getElementById('pedFechaDeseada');
  if (fdEl) PED_ACTUAL.fecha_deseada = fdEl.value || null;
  const obsEl = document.getElementById('pedObs');
  if (obsEl) PED_ACTUAL.observaciones_generales = obsEl.value.trim() || null;
}
window.agregarItemPedido = function() {
  leerHeaderDesdeDOM();
  leerItemsDesdeDOM();
  PED_ITEMS.push({ ingrediente_id: null, cantidad_pedida: '', unidad: '', stock_actual: '', comentario_pedido: '' });
  renderEditorPedido();
};
window.quitarItemPedido = function(i) {
  leerHeaderDesdeDOM();
  leerItemsDesdeDOM();
  PED_ITEMS.splice(i, 1);
  renderEditorPedido();
};

let PED_OP_EN_CURSO = false;
window.guardarPedido = async function(enviar) {
  if (PED_OP_EN_CURSO) return;
  leerHeaderDesdeDOM();
  leerItemsDesdeDOM();
  const validos = PED_ITEMS.filter(it => it.ingrediente_id && parseFloat(it.cantidad_pedida) > 0);
  if (enviar && !validos.length) { toast('Agreg\u00e1 al menos un insumo con cantidad', 'warning'); return; }
  const sinUnidad = validos.filter(function(it){ return !it.unidad; });
  if (sinUnidad.length) {
    const nombres = sinUnidad.map(function(it){ return pedInsumoNombre(it.ingrediente_id); }).join(', ');
    toast('Eleg\u00ed la unidad en: ' + nombres, 'warning');
    return;
  }
  // Si el usuario tiene varios locales, confirmar el local antes de enviar (evita cargar el pedido en el local equivocado).
  if (enviar && !PED_ACTUAL.id && pedLocalesPermitidos().length > 1) {
    const ok = await showConfirm({ title: 'Confirmá el local', msg: 'Vas a enviar este pedido para:\n\n' + (LOCAL_LABELS[PED_ACTUAL.local] || PED_ACTUAL.local) + '\n\n¿Es correcto?', okLabel: 'Sí, enviar', cancelLabel: 'Cambiar local' });
    if (!ok) return;
  }
  PED_OP_EN_CURSO = true;
  try {
    if (!PED_ACTUAL.id) {
      const ins = await api('requerimientos', { method: 'POST', body: JSON.stringify({
        local: PED_ACTUAL.local, estado: 'borrador', fecha_creacion: hoyStr(),
        fecha_deseada: PED_ACTUAL.fecha_deseada || null,
        observaciones_generales: PED_ACTUAL.observaciones_generales || null
      })});
      PED_ACTUAL = Array.isArray(ins) ? ins[0] : ins;
    } else {
      await api('requerimientos?id=eq.' + PED_ACTUAL.id, { method: 'PATCH', body: JSON.stringify({
        local: PED_ACTUAL.local, fecha_deseada: PED_ACTUAL.fecha_deseada || null,
        observaciones_generales: PED_ACTUAL.observaciones_generales || null,
        actualizado_en: new Date().toISOString()
      })});
    }
    await api('requerimiento_items?requerimiento_id=eq.' + PED_ACTUAL.id, { method: 'DELETE' });
    if (validos.length) {
      const payload = validos.map((it, i) => ({
        requerimiento_id: PED_ACTUAL.id, ingrediente_id: it.ingrediente_id,
        cantidad_pedida: parseFloat(it.cantidad_pedida) || 0, unidad: it.unidad || null,
        stock_actual: (it.stock_actual !== '' && it.stock_actual != null) ? (parseFloat(it.stock_actual) || 0) : null,
        comentario_pedido: it.comentario_pedido || null, orden: i
      }));
      await api('requerimiento_items', { method: 'POST', body: JSON.stringify(payload) });
    }
    if (enviar) {
      await api('requerimientos?id=eq.' + PED_ACTUAL.id, { method: 'PATCH', body: JSON.stringify({ estado: 'pendiente', actualizado_en: new Date().toISOString() })});
      toast('\u2713 Pedido enviado', 'success');
      openMisPedidos();
    } else {
      toast('\u2713 Borrador guardado', 'success');
      await recargarPedidoActual();
      renderEditorPedido();
    }
  } catch (e) { toast('No se pudo guardar: ' + ((e && e.message) || e), 'error'); }
  finally { PED_OP_EN_CURSO = false; }
};

window.confirmarPedido = async function() {
  if (PED_OP_EN_CURSO) return;
  const fcEl = document.getElementById('pedFechaComprometida');
  const obsEl = document.getElementById('pedObs');
  if (!fcEl || !fcEl.value) { toast('Poné la fecha comprometida de entrega antes de confirmar', 'warning'); return; }
  leerItemsDesdeDOM();
  const validos = PED_ITEMS.filter(function(it){ return it.ingrediente_id && parseFloat(it.cantidad_pedida) > 0; });
  if (!validos.length) { toast('El pedido no tiene insumos con cantidad', 'warning'); return; }
  const sinUnidad = validos.filter(function(it){ return !it.unidad; });
  if (sinUnidad.length) { toast('Elegí la unidad en: ' + sinUnidad.map(function(it){ return pedInsumoNombre(it.ingrediente_id); }).join(', '), 'warning'); return; }
  PED_OP_EN_CURSO = true;
  try {
    await api('requerimiento_items?requerimiento_id=eq.' + PED_ACTUAL.id, { method: 'DELETE' });
    const payload = validos.map(function(it, i){ return {
      requerimiento_id: PED_ACTUAL.id, ingrediente_id: it.ingrediente_id,
      cantidad_pedida: parseFloat(it.cantidad_pedida) || 0, unidad: it.unidad || null,
      stock_actual: (it.stock_actual !== '' && it.stock_actual != null) ? (parseFloat(it.stock_actual) || 0) : null,
      comentario_pedido: it.comentario_pedido || null, orden: i
    }; });
    await api('requerimiento_items', { method: 'POST', body: JSON.stringify(payload) });
    await api('requerimientos?id=eq.' + PED_ACTUAL.id, { method: 'PATCH', body: JSON.stringify({
      estado: 'confirmado', fecha_comprometida: fcEl.value,
      observaciones_generales: obsEl ? (obsEl.value.trim() || null) : PED_ACTUAL.observaciones_generales,
      actualizado_en: new Date().toISOString()
    })});
    toast('\u2713 Pedido confirmado', 'success');
    openMisPedidos();
  } catch (e) { toast('No se pudo confirmar: ' + ((e && e.message) || e), 'error'); }
  finally { PED_OP_EN_CURSO = false; }
};
window.devolverPedido = async function() {
  const ok = await showConfirm({ title: 'Devolver a borrador', msg: 'El editor podr\u00e1 modificarlo de nuevo. \u00bfSeguimos?', okLabel: 'Devolver' });
  if (!ok) return;
  try {
    await api('requerimientos?id=eq.' + PED_ACTUAL.id, { method: 'PATCH', body: JSON.stringify({ estado: 'borrador', actualizado_en: new Date().toISOString() })});
    toast('Pedido devuelto a borrador', 'success');
    openMisPedidos();
  } catch (e) { toast('No se pudo devolver: ' + ((e && e.message) || e), 'error'); }
};
window.guardarRecepcion = async function(cerrar) {
  if (PED_OP_EN_CURSO) return;
  const cont = document.getElementById('pedItems');
  const blocks = cont.querySelectorAll('.ped-item');
  PED_OP_EN_CURSO = true;
  try {
    for (const b of blocks) {
      const itemId = b.dataset.itemid;
      if (!itemId) continue;
      const rec = b.querySelector('.ped-recibido').value;
      const recibido = (rec !== '') ? (parseFloat(rec) || 0) : null;
      const estadoEl = b.querySelector('.ped-recep-estado');
      const estadoVal = estadoEl ? estadoEl.value : '';

      // Al cerrar, todos los items necesitan estado
      if (cerrar && !estadoVal) {
        const nombre = b.querySelector('.ped-item-nombre')?.textContent || 'un ítem';
        toast('Seleccioná el estado de recepción para: ' + nombre, 'error');
        return;
      }

      const costoEl = b.querySelector('.ped-recep-costo');
      const costoVal = costoEl && costoEl.value !== '' ? (parseFloat(costoEl.value) || 0) : null;
      const patch = {
        cantidad_recibida: recibido,
        costo_unitario: costoVal,
        comentario_recepcion: b.querySelector('.ped-recep-coment').value.trim() || null,
        recibido_en: (recibido != null || estadoVal) ? new Date().toISOString() : null
      };
      // Solo incluir estado_recepcion si fue seleccionado (evita NOT NULL error)
      if (estadoVal) patch.estado_recepcion = estadoVal;

      await api('requerimiento_items?id=eq.' + itemId, { method: 'PATCH', body: JSON.stringify(patch)});
    }
    if (cerrar) {
      await api('requerimientos?id=eq.' + PED_ACTUAL.id, { method: 'PATCH', body: JSON.stringify({ estado: 'completado', actualizado_en: new Date().toISOString() })});
      toast('\u2713 Pedido recibido y cerrado', 'success');
      openMisPedidos();
    } else {
      toast('\u2713 Recepci\u00f3n guardada', 'success');
      await recargarPedidoActual();
      renderEditorPedido();
    }
  } catch (e) { toast('No se pudo guardar la recepci\u00f3n: ' + ((e && e.message) || e), 'error'); }
  finally { PED_OP_EN_CURSO = false; }
};
window.eliminarAccesoHuerfano = async function(userId) {
  if (!isMaster() && !isAdmin()) return;
  const u = (ADMIN_USUARIOS_CACHE || []).find(x => x.id === userId);
  const nombre = u ? (u.username || 'este usuario') : 'este usuario';
  const ok = await showConfirm({
    title: 'Eliminar acceso',
    msg: 'Vas a eliminar el acceso de @' + nombre + ' a la app. No tiene ficha de empleado asociada. ¿Confirmar?',
    danger: true, okLabel: 'Eliminar', cancelLabel: 'Cancelar'
  });
  if (!ok) return;
  try {
    await api('roster_usuarios?id=eq.' + userId, { method: 'DELETE' });
    ADMIN_USUARIOS_CACHE = (ADMIN_USUARIOS_CACHE || []).filter(u => u.id !== userId);
    construirPersonas();
    renderPersonal();
    toast('Acceso eliminado', 'success');
  } catch (e) {
    toast('No se pudo eliminar: ' + ((e && e.message) || e), 'error');
  }
};

window.eliminarPedido = async function() {
  if (!PED_ACTUAL.id) { openMisPedidos(); return; }
  const ok = await showConfirm({ title: 'Eliminar pedido', msg: 'Se va a eliminar este borrador. \u00bfSeguro?', danger: true, okLabel: 'Eliminar' });
  if (!ok) return;
  try {
    await api('requerimientos?id=eq.' + PED_ACTUAL.id, { method: 'PATCH', body: JSON.stringify({ activo: false })});
    toast('Pedido eliminado', 'success');
    openMisPedidos();
  } catch (e) { toast('No se pudo eliminar', 'error'); }
};



// ---- Eliminar persona (Master/Admin): borra ficha + acceso de forma permanente ----
window.eliminarPersona = async function(empId, userId) {
  if (!isMaster() && !isAdmin()) return;
  const p = PERSONAS_CACHE.find(x => x.empleado && x.empleado.id === empId);
  const nombre = p ? p.nombreCompleto : 'esta persona';
  const ok = await showConfirm({
    title: 'Dar de baja',
    msg: 'Vas a dar de baja a ' + nombre + '. Si no tiene historial se elimina por completo; si tiene turnos o propinas cargadas, se da de baja: sale del roster y de propinas, se le quita el acceso y se conserva el historial. En ambos casos deja de figurar en el listado.',
    danger: true, okLabel: 'Dar de baja', cancelLabel: 'Cancelar'
  });
  if (!ok) return;
  try {
    let baja = false;
    if (userId) {
      try { await api('roster_usuarios?id=eq.' + userId, { method: 'DELETE' }); }
      catch (_) { await api('roster_usuarios?id=eq.' + userId, { method: 'PATCH', body: JSON.stringify({ activo: false }) }); baja = true; }
    }
    try { await api('empleados?id=eq.' + empId, { method: 'DELETE' }); }
    catch (_) { await api('empleados?id=eq.' + empId, { method: 'PATCH', body: JSON.stringify({ activo: false }) }); baja = true; }
    ADMIN_EMPLEADOS_CACHE = (ADMIN_EMPLEADOS_CACHE || []).filter(e => e.id !== empId);
    if (userId) ADMIN_USUARIOS_CACHE = (ADMIN_USUARIOS_CACHE || []).filter(u => u.id !== userId);
    construirPersonas();
    renderPersonal();
    toast(baja ? 'Dada de baja: fuera de roster y propinas, historial conservado.' : 'Persona eliminada', 'success');
  } catch (e) {
    toast('No se pudo dar de baja: ' + ((e && e.message) || e), 'error');
    try { openPersonal(); } catch (_) {}
  }
};


// ============================================
// MI STOCK (stock_articulos + stock_conteos)
// ============================================
function puedeGestionarStock() {
  return isMaster() || isAdmin() || (currentUser && currentUser.editor_stock === true);
}
function stockLocalesPermitidos() {
  const activos = getLocalesActivos();
  if (isMaster() || isAdmin()) return activos;
  const mios = (currentUser && currentUser.locales_asignados) || [];
  return activos.filter(l => mios.indexOf(l) !== -1);
}
let STOCK_TAB = 'cargar', STOCK_LOCAL = '';
let STOCK_ARTICULOS = [], STOCK_CONTEOS_LOCAL = {}, STOCK_ART_EDIT = null;

async function openMiStock() {
  if (!puedeGestionarStock()) { showDashboard(); return; }
  showView('vMiStock');
  const esAdmin = isMaster() || isAdmin();
  document.getElementById('stockTabs').style.display = esAdmin ? 'flex' : 'none';
  STOCK_TAB = 'inventario';
  document.querySelectorAll('#stockTabs .stock-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === 'inventario'));
  const deps = stockDepositos();
  ST_DEP = deps.length ? deps[0] : '';
  await stockCargarInsumosCache();
  stockRender();
}
async function cargarStockArticulos() {
  try { STOCK_ARTICULOS = await api('stock_articulos?select=*&order=nombre.asc') || []; }
  catch (e) { STOCK_ARTICULOS = []; console.warn('stock articulos:', e); }
}
async function cargarConteosLocal(local) {
  STOCK_CONTEOS_LOCAL = {};
  try {
    const rows = await api('stock_conteos?local=eq.' + encodeURIComponent(local) + '&select=*&order=fecha.desc') || [];
    rows.forEach(r => {
      if (!STOCK_CONTEOS_LOCAL[r.articulo_id]) STOCK_CONTEOS_LOCAL[r.articulo_id] = [];
      STOCK_CONTEOS_LOCAL[r.articulo_id].push(r);
    });
  } catch (e) { console.warn('conteos:', e); }
}
window.stockCambiarTab = function(tab) {
  STOCK_TAB = tab;
  document.querySelectorAll('#stockTabs .stock-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  stockRender();
};
window.stockOnChangeLocal = function() {
  STOCK_LOCAL = document.getElementById('stockLocalSel').value;
  if (STOCK_TAB === 'reportes' && (isMaster() || isAdmin())) stockRenderReportes();
  else stockRenderCargar();
};
function stockRender() {
  const tab = (isMaster() || isAdmin()) ? STOCK_TAB : 'inventario';
  if (tab === 'ingreso') stockRenderIngreso();
  else if (tab === 'maestro') stockRenderMaestro();
  else if (tab === 'transferencias') { TR_TARGET = 'stockBody'; stockRenderTransfer(); }
  else if (tab === 'reportes') stockRenderReportes();
  else stockRenderInventario();
}

// ========================================================
// NUEVO MÓDULO DE STOCK — sub-depósitos (Inventario / Ingreso)
// ========================================================
let ST_DEP = '', ST_ESTADO = [], ST_INSUMOS = {}, ST_SUBC = {}, ST_INS_CARGADO = false;
function _stockLocalesOperativos() {
  const tr = (typeof getSlugTransversal === 'function') ? getSlugTransversal() : 'TRANSVERSAL';
  return (getLocalesActivos() || []).filter(function(l){ return l !== tr && l !== '1-AZUCA' && l !== 'DEPOSITO'; });
}
function stockDepositos() {
  const base = ['DEPOSITO'].concat(_stockLocalesOperativos());
  if (isMaster() || isAdmin()) return base;
  const mios = (currentUser && currentUser.locales_asignados) || [];
  return base.filter(function(d){ return mios.indexOf(d) !== -1; });
}
function stockDepLabel(d){ return d === 'DEPOSITO' ? 'Depósito Central' : (LOCAL_LABELS[d] || d); }
async function stockCargarInsumosCache() {
  if (ST_INS_CARGADO) return;
  try {
    const arts = await apiAll('maestro_articulos?select=id,nombre,formato,unidad_base,cant_por_envase,subcuenta_id,costo_unidad_base,costo_envase&activo=eq.true&order=nombre.asc') || [];
    ST_INSUMOS = {}; arts.forEach(function(a){ ST_INSUMOS[a.id] = a; });
    if (!PLAN_CUENTAS || !PLAN_CUENTAS.length) { try { PLAN_CUENTAS = await api('plan_cuentas?order=grupo,orden,nombre') || []; } catch (e) {} }
    ST_SUBC = {};
    (PLAN_CUENTAS || []).forEach(function(c){ if (c.parent_id) { const p = (PLAN_CUENTAS || []).find(function(x){ return x.id === c.parent_id; }); ST_SUBC[c.id] = (p ? p.nombre + ' / ' : '') + c.nombre; } });
    ST_INS_CARGADO = true;
  } catch (e) { console.warn('insumos cache', e); }
}
function _stockInsNombre(id){ const a = ST_INSUMOS[id]; return a ? a.nombre : ('#' + id); }
// Etiqueta única de un insumo para los selectores: "Nombre · Formato" (así conviven varias presentaciones del mismo nombre).
function _insLabel(a){ if (!a) return ''; return a.formato ? (a.nombre + ' · ' + a.formato) : a.nombre; }
// Resuelve un insumo a partir de lo tecleado: primero por etiqueta exacta (nombre·formato), luego por nombre si es único.
function _insResolve(list, txt){
  const t = (txt || '').trim().toLowerCase();
  if (!t) return null;
  let a = list.find(function(x){ return _insLabel(x).toLowerCase() === t; });
  if (a) return a;
  const byName = list.filter(function(x){ return (x.nombre || '').toLowerCase() === t; });
  if (byName.length === 1) return byName[0];
  return null; // nombre ambiguo (varias presentaciones): obliga a elegir la etiqueta con formato
}
// El Stock/Transferencias se cuenta por ENVASE/UNIDAD (ej. bidón, bolsa, caja) y se valoriza al costo del envase.
// Las recetas NO se tocan: siguen usando la unidad base (lt/gr) del Maestro.
// Costo por UNIDAD/ENVASE (lo que vale 1 bidón/balde/caja). Si no está cargado el costo del envase,
// se calcula como costo por unidad base × cantidad por envase (ej: $10.360/lt × 5 lt = $51.800 el balde).
function _stockCostoUnit(a){ if (!a) return 0; const ce = parseFloat(a.costo_envase); if (!isNaN(ce) && ce > 0) return ce; const cub = parseFloat(a.costo_unidad_base) || 0; const n = parseFloat(a.cant_por_envase) || 1; return Math.round(cub * (n > 0 ? n : 1)); }
function _stockEquiv(a){ if (!a) return ''; const n = parseFloat(a.cant_por_envase) || 0; return (n > 0 && a.unidad_base) ? ('1 u = ' + fmtCant(n) + ' ' + a.unidad_base) : ''; }
function _stockDatalist(id){ return '<datalist id="' + id + '">' + Object.keys(ST_INSUMOS).map(function(k){ return '<option value="' + esc(_insLabel(ST_INSUMOS[k])) + '">'; }).join('') + '</datalist>'; }

let ST_INV_CTX = {}, ST_INV_BODY = null;
async function stockRenderInventario(opts) {
  opts = opts || {};
  ST_INV_CTX = opts;
  const targetId = opts.target || 'stockBody';
  const fixedDep = opts.fixedDep || null;
  const body = document.getElementById(targetId); if (!body) return;
  ST_INV_BODY = body;
  let deps;
  if (fixedDep) { deps = [fixedDep]; ST_DEP = fixedDep; }
  else {
    deps = stockDepositos();
    if (!deps.length) { body.innerHTML = '<div class="empty-list">No tenés depósitos asignados.</div>'; return; }
    if (deps.indexOf(ST_DEP) === -1) ST_DEP = deps[0];
  }
  const depControl = fixedDep ? '' :
    '<label class="field"><span class="field-label">Depósito</span><select id="stockDepSel" onchange="stockOnChangeDep()">' +
      deps.map(function(d){ return '<option value="' + esc(d) + '"' + (d === ST_DEP ? ' selected' : '') + '>' + esc(stockDepLabel(d)) + '</option>'; }).join('') +
    '</select></label>';
  body.innerHTML =
    (opts.topHTML || '') + depControl +
    '<div style="margin:8px 0 10px"><input id="stockInvBuscar" placeholder="Buscar insumo (del depósito o de todo el Maestro)…" oninput="stockRenderInventarioLista(this)" style="width:100%" autocomplete="off"></div>' +
    '<div id="stockInvLista"><div class="loading">Cargando...</div></div>';
  try { ST_ESTADO = await api('stock_estado?deposito=eq.' + encodeURIComponent(ST_DEP) + '&select=*') || []; } catch (e) { ST_ESTADO = []; }
  await stockAplicarMovimientosVivos(ST_DEP, ST_ESTADO);
  stockRenderInventarioLista();
  if (typeof opts.after === 'function') opts.after();
}
// Calcula ingresos/egresos AL VUELO desde el libro de movimientos (no desde un número guardado que se puede desajustar).
// ingresos/egresos = lo que entró/salió DESPUÉS del último conteo de cada insumo. Fuente real:
//  · transferencias: salida del Depósito Central / entrada al local destino
//  · facturas de compra (ingreso_compra / ingreso_factura) y notas de crédito (egreso_factura)
// Así el disponible nunca puede quedar descuadrado: se recalcula cada vez que se muestra el inventario.
async function stockAplicarMovimientosVivos(dep, estado){
  if (!estado) return;
  const num = function(x){ return parseFloat(x) || 0; };
  let tr = [], ti = [], mv = [];
  try {
    tr = await apiAll('transferencias?select=id,local_destino,creado_en') || [];
    ti = await apiAll('transferencia_items?select=transferencia_id,articulo_id,cantidad') || [];
    mv = await apiAll('stock_movimientos?deposito=eq.' + encodeURIComponent(dep) + '&tipo=in.(ingreso_factura,ingreso_compra,egreso_factura)&select=articulo_id,tipo,cantidad,fecha,creado_en') || [];
  } catch (e) { return; }
  const trById = {}; tr.forEach(function(t){ trById[t.id] = t; });
  // Insumos con movimiento en este depósito pero sin fila de inventario → crear la fila (así nunca "desaparece" algo que entró/salió).
  const tiene = {}; estado.forEach(function(e){ tiene[e.articulo_id] = 1; });
  const movidos = {};
  ti.forEach(function(it){ const t = trById[it.transferencia_id]; if (!t) return; if (dep === 'DEPOSITO' || t.local_destino === dep) movidos[it.articulo_id] = 1; });
  mv.forEach(function(m){ movidos[m.articulo_id] = 1; });
  const faltan = Object.keys(movidos).filter(function(id){ return !tiene[id]; }).map(function(id){ return parseInt(id, 10); });
  if (faltan.length) {
    const nuevas = faltan.map(function(aid){ return { articulo_id: aid, deposito: dep, saldo_inicial: 0, ingresos: 0, egresos: 0, actualizado_en: new Date().toISOString() }; });
    try { const r = await api('stock_estado?on_conflict=articulo_id,deposito', { method: 'POST', headers: { 'Prefer': 'resolution=merge-duplicates,return=representation' }, body: JSON.stringify(nuevas) }); if (Array.isArray(r)) r.forEach(function(row){ estado.push(row); }); } catch (e) {}
  }
  estado.forEach(function(e){
    const b = e.fecha_stock_final ? new Date(e.fecha_stock_final).getTime() : 0;
    let ing = 0, egr = 0;
    for (let i = 0; i < ti.length; i++) { const it = ti[i]; if (it.articulo_id !== e.articulo_id) continue; const t = trById[it.transferencia_id]; if (!t || new Date(t.creado_en).getTime() <= b) continue; if (dep === 'DEPOSITO') egr += num(it.cantidad); else if (t.local_destino === dep) ing += num(it.cantidad); }
    for (let j = 0; j < mv.length; j++) { const m = mv[j]; if (m.articulo_id !== e.articulo_id) continue; if (new Date(m.creado_en || m.fecha).getTime() <= b) continue; if (String(m.tipo).indexOf('egreso') === 0) egr += num(m.cantidad); else ing += num(m.cantidad); }
    e.ingresos = ing; e.egresos = egr;
  });
}
window.stockOnChangeDep = function(){ ST_DEP = document.getElementById('stockDepSel').value; stockRenderInventario(); };
function _stockBtnGuardar(){ return '<button class="btn-primary" style="width:100%;margin-top:10px" onclick="stockGuardarConteo()"><i class="ti ti-device-floppy"></i> Guardar conteo</button>'; }
function stockRenderInventarioLista(inp) {
  // Si viene del input (oninput), usar ESE campo: su contenedor y su valor tecleado (así no se
  // confunde la caja de Mi Stock con la del Depósito Central, que comparten id en dos vistas).
  let root, q;
  if (inp && inp.closest) {
    root = inp.closest('#dcBody') || inp.closest('#stockBody') || ST_INV_BODY || document;
    ST_INV_BODY = root;
    q = ((inp.value || '')).toLowerCase().trim();
  } else {
    root = ST_INV_BODY || document;
    q = ((root.querySelector('#stockInvBuscar') || {}).value || '').toLowerCase().trim();
  }
  const cont = root.querySelector('#stockInvLista'); if (!cont) return;
  // Solo insumos ACTIVOS del Maestro (ST_INSUMOS ya se carga con activo=true): así un insumo borrado/duplicado desaparece del inventario.
  let rows = ST_ESTADO.filter(function(e){ return ST_INSUMOS[e.articulo_id]; });
  if (q) rows = rows.filter(function(e){ return _stockInsNombre(e.articulo_id).toLowerCase().indexOf(q) >= 0; });
  rows.sort(function(a, b){ return _stockInsNombre(a.articulo_id).localeCompare(_stockInsNombre(b.articulo_id)); });
  // Resultados del Maestro que todavía NO están en este depósito (para agregarlos y contarlos acá mismo)
  let extra = '';
  if (q) {
    const yaIds = {}; ST_ESTADO.forEach(function(e){ yaIds[String(e.articulo_id)] = 1; });
    const faltan = Object.keys(ST_INSUMOS).map(function(k){ return ST_INSUMOS[k]; })
      .filter(function(a){ return !yaIds[String(a.id)] && (a.nombre || '').toLowerCase().indexOf(q) >= 0; })
      .sort(function(a, b){ return (a.nombre || '').localeCompare(b.nombre || ''); }).slice(0, 25);
    if (faltan.length) {
      extra = '<div style="font-size:11.5px;color:var(--c-sand);margin:4px 0 6px">Agregar al depósito (del Maestro):</div>' +
        faltan.map(function(a){
          return '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 10px;border:1px dashed var(--c-cream-border);border-radius:9px;margin-bottom:6px">' +
            '<span style="font-size:12.5px;color:var(--c-cream)">' + esc(a.nombre) + (a.formato ? '<br><span style="font-size:10.5px;color:var(--c-muted)">' + esc(a.formato) + '</span>' : '') + '</span>' +
            '<button class="btn-ghost" style="padding:5px 10px;font-size:12px;white-space:nowrap" onclick="stockAgregarInsumo(' + JSON.stringify(_insLabel(a)) + ')"><i class="ti ti-plus"></i> Contar</button>' +
          '</div>';
        }).join('');
    }
  }
  if (!rows.length) { cont.innerHTML = (extra || ('<div class="empty-list">' + (ST_ESTADO.length ? 'Nada del depósito coincide.' : 'Este depósito todavía no tiene insumos. Buscá un insumo arriba para agregarlo, o cargá un ingreso.') + '</div>')); return; }
  cont.innerHTML = rows.map(function(e){
    const a = ST_INSUMOS[e.articulo_id] || {};
    const si = parseFloat(e.saldo_inicial) || 0, ing = parseFloat(e.ingresos) || 0, egr = parseFloat(e.egresos) || 0;
    const disp = si + ing - egr;
    const sub = a.subcuenta_id ? (ST_SUBC[a.subcuenta_id] || '') : '';
    const un = 'unid.';
    const equiv = _stockEquiv(a);
    const fecha = e.fecha_stock_final ? pedFecha(e.fecha_stock_final) : '—';
    return '<div class="stk-card" style="border:1px solid var(--c-cream-border);border-radius:10px;padding:10px 12px;margin-bottom:8px">' +
      '<div style="font-weight:700;color:var(--c-cream)">' + esc(_stockInsNombre(e.articulo_id)) + '</div>' +
      (sub ? '<div style="font-size:11px;color:var(--c-sand)">' + esc(sub) + '</div>' : '') +
      '<div style="font-size:11px;color:var(--c-muted);margin-bottom:6px">' + (a.formato ? esc(a.formato) : 'Por unidad') + (equiv ? ' · ' + esc(equiv) : '') + '</div>' +
      '<div style="display:flex;gap:12px;font-size:12px;color:var(--c-sand);margin-bottom:6px">' +
        '<span>Saldo inicial<br><b style="color:var(--c-cream)">' + fmtCant(si) + '</b></span>' +
        '<span>Ingresos<br><b style="color:#4CAF7A">' + fmtCant(ing) + '</b></span>' +
        '<span>Egresos<br><b style="color:#E5906B">' + fmtCant(egr) + '</b></span>' +
        '<span>Disponible<br><b style="color:var(--c-cream)">' + fmtCant(disp) + '</b></span>' +
        '<span>Dif.<br><b class="stk-egr" style="color:var(--c-muted)">—</b></span>' +
      '</div>' +
      '<div style="display:flex;gap:8px;align-items:center">' +
        '<input class="stk-sf" type="number" step="any" min="0" data-est="' + e.id + '" data-art="' + e.articulo_id + '" data-si="' + si + '" data-ing="' + ing + '" data-egr="' + egr + '" data-disp="' + disp + '" placeholder="Stock real — contar o corregir' + (un ? ' (' + esc(un) + ')' : '') + '" oninput="stockCalcEgreso(this)" style="flex:1">' +
        '<button class="btn-ghost" style="padding:7px 10px" onclick="stockVerMov(' + e.articulo_id + ')" title="Movimientos"><i class="ti ti-history"></i></button>' +
      '</div>' +
      '<div style="font-size:10.5px;color:var(--c-muted);margin-top:4px">Último conteo: ' + fecha + '</div>' +
    '</div>';
  }).join('') + _stockBtnGuardar() + (extra ? '<div style="margin-top:14px">' + extra + '</div>' : '');
}
// Exponer en window: el oninput inline del buscador la invoca desde el ámbito global.
window.stockRenderInventarioLista = stockRenderInventarioLista;
window.stockCalcEgreso = function(inp){
  // "Dif." = stock real contado − disponible teórico (saldo inicial + ingresos − egresos).
  // Negativo = falta (merma); positivo = sobra (ajuste a favor).
  const card = inp.closest('.stk-card'); const egrEl = card.querySelector('.stk-egr');
  const disp = parseFloat(inp.dataset.disp) || 0;
  const sf = parseFloat(inp.value);
  if (isNaN(sf)) { egrEl.textContent = '—'; egrEl.style.color = 'var(--c-muted)'; return; }
  const dif = Math.round((sf - disp) * 100) / 100;
  egrEl.textContent = (dif > 0 ? '+' : '') + fmtCant(dif);
  egrEl.style.color = dif < 0 ? 'var(--c-error)' : (dif > 0 ? '#C8A32C' : 'var(--c-cream)');
};
window.stockAgregarInsumo = async function(nombre){
  const nom = (nombre || '').trim(); if (!nom) return;
  const art = _insResolve(Object.keys(ST_INSUMOS).map(function(k){ return ST_INSUMOS[k]; }), nom);
  const addInp = document.getElementById('stockAddIns'); if (addInp) addInp.value = '';
  if (!art) { toast('Hay varias presentaciones con ese nombre: elegí la del formato correcto de la lista', 'warning'); return; }
  if (ST_ESTADO.some(function(e){ return String(e.articulo_id) === String(art.id); })) { toast('Ese insumo ya está en el depósito', 'warning'); return; }
  const qPrev = (((ST_INV_BODY || document).querySelector('#stockInvBuscar') || {}).value || '');
  try {
    await api('stock_estado', { method: 'POST', body: JSON.stringify({ articulo_id: art.id, deposito: ST_DEP, saldo_inicial: 0, ingresos: 0 }) });
    await stockRenderInventario(ST_INV_CTX);
    const qEl = (ST_INV_BODY || document).querySelector('#stockInvBuscar'); if (qEl) { qEl.value = qPrev; stockRenderInventarioLista(); }
  } catch (e) { toast('No se pudo agregar: ' + ((e && e.message) || e), 'error'); }
};
window.stockGuardarConteo = async function(){
  const inputs = (ST_INV_BODY || document).querySelectorAll('#stockInvLista .stk-sf');
  const now = new Date().toISOString();
  const movs = [], patches = [];
  inputs.forEach(function(inp){
    const sf = inp.value; if (sf === '' || isNaN(parseFloat(sf))) return;
    const est = ST_ESTADO.find(function(e){ return String(e.id) === String(inp.dataset.est); }); if (!est) return;
    const si = parseFloat(est.saldo_inicial) || 0, ing = parseFloat(est.ingresos) || 0, egre = parseFloat(est.egresos) || 0, sfv = parseFloat(sf);
    const dif = sfv - (si + ing - egre); // diferencia entre lo contado y lo disponible teórico
    movs.push({ articulo_id: parseInt(inp.dataset.art, 10), deposito: ST_DEP, tipo: 'conteo', cantidad: dif, saldo_inicial: si, ingresos: ing, egreso: egre, stock_final: sfv, fecha: now, creado_por: currentUser ? currentUser.id : null });
    patches.push({ id: est.id, sfv: sfv });
  });
  if (!movs.length) { toast('Cargá al menos un stock final', 'warning'); return; }
  try {
    await api('stock_movimientos', { method: 'POST', body: JSON.stringify(movs) });
    for (let i = 0; i < patches.length; i++) {
      await api('stock_estado?id=eq.' + patches[i].id, { method: 'PATCH', body: JSON.stringify({ saldo_inicial: patches[i].sfv, ingresos: 0, egresos: 0, stock_final: patches[i].sfv, fecha_stock_final: now, actualizado_en: now }) });
    }
    toast('✓ Conteo guardado', 'success');
    await stockRenderInventario(ST_INV_CTX);
  } catch (e) { toast('No se pudo guardar: ' + ((e && e.message) || e), 'error'); }
};
function stockRenderIngreso() {
  const body = document.getElementById('stockBody');
  const deps = stockDepositos();
  body.innerHTML =
    '<div class="cierre-hint" style="margin-bottom:10px"><i class="ti ti-info-circle"></i> Registrá una entrada de insumo (compra a proveedor). Se cuenta por <b>unidad/envase</b> (bidón, bolsa, caja). Suma stock en el depósito.</div>' +
    '<label class="field"><span class="field-label">Depósito</span><select id="ingDep">' + deps.map(function(d){ return '<option value="' + esc(d) + '">' + esc(stockDepLabel(d)) + '</option>'; }).join('') + '</select></label>' +
    '<label class="field"><span class="field-label">Insumo</span><input id="ingIns" list="stockIngDatalist" placeholder="Nombre del insumo" autocomplete="off"></label>' + _stockDatalist('stockIngDatalist') +
    '<div style="display:flex;gap:8px"><label class="field" style="flex:1"><span class="field-label">Cantidad (unidades)</span><input id="ingCant" type="number" step="any" min="0"></label>' +
    '<label class="field" style="flex:1"><span class="field-label">Fecha</span><input id="ingFecha" type="date" value="' + hoyStr() + '"></label></div>' +
    '<label class="field"><span class="field-label">Detalle (opcional)</span><input id="ingDet" placeholder="Proveedor / remito" autocomplete="off"></label>' +
    '<div class="login-error" id="ingError"></div>' +
    '<button class="btn-primary" style="width:100%" onclick="stockGuardarIngreso()"><i class="ti ti-plus"></i> Registrar ingreso</button>';
}
window.stockGuardarIngreso = async function(){
  const dep = document.getElementById('ingDep').value;
  const nom = document.getElementById('ingIns').value.trim();
  const cant = parseFloat(document.getElementById('ingCant').value);
  const fecha = document.getElementById('ingFecha').value || hoyStr();
  const det = document.getElementById('ingDet').value.trim();
  const err = document.getElementById('ingError'); err.textContent = '';
  const art = _insResolve(Object.keys(ST_INSUMOS).map(function(k){ return ST_INSUMOS[k]; }), nom);
  if (!art) { err.textContent = 'Elegí un insumo de la lista (si hay varias presentaciones, elegí la del formato correcto).'; return; }
  if (isNaN(cant) || cant <= 0) { err.textContent = 'Poné una cantidad válida.'; return; }
  try {
    const cur = await api('stock_estado?articulo_id=eq.' + art.id + '&deposito=eq.' + encodeURIComponent(dep) + '&select=*') || [];
    if (cur.length) {
      await api('stock_estado?id=eq.' + cur[0].id, { method: 'PATCH', body: JSON.stringify({ ingresos: (parseFloat(cur[0].ingresos) || 0) + cant, actualizado_en: new Date().toISOString() }) });
    } else {
      await api('stock_estado', { method: 'POST', body: JSON.stringify({ articulo_id: art.id, deposito: dep, saldo_inicial: 0, ingresos: cant }) });
    }
    await api('stock_movimientos', { method: 'POST', body: JSON.stringify({ articulo_id: art.id, deposito: dep, tipo: 'ingreso_compra', cantidad: cant, fecha: fecha + 'T12:00:00Z', detalle: det || null, creado_por: currentUser ? currentUser.id : null }) });
    toast('✓ Ingreso registrado', 'success');
    document.getElementById('ingIns').value = ''; document.getElementById('ingCant').value = ''; document.getElementById('ingDet').value = '';
  } catch (e) { err.textContent = 'No se pudo: ' + ((e && e.message) || e); }
};
window.stockVerMov = async function(artId){
  document.getElementById('stockMovTitulo').textContent = 'Movimientos · ' + _stockInsNombre(artId);
  const body = document.getElementById('stockMovBody'); body.innerHTML = '<div class="loading">Cargando...</div>';
  document.getElementById('modalStockMov').classList.add('show');
  let movs = [];
  try { movs = await api('stock_movimientos?articulo_id=eq.' + artId + '&deposito=eq.' + encodeURIComponent(ST_DEP) + '&order=fecha.desc&limit=100') || []; } catch (e) {}
  if (!movs.length) { body.innerHTML = '<div class="empty-list">Sin movimientos en este depósito.</div>'; return; }
  const lbl = { ingreso_compra: 'Ingreso (compra)', ingreso_transfer: 'Ingreso (transferencia)', egreso_transfer: 'Egreso (transferencia)', conteo: 'Conteo' };
  body.innerHTML = movs.map(function(m){
    const es = m.tipo === 'conteo';
    const detalle = es
      ? ('SI ' + fmtCant(m.saldo_inicial) + ' + Ing ' + fmtCant(m.ingresos) + ' − SF ' + fmtCant(m.stock_final) + ' = <b>Egreso ' + fmtCant(m.egreso) + '</b>')
      : ((lbl[m.tipo] || m.tipo) + ': <b>' + fmtCant(m.cantidad) + '</b>' + (m.detalle ? ' · ' + esc(m.detalle) : ''));
    return '<div style="padding:8px 2px;border-bottom:1px solid var(--c-cream-border);font-size:12.5px">' +
      '<span style="color:var(--c-sand)">' + pedFecha(m.fecha) + '</span> · ' + detalle + '</div>';
  }).join('');
};

// ============================================
// MAESTRO DE ARTÍCULOS (tabla maestro_articulos, lista paralela — NO toca ingredientes ni EERR)
// ============================================
let MAESTRO_ARTS = [], MAESTRO_ART_EDIT = null, MAESTRO_Q = '', MAESTRO_SUBCUENTAS = [], MAESTRO_PREFIX = {};
// Construye, para cada subcuenta (plan actual de 3 niveles), su prefijo CUA de 4 niveles: Capitulo.Rubro.Cuenta.Subcuenta.
function maConstruirPrefijos() {
  MAESTRO_SUBCUENTAS = []; MAESTRO_PREFIX = {};
  const plan = (typeof PLAN_CUENTAS !== 'undefined' && PLAN_CUENTAS) ? PLAN_CUENTAS : [];
  if (!plan.length) return;
  const cuentas = plan.filter(function(c){ return !c.parent_id; });
  const subs = plan.filter(function(c){ return c.parent_id; });
  // orden de rubros (grupos) por primera aparición
  const grupos = [];
  cuentas.slice().sort(function(a,b){ return (a.orden||0)-(b.orden||0); }).forEach(function(c){ if (grupos.indexOf(c.grupo) === -1) grupos.push(c.grupo); });
  const pad = function(n, w){ return String(n).padStart(w, '0'); };
  // capítulo: EGRESOS=5 por defecto (estos artículos son costos); INGRESOS=4 si el grupo lo indica.
  const capDe = function(g){ const s = (g || '').toLowerCase(); if (s.indexOf('ingreso') >= 0 || s.indexOf('venta') >= 0) return 4; return 5; };
  cuentas.forEach(function(c){
    const rubroIdx = grupos.indexOf(c.grupo) + 1;
    const cuentasGrupo = cuentas.filter(function(x){ return x.grupo === c.grupo; }).sort(function(a,b){ return (a.orden||0)-(b.orden||0); });
    const cuentaIdx = cuentasGrupo.findIndex(function(x){ return x.id === c.id; }) + 1;
    const subsCuenta = subs.filter(function(x){ return x.parent_id === c.id; }).sort(function(a,b){ return (a.orden||0)-(b.orden||0); });
    subsCuenta.forEach(function(sc, i){
      // Formato CUA: Capítulo(1) . Rubro(2) . Cuenta(2) . Subcuenta(2) . Artículo(4)  → 0.00.00.00.0000
      const prefijo = capDe(c.grupo) + '.' + pad(rubroIdx, 2) + '.' + pad(cuentaIdx, 2) + '.' + pad(i + 1, 2);
      MAESTRO_PREFIX[sc.id] = prefijo;
      MAESTRO_SUBCUENTAS.push({ id: sc.id, nombre: sc.nombre, cuenta: c.nombre, grupo: c.grupo, prefijo: prefijo });
    });
  });
  MAESTRO_SUBCUENTAS.sort(function(a, b){ return (a.cuenta + ' ' + a.nombre).localeCompare(b.cuenta + ' ' + b.nombre, 'es'); });
}
async function maCargar() {
  if (typeof PLAN_CUENTAS === 'undefined' || !PLAN_CUENTAS || !PLAN_CUENTAS.length) {
    try { PLAN_CUENTAS = await api('plan_cuentas?order=grupo,orden,nombre') || []; } catch (e) {}
  }
  maConstruirPrefijos();
  try { MAESTRO_ARTS = await apiAll('maestro_articulos?select=*&order=nombre.asc') || []; }
  catch (e) { MAESTRO_ARTS = []; console.warn('maestro_articulos:', e); }
}
function maSubLabel(id) {
  const s = MAESTRO_SUBCUENTAS.find(function(x){ return String(x.id) === String(id); });
  return s ? (s.cuenta + ' › ' + s.nombre) : '';
}
window.onBuscarMaestro = function(v){ MAESTRO_Q = (v || '').trim().toLowerCase(); maRenderLista(); };
async function stockRenderMaestro() {
  const body = document.getElementById('stockBody');
  body.innerHTML = '<div class="loading">Cargando maestro...</div>';
  await maCargar();
  body.innerHTML =
    '<div class="cierre-hint" style="margin-bottom:10px"><i class="ti ti-info-circle"></i> Los insumos se cargan desde <b>Administración → Insumos</b>. Acá los consultás y, con permiso, los editás.</div>' +
    '<label class="field" style="margin-bottom:6px"><input type="text" id="maBuscar" placeholder="Buscar por nombre, proveedor o CUA…" oninput="onBuscarMaestro(this.value)" autocomplete="off"></label>' +
    '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">' +
      '<span style="font-size:11.5px;color:var(--c-muted)" id="maConteo"></span>' +
      '<button class="btn-ghost" style="padding:5px 11px;font-size:12px" onclick="maDescargarExcel()"><i class="ti ti-file-spreadsheet"></i> Excel</button>' +
    '</div>' +
    '<div id="maLista"></div>';
  maRenderLista();
}
function maRenderLista() {
  const cont = document.getElementById('maLista');
  if (!cont) return;
  let lista = MAESTRO_ARTS;
  if (MAESTRO_Q) {
    lista = MAESTRO_ARTS.filter(function(a){
      const hay = ((a.nombre || '') + ' ' + (a.formato || '') + ' ' + (a.proveedor || '') + ' ' + (a.cua || '')).toLowerCase();
      return hay.indexOf(MAESTRO_Q) >= 0;
    });
  }
  const cnt = document.getElementById('maConteo');
  if (cnt) cnt.textContent = lista.length + ' de ' + MAESTRO_ARTS.length + ' insumos';
  if (!lista.length) { cont.innerHTML = '<div class="empty-list">No hay insumos' + (MAESTRO_Q ? ' que coincidan.' : ' todavía.') + '</div>'; return; }
  // contar presentaciones por nombre (para marcar principal / alternativas)
  const _nkk = function(s){ return (s || '').toString().trim().toLowerCase().replace(/\s+/g, ' '); };
  const _presCount = {}; MAESTRO_ARTS.forEach(function(x){ if (x.activo) _presCount[_nkk(x.nombre)] = (_presCount[_nkk(x.nombre)] || 0) + 1; });
  cont.innerHTML = lista.map(function(a){
    const inact = a.activo ? '' : ' <span style="color:var(--c-muted);font-weight:400;font-size:11px;">(inactivo)</span>';
    const cub = (a.costo_unidad_base != null) ? _cmpMoney(a.costo_unidad_base) + (a.unidad_base ? ' / ' + esc(a.unidad_base) : '') : '';
    const sub = a.subcuenta_id ? maSubLabel(a.subcuenta_id) : '';
    const varias = (_presCount[_nkk(a.nombre)] || 0) > 1;
    const estrella = (varias && a.es_principal) ? '<span title="Presentación principal (recetas)" style="color:#C8A32C">★ </span>' : '';
    const altTag = (varias && !a.es_principal) ? ' <span style="font-size:10px;color:var(--c-muted)">(otra present.)</span>' : '';
    return '<div class="ped-card" onclick="abrirEditarMaestroArt(' + a.id + ')"' + (a.activo ? '' : ' style="opacity:.55;"') + '>' +
      '<div class="ped-card-top"><span class="ped-local">' + estrella + esc(a.nombre) + altTag + inact + '</span>' +
        (a.cua ? '<span style="font-size:11px;color:var(--c-sand);font-family:monospace">' + esc(a.cua) + '</span>' : '<span style="font-size:10px;color:var(--c-muted)">sin CUA</span>') +
      '</div>' +
      '<div class="ped-card-sub">' + esc([a.formato, a.proveedor].filter(Boolean).join(' · ')) + (cub ? ' · ' + cub : '') + '</div>' +
      (sub ? '<div style="font-size:11px;color:var(--c-muted);margin-top:2px">' + esc(sub) + '</div>' : '') +
    '</div>';
  }).join('');
}
function maLlenarSubcuentas(sel) {
  const el = document.getElementById('maSubcuenta');
  if (!el) return;
  el.innerHTML = '<option value="">— Elegí la subcuenta —</option>' + MAESTRO_SUBCUENTAS.map(function(s){
    return '<option value="' + s.id + '"' + (String(s.id) === String(sel) ? ' selected' : '') + '>' + esc(s.cuenta + ' › ' + s.nombre) + '</option>';
  }).join('');
}
function maLlenarProveedores() {
  const dl = document.getElementById('maProvList');
  if (!dl) return;
  const provs = Array.from(new Set(MAESTRO_ARTS.map(function(a){ return a.proveedor; }).filter(Boolean))).sort(function(a,b){ return a.localeCompare(b, 'es'); });
  dl.innerHTML = provs.map(function(p){ return '<option value="' + esc(p) + '"></option>'; }).join('');
}
window.maCalcCostoUnid = function() {
  const env = _parseMoney((document.getElementById('maCostoEnv') || {}).value || '');
  const cant = _parseMoney((document.getElementById('maCant') || {}).value || '');
  const out = document.getElementById('maCostoUnid');
  if (!out) return;
  if (cant > 0 && env > 0) out.value = _fmtMoneyStr(String(Math.round((env / cant) * 100) / 100));
  else out.value = '';
};
window.maPreviewCua = function() {
  const hint = document.getElementById('maCuaHint');
  const cua = document.getElementById('maCua');
  if (MAESTRO_ART_EDIT && cua && cua.value) return; // ya tiene CUA asignado
  const subId = (document.getElementById('maSubcuenta') || {}).value;
  if (subId && MAESTRO_PREFIX[subId]) {
    if (cua) cua.value = '';
    if (hint) hint.textContent = 'Se asignará con el prefijo ' + MAESTRO_PREFIX[subId] + '.#### al guardar.';
  } else if (hint) {
    hint.textContent = 'Lo asigna la app automáticamente (5 niveles), sin repetir nunca. Elegí la subcuenta.';
  }
};
window.abrirNuevoMaestroArt = function() {
  MAESTRO_ART_EDIT = null;
  document.getElementById('maTitulo').textContent = 'Nuevo insumo';
  ['maNombre','maFormato','maUnidad','maCant','maCostoEnv','maCostoUnid','maProveedor','maCua'].forEach(function(id){ const e = document.getElementById(id); if (e) e.value = ''; });
  document.getElementById('maActivo').checked = true;
  const _mp = document.getElementById('maEsPrincipal'); if (_mp) _mp.checked = false;
  maLlenarSubcuentas('');
  maLlenarProveedores();
  document.getElementById('maCuaHint').textContent = 'Lo asigna la app automáticamente (5 niveles), sin repetir nunca. Elegí la subcuenta.';
  document.getElementById('maError').textContent = '';
  document.getElementById('modalMaestroArt').classList.add('show');
};
window.abrirEditarMaestroArt = function(id) {
  const a = MAESTRO_ARTS.find(function(x){ return x.id === id; });
  if (!a) return;
  MAESTRO_ART_EDIT = id;
  document.getElementById('maTitulo').textContent = 'Editar insumo';
  document.getElementById('maNombre').value = a.nombre || '';
  document.getElementById('maFormato').value = a.formato || '';
  document.getElementById('maUnidad').value = a.unidad_base || '';
  document.getElementById('maCant').value = a.cant_por_envase != null ? String(a.cant_por_envase).replace('.', ',') : '';
  document.getElementById('maCostoEnv').value = a.costo_envase != null ? _fmtMoneyStr(String(a.costo_envase)) : '';
  document.getElementById('maCostoUnid').value = a.costo_unidad_base != null ? _fmtMoneyStr(String(a.costo_unidad_base)) : '';
  document.getElementById('maProveedor').value = a.proveedor || '';
  document.getElementById('maCua').value = a.cua || '';
  document.getElementById('maActivo').checked = !!a.activo;
  { const _mp = document.getElementById('maEsPrincipal'); if (_mp) _mp.checked = !!a.es_principal; }
  maLlenarSubcuentas(a.subcuenta_id || '');
  maLlenarProveedores();
  document.getElementById('maCuaHint').textContent = a.cua ? 'CUA ya asignado (no cambia).' : 'Se asignará al guardar según la subcuenta.';
  document.getElementById('maError').textContent = '';
  document.getElementById('modalMaestroArt').classList.add('show');
};
window.closeMaestroArt = function() { document.getElementById('modalMaestroArt').classList.remove('show'); };
// Próximo CUA libre para un prefijo dado (consulta la base; reintenta ante choque de unicidad).
async function maProximoCua(prefijo) {
  let rows = [];
  try { rows = await apiAll('maestro_articulos?cua=like.' + encodeURIComponent(prefijo + '.') + '*&select=cua') || []; } catch (e) {}
  let max = 0;
  rows.forEach(function(r){
    const m = String(r.cua || '').match(/\.(\d+)$/);
    if (m) { const n = parseInt(m[1], 10); if (n > max) max = n; }
  });
  return prefijo + '.' + String(max + 1).padStart(4, '0');
}
window.guardarMaestroArt = async function() {
  const err = document.getElementById('maError'); err.textContent = '';
  const nombre = (document.getElementById('maNombre').value || '').trim();
  if (!nombre) { err.textContent = 'Poné el nombre del insumo.'; return; }
  const subId = document.getElementById('maSubcuenta').value;
  const yaTeniaCua = MAESTRO_ART_EDIT && (document.getElementById('maCua').value || '').trim();
  if (!subId && !yaTeniaCua) { err.textContent = 'Elegí la subcuenta (es necesaria para asignar el CUA).'; return; }
  const env = _parseMoney(document.getElementById('maCostoEnv').value || '');
  const cant = _parseMoney(document.getElementById('maCant').value || '');
  const payload = {
    nombre: nombre,
    formato: (document.getElementById('maFormato').value || '').trim() || null,
    unidad_base: (document.getElementById('maUnidad').value || '').trim() || null,
    cant_por_envase: cant > 0 ? cant : null,
    costo_envase: env > 0 ? env : null,
    costo_unidad_base: (cant > 0 && env > 0) ? Math.round((env / cant) * 100) / 100 : null,
    proveedor: (document.getElementById('maProveedor').value || '').trim() || null,
    subcuenta_id: subId ? parseInt(subId, 10) : null,
    activo: document.getElementById('maActivo').checked,
    es_principal: !!(document.getElementById('maEsPrincipal') && document.getElementById('maEsPrincipal').checked),
    actualizado_en: new Date().toISOString()
  };
  // Bloqueo de insumos idénticos: mismo NOMBRE + mismo FORMATO (ignorando mayúsculas/espacios).
  // Dos presentaciones del mismo nombre están OK si tienen formato distinto.
  try {
    const _nrm = function(s){ return (s || '').toString().trim().toLowerCase().replace(/\s+/g, ' '); };
    const ex = await api('maestro_articulos?nombre=ilike.' + encodeURIComponent(nombre) + '&select=id,nombre,formato,activo') || [];
    const choque = ex.find(function(x){ return (!MAESTRO_ART_EDIT || x.id !== MAESTRO_ART_EDIT) && _nrm(x.nombre) === _nrm(nombre) && _nrm(x.formato) === _nrm(payload.formato); });
    if (choque) { err.textContent = 'Ya existe un insumo "' + nombre + '"' + (payload.formato ? ' con formato "' + payload.formato + '"' : ' sin formato') + (choque.activo ? '' : ' (inactivo)') + '. Si es otra presentación, cambiá el formato; si no, editá el existente.'; return; }
  } catch (e) { /* si falla la verificación, seguimos */ }
  const btn = document.getElementById('maGuardarBtn'); btn.disabled = true; const t = btn.textContent; btn.textContent = 'Guardando...';
  try {
    if (MAESTRO_ART_EDIT) {
      await api('maestro_articulos?id=eq.' + MAESTRO_ART_EDIT, { method: 'PATCH', body: JSON.stringify(payload) });
      // Si no tenía CUA y ahora hay subcuenta, se lo asignamos (sin repetir).
      if (!yaTeniaCua && subId && MAESTRO_PREFIX[subId]) await maAsignarCuaConReintento(MAESTRO_PREFIX[subId], MAESTRO_ART_EDIT);
    } else {
      payload.creado_por = currentUser ? currentUser.id : null;
      await maInsertarConCua(payload, MAESTRO_PREFIX[subId]);
    }
    // Principal única por nombre: si esta quedó principal, desmarcar las otras presentaciones del mismo nombre.
    if (payload.es_principal) {
      try {
        const _nrm2 = function(s){ return (s || '').toString().trim().toLowerCase().replace(/\s+/g, ' '); };
        const sib = await api('maestro_articulos?nombre=ilike.' + encodeURIComponent(nombre) + '&es_principal=eq.true&select=id,nombre,formato') || [];
        for (let k = 0; k < sib.length; k++) { const s = sib[k]; if (_nrm2(s.nombre) === _nrm2(nombre) && _nrm2(s.formato) !== _nrm2(payload.formato)) { await api('maestro_articulos?id=eq.' + s.id, { method: 'PATCH', body: JSON.stringify({ es_principal: false }) }); } }
      } catch (e) {}
    }
    closeMaestroArt();
    await maCargar();
    maRenderLista();
    // Refrescar el cache de insumos del stock para que el insumo nuevo/editado aparezca al instante.
    ST_INS_CARGADO = false; try { await stockCargarInsumosCache(); } catch (e) {}
    try { if (typeof DC_TAB !== 'undefined' && document.getElementById('vDepositoCentral') && document.getElementById('vDepositoCentral').classList.contains('active') && DC_TAB === 'inventario') dcRenderInventario(); } catch (e) {}
    toast('✓ Insumo guardado', 'success');
  } catch (e) { err.textContent = 'No se pudo guardar: ' + ((e && e.message) || e); }
  finally { btn.disabled = false; btn.textContent = t; }
};
// Inserta un artículo nuevo asignando el próximo CUA; reintenta si choca la unicidad.
async function maInsertarConCua(payload, prefijo) {
  for (let intento = 0; intento < 6; intento++) {
    const p = Object.assign({}, payload);
    if (prefijo) p.cua = await maProximoCua(prefijo);
    try { await api('maestro_articulos', { method: 'POST', body: JSON.stringify(p) }); return; }
    catch (e) { if (prefijo && /duplicate|unique|conflict|23505/i.test(String((e && e.message) || e))) continue; throw e; }
  }
  throw new Error('no se pudo asignar un CUA libre');
}
// Asigna CUA a un artículo existente (PATCH) con reintento por unicidad; devuelve el CUA asignado.
async function maAsignarCuaConReintento(prefijo, id) {
  for (let intento = 0; intento < 6; intento++) {
    const cua = await maProximoCua(prefijo);
    try {
      await api('maestro_articulos?id=eq.' + id, { method: 'PATCH', body: JSON.stringify({ cua: cua }) });
      return cua;
    } catch (e) { if (/duplicate|unique|conflict|23505/i.test(String((e && e.message) || e))) continue; throw e; }
  }
  throw new Error('no se pudo asignar un CUA libre');
}
// Carga, bajo demanda, una versión de SheetJS CON estilos (negrita, tamaños, alto de fila),
// sin pisar el XLSX general de la app. Si falla, se usa el XLSX común.
let _xlsxStyle = null;
function maAsegurarXLSXStyle() {
  if (_xlsxStyle) return Promise.resolve(_xlsxStyle);
  const prev = window.XLSX;
  return _cargarScript('https://unpkg.com/xlsx-js-style@1.2.0/dist/xlsx.bundle.js').then(function(){
    _xlsxStyle = window.XLSX;     // la versión con estilos
    window.XLSX = prev;           // restauro el XLSX original (para el resto de la app)
    return _xlsxStyle;
  });
}
window.maDescargarExcel = async function() {
  if (!MAESTRO_ARTS.length) { toast('No hay insumos para exportar', 'error'); return; }
  let X = null;
  try { X = await maAsegurarXLSXStyle(); } catch (e) { X = (typeof XLSX !== 'undefined') ? XLSX : null; }
  if (!X) { toast('No se pudo cargar el exportador de Excel', 'error'); return; }
  let fuente = MAESTRO_ARTS;
  if (MAESTRO_Q) {
    fuente = MAESTRO_ARTS.filter(function(a){
      const hay = ((a.nombre || '') + ' ' + (a.formato || '') + ' ' + (a.proveedor || '') + ' ' + (a.cua || '')).toLowerCase();
      return hay.indexOf(MAESTRO_Q) >= 0;
    });
  }
  if (!fuente.length) { toast('No hay insumos para exportar con ese filtro', 'error'); return; }
  const filas = fuente.map(function(a){
    return {
      'Nombre': a.nombre || '', 'Formato': a.formato || '', 'Unidad base': a.unidad_base || '',
      'Cant. x envase': a.cant_por_envase != null ? Number(a.cant_por_envase) : '',
      'Costo x envase': a.costo_envase != null ? Number(a.costo_envase) : '',
      'Costo / unidad base': a.costo_unidad_base != null ? Number(a.costo_unidad_base) : '',
      'Proveedor': a.proveedor || '', 'Subcuenta': a.subcuenta_id ? maSubLabel(a.subcuenta_id) : '',
      'CUA': a.cua || '', 'Activo': a.activo ? 'Sí' : 'No'
    };
  });
  const ws = X.utils.json_to_sheet(filas);
  // Anchos de columna
  ws['!cols'] = [32, 20, 10, 12, 13, 16, 26, 28, 17, 8].map(function(w){ return { wch: w }; });
  // Alto de filas: encabezado un poco más alto, filas de datos bajas
  const nrows = filas.length + 1;
  ws['!rows'] = [{ hpt: 16 }];
  for (var i = 1; i < nrows; i++) ws['!rows'][i] = { hpt: 12 };
  // Filtro en el encabezado y primera fila fija
  if (ws['!ref']) ws['!autofilter'] = { ref: ws['!ref'] };
  ws['!freeze'] = { xSplit: 0, ySplit: 1, topLeftCell: 'A2', activePane: 'bottomLeft', state: 'frozen' };
  const range = X.utils.decode_range(ws['!ref']);
  const esNum = function(c){ return c === 3 || c === 4 || c === 5; };
  const headFill = { patternType: 'solid', fgColor: { rgb: '1F3864' } };
  // Encabezado en negrita, fondo azul, texto blanco
  for (var c = range.s.c; c <= range.e.c; c++) {
    const h = ws[X.utils.encode_cell({ r: 0, c: c })];
    if (h) h.s = { font: { name: 'Calibri', sz: 10, bold: true, color: { rgb: 'FFFFFF' } }, fill: headFill, alignment: { horizontal: esNum(c) ? 'right' : 'left', vertical: 'center' } };
  }
  // Cuerpo: letra chica, números a la derecha, enteros sin coma
  for (var r = 1; r <= range.e.r; r++) {
    for (var c2 = range.s.c; c2 <= range.e.c; c2++) {
      const cell = ws[X.utils.encode_cell({ r: r, c: c2 })];
      if (!cell) continue;
      cell.s = { font: { name: 'Calibri', sz: 9 }, alignment: { horizontal: esNum(c2) ? 'right' : 'left', vertical: 'center' } };
      if (typeof cell.v === 'number') {
        if (c2 === 3) cell.z = Number.isInteger(cell.v) ? '#,##0' : '#,##0.###';
        else cell.z = Number.isInteger(cell.v) ? '#,##0' : '#,##0.00';
      }
    }
  }
  const wb = X.utils.book_new();
  X.utils.book_append_sheet(wb, ws, 'Maestro');
  X.writeFile(wb, 'Maestro_Insumos_' + hoyStr() + '.xlsx');
};

// ---- CARGAR (editor y admin) ----
async function stockRenderCargar() {
  const body = document.getElementById('stockBody');
  const locs = stockLocalesPermitidos();
  if (!locs.length) { body.innerHTML = '<div class="empty-list">No ten\u00e9s locales asignados.</div>'; return; }
  if (locs.indexOf(STOCK_LOCAL) === -1) STOCK_LOCAL = locs[0];
  body.innerHTML = '<label class="field"><span class="field-label">Local</span><select id="stockLocalSel" onchange="stockOnChangeLocal()">' +
    locs.map(l => '<option value="' + esc(l) + '"' + (l === STOCK_LOCAL ? ' selected' : '') + '>' + esc(LOCAL_LABELS[l] || l) + '</option>').join('') +
    '</select></label><div id="stockCargarLista"><div class="loading">Cargando...</div></div>';
  await cargarConteosLocal(STOCK_LOCAL);
  stockRenderCargarLista();
}
function stockRenderCargarLista() {
  const cont = document.getElementById('stockCargarLista');
  if (!cont) return;
  const arts = STOCK_ARTICULOS.filter(a => a.activo && (a.locales || []).indexOf(STOCK_LOCAL) !== -1);
  if (!arts.length) { cont.innerHTML = '<div class="empty-list">No hay art\u00edculos asignados a este local todav\u00eda.</div>'; return; }
  cont.innerHTML = arts.map(a => {
    const hist = STOCK_CONTEOS_LOCAL[a.id] || [];
    const ult = hist.length ? hist[0] : null;
    const ultTxt = ult ? (fmtCant(ult.cantidad) + (a.unidad ? ' ' + esc(a.unidad) : '') + ' \u00b7 ' + pedFecha(ult.fecha)) : 'Sin registros previos';
    return '<div class="stock-art" data-art="' + a.id + '" data-ult="' + (ult ? ult.cantidad : '') + '">' +
      '<div class="stock-art-head"><span class="stock-art-nom">' + esc(a.nombre) + '</span></div>' +
      '<div class="stock-art-ult">\u00daltimo: ' + ultTxt + '</div>' +
      '<div class="stock-art-row">' +
        '<input class="stock-art-input" type="number" step="any" min="0" placeholder="Stock actual' + (a.unidad ? ' (' + esc(a.unidad) + ')' : '') + '" oninput="stockCalcDiff(this)">' +
        '<span class="stock-art-diff"></span></div>' +
      '<input class="stock-art-coment" type="text" placeholder="Comentario (opcional)">' +
      '</div>';
  }).join('') +
    '<button class="btn-primary" style="width:100%;margin-top:8px;" onclick="guardarStockConteos()"><i class="ti ti-device-floppy"></i> Guardar stock</button>';
}
window.stockCalcDiff = function(input) {
  const block = input.closest('.stock-art');
  const diffEl = block.querySelector('.stock-art-diff');
  const ult = parseFloat(block.dataset.ult);
  const val = parseFloat(input.value);
  if (isNaN(val) || isNaN(ult)) { diffEl.textContent = ''; diffEl.className = 'stock-art-diff'; return; }
  if (ult === 0) { diffEl.textContent = ''; diffEl.className = 'stock-art-diff'; return; }
  const pct = ((val - ult) / ult) * 100;
  diffEl.textContent = (pct > 0 ? '+' : '') + pct.toFixed(1) + '%';
  diffEl.className = 'stock-art-diff ' + (pct < 0 ? 'baja' : (pct > 0 ? 'sube' : ''));
};
window.guardarStockConteos = async function() {
  const blocks = document.querySelectorAll('#stockCargarLista .stock-art');
  const payload = [];
  blocks.forEach(b => {
    const val = b.querySelector('.stock-art-input').value;
    if (val === '' || isNaN(parseFloat(val))) return;
    payload.push({
      articulo_id: parseInt(b.dataset.art, 10),
      local: STOCK_LOCAL,
      cantidad: parseFloat(val),
      comentario: b.querySelector('.stock-art-coment').value.trim() || null,
      editor_id: currentUser ? currentUser.id : null
    });
  });
  if (!payload.length) { toast('Carg\u00e1 al menos un stock', 'warning'); return; }
  try {
    await api('stock_conteos', { method: 'POST', body: JSON.stringify(payload) });
    toast('\u2713 Stock guardado', 'success');
    await cargarConteosLocal(STOCK_LOCAL);
    stockRenderCargarLista();
  } catch (e) { toast('No se pudo guardar: ' + ((e && e.message) || e), 'error'); }
};

// ---- ARTÍCULOS (admin) ----
function stockRenderArticulos() {
  const body = document.getElementById('stockBody');
  let html = '<button class="btn-primary" style="width:100%;margin-bottom:14px;" onclick="abrirNuevoStockArticulo()"><i class="ti ti-plus"></i> Nuevo insumo</button>';
  if (!STOCK_ARTICULOS.length) { body.innerHTML = html + '<div class="empty-list">Todav\u00eda no hay art\u00edculos. Cre\u00e1 el primero.</div>'; return; }
  html += STOCK_ARTICULOS.map(a => {
    const locs = (a.locales || []).map(l => LOCAL_LABELS[l] || l).join(', ') || 'Sin locales asignados';
    const inact = a.activo ? '' : ' <span style="color:var(--c-muted);font-weight:400;font-size:11px;">(inactivo)</span>';
    return '<div class="ped-card" onclick="abrirEditarStockArticulo(' + a.id + ')"' + (a.activo ? '' : ' style="opacity:.55;"') + '>' +
      '<div class="ped-card-top"><span class="ped-local">' + esc(a.nombre) + inact + '</span>' +
      (a.unidad ? '<span style="font-size:11px;color:var(--c-muted);">' + esc(a.unidad) + '</span>' : '') + '</div>' +
      '<div class="ped-card-sub">' + esc(locs) + '</div></div>';
  }).join('');
  body.innerHTML = html;
}
const STOCK_UNIDADES = ['unidad', 'litros', 'kilos'];
function stockUnidadOptions(sel) {
  const us = STOCK_UNIDADES.slice();
  if (sel && us.indexOf(sel) === -1) us.unshift(sel);
  return us.map(u => '<option value="' + esc(u) + '"' + (u === sel ? ' selected' : '') + '>' + esc(u) + '</option>').join('');
}
window.abrirNuevoStockArticulo = function() {
  STOCK_ART_EDIT = null;
  document.getElementById('stockArtTitulo').textContent = 'Nuevo art\u00edculo';
  document.getElementById('saNombre').value = '';
  document.getElementById('saUnidad').innerHTML = stockUnidadOptions('unidad');
  document.getElementById('saActivo').checked = true;
  stockLlenarLocalesGrid([]);
  insCargarSubcuentas('', 'saSubcuenta');
  document.getElementById('saError').textContent = '';
  document.getElementById('modalStockArticulo').classList.add('show');
};
window.abrirEditarStockArticulo = function(id) {
  const a = STOCK_ARTICULOS.find(x => x.id === id);
  if (!a) return;
  STOCK_ART_EDIT = id;
  document.getElementById('stockArtTitulo').textContent = 'Editar art\u00edculo';
  document.getElementById('saNombre').value = a.nombre || '';
  document.getElementById('saUnidad').innerHTML = stockUnidadOptions(a.unidad || 'unidad');
  document.getElementById('saActivo').checked = !!a.activo;
  stockLlenarLocalesGrid(a.locales || []);
  insCargarSubcuentas('', 'saSubcuenta');
  if (a.maestro_articulo_id) {
    (async function(){
      try { const mr = await api('maestro_articulos?id=eq.' + a.maestro_articulo_id + '&select=subcuenta_id') || []; const sc = mr[0] && mr[0].subcuenta_id; const sel = document.getElementById('saSubcuenta'); if (sc && sel) sel.value = String(sc); } catch (e) {}
    })();
  }
  document.getElementById('saError').textContent = '';
  document.getElementById('modalStockArticulo').classList.add('show');
};
function stockLlenarLocalesGrid(sel) {
  document.getElementById('saLocalesGrid').innerHTML = getLocalesActivos().map(loc => {
    const on = sel.indexOf(loc) !== -1;
    return '<label class="local-check' + (on ? ' activo' : '') + '" data-local="' + esc(loc) + '"><input type="checkbox" ' + (on ? 'checked' : '') + '>' + esc(LOCAL_LABELS[loc] || loc) + '</label>';
  }).join('');
  document.querySelectorAll('#saLocalesGrid .local-check').forEach(el => {
    el.addEventListener('click', (e) => { e.preventDefault(); el.classList.toggle('activo'); el.querySelector('input').checked = el.classList.contains('activo'); });
  });
}
window.closeStockArticulo = function() { document.getElementById('modalStockArticulo').classList.remove('show'); };
window.guardarStockArticulo = async function() {
  const err = document.getElementById('saError'); err.textContent = '';
  const nombre = document.getElementById('saNombre').value.trim();
  if (!nombre) { err.textContent = 'Pon\u00e9 un nombre.'; return; }
  const subId = (document.getElementById('saSubcuenta') || {}).value || '';
  if (!subId) { err.textContent = 'Eleg\u00ed la subcuenta: es obligatoria para que el art\u00edculo quede en el plan de cuentas (EERR).'; return; }
  const unidad = document.getElementById('saUnidad').value.trim() || null;
  const locales = Array.from(document.querySelectorAll('#saLocalesGrid .local-check.activo')).map(el => el.dataset.local);
  const payload = {
    nombre: nombre,
    unidad: unidad,
    locales: locales,
    activo: document.getElementById('saActivo').checked
  };
  const btn = document.getElementById('saGuardarBtn');
  btn.disabled = true; const t = btn.textContent; btn.textContent = 'Guardando...';
  try {
    // El Maestro manda: enlazamos (o creamos) el art\u00edculo del Maestro con su subcuenta y CUA.
    const _uMap = { unidad: 'u', litros: 'lt', kilos: 'kg' };
    try {
      const maestroId = await insVincularMaestro(nombre, _uMap[unidad] || unidad || 'u', null, null, subId);
      if (maestroId) payload.maestro_articulo_id = maestroId;
    } catch (e) { console.warn('No se pudo vincular al Maestro:', e); }
    if (STOCK_ART_EDIT) {
      await api('stock_articulos?id=eq.' + STOCK_ART_EDIT, { method: 'PATCH', body: JSON.stringify(payload) });
    } else {
      payload.creado_por = currentUser ? currentUser.id : null;
      await api('stock_articulos', { method: 'POST', body: JSON.stringify(payload) });
    }
    closeStockArticulo();
    await cargarStockArticulos();
    stockRender();
    toast('\u2713 Art\u00edculo guardado', 'success');
  } catch (e) { err.textContent = 'No se pudo guardar: ' + ((e && e.message) || e); }
  finally { btn.disabled = false; btn.textContent = t; }
};

// ---- REPORTES (admin) ----
async function stockRenderReportes() {
  const body = document.getElementById('stockBody');
  const locs = stockLocalesPermitidos();
  if (!locs.length) { body.innerHTML = '<div class="empty-list">No hay locales.</div>'; return; }
  if (locs.indexOf(STOCK_LOCAL) === -1) STOCK_LOCAL = locs[0];
  body.innerHTML = '<div style="display:flex;gap:8px;align-items:flex-end;margin-bottom:12px;">' +
    '<label class="field" style="flex:1;"><span class="field-label">Local</span><select id="stockLocalSel" onchange="stockOnChangeLocal()">' +
    locs.map(l => '<option value="' + esc(l) + '"' + (l === STOCK_LOCAL ? ' selected' : '') + '>' + esc(LOCAL_LABELS[l] || l) + '</option>').join('') +
    '</select></label>' +
    '<button class="btn-ghost" onclick="stockDescargarReporte()"><i class="ti ti-download"></i> Excel</button></div>' +
    '<div id="stockReporteLista"><div class="loading">Cargando...</div></div>';
  await cargarConteosLocal(STOCK_LOCAL);
  stockRenderReporteLista();
}
function stockRenderReporteLista() {
  const cont = document.getElementById('stockReporteLista');
  if (!cont) return;
  const arts = STOCK_ARTICULOS.filter(a => (a.locales || []).indexOf(STOCK_LOCAL) !== -1);
  if (!arts.length) { cont.innerHTML = '<div class="empty-list">No hay art\u00edculos asignados a este local.</div>'; return; }
  cont.innerHTML = arts.map(a => {
    const hist = STOCK_CONTEOS_LOCAL[a.id] || [];
    const ult = hist.length ? hist[0] : null;
    const prev = hist.length > 1 ? hist[1] : null;
    let diff = '';
    if (ult && prev && parseFloat(prev.cantidad) !== 0) {
      const pct = ((ult.cantidad - prev.cantidad) / prev.cantidad) * 100;
      diff = '<span class="stock-art-diff ' + (pct < 0 ? 'baja' : (pct > 0 ? 'sube' : '')) + '">' + (pct > 0 ? '+' : '') + pct.toFixed(1) + '%</span>';
    }
    const inact = a.activo ? '' : ' (inactivo)';
    return '<div class="stock-rep"><div class="stock-rep-top"><span class="stock-art-nom">' + esc(a.nombre) + esc(inact) + '</span>' + diff + '</div>' +
      '<div class="stock-rep-sub">' + (ult ? (fmtCant(ult.cantidad) + (a.unidad ? ' ' + esc(a.unidad) : '') + ' \u00b7 ' + pedFecha(ult.fecha)) : 'Sin registros') + '</div></div>';
  }).join('');
}
window.stockDescargarReporte = function() {
  const arts = STOCK_ARTICULOS.filter(a => (a.locales || []).indexOf(STOCK_LOCAL) !== -1);
  const filas = arts.map(a => {
    const hist = STOCK_CONTEOS_LOCAL[a.id] || [];
    const ult = hist.length ? hist[0] : null;
    return {
      'Art\u00edculo': a.nombre,
      'Unidad': a.unidad || '',
      '\u00daltimo stock': ult ? ult.cantidad : '',
      'Fecha': ult ? pedFecha(ult.fecha) : '',
      'Activo': a.activo ? 'S\u00ed' : 'No'
    };
  });
  exportarAExcel('stock_' + STOCK_LOCAL + '_' + hoyStr(), [{ nombre: 'Stock', filas: filas }]);
};



// ============================================
// TRANSFERENCIAS DEL DEPÓSITO CENTRAL (a los locales)
// ============================================
// ========================================================
// MODULO DEPOSITO CENTRAL (inventario + transferencias + desempeño)
// ========================================================
let DC_TAB = 'inventario';
async function openDepositoCentral() {
  if (!(isMaster() || isAdmin())) { showDashboard(); return; }
  showView('vDepositoCentral');
  DC_TAB = 'inventario';
  document.querySelectorAll('#vDepositoCentral .stock-tab').forEach(function(b){ b.classList.toggle('active', b.dataset.dctab === 'inventario'); });
  await stockCargarInsumosCache();
  dcRender();
}
window.openDepositoCentral = openDepositoCentral;
window.dcCambiarTab = function(t){ DC_TAB = t; document.querySelectorAll('#vDepositoCentral .stock-tab').forEach(function(b){ b.classList.toggle('active', b.dataset.dctab === t); }); dcRender(); };
function dcRender() {
  if (DC_TAB === 'transferencias') { TR_TARGET = 'dcBody'; stockRenderTransfer(); }
  else if (DC_TAB === 'desempeno') dcRenderDesempeno();
  else if (DC_TAB === 'reporte') dcRenderReporte();
  else dcRenderInventario();
}
let DC_INV_EST = [];
async function dcRenderInventario() {
  const body = document.getElementById('dcBody'); if (!body) return;
  body.innerHTML = '<div class="loading">Cargando...</div>';
  await stockCargarInsumosCache();
  const top =
    '<div class="cierre-hint" style="margin-bottom:10px"><i class="ti ti-info-circle"></i> Depósito Central. Contá el stock (por unidad/envase), agregá un insumo buscándolo abajo, o creá uno nuevo.</div>' +
    '<button class="btn-primary" style="width:100%;margin-bottom:10px" onclick="dcNuevoInsumo()"><i class="ti ti-plus"></i> Nuevo insumo (al Maestro)</button>' +
    '<div style="background:rgba(255,255,255,.04);border:1px solid var(--c-cream-border);border-radius:10px;padding:11px 13px;margin-bottom:10px">' +
      '<div style="font-size:11px;color:var(--c-sand)">Valorizado del inventario del Depósito Central</div>' +
      '<div id="dcValorMonto" style="font-weight:800;color:var(--c-cream);font-size:20px">—</div>' +
    '</div>';
  await stockRenderInventario({ target: 'dcBody', fixedDep: 'DEPOSITO', topHTML: top, after: dcActualizarValor });
}
function dcActualizarValor(){
  let total = 0;
  (ST_ESTADO || []).forEach(function(e){ const a = ST_INSUMOS[e.articulo_id] || {}; const cant = (parseFloat(e.saldo_inicial) || 0) + (parseFloat(e.ingresos) || 0) - (parseFloat(e.egresos) || 0); total += cant * _stockCostoUnit(a); });
  const el = document.getElementById('dcValorMonto'); if (el) el.textContent = _cmpMoney(total);
}
window.dcNuevoInsumo = async function(){
  if (typeof abrirNuevoMaestroArt !== 'function') return;
  try { if (!MAESTRO_SUBCUENTAS || !MAESTRO_SUBCUENTAS.length) await maCargar(); } catch (e) {}
  abrirNuevoMaestroArt();
};
window.dcRenderInvLista = function(){
  const cont = document.getElementById('dcInvLista'); if (!cont) return;
  const q = ((document.getElementById('dcInvBuscar') || {}).value || '').toLowerCase().trim();
  let est = DC_INV_EST.slice().sort(function(a, b){ return _stockInsNombre(a.articulo_id).localeCompare(_stockInsNombre(b.articulo_id)); });
  // Valorizado total sobre TODO el inventario (no solo lo filtrado)
  let total = 0;
  DC_INV_EST.forEach(function(e){ const a = ST_INSUMOS[e.articulo_id] || {}; const cant = (parseFloat(e.saldo_inicial) || 0) + (parseFloat(e.ingresos) || 0) - (parseFloat(e.egresos) || 0); total += cant * _stockCostoUnit(a); });
  if (q) est = est.filter(function(e){ return _stockInsNombre(e.articulo_id).toLowerCase().indexOf(q) >= 0; });
  const filas = est.map(function(e){
    const a = ST_INSUMOS[e.articulo_id] || {};
    // Stock actual = saldo inicial + ingresos (hasta el próximo conteo). Contado por UNIDAD/envase.
    const cant = (parseFloat(e.saldo_inicial) || 0) + (parseFloat(e.ingresos) || 0) - (parseFloat(e.egresos) || 0);
    const costo = _stockCostoUnit(a);
    const val = cant * costo;
    return '<div style="display:flex;justify-content:space-between;gap:8px;padding:8px 2px;border-bottom:1px solid var(--c-cream-border)">' +
      '<span style="font-size:12.5px;color:var(--c-cream)">' + esc(_stockInsNombre(e.articulo_id)) + '<br><span style="font-size:10.5px;color:var(--c-muted)">' + fmtCant(cant) + ' unid.' + (a.formato ? ' (' + esc(a.formato) + ')' : '') + ' × ' + _cmpMoney(costo) + '</span></span>' +
      '<span style="font-weight:700;color:var(--c-cream);white-space:nowrap">' + _cmpMoney(val) + '</span></div>';
  }).join('');
  cont.innerHTML =
    '<div style="background:rgba(255,255,255,.04);border:1px solid var(--c-cream-border);border-radius:10px;padding:11px 13px;margin-bottom:10px">' +
      '<div style="font-size:11px;color:var(--c-sand)">Valorizado del inventario del Depósito Central</div>' +
      '<div style="font-weight:800;color:var(--c-cream);font-size:20px">' + _cmpMoney(total) + '</div>' +
      '<div style="font-size:11px;color:var(--c-muted)">' + DC_INV_EST.length + ' insumos · el conteo se carga en Mi Stock → Inventario</div>' +
    '</div>' + (est.length ? filas : '<div class="empty-list">' + (DC_INV_EST.length ? 'Nada coincide con la búsqueda.' : 'El Depósito Central todavía no tiene stock cargado.') + '</div>');
};
async function dcRenderDesempeno() {
  const body = document.getElementById('dcBody'); if (!body) return;
  body.innerHTML = '<div class="loading">Cargando...</div>';
  const hoy = hoyStr(); const desde = hoy.slice(0, 7) + '-01';
  let trans = [], comprasDC = 0, transTotal = 0; const porLocal = {};
  try { trans = await api('transferencias?fecha=gte.' + desde + '&select=local_destino,total,fecha') || []; } catch (e) {}
  trans.forEach(function(t){ transTotal += parseFloat(t.total) || 0; porLocal[t.local_destino] = (porLocal[t.local_destino] || 0) + (parseFloat(t.total) || 0); });
  // compras del DC del mes (comprobantes con distribución al DEPOSITO, no internas)
  try {
    const comps = await api("comprobantes?fecha_emision=gte." + desde + "&estado=neq.anulado&es_interno=not.is.true&select=id,tipo") || [];
    const ids = comps.map(function(c){ return c.id; });
    if (ids.length) {
      let dists = [];
      for (let i = 0; i < ids.length; i += 100) { const ch = ids.slice(i, i + 100); dists = dists.concat(await api('comprobante_distribuciones?comprobante_id=in.(' + ch.join(',') + ')&local=eq.DEPOSITO&select=monto') || []); }
      dists.forEach(function(d){ comprasDC += parseFloat(d.monto) || 0; });
    }
  } catch (e) {}
  const mesNom = (typeof _mfMesNombre === 'function') ? _mfMesNombre(hoy.slice(0, 7)) : hoy.slice(0, 7);
  body.innerHTML =
    '<div class="cierre-hint" style="margin-bottom:10px">Desempeño del mes: ' + esc(mesNom) + '</div>' +
    '<div style="display:flex;gap:8px;margin-bottom:12px">' +
      '<div style="flex:1;background:rgba(255,255,255,.04);border:1px solid var(--c-cream-border);border-radius:10px;padding:10px"><div style="font-size:11px;color:var(--c-sand)">Compras del DC</div><div style="font-weight:800;color:var(--c-cream);font-size:17px">' + _cmpMoney(comprasDC) + '</div></div>' +
      '<div style="flex:1;background:rgba(255,255,255,.04);border:1px solid var(--c-cream-border);border-radius:10px;padding:10px"><div style="font-size:11px;color:var(--c-sand)">Transferencias emitidas</div><div style="font-weight:800;color:var(--c-cream);font-size:17px">' + _cmpMoney(transTotal) + '</div></div>' +
    '</div>' +
    '<div style="font-size:12px;color:var(--c-sand);margin-bottom:5px">Transferido por local</div>' +
    (Object.keys(porLocal).length ? Object.keys(porLocal).sort().map(function(l){ return '<div style="display:flex;justify-content:space-between;padding:7px 2px;border-bottom:1px solid var(--c-cream-border);font-size:12.5px"><span>' + esc(localLabel(l) || l) + '</span><b>' + _cmpMoney(porLocal[l]) + '</b></div>'; }).join('') : '<div class="empty-list">Sin transferencias este mes.</div>');
}

// ── Reporte del Depósito Central: cuánto recibió cada local (por transferencias) ──
async function dcRenderReporte() {
  const body = document.getElementById('dcBody'); if (!body) return;
  if (!TR_ARTS.length) { try { TR_ARTS = await apiAll('maestro_articulos?activo=eq.true&select=id,nombre,formato,unidad_base,cant_por_envase,costo_unidad_base,costo_envase,subcuenta_id&order=nombre.asc') || []; } catch (e) {} }
  const locs = _trLocalesDestino();
  const mesDef = hoyStr().slice(0, 7);
  const iStyle = 'width:100%;padding:8px;background:rgba(255,255,255,.05);border:1px solid var(--c-cream-border);border-radius:8px;color:var(--c-cream)';
  body.innerHTML =
    '<div class="cierre-hint" style="margin-bottom:10px">Cuánto recibió cada local del Depósito Central, sumado de las transferencias del período.</div>' +
    '<div style="display:flex;flex-direction:column;gap:8px">' +
      '<div><label style="font-size:12px;color:var(--c-sand)">Insumo (vacío = todos)</label><input id="dcrepInsumo" list="dcrepArts" placeholder="Nombre · Formato" style="' + iStyle + '"><datalist id="dcrepArts">' + TR_ARTS.map(function(a){ return '<option value="' + esc(_insLabel(a)) + '"></option>'; }).join('') + '</datalist></div>' +
      '<div style="display:flex;gap:8px">' +
        '<div style="flex:1"><label style="font-size:12px;color:var(--c-sand)">Local</label><select id="dcrepLocal" style="' + iStyle + '"><option value="">Todos</option>' + locs.map(function(l){ return '<option value="' + esc(l) + '">' + esc(localLabel(l)) + '</option>'; }).join('') + '</select></div>' +
        '<div style="flex:1"><label style="font-size:12px;color:var(--c-sand)">Mes</label><input type="month" id="dcrepMes" value="' + mesDef + '" style="' + iStyle + '"></div>' +
      '</div>' +
      '<button class="btn-primary" style="width:100%" onclick="dcGenerarReporte()"><i class="ti ti-search"></i> Ver</button>' +
    '</div>' +
    '<div id="dcrepResultado" style="margin-top:12px"></div>';
}
window.dcGenerarReporte = async function() {
  const out = document.getElementById('dcrepResultado'); if (!out) return;
  out.innerHTML = '<div class="loading">Calculando...</div>';
  const insTxt = (document.getElementById('dcrepInsumo').value || '').trim();
  const localSel = document.getElementById('dcrepLocal').value;
  const mes = document.getElementById('dcrepMes').value;
  if (!mes) { out.innerHTML = '<div class="empty-list">Elegí un mes.</div>'; return; }
  const art = insTxt ? _insResolve(TR_ARTS, insTxt) : null;
  if (insTxt && !art) { out.innerHTML = '<div class="empty-list">No encontré ese insumo. Elegilo de la lista.</div>'; return; }
  const desde = mes + '-01', hasta = mes + '-31';
  let tr = [];
  try { tr = await api('transferencias?fecha=gte.' + desde + '&fecha=lte.' + hasta + '&select=id,numero,local_destino,fecha') || []; } catch (e) {}
  if (localSel) tr = tr.filter(function(t){ return t.local_destino === localSel; });
  const trById = {}; tr.forEach(function(t){ trById[t.id] = t; });
  const trIds = tr.map(function(t){ return t.id; });
  if (!trIds.length) { out.innerHTML = '<div class="empty-list">Sin transferencias en ese período.</div>'; return; }
  let items = [];
  try {
    for (let i = 0; i < trIds.length; i += 100) {
      const ch = trIds.slice(i, i + 100);
      let f = 'transferencia_items?transferencia_id=in.(' + ch.join(',') + ')&select=transferencia_id,articulo_id,nombre,cantidad,unidad';
      if (art) f += '&articulo_id=eq.' + art.id;
      items = items.concat(await api(f) || []);
    }
  } catch (e) { out.innerHTML = '<div class="empty-list">No se pudo calcular.</div>'; return; }
  if (!items.length) { out.innerHTML = '<div class="empty-list">No hubo movimientos de ese insumo en el período.</div>'; return; }
  const grp = {};
  items.forEach(function(it){ const t = trById[it.transferencia_id]; if (!t) return; const key = it.articulo_id + '|' + t.local_destino; if (!grp[key]) grp[key] = { nombre: it.nombre, unidad: it.unidad || 'u', local: t.local_destino, cant: 0, trs: {} }; grp[key].cant += parseFloat(it.cantidad) || 0; grp[key].trs[t.numero || ('TR-' + t.id)] = 1; });
  const rows = Object.keys(grp).map(function(k){ return grp[k]; }).sort(function(a, b){ return (a.nombre || '').localeCompare(b.nombre || '') || (a.local || '').localeCompare(b.local || ''); });
  const mesNom = (typeof _mfMesNombre === 'function') ? _mfMesNombre(mes) : mes;
  let html = '<div class="cierre-hint" style="margin-bottom:8px">' + esc(mesNom) + (art ? ' · ' + esc(art.nombre) : '') + (localSel ? ' · ' + esc(localLabel(localSel) || localSel) : '') + '</div>';
  html += '<div style="display:flex;padding:6px 2px;border-bottom:2px solid var(--c-cream-border);font-size:11px;color:var(--c-sand)"><span style="flex:2">Insumo</span><span style="flex:1.2">Local</span><span style="flex:.8;text-align:right">Cantidad</span></div>';
  html += rows.map(function(r){ return '<div style="display:flex;padding:7px 2px;border-bottom:1px solid var(--c-cream-border);font-size:12.5px">' +
      '<span style="flex:2;color:var(--c-cream)">' + esc(r.nombre || '') + '<br><span style="font-size:10px;color:var(--c-muted)">' + esc(Object.keys(r.trs).join(', ')) + '</span></span>' +
      '<span style="flex:1.2;color:var(--c-sand)">' + esc(localLabel(r.local) || r.local) + '</span>' +
      '<span style="flex:.8;text-align:right;font-weight:700;color:var(--c-cream)">' + fmtCant(r.cant) + ' ' + esc(r.unidad) + '</span>' +
    '</div>'; }).join('');
  out.innerHTML = html;
};

let TR_ARTS = [], TR_ITEMS = [], TR_LISTA = [], TR_TARGET = 'stockBody';
function _trLocalesDestino() {
  const excl = { 'TRANSVERSAL': 1, '1-AZUCA': 1, 'DEPOSITO': 1 };
  return getLocalesActivos().filter(function(l){ return !excl[l]; });
}
async function stockRenderTransfer() {
  const body = document.getElementById(TR_TARGET) || document.getElementById('stockBody');
  if (!body) return;
  body.innerHTML = '<div class="loading">Cargando...</div>';
  try { if (!TR_ARTS.length) TR_ARTS = await apiAll('maestro_articulos?activo=eq.true&select=id,nombre,formato,unidad_base,cant_por_envase,costo_unidad_base,costo_envase,subcuenta_id,actualizado_en&order=nombre.asc') || []; } catch (e) {}
  try { TR_LISTA = await api('transferencias?select=*&order=creado_en.desc&limit=100') || []; } catch (e) { TR_LISTA = []; }
  let html = '<button class="btn-primary" style="width:100%;margin-bottom:12px" onclick="abrirTransfer()"><i class="ti ti-arrows-exchange"></i> Nueva transferencia</button>';
  if (!TR_LISTA.length) { body.innerHTML = html + '<div class="empty-list">Todavía no hay transferencias.</div>'; return; }
  html += TR_LISTA.map(function(t){
    return '<div class="ped-card" style="padding:8px 10px;margin-bottom:6px;cursor:pointer" onclick="trVerDetalle(' + t.id + ')">' +
      '<div style="display:flex;justify-content:space-between;gap:8px;align-items:center">' +
        '<span style="font-weight:700;color:var(--c-cream)">' + esc(t.numero || ('TR-' + t.id)) + ' · ' + esc(localLabel(t.local_destino) || t.local_destino) + '</span>' +
        '<span style="font-weight:700;color:var(--c-cream);white-space:nowrap">' + _cmpMoney(t.total) + '</span>' +
      '</div>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:3px">' +
        '<span style="font-size:11.5px;color:var(--c-sand)">' + _pagoFecha(t.fecha) + (t.observaciones ? ' · ' + esc(t.observaciones) : '') + '</span>' +
        '<span style="font-size:11.5px;color:var(--c-sand)"><i class="ti ti-chevron-right"></i> Ver detalle</span>' +
      '</div>' +
    '</div>';
  }).join('');
  body.innerHTML = html;
}
window.abrirTransfer = function() {
  TR_ITEMS = [{ articulo_id: '', nombre: '', unidad: '', cantidad: '', precio: '', subcuenta_id: '', costoFecha: '' }];
  document.getElementById('trLocal').innerHTML = '<option value="">— Elegí el local —</option>' + _trLocalesDestino().map(function(l){ return '<option value="' + esc(l) + '">' + esc(localLabel(l)) + '</option>'; }).join('');
  document.getElementById('trFecha').value = hoyStr();
  document.getElementById('trObs').value = '';
  document.getElementById('trError').textContent = '';
  document.getElementById('trArtList').innerHTML = TR_ARTS.map(function(a){ return '<option value="' + esc(_insLabel(a)) + '"></option>'; }).join('');
  trRenderItems();
  document.getElementById('modalTransfer').classList.add('show');
};
window.closeTransfer = function() { document.getElementById('modalTransfer').classList.remove('show'); };
function trRenderItems() {
  const cont = document.getElementById('trItems');
  cont.innerHTML = TR_ITEMS.map(function(it, i){
    const art = TR_ARTS.find(function(a){ return a.id === it.articulo_id; });
    const hint = art ? ('último costo ' + _cmpMoney(_stockCostoUnit(art)) + ' / unid.' + (art.formato ? ' (' + esc(art.formato) + ')' : '') + ' · ' + _pagoFecha(art.actualizado_en)) : 'elegí un insumo';
    return '<div style="border:1px solid var(--c-cream-border);border-radius:8px;padding:7px;margin-bottom:6px">' +
      '<input list="trArtList" placeholder="Insumo…" value="' + esc(it.nombre || '') + '" onchange="trSetArt(' + i + ',this.value)" style="width:100%;padding:5px 7px;font-size:12.5px">' +
      '<div style="font-size:10.5px;color:var(--c-muted);margin:3px 0 5px">' + hint + '</div>' +
      '<div style="display:flex;gap:6px;align-items:center">' +
        '<input type="text" inputmode="decimal" placeholder="Cant." value="' + esc(it.cantidad) + '" oninput="trSetCant(' + i + ',this.value)" style="flex:0 0 70px;padding:5px;font-size:12px">' +
        '<span style="font-size:11px;color:var(--c-muted);flex:0 0 auto">' + esc(it.unidad || '') + '</span>' +
        '<span style="font-size:11px;color:var(--c-muted);flex:0 0 auto">×</span>' +
        '<input type="text" inputmode="decimal" placeholder="Precio" value="' + esc(_fmtMoneyStr(it.precio)) + '" oninput="trSetPrecio(' + i + ',this.value)" onfocus="moneyFocus(this)" onblur="moneyBlur(this)" style="flex:1;padding:5px;font-size:12px">' +
        '<span style="flex:0 0 100px;text-align:right;font-weight:700;font-size:12px">' + _cmpMoney((parseFloat(it.cantidad) || 0) * (parseFloat(it.precio) || 0)) + '</span>' +
        '<button class="btn-ghost" style="padding:4px 7px;color:var(--c-error);flex:0 0 auto" onclick="trQuitarItem(' + i + ')"><i class="ti ti-x"></i></button>' +
      '</div></div>';
  }).join('');
  trTotal();
}
function trTotal() {
  const t = TR_ITEMS.reduce(function(s, it){ return s + (parseFloat(it.cantidad) || 0) * (parseFloat(it.precio) || 0); }, 0);
  const el = document.getElementById('trTotal'); if (el) el.innerHTML = 'Total: <b>' + _cmpMoney(t) + '</b>';
}
window.trSetArt = function(i, nombre) {
  const a = _insResolve(TR_ARTS, nombre);
  TR_ITEMS[i].nombre = a ? a.nombre : nombre;
  if (a) { TR_ITEMS[i].articulo_id = a.id; TR_ITEMS[i].unidad = 'unid.'; TR_ITEMS[i].subcuenta_id = a.subcuenta_id; if (!TR_ITEMS[i].precio) TR_ITEMS[i].precio = _stockCostoUnit(a) || 0; }
  else { TR_ITEMS[i].articulo_id = ''; TR_ITEMS[i].subcuenta_id = ''; }
  trRenderItems();
};
window.trSetCant = function(i, v) { TR_ITEMS[i].cantidad = _parseMoney(v); trTotal(); };
window.trSetPrecio = function(i, v) { TR_ITEMS[i].precio = _parseMoney(v); trTotal(); };
window.trAgregarItem = function() { TR_ITEMS.push({ articulo_id: '', nombre: '', unidad: '', cantidad: '', precio: '', subcuenta_id: '', costoFecha: '' }); trRenderItems(); };
window.trQuitarItem = function(i) { TR_ITEMS.splice(i, 1); if (!TR_ITEMS.length) TR_ITEMS.push({ articulo_id: '', nombre: '', unidad: '', cantidad: '', precio: '', subcuenta_id: '' }); trRenderItems(); };
window.guardarTransfer = async function() {
  const err = document.getElementById('trError'); err.textContent = '';
  const local = document.getElementById('trLocal').value;
  const fecha = document.getElementById('trFecha').value;
  if (!local) { err.textContent = 'Elegí el local destino.'; return; }
  if (!fecha) { err.textContent = 'Elegí la fecha.'; return; }
  const items = TR_ITEMS.filter(function(it){ return it.articulo_id && (parseFloat(it.cantidad) || 0) > 0; }).map(function(it){
    const cant = parseFloat(it.cantidad) || 0, pre = parseFloat(it.precio) || 0;
    return { articulo_id: it.articulo_id, nombre: it.nombre, unidad: it.unidad, cantidad: cant, precio_unit: pre, subcuenta_id: it.subcuenta_id || null, monto: Math.round(cant * pre) };
  });
  if (!items.length) { err.textContent = 'Agregá al menos un insumo con cantidad.'; return; }
  const sinSub = items.find(function(it){ return !it.subcuenta_id; });
  if (sinSub) { err.textContent = 'El insumo "' + (sinSub.nombre || '') + '" no tiene subcuenta en el Maestro. Asignásela primero.'; return; }
  const total = items.reduce(function(s, it){ return s + it.monto; }, 0);
  const btn = document.getElementById('trGuardarBtn'); btn.disabled = true; const t0 = btn.textContent; btn.textContent = 'Generando...';
  try {
    // Proveedor interno "Depósito Central"
    let provDC = null;
    try { const p = await api('proveedores?es_deposito=eq.true&select=id&limit=1') || []; provDC = p[0]; } catch (e) {}
    if (!provDC) { err.textContent = 'No encuentro el proveedor "Depósito Central". ¿Corriste deposito_central_interno.sql?'; btn.disabled = false; btn.textContent = t0; return; }
    // 1) Comprobante interno (la "venta" de DC al local)
    const cab = { tipo: 'Transferencia interna', proveedor_id: provDC.id, fecha_emision: fecha, total: total, neto: total, estado: 'pago_completado', es_interno: true, creado_por: currentUser ? currentUser.id : null };
    const rc = await api('comprobantes', { method: 'POST', body: JSON.stringify(cab) });
    const comp = Array.isArray(rc) ? rc[0] : rc;
    await api('comprobante_distribuciones', { method: 'POST', body: JSON.stringify(items.map(function(it){ return { comprobante_id: comp.id, local: local, cuenta_id: it.subcuenta_id, monto: it.monto }; })) });
    // 2) Transferencia + número
    const rt = await api('transferencias', { method: 'POST', body: JSON.stringify({ local_destino: local, fecha: fecha, total: total, comprobante_id: comp.id, observaciones: document.getElementById('trObs').value.trim() || null, creado_por: currentUser ? currentUser.id : null }) });
    const tr = Array.isArray(rt) ? rt[0] : rt;
    const numero = 'TR-' + String(tr.id).padStart(5, '0');
    await api('transferencias?id=eq.' + tr.id, { method: 'PATCH', body: JSON.stringify({ numero: numero }) });
    await api('comprobantes?id=eq.' + comp.id, { method: 'PATCH', body: JSON.stringify({ numero: numero, punto_venta: 'DC' }) });
    await api('transferencia_items', { method: 'POST', body: JSON.stringify(items.map(function(it){ return { transferencia_id: tr.id, articulo_id: it.articulo_id, nombre: it.nombre, unidad: it.unidad, cantidad: it.cantidad, precio_unit: it.precio_unit, subcuenta_id: it.subcuenta_id, monto: it.monto }; })) });
    // 3) Movimiento de stock: baja en Depósito, sube en el local
    try {
      const artIds = items.map(function(it){ return it.articulo_id; });
      let cur = [];
      if (artIds.length) cur = await api('maestro_stock?articulo_id=in.(' + artIds.join(',') + ')&local=in.(DEPOSITO,' + encodeURIComponent(local) + ')&select=articulo_id,local,cantidad') || [];
      const k = function(a, l){ return a + '|' + l; }; const cm = {}; cur.forEach(function(r){ cm[k(r.articulo_id, r.local)] = parseFloat(r.cantidad) || 0; });
      const now = new Date().toISOString(); const ups = [];
      items.forEach(function(it){
        ups.push({ articulo_id: it.articulo_id, local: 'DEPOSITO', cantidad: (cm[k(it.articulo_id, 'DEPOSITO')] || 0) - it.cantidad, actualizado_en: now });
        ups.push({ articulo_id: it.articulo_id, local: local, cantidad: (cm[k(it.articulo_id, local)] || 0) + it.cantidad, actualizado_en: now });
      });
      if (ups.length) await api('maestro_stock?on_conflict=articulo_id,local', { method: 'POST', headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify(ups) });
    } catch (e) { /* el stock viejo no frena la transferencia */ }
    // 3b) Stock por sub-deposito (modelo nuevo stock_estado): baja en DC, ingreso en el local destino
    try {
      const artIds2 = items.map(function(it){ return it.articulo_id; });
      let est = [];
      if (artIds2.length) est = await api('stock_estado?articulo_id=in.(' + artIds2.join(',') + ')&deposito=in.(DEPOSITO,' + encodeURIComponent(local) + ')&select=articulo_id,deposito,saldo_inicial,ingresos,egresos') || [];
      const ke = function(a, d){ return a + '|' + d; }; const em = {}; est.forEach(function(r){ em[ke(r.articulo_id, r.deposito)] = r; });
      const nowE = new Date().toISOString(); const upsE = []; const movs = [];
      items.forEach(function(it){
        // Local destino: suma a INGRESOS (entrada)
        const rD = em[ke(it.articulo_id, local)];
        upsE.push({ articulo_id: it.articulo_id, deposito: local, saldo_inicial: rD ? (parseFloat(rD.saldo_inicial) || 0) : 0, ingresos: (rD ? (parseFloat(rD.ingresos) || 0) : 0) + it.cantidad, actualizado_en: nowE });
        // Deposito Central: suma a EGRESOS (salida), no resta de ingresos
        const rC = em[ke(it.articulo_id, 'DEPOSITO')];
        upsE.push({ articulo_id: it.articulo_id, deposito: 'DEPOSITO', saldo_inicial: rC ? (parseFloat(rC.saldo_inicial) || 0) : 0, egresos: (rC ? (parseFloat(rC.egresos) || 0) : 0) + it.cantidad, actualizado_en: nowE });
        movs.push({ articulo_id: it.articulo_id, deposito: local, tipo: 'ingreso_transfer', cantidad: it.cantidad, fecha: fecha, detalle: numero, referencia_id: tr.id, creado_por: currentUser ? currentUser.id : null });
        movs.push({ articulo_id: it.articulo_id, deposito: 'DEPOSITO', tipo: 'egreso_transfer', cantidad: it.cantidad, fecha: fecha, detalle: numero, referencia_id: tr.id, creado_por: currentUser ? currentUser.id : null });
      });
      if (upsE.length) await api('stock_estado?on_conflict=articulo_id,deposito', { method: 'POST', headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify(upsE) });
      if (movs.length) await api('stock_movimientos', { method: 'POST', headers: { 'Prefer': 'return=minimal' }, body: JSON.stringify(movs) });
    } catch (e) { toast('⚠ La transferencia se generó, pero el inventario NO se actualizó (' + ((e && e.message) || e) + '). Avisá para revisar el stock.', 'error'); }
    closeTransfer();
    toast('✓ ' + numero + ' generada', 'success');
    await stockRenderTransfer();
    trImprimir(tr.id);
  } catch (e) { err.textContent = 'No se pudo guardar: ' + ((e && e.message) || e); }
  finally { btn.disabled = false; btn.textContent = t0; }
};
// ── Detalle / Editar / Eliminar de una transferencia ──
let TR_DET = null;
window.trCerrarDetalle = function(){ document.getElementById('modalTransferDet').classList.remove('show'); };
window.trVerDetalle = async function(id){
  let t = null, items = [];
  try { const r = await api('transferencias?id=eq.' + id + '&select=*') || []; t = r[0]; } catch (e) {}
  try { items = await api('transferencia_items?transferencia_id=eq.' + id + '&select=*&order=id.asc') || []; } catch (e) {}
  if (!t) { toast('No se pudo cargar la transferencia', 'error'); return; }
  TR_DET = { t: t, items: items };
  document.getElementById('trDetTitulo').textContent = (t.numero || ('TR-' + t.id)) + ' · ' + (localLabel(t.local_destino) || t.local_destino);
  const filas = items.map(function(it){
    return '<div style="display:flex;justify-content:space-between;gap:8px;padding:7px 2px;border-bottom:1px solid var(--c-cream-border);font-size:12.5px">' +
      '<span style="color:var(--c-cream)">' + esc(it.nombre || '') + '<br><span style="font-size:10.5px;color:var(--c-muted)">' + fmtCant(it.cantidad) + ' ' + esc(it.unidad || 'unid.') + ' × ' + _cmpMoney(it.precio_unit) + '</span></span>' +
      '<span style="font-weight:700;color:var(--c-cream);white-space:nowrap">' + _cmpMoney(it.monto) + '</span></div>';
  }).join('');
  document.getElementById('trDetBody').innerHTML =
    '<div style="display:flex;justify-content:space-between;font-size:12.5px;color:var(--c-sand);margin-bottom:8px">' +
      '<span>Fecha: <b style="color:var(--c-cream)">' + _pagoFecha(t.fecha) + '</b></span>' +
      '<span>Destino: <b style="color:var(--c-cream)">' + esc(localLabel(t.local_destino) || t.local_destino) + '</b></span>' +
    '</div>' +
    (t.observaciones ? '<div style="font-size:12px;color:var(--c-sand);margin-bottom:8px">Obs.: ' + esc(t.observaciones) + '</div>' : '') +
    (filas || '<div class="empty-list">Sin ítems.</div>') +
    '<div style="display:flex;justify-content:space-between;margin-top:10px;font-weight:800;color:var(--c-cream)"><span>Total</span><span>' + _cmpMoney(t.total) + '</span></div>';
  document.getElementById('trDetImprimir').onclick = function(){ trImprimir(id); };
  document.getElementById('trDetEditar').onclick = function(){ trEditar(id); };
  document.getElementById('trDetEliminar').onclick = function(){ trEliminar(id); };
  document.getElementById('modalTransferDet').classList.add('show');
};
// Revierte los efectos de una transferencia (stock viejo + stock_estado nuevo) y borra sus registros.
async function _trRevertir(t, items){
  const local = t.local_destino;
  // 1) stock viejo (maestro_stock): devolver al DC, quitar del local
  try {
    const artIds = items.map(function(it){ return it.articulo_id; });
    if (artIds.length) {
      const cur = await api('maestro_stock?articulo_id=in.(' + artIds.join(',') + ')&local=in.(DEPOSITO,' + encodeURIComponent(local) + ')&select=articulo_id,local,cantidad') || [];
      const k = function(a, l){ return a + '|' + l; }; const cm = {}; cur.forEach(function(r){ cm[k(r.articulo_id, r.local)] = parseFloat(r.cantidad) || 0; });
      const now = new Date().toISOString(); const ups = [];
      items.forEach(function(it){
        ups.push({ articulo_id: it.articulo_id, local: 'DEPOSITO', cantidad: (cm[k(it.articulo_id, 'DEPOSITO')] || 0) + it.cantidad, actualizado_en: now });
        ups.push({ articulo_id: it.articulo_id, local: local, cantidad: (cm[k(it.articulo_id, local)] || 0) - it.cantidad, actualizado_en: now });
      });
      if (ups.length) await api('maestro_stock?on_conflict=articulo_id,local', { method: 'POST', headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify(ups) });
    }
  } catch (e) {}
  // 2) stock_estado nuevo: devolver ingresos al DC, quitar del local
  try {
    const artIds2 = items.map(function(it){ return it.articulo_id; });
    if (artIds2.length) {
      const est = await api('stock_estado?articulo_id=in.(' + artIds2.join(',') + ')&deposito=in.(DEPOSITO,' + encodeURIComponent(local) + ')&select=articulo_id,deposito,saldo_inicial,ingresos,egresos') || [];
      const ke = function(a, d){ return a + '|' + d; }; const em = {}; est.forEach(function(r){ em[ke(r.articulo_id, r.deposito)] = r; });
      const nowE = new Date().toISOString(); const upsE = [];
      items.forEach(function(it){
        const rD = em[ke(it.articulo_id, local)];
        if (rD) upsE.push({ articulo_id: it.articulo_id, deposito: local, saldo_inicial: parseFloat(rD.saldo_inicial) || 0, ingresos: (parseFloat(rD.ingresos) || 0) - it.cantidad, actualizado_en: nowE });
        const rC = em[ke(it.articulo_id, 'DEPOSITO')];
        if (rC) upsE.push({ articulo_id: it.articulo_id, deposito: 'DEPOSITO', saldo_inicial: parseFloat(rC.saldo_inicial) || 0, egresos: Math.max(0, (parseFloat(rC.egresos) || 0) - it.cantidad), actualizado_en: nowE });
      });
      if (upsE.length) await api('stock_estado?on_conflict=articulo_id,deposito', { method: 'POST', headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify(upsE) });
    }
  } catch (e) {}
  // 3) borrar movimientos de stock de esta transferencia
  try { await api('stock_movimientos?referencia_id=eq.' + t.id + '&tipo=in.(ingreso_transfer,egreso_transfer)', { method: 'DELETE', headers: { 'Prefer': 'return=minimal' } }); } catch (e) {}
  // 4) borrar comprobante interno + distribuciones
  if (t.comprobante_id) {
    try { await api('comprobante_distribuciones?comprobante_id=eq.' + t.comprobante_id, { method: 'DELETE', headers: { 'Prefer': 'return=minimal' } }); } catch (e) {}
    try { await api('comprobantes?id=eq.' + t.comprobante_id, { method: 'DELETE', headers: { 'Prefer': 'return=minimal' } }); } catch (e) {}
  }
  // 5) borrar items + transferencia
  try { await api('transferencia_items?transferencia_id=eq.' + t.id, { method: 'DELETE', headers: { 'Prefer': 'return=minimal' } }); } catch (e) {}
  try { await api('transferencias?id=eq.' + t.id, { method: 'DELETE', headers: { 'Prefer': 'return=minimal' } }); } catch (e) {}
}
window.trEliminar = async function(id){
  const d = TR_DET && TR_DET.t && TR_DET.t.id === id ? TR_DET : null;
  const t = d ? d.t : (await api('transferencias?id=eq.' + id + '&select=*') || [])[0];
  const items = d ? d.items : (await api('transferencia_items?transferencia_id=eq.' + id + '&select=*') || []);
  if (!t) { toast('No se pudo cargar la transferencia', 'error'); return; }
  if (!confirm('¿Eliminar la transferencia ' + (t.numero || ('TR-' + t.id)) + '?\n\nSe anula su comprobante interno y se revierte el stock (vuelve al Depósito Central). Esta acción no se puede deshacer.')) return;
  const btn = document.getElementById('trDetEliminar'); if (btn) { btn.disabled = true; btn.textContent = 'Eliminando...'; }
  try {
    await _trRevertir(t, items);
    toast('✓ Transferencia eliminada', 'success');
    trCerrarDetalle();
    stockRenderTransfer();
  } catch (e) { toast('No se pudo eliminar: ' + ((e && e.message) || e), 'error'); }
  finally { if (btn) { btn.disabled = false; btn.innerHTML = '<i class="ti ti-trash"></i> Eliminar'; } }
};
window.trEditar = async function(id){
  const d = TR_DET && TR_DET.t && TR_DET.t.id === id ? TR_DET : null;
  const t = d ? d.t : (await api('transferencias?id=eq.' + id + '&select=*') || [])[0];
  const items = d ? d.items : (await api('transferencia_items?transferencia_id=eq.' + id + '&select=*&order=id.asc') || []);
  if (!t) { toast('No se pudo cargar la transferencia', 'error'); return; }
  if (!confirm('Para editar, se elimina la transferencia ' + (t.numero || ('TR-' + t.id)) + ' (se revierte su stock y comprobante) y se reabre el formulario con sus datos para que la vuelvas a generar corregida.\n\n¿Continuar?')) return;
  try {
    await _trRevertir(t, items);
    trCerrarDetalle();
    // Asegurar catálogo cargado y reabrir el formulario con los datos
    try { if (!TR_ARTS.length) TR_ARTS = await apiAll('maestro_articulos?activo=eq.true&select=id,nombre,formato,unidad_base,cant_por_envase,costo_unidad_base,costo_envase,subcuenta_id,actualizado_en&order=nombre.asc') || []; } catch (e) {}
    abrirTransfer();
    document.getElementById('trLocal').value = t.local_destino;
    document.getElementById('trFecha').value = (t.fecha || hoyStr());
    document.getElementById('trObs').value = t.observaciones || '';
    TR_ITEMS = items.map(function(it){ return { articulo_id: it.articulo_id, nombre: it.nombre, unidad: it.unidad || 'unid.', cantidad: it.cantidad, precio: it.precio_unit, subcuenta_id: it.subcuenta_id, costoFecha: '' }; });
    if (!TR_ITEMS.length) TR_ITEMS = [{ articulo_id: '', nombre: '', unidad: '', cantidad: '', precio: '', subcuenta_id: '', costoFecha: '' }];
    trRenderItems();
    toast('Editá y volvé a generar la transferencia', 'info');
  } catch (e) { toast('No se pudo editar: ' + ((e && e.message) || e), 'error'); }
};
window.trImprimir = async function(id) {
  let t = null, items = [];
  try { const r = await api('transferencias?id=eq.' + id + '&select=*') || []; t = r[0]; } catch (e) {}
  try { items = await api('transferencia_items?transferencia_id=eq.' + id + '&select=*&order=id.asc') || []; } catch (e) {}
  if (!t) { toast('No se pudo cargar la transferencia', 'error'); return; }
  const filas = items.map(function(it){
    return '<tr><td>' + esc(it.nombre || '') + '</td><td style="text-align:right">' + (parseFloat(it.cantidad) || 0) + ' ' + esc(it.unidad || '') + '</td><td style="text-align:right">' + _cmpMoney(it.precio_unit) + '</td><td style="text-align:right">' + _cmpMoney(it.monto) + '</td></tr>';
  }).join('');
  const html = '<!doctype html><html><head><meta charset="utf-8"><title>' + esc(t.numero || ('TR-' + t.id)) + '</title>' +
    '<style>body{font-family:Arial,Helvetica,sans-serif;color:#1a1a1a;padding:28px;font-size:13px}h1{font-size:18px;margin:0 0 2px}.sub{color:#555;margin:0 0 16px}table{width:100%;border-collapse:collapse;margin-top:10px}th,td{border-bottom:1px solid #ddd;padding:7px 6px;text-align:left}th{background:#f0f0f0;font-size:11px;text-transform:uppercase}tfoot td{font-weight:bold;border-top:2px solid #333}</style></head><body>' +
    '<h1>Transferencia interna ' + esc(t.numero || ('TR-' + t.id)) + '</h1>' +
    '<p class="sub">Depósito Central → <b>' + esc(localLabel(t.local_destino) || t.local_destino) + '</b> · Fecha: ' + _pagoFecha(t.fecha) + (t.observaciones ? ' · ' + esc(t.observaciones) : '') + '</p>' +
    '<table><thead><tr><th>Insumo</th><th style="text-align:right">Cantidad</th><th style="text-align:right">Precio</th><th style="text-align:right">Monto</th></tr></thead>' +
    '<tbody>' + filas + '</tbody>' +
    '<tfoot><tr><td colspan="3" style="text-align:right">TOTAL</td><td style="text-align:right">' + _cmpMoney(t.total) + '</td></tr></tfoot></table>' +
    '<p style="margin-top:28px;color:#555;font-size:11px">Documento interno. No es comprobante fiscal.</p>' +
    '</body></html>';
  _imprimirHTML(html);
};
// Imprime un HTML sin abrir ventanas emergentes: usa un iframe oculto en la misma página.
// Desde el diálogo de impresión se puede "Guardar como PDF" o mandarlo a la impresora.
function _imprimirHTML(html){
  try {
    const old = document.getElementById('_printFrame'); if (old) old.remove();
    const f = document.createElement('iframe');
    f.id = '_printFrame';
    f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden';
    document.body.appendChild(f);
    const doc = f.contentWindow.document;
    doc.open(); doc.write(html); doc.close();
    const go = function(){ try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) {} };
    // Esperar a que el iframe termine de renderizar antes de imprimir.
    if (f.contentWindow.document.readyState === 'complete') setTimeout(go, 250);
    else f.onload = function(){ setTimeout(go, 250); };
  } catch (e) { toast('No se pudo preparar la impresión: ' + ((e && e.message) || e), 'error'); }
}

// ============================================
// MIS CIERRES (cierres_caja)
// ============================================
function puedeGestionarCierres() {
  return isMaster() || isAdmin() || (currentUser && currentUser.editor_cierres === true);
}
function puedeEditarCierres() { return isMaster() || isAdmin(); }
function cierresLocalesPermitidos() {
  const activos = getLocalesActivos();
  if (isMaster() || isAdmin()) return activos;
  const mios = (currentUser && currentUser.locales_asignados) || [];
  return activos.filter(l => mios.indexOf(l) !== -1);
}
const CIERRE_CAJA_TURNOS = [['mediodia', 'Mediod\u00eda'], ['noche', 'Noche'], ['evento', 'Evento'], ['especial', 'Especial']];
function ccTurnoLabel(t) { const f = CIERRE_CAJA_TURNOS.find(x => x[0] === t); return f ? f[1] : (t || '\u2014'); }

let CC_LOCAL_FILTRO = '', CC_LISTA = [], CC_EDIT = null;

function tcUsd() { return parseFloat((PROP_CONFIG || {}).cambio_usd) || 0; }
function ventasPesos(c) {
  const monto = parseFloat(c && c.ventas_total) || 0;
  return (c && c.moneda === 'USD') ? monto * tcUsd() : monto;
}
function mostradorPesos(c) {
  const m = parseFloat(c && c.ventas_mostrador) || 0;
  return (c && c.moneda === 'USD') ? m * tcUsd() : m;
}
function computablePesos(c) { return ventasPesos(c) + mostradorPesos(c); } // total (incluye mostrador)
function salonPesos(c) { return ventasPesos(c); } // solo salon (para promedio por comensal)
function netoPesos(c) { return (c && c.venta_neta) ? computablePesos(c) : computablePesos(c) / IVA_COEF; } // neto: si es venta neta no descuenta IVA
function salonNetoPesos(c) { return (c && c.venta_neta) ? salonPesos(c) : salonPesos(c) / IVA_COEF; }
function mostradorNetoPesos(c) { return (c && c.venta_neta) ? mostradorPesos(c) : mostradorPesos(c) / IVA_COEF; }
function esRestoTurno(c) { const t = c && c.turno; return t === 'mediodia' || t === 'mediodía' || t === 'noche'; }
// Descompone un conjunto de cierres en los tipos de venta netos (para el Panel de Resultados)
function _vnComp(cierres) {
  let resto = 0, most = 0, eventos = 0, especiales = 0;
  (cierres || []).forEach(function(c) {
    const salonN = salonNetoPesos(c);
    most += mostradorNetoPesos(c);
    const t = c.turno;
    if (t === 'evento') eventos += salonN;
    else if (t === 'especial') especiales += salonN;
    else resto += salonN; // mediodia / noche
  });
  return { resto: resto, most: most, eventos: eventos, especiales: especiales };
}
async function asegurarPropConfig() {
  if (PROP_CONFIG) return;
  try { const d = await api('propinas_config?id=eq.1'); PROP_CONFIG = (d && d[0]) ? d[0] : {}; }
  catch (e) { PROP_CONFIG = {}; }
}
function esLocalUSD(loc) { return normalizar(localLabel(loc) || '').indexOf('cobos') !== -1 || normalizar(loc || '').indexOf('cobos') !== -1; }

async function openMisCierres() {
  if (!puedeGestionarCierres()) { showDashboard(); return; }
  showView('vMisCierres');
  await asegurarPropConfig();
  const locs = cierresLocalesPermitidos();
  document.getElementById('ccLocalFiltro').innerHTML = '<option value="">Todos mis locales</option>' +
    locs.map(l => '<option value="' + esc(l) + '">' + esc(LOCAL_LABELS[l] || l) + '</option>').join('');
  document.getElementById('ccNuevoBtn').style.display = locs.length ? '' : 'none';
  await cargarCierres();
}
window.onFiltroCierres = function() {
  CC_LOCAL_FILTRO = document.getElementById('ccLocalFiltro').value;
  cargarCierres();
};
async function cargarCierres() {
  const lista = document.getElementById('cierresLista');
  lista.innerHTML = '<div class="loading">Cargando...</div>';
  const locs = cierresLocalesPermitidos();
  try {
    let q = 'cierres_caja?select=*&order=fecha.desc,id.desc&limit=300';
    if (CC_LOCAL_FILTRO) q += '&local=eq.' + encodeURIComponent(CC_LOCAL_FILTRO);
    else if (!isMaster() && !isAdmin()) {
      if (!locs.length) { lista.innerHTML = '<div class="empty-list">No ten\u00e9s locales asignados.</div>'; return; }
      q += '&local=in.(' + locs.map(encodeURIComponent).join(',') + ')';
    }
    CC_LISTA = await api(q) || [];
    renderCierres();
  } catch (e) {
    lista.innerHTML = '<div class="empty-list" style="color:var(--c-error)">No se pudieron cargar los cierres.<br><span style="font-size:11px;opacity:.7">' + esc(String((e && e.message) || e)) + '</span></div>';
  }
}
function renderCierres() {
  const lista = document.getElementById('cierresLista');
  if (!CC_LISTA.length) { lista.innerHTML = '<div class="empty-list">No hay cierres cargados todav\u00eda.</div>'; return; }
  const puedeEd = puedeEditarCierres();
  lista.innerHTML = CC_LISTA.map(c => {
    const vp = computablePesos(c);
    const most = mostradorPesos(c);
    const prom = (c.pax && c.pax > 0) ? (salonPesos(c) / c.pax) : null;
    const usdTag = (c.moneda === 'USD') ? (' · USD ' + formatNumber(c.ventas_total || 0)) : '';
    const mostTag = (most > 0) ? (' · mostr. $' + formatNumber(most)) : '';
    const click = puedeEd ? ' onclick="abrirEditarCierreCaja(' + c.id + ')" style="cursor:pointer"' : '';
    return '<div class="ped-card"' + click + '>' +
      '<div class="ped-card-top"><span class="ped-local">' + esc(LOCAL_LABELS[c.local] || c.local) + '</span>' +
      '<span class="cc-venta">$' + formatNumber(vp) + '</span></div>' +
      '<div class="ped-card-sub">' + pedFecha(c.fecha) + ' \u00b7 ' + esc(ccTurnoLabel(c.turno)) + ' \u00b7 ' + (c.pax || 0) + ' pax' +
      (prom != null ? (' \u00b7 $' + formatNumber(prom) + '/pax') : '') + usdTag + mostTag + '</div></div>';
  }).join('');
}

function _ccLocalUsuario(locs) {
  const la = (currentUser && currentUser.locales_asignados) || [];
  for (let i = 0; i < la.length; i++) { if (locs.indexOf(la[i]) !== -1) return la[i]; }
  return null;
}
function _ccTurnoDefault(loc) {
  const n = normalizar(localLabel(loc) || loc || '');
  if (n.indexOf('azafran') !== -1) return 'noche';
  if (n.indexOf('trapiche') !== -1 || n.indexOf('nieto') !== -1 || n.indexOf('cobos') !== -1) return 'mediodia';
  return 'noche';
}
window.abrirNuevoCierreCaja = function() {
  const locs = cierresLocalesPermitidos();
  if (!locs.length) return;
  CC_EDIT = null;
  document.getElementById('ccModalTitulo').textContent = 'Nuevo cierre';
  document.getElementById('ccLocal').innerHTML = locs.map(l => '<option value="' + esc(l) + '">' + esc(LOCAL_LABELS[l] || l) + '</option>').join('');
  document.getElementById('ccLocal').disabled = false;
  const _defLoc = (CC_LOCAL_FILTRO && locs.indexOf(CC_LOCAL_FILTRO) !== -1) ? CC_LOCAL_FILTRO : (_ccLocalUsuario(locs) || locs[0]);
  document.getElementById('ccLocal').value = _defLoc;
  document.getElementById('ccLocal').onchange = function() { document.getElementById('ccMoneda').value = esLocalUSD(this.value) ? 'USD' : 'ARS'; document.getElementById('ccTurno').value = _ccTurnoDefault(this.value); ccCalcProm(); };
  document.getElementById('ccMoneda').value = esLocalUSD(_defLoc) ? 'USD' : 'ARS';
  document.getElementById('ccFecha').value = hoyStr();
  document.getElementById('ccTurno').innerHTML = CIERRE_CAJA_TURNOS.map(t => '<option value="' + t[0] + '">' + t[1] + '</option>').join('');
  document.getElementById('ccTurno').value = _ccTurnoDefault(_defLoc);
  document.getElementById('ccVentas').value = '';
  document.getElementById('ccMostrador').value = '';
  if (document.getElementById('ccVentaNeta')) document.getElementById('ccVentaNeta').checked = false;
  document.getElementById('ccPax').value = '';
  document.getElementById('ccObs').value = '';
  document.getElementById('ccProm').textContent = '';
  document.getElementById('ccError').textContent = '';
  document.getElementById('ccBorrarBtn').style.display = 'none';
  ccCalcProm();
  document.getElementById('modalCierreCaja').classList.add('show');
};
window.abrirEditarCierreCaja = function(id) {
  if (!puedeEditarCierres()) return;
  const c = CC_LISTA.find(x => x.id === id);
  if (!c) return;
  CC_EDIT = id;
  document.getElementById('ccModalTitulo').textContent = 'Editar cierre';
  document.getElementById('ccLocal').innerHTML = '<option value="' + esc(c.local) + '">' + esc(LOCAL_LABELS[c.local] || c.local) + '</option>';
  document.getElementById('ccLocal').disabled = true;
  document.getElementById('ccFecha').value = c.fecha ? String(c.fecha).slice(0, 10) : hoyStr();
  document.getElementById('ccTurno').innerHTML = CIERRE_CAJA_TURNOS.map(t => '<option value="' + t[0] + '"' + (t[0] === c.turno ? ' selected' : '') + '>' + t[1] + '</option>').join('');
  document.getElementById('ccMoneda').value = c.moneda || 'ARS';
  setMoneyVal('ccVentas', c.ventas_total);
  setMoneyVal('ccMostrador', c.ventas_mostrador || 0);
  if (document.getElementById('ccVentaNeta')) document.getElementById('ccVentaNeta').checked = !!c.venta_neta;
  document.getElementById('ccPax').value = c.pax != null ? c.pax : '';
  document.getElementById('ccObs').value = c.observaciones || '';
  ccCalcProm();
  document.getElementById('ccError').textContent = '';
  document.getElementById('ccBorrarBtn').style.display = (isMaster() || isAdmin()) ? '' : 'none';
  document.getElementById('modalCierreCaja').classList.add('show');
};
window.closeCierreCaja = function() { document.getElementById('modalCierreCaja').classList.remove('show'); };
window.ccCalcProm = function() {
  const v = parseMiles(document.getElementById('ccVentas').value);
  const most = parseMiles((document.getElementById('ccMostrador') || {}).value) || 0;
  const comp = v;
  const p = parseInt(document.getElementById('ccPax').value, 10);
  const moneda = (document.getElementById('ccMoneda') || {}).value || 'ARS';
  const el = document.getElementById('ccProm');
  let txt = '';
  if (moneda === 'USD') {
    const tc = tcUsd();
    if (tc > 0) txt += 'TC $' + formatNumber(tc) + '/USD · total = $' + formatNumber(v * tc) + ' pesos. ';
    else txt += '⚠ Falta cargar el tipo de cambio en Propinas. ';
  }
  const base = moneda === 'USD' ? (comp * tcUsd()) : comp;
  if (!isNaN(v) && !isNaN(p) && p > 0) txt += 'Promedio por comensal: $' + formatNumber(base / p) + (most > 0 ? ' (mostrador no computa)' : '');
  el.textContent = txt;
};
window.guardarCierreCaja = async function() {
  const err = document.getElementById('ccError'); err.textContent = '';
  const local = document.getElementById('ccLocal').value;
  const fecha = document.getElementById('ccFecha').value;
  const turno = document.getElementById('ccTurno').value;
  const ventas = parseMiles(document.getElementById('ccVentas').value) || 0;
  const moneda = (document.getElementById('ccMoneda') || {}).value || 'ARS';
  const mostrador = parseMiles((document.getElementById('ccMostrador') || {}).value) || 0;
  const pax = parseInt(document.getElementById('ccPax').value, 10);
  if (!local) { err.textContent = 'Eleg\u00ed un local.'; return; }
  if (!fecha) { err.textContent = 'Eleg\u00ed la fecha.'; return; }
  if (ventas < 0) { err.textContent = 'Las ventas de sal\u00f3n no pueden ser negativas.'; return; }
  if (isNaN(pax) || pax < 0) { err.textContent = 'Carg\u00e1 la cantidad de pax.'; return; }
  if (moneda === 'USD' && tcUsd() <= 0) { err.textContent = 'Cargá primero el tipo de cambio (USD) en Propinas → Configuración.'; return; }
  if (ventas <= 0 && mostrador <= 0) { err.textContent = 'Cargá algún monto: ventas de salón o mostrador.'; return; }
  const payload = { local: local, fecha: fecha, turno: turno, ventas_total: ventas, ventas_mostrador: mostrador, pax: pax, moneda: moneda, venta_neta: !!(document.getElementById('ccVentaNeta') && document.getElementById('ccVentaNeta').checked), observaciones: document.getElementById('ccObs').value.trim() || null };
  const btn = document.getElementById('ccGuardarBtn'); btn.disabled = true; const t = btn.textContent; btn.textContent = 'Guardando...';
  try {
    if (CC_EDIT) {
      await api('cierres_caja?id=eq.' + CC_EDIT, { method: 'PATCH', body: JSON.stringify(payload) });
    } else {
      const dup = await api('cierres_caja?local=eq.' + encodeURIComponent(local) + '&fecha=eq.' + fecha + '&turno=eq.' + turno + '&select=id') || [];
      if (dup.length) { err.textContent = 'Ya hay un cierre para ese local, fecha y turno. Si hay que corregirlo, ped\u00edselo a un Admin.'; btn.disabled = false; btn.textContent = t; return; }
      payload.creado_por = currentUser ? currentUser.id : null;
      await api('cierres_caja', { method: 'POST', body: JSON.stringify(payload) });
    }
    closeCierreCaja();
    await cargarCierres();
    toast('\u2713 Cierre guardado', 'success');
  } catch (e) { err.textContent = 'No se pudo guardar: ' + ((e && e.message) || e); }
  finally { btn.disabled = false; btn.textContent = t; }
};
window.borrarCierreCaja = async function() {
  if (!CC_EDIT || !(isMaster() || isAdmin())) return;
  const ok = await showConfirm({ title: 'Eliminar cierre', msg: 'Se va a eliminar este cierre de caja. \u00bfSeguro?', danger: true, okLabel: 'Eliminar' });
  if (!ok) return;
  try {
    await api('cierres_caja?id=eq.' + CC_EDIT, { method: 'DELETE' });
    closeCierreCaja();
    await cargarCierres();
    toast('Cierre eliminado', 'success');
  } catch (e) { toast('No se pudo eliminar', 'error'); }
};



// ============================================
// GESTIÓN DE INCIDENCIAS (editor_rosters / admin)
// ============================================
let GI_ESTADO = 'pendiente', GI_SECTOR = '', GI_LISTA = [], GI_EDIT = null, GI_SECTORES_CAT = null;
// Catálogo fijo de sectores (para que el filtro siempre ofrezca todos, aunque el estado actual no tenga incidencias de ese sector).
async function cargarSectoresInc() {
  if (GI_SECTORES_CAT) return GI_SECTORES_CAT;
  try {
    const emps = await api('empleados?activo=eq.true&select=sector') || [];
    const set = Array.from(new Set(emps.map(e => e.sector).filter(Boolean)));
    set.sort((a, b) => a.localeCompare(b, 'es'));
    GI_SECTORES_CAT = set;
  } catch (e) { GI_SECTORES_CAT = []; }
  return GI_SECTORES_CAT;
}
const GI_ESTADOS = {
  pendiente: { label: '\u23f3 Pendiente', cls: 'pendiente' },
  aprobado:  { label: '\u2713 Aceptada', cls: 'aprobado' },
  rechazado: { label: '\u2717 Rechazada', cls: 'rechazado' }
};
function incLocalesPermitidos() {
  if (isMaster() || isAdmin()) return null; // null = ve todos
  const mios = (currentUser && currentUser.locales_asignados) || [];
  return getLocalesActivos().filter(l => mios.indexOf(l) !== -1);
}
function incEmpNombre(emp) {
  if (!emp) return 'Colaborador';
  const ap = emp.apellido || '';
  const pn = emp.nombre_p || emp.nombre || '';
  return ((ap ? ap + ', ' : '') + pn).trim() || 'Colaborador';
}
async function openGestionIncidencias() {
  if (!puedeGestionarRosters()) { showDashboard(); return; }
  showView('vGestionIncidencias');
  document.getElementById('giEstadoFiltro').value = GI_ESTADO;
  await cargarIncidencias();
}
window.onFiltroIncidencias = function() {
  GI_ESTADO = document.getElementById('giEstadoFiltro').value;
  GI_SECTOR = (document.getElementById('giSectorFiltro') || {}).value || '';
  cargarIncidencias();
};
async function cargarIncidencias() {
  const lista = document.getElementById('incidenciasLista');
  lista.innerHTML = '<div class="loading">Cargando...</div>';
  try {
    let q = 'incidencias?select=*&order=fecha.desc,id.desc&limit=300';
    if (GI_ESTADO) q += '&estado=eq.' + GI_ESTADO;
    let data = await api(q) || [];
    const _eids = Array.from(new Set(data.map(i => i.empleado_id).filter(Boolean)));
    let _emap = {};
    if (_eids.length) {
      const _emps = await api('empleados?id=in.(' + _eids.join(',') + ')&select=id,nombre,nombre_p,apellido,local,sector') || [];
      _emps.forEach(e => { _emap[e.id] = e; });
    }
    data.forEach(i => { i.empleado = _emap[i.empleado_id] || null; });
    const permit = incLocalesPermitidos();
    if (permit) data = data.filter(i => i.empleado && permit.indexOf(i.empleado.local) !== -1);
    await cargarSectoresInc();
    poblarSectorIncidencias(data);
    if (GI_SECTOR) data = data.filter(i => i.empleado && (i.empleado.sector || '') === GI_SECTOR);
    GI_LISTA = data;
    renderIncidencias();
  } catch (e) {
    lista.innerHTML = '<div class="empty-list" style="color:var(--c-error)">No se pudieron cargar las incidencias.<br><span style="font-size:11px;opacity:.7">' + esc(String((e && e.message) || e)) + '</span></div>';
  }
}
function poblarSectorIncidencias(data) {
  const sel = document.getElementById('giSectorFiltro');
  if (!sel) return;
  const sectores = (GI_SECTORES_CAT && GI_SECTORES_CAT.length) ? GI_SECTORES_CAT.slice() : [];
  // sumar sectores que aparezcan en los datos por si alguno no está en el catálogo
  data.forEach(i => { const s = i.empleado && i.empleado.sector; if (s && sectores.indexOf(s) === -1) sectores.push(s); });
  if (GI_SECTOR && sectores.indexOf(GI_SECTOR) === -1) sectores.push(GI_SECTOR);
  sectores.sort((a, b) => a.localeCompare(b, 'es'));
  sel.innerHTML = '<option value="">Todos los sectores</option>' +
    sectores.map(s => '<option value="' + esc(s) + '"' + (s === GI_SECTOR ? ' selected' : '') + '>' + esc(s) + '</option>').join('');
}
function renderIncidencias() {
  const lista = document.getElementById('incidenciasLista');
  if (!GI_LISTA.length) { lista.innerHTML = '<div class="empty-list">No hay incidencias con ese criterio.</div>'; return; }
  lista.innerHTML = GI_LISTA.map(i => {
    const est = GI_ESTADOS[i.estado] || GI_ESTADOS.pendiente;
    const tipo = TIPOS_INCIDENCIA[i.tipo] || i.tipo || '';
    const loc = i.empleado ? (LOCAL_LABELS[i.empleado.local] || i.empleado.local || '') : '';
    const sec = i.empleado && i.empleado.sector ? i.empleado.sector : '';
    const resp = i.respuesta ? '<div class="inc-resp"><strong>Respuesta:</strong> ' + esc(i.respuesta) + '</div>' : '';
    const acciones = (i.estado === 'pendiente')
      ? '<div class="inc-acciones"><button class="btn-ghost inc-ok" onclick="abrirResolverIncidencia(' + i.id + ')"><i class="ti ti-message-reply"></i> Responder</button></div>'
      : '';
    return '<div class="ped-card" style="cursor:default">' +
      '<div class="ped-card-top"><span class="ped-local">' + esc(incEmpNombre(i.empleado)) + '</span>' +
      '<span class="det-badge ' + est.cls + '">' + est.label + '</span></div>' +
      '<div class="ped-card-sub">' + esc(tipo) + ' \u00b7 ' + fmtFechaCorta(i.fecha) + (loc ? (' \u00b7 ' + esc(loc)) : '') + (sec ? (' \u00b7 ' + esc(sec)) : '') + '</div>' +
      '<div class="inc-desc">' + esc(i.descripcion || '') + '</div>' +
      resp + acciones + '</div>';
  }).join('');
}
window.abrirResolverIncidencia = function(id) {
  const i = GI_LISTA.find(x => x.id === id);
  if (!i) return;
  GI_EDIT = id;
  document.getElementById('giResTitulo').textContent = TIPOS_INCIDENCIA[i.tipo] || 'Incidencia';
  document.getElementById('giResInfo').innerHTML =
    '<div class="ped-card-sub">' + esc(incEmpNombre(i.empleado)) + ' \u00b7 ' + fmtFechaCorta(i.fecha) + '</div>' +
    '<div class="inc-desc">' + esc(i.descripcion || '') + '</div>';
  document.getElementById('giResComent').value = i.respuesta || '';
  document.getElementById('giResError').textContent = '';
  document.getElementById('modalResolverInc').classList.add('show');
};
window.closeResolverInc = function() { document.getElementById('modalResolverInc').classList.remove('show'); };
async function resolverIncidencia(estado) {
  if (!GI_EDIT) return;
  const coment = document.getElementById('giResComent').value.trim() || null;
  const err = document.getElementById('giResError'); err.textContent = '';
  const payload = { estado: estado, respuesta: coment, revisado_por: currentUser ? currentUser.id : null, revisado_en: new Date().toISOString() };
  try {
    await api('incidencias?id=eq.' + GI_EDIT, { method: 'PATCH', body: JSON.stringify(payload) });
    closeResolverInc();
    await cargarIncidencias();
    toast(estado === 'aprobado' ? '\u2713 Incidencia aceptada' : 'Incidencia rechazada', estado === 'aprobado' ? 'success' : 'warning');
  } catch (e) { err.textContent = 'No se pudo guardar: ' + ((e && e.message) || e); }
}
window.aceptarIncidencia = function() { resolverIncidencia('aprobado'); };
window.rechazarIncidencia = function() { resolverIncidencia('rechazado'); };



// ============================================
// MIS ESTADÍSTICAS (Master / Admin)
// ============================================
// ============================================
// PANEL DE VENTAS (auditores / admin)
// ============================================
const IVA_COEF = 1.21;
let PV_LOCAL = '', PV_MES = '', PV_TAB = 'ventas';

function panelLocalesPermitidos() { return pedLocalesPermitidos(); }
function esLocalAgregado(loc) {
  if (loc === '__ALL__') return true;
  return normalizar(loc || '') === 'azuca' || normalizar(localLabel(loc) || '') === 'azuca';
}
function panelLocalesReales() {
  return panelLocalesPermitidos().filter(function(l) { return !esLocalAgregado(l); });
}

// Ver el Panel de Resultados: Admin/Master o quien tenga el permiso de Estadísticas.
function puedeVerResultados() { return isMaster() || isAdmin() || !!(currentUser && currentUser.editor_estadisticas); }
function openPanelVentas() {
  if (!isMaster() && !isAdmin() && !isAuditor() && !(currentUser && currentUser.editor_estadisticas)) { showDashboard(); return; }
  showView('vPanelVentas');
  const puedeResultados = puedeVerResultados();
  const tabRes = document.getElementById('pvTabResultados');
  if (tabRes) tabRes.style.display = puedeResultados ? '' : 'none';
  const tabFisc = document.getElementById('pvTabFiscal');
  if (tabFisc) tabFisc.style.display = (isMaster() || isAdmin()) ? '' : 'none';
  // "Gestión de estadísticas" (editar objetivos / subir planilla) queda solo para Admin/Master.
  const gestBtn = document.getElementById('pvGestionBtn');
  if (gestBtn) gestBtn.style.display = (isMaster() || isAdmin()) ? '' : 'none';
  if (!puedeResultados) PV_TAB = 'ventas';
  poblarFiltrosPanel();
  aplicarPvTabUI();
  cargarPanelActivo();
}
window.openPanelVentas = openPanelVentas;

function aplicarPvTabUI() {
  document.querySelectorAll('#pvTabs .stock-tab').forEach(function(b){ b.classList.toggle('active', b.dataset.pvtab === PV_TAB); });
}
window.setPvTab = function(tab) {
  if (tab === 'resultados' && !puedeVerResultados()) return;
  if (tab === 'fiscal' && !(isMaster() || isAdmin())) return;
  PV_TAB = tab;
  aplicarPvTabUI();
  cargarPanelActivo();
};
function cargarPanelActivo() {
  const filtros = document.getElementById('pvFiltros');
  const gestBtn = document.getElementById('pvGestionBtn');
  const gaBtn = document.getElementById('pvGaBtn');
  if (PV_TAB === 'fiscal') {
    if (filtros) filtros.style.display = 'none';
    if (gestBtn) gestBtn.style.display = 'none';
    if (gaBtn) gaBtn.style.display = 'none';
    renderPanelFiscal();
    return;
  }
  if (filtros) filtros.style.display = '';
  if (gestBtn) gestBtn.style.display = (isMaster() || isAdmin()) ? '' : 'none';
  // El botón de GA · Prorrateo solo en la pestaña Resultados, para Admin/Master.
  if (gaBtn) gaBtn.style.display = (PV_TAB === 'resultados' && (isMaster() || isAdmin())) ? '' : 'none';
  if (PV_TAB === 'resultados' && puedeVerResultados()) cargarPanelResultados();
  else cargarPanelVentas();
}

// ============ PANEL FISCAL (posición fiscal por sociedad) — carga manual, informativo ============
const PF_IMP_LABEL = { iva: 'IVA (mensual)', iibb: 'Ingresos Brutos (mensual)', ganancias: 'Ganancias (anual)' };
const PF_CONCEPTOS = {
  iva: [
    ['iva_debito', 'IVA Débito Fiscal (ventas)', 'pos'],
    ['iva_credito', 'IVA Crédito Fiscal (compras)', 'neg'],
    ['iva_credito_b', 'IVA Crédito Fiscal B (compras)', 'neg'],
    ['iva_st_periodo', 'Saldo técnico del período', 'pos'],
    ['iva_st_ant', 'Saldo técnico a favor de períodos anteriores', 'pos'],
    ['iva_st_acum', 'Saldo técnico acumulado', 'pos'],
    ['iva_ret_perc', 'Retenciones y percepciones de IVA', 'neg'],
    ['iva_pagos_cta', 'Pagos a cuenta computables', 'neg'],
    ['iva_saldo_final', 'SALDO FINAL DE IVA', 'saldo'],
    ['iva_result_credito_b', 'Resultado IVA Crédito B', 'pos']
  ],
  iibb: [
    ['iibb_ingresos', 'Ingresos gravados del período', 'pos'],
    ['iibb_alicuota', 'Alícuota aplicable (%)', 'pct'],
    ['iibb_determinado', 'Ingresos Brutos determinado', 'pos'],
    ['iibb_ret', 'Retenciones sufridas', 'neg'],
    ['iibb_perc', 'Percepciones sufridas', 'neg'],
    ['iibb_sircreb', 'Recaudaciones bancarias (SIRCREB)', 'neg'],
    ['iibb_pagos_cta', 'Pagos a cuenta / anticipos', 'neg'],
    ['iibb_saldo_favor_ant', 'Saldo a favor de períodos anteriores', 'neg'],
    ['iibb_saldo', 'SALDO A PAGAR / SALDO A FAVOR', 'saldo']
  ],
  ganancias: [
    ['gan_determinado', 'Impuesto a las Ganancias determinado', 'pos'],
    ['gan_anticipos', 'Anticipos pagados', 'neg'],
    ['gan_ret_perc', 'Retenciones y percepciones', 'neg'],
    ['gan_ley25413', 'Impuesto Ley 25413', 'neg'],
    ['gan_saldo', 'Saldo pendiente de pago', 'saldo']
  ]
};
let PF_IMP = 'iva', PF_MES = '', PF_ANIO = '', PF_SOC = '', PF_SOCIEDADES = null;
async function pfAsegurarSociedades() {
  if (PF_SOCIEDADES) return PF_SOCIEDADES;
  try {
    const rs = await api('razones_sociales?activo=eq.true&select=id,nombre,cuit&order=nombre') || [];
    PF_SOCIEDADES = rs.filter(function(r){ const c = String(r.cuit || '').replace(/\D/g, ''); return /^(30|33|34)/.test(c); });
    if (!PF_SOCIEDADES.length) PF_SOCIEDADES = rs;
  } catch (e) { PF_SOCIEDADES = []; }
  return PF_SOCIEDADES;
}
function pfPeriodoActual() {
  const hoy = new Date();
  if (PF_IMP === 'ganancias') return PF_ANIO || String(hoy.getFullYear());
  return PF_MES || (hoy.getFullYear() + '-' + String(hoy.getMonth() + 1).padStart(2, '0'));
}
function pfSocActual() { return (PF_SOCIEDADES || []).find(function(s){ return String(s.id) === String(PF_SOC); }) || null; }
window.pfSetImp = function(imp){ PF_IMP = imp; renderPanelFiscal(); };
window.pfSetPeriodo = function(v){ if (PF_IMP === 'ganancias') PF_ANIO = v; else PF_MES = v; pfCargarValores(); };
window.pfSetSoc = function(v){ PF_SOC = v; pfCargarValores(); };
async function renderPanelFiscal() {
  const body = document.getElementById('pvBody');
  body.innerHTML = '<div class="loading">Cargando...</div>';
  const socs = await pfAsegurarSociedades();
  if (!socs.length) { body.innerHTML = '<div class="empty-list">No hay sociedades cargadas.</div>'; return; }
  const hoy = new Date();
  if (!PF_MES) PF_MES = hoy.getFullYear() + '-' + String(hoy.getMonth() + 1).padStart(2, '0');
  if (!PF_ANIO) PF_ANIO = String(hoy.getFullYear());
  if (!PF_SOC || !socs.some(function(s){ return String(s.id) === String(PF_SOC); })) PF_SOC = String(socs[0].id);
  const impTab = function(k){ return '<button class="btn-ghost" style="padding:5px 12px;border-radius:12px;font-size:12.5px;' + (PF_IMP === k ? 'background:var(--c-cream);color:#2b2017;font-weight:700' : '') + '" onclick="pfSetImp(\'' + k + '\')">' + esc(PF_IMP_LABEL[k]) + '</button>'; };
  const socOpts = socs.map(function(s){ return '<option value="' + s.id + '"' + (String(s.id) === String(PF_SOC) ? ' selected' : '') + '>' + esc(s.nombre) + '</option>'; }).join('');
  let perOpts = '';
  if (PF_IMP === 'ganancias') { for (let y = hoy.getFullYear(); y >= hoy.getFullYear() - 4; y--) perOpts += '<option value="' + y + '"' + (String(y) === PF_ANIO ? ' selected' : '') + '>' + y + '</option>'; }
  else { for (let i = 0; i < 24; i++) { const d = new Date(hoy.getFullYear(), hoy.getMonth() - i, 1); const val = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); if (val < MES_MIN) break; perOpts += '<option value="' + val + '"' + (val === PF_MES ? ' selected' : '') + '>' + MESES_CORTO[d.getMonth()] + ' ' + d.getFullYear() + '</option>'; } }
  let rows = '';
  PF_CONCEPTOS[PF_IMP].forEach(function(c){
    const key = c[0], label = c[1], tipo = c[2];
    const pref = tipo === 'neg' ? '(−) ' : '';
    const inp = (tipo === 'pct')
      ? '<input id="pf_' + key + '_' + PF_SOC + '" type="text" inputmode="decimal" placeholder="%" style="flex:0 0 150px;padding:6px;font-size:13px;text-align:right">'
      : '<input id="pf_' + key + '_' + PF_SOC + '" type="text" inputmode="decimal" placeholder="$0,00" onfocus="moneyFocus(this)" onblur="moneyBlur(this)" style="flex:0 0 150px;padding:6px;font-size:13px;text-align:right">';
    rows += '<div style="display:flex;gap:8px;align-items:center;padding:6px;border-bottom:1px solid var(--c-cream-border);' + (tipo === 'saldo' ? 'background:rgba(255,255,255,.05);font-weight:700' : '') + '">' +
      '<span style="flex:1;min-width:0;font-size:12.5px;color:var(--c-cream)">' + pref + esc(label) + '</span>' + inp + '</div>';
  });
  body.innerHTML =
    '<div style="display:flex;gap:8px;align-items:center;margin-bottom:10px;flex-wrap:wrap"><span class="field-label" style="flex:0 0 auto">Sociedad</span><select onchange="pfSetSoc(this.value)" style="flex:1;min-width:160px;padding:7px">' + socOpts + '</select></div>' +
    '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">' + impTab('iva') + impTab('iibb') + impTab('ganancias') + '</div>' +
    '<div style="display:flex;gap:8px;align-items:center;margin-bottom:10px;flex-wrap:wrap"><span class="field-label" style="flex:0 0 auto">' + (PF_IMP === 'ganancias' ? 'Año' : 'Período') + '</span><select onchange="pfSetPeriodo(this.value)" style="flex:0 0 150px;padding:6px">' + perOpts + '</select>' +
      '<span style="margin-left:auto;display:flex;gap:6px"><button class="btn-ghost" onclick="pfBajarExcel()"><i class="ti ti-file-spreadsheet"></i> Bajar Excel</button><button class="btn-primary" onclick="pfGuardar()"><i class="ti ti-device-floppy"></i> Guardar</button></span></div>' +
    '<div class="cierre-hint" style="margin-bottom:8px"><i class="ti ti-info-circle"></i> Carga manual por sociedad. Informativo: no impacta el Panel de Resultados.</div>' +
    rows +
    '<div id="pfStatus" style="font-size:12px;color:var(--c-muted);margin-top:8px"></div>';
  pfCargarValores();
}
async function pfCargarValores() {
  const per = pfPeriodoActual();
  let data = [];
  try { data = await api('posicion_fiscal?impuesto=eq.' + PF_IMP + '&periodo=eq.' + encodeURIComponent(per) + '&razon_social_id=eq.' + PF_SOC + '&select=concepto,monto') || []; } catch (e) {}
  const map = {}; data.forEach(function(d){ map[d.concepto] = d.monto; });
  PF_CONCEPTOS[PF_IMP].forEach(function(c){
    const el = document.getElementById('pf_' + c[0] + '_' + PF_SOC); if (!el) return;
    const v = map[c[0]];
    if (c[2] === 'pct') el.value = (v != null && v !== '') ? v : '';
    else el.value = (v != null && v !== '') ? _fmtMoneyStr(String(v)) : '';
  });
}
window.pfGuardar = async function() {
  const per = pfPeriodoActual();
  const st = document.getElementById('pfStatus'); if (st) st.textContent = 'Guardando...';
  const rows = []; const nowISO = new Date().toISOString();
  PF_CONCEPTOS[PF_IMP].forEach(function(c){
    const el = document.getElementById('pf_' + c[0] + '_' + PF_SOC); if (!el) return;
    let monto = (c[2] === 'pct') ? parseFloat(String(el.value).replace(',', '.')) : _parseMoney(el.value);
    if (!isFinite(monto)) monto = 0;
    rows.push({ razon_social_id: parseInt(PF_SOC, 10), impuesto: PF_IMP, periodo: per, concepto: c[0], monto: monto, creado_por: currentUser ? currentUser.id : null, actualizado_en: nowISO });
  });
  try {
    await api('posicion_fiscal?on_conflict=razon_social_id,impuesto,periodo,concepto', { method: 'POST', headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify(rows) });
    if (st) st.textContent = '✓ Guardado.';
    toast('✓ Panel Fiscal guardado', 'success');
  } catch (e) { if (st) st.textContent = 'Error: ' + ((e && e.message) || e); }
};
window.pfBajarExcel = async function() {
  const st = document.getElementById('pfStatus'); if (st) st.textContent = 'Preparando Excel...';
  try {
    const XLSX = await ensureXLSX();
    const soc = pfSocActual() || { nombre: 'Sociedad' };
    const mes = PF_MES, anio = PF_ANIO;
    const fetchMap = async function(imp, per){ let d = []; try { d = await api('posicion_fiscal?impuesto=eq.' + imp + '&periodo=eq.' + encodeURIComponent(per) + '&razon_social_id=eq.' + PF_SOC + '&select=concepto,monto') || []; } catch (e) {} const m = {}; d.forEach(function(x){ m[x.concepto] = x.monto; }); return m; };
    const ivaM = await fetchMap('iva', mes), iibbM = await fetchMap('iibb', mes), ganM = await fetchMap('ganancias', anio);
    const aoa = [[soc.nombre + ' — Posición fiscal'], []];
    const block = function(titulo, per, imp, map){
      aoa.push([titulo + ' — ' + per]); aoa.push(['Concepto', 'Monto']);
      PF_CONCEPTOS[imp].forEach(function(c){ const v = map[c[0]]; const pref = c[2] === 'neg' ? '(−) ' : ''; aoa.push([pref + c[1], (v != null && v !== '') ? Number(v) : '']); });
      aoa.push([]);
    };
    block('IVA (mensual)', mes, 'iva', ivaM);
    block('Ingresos Brutos (mensual)', mes, 'iibb', iibbM);
    block('Ganancias (anual)', anio, 'ganancias', ganM);
    const ws = XLSX.utils.aoa_to_sheet(aoa);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Posicion fiscal');
    XLSX.writeFile(wb, 'Panel_Fiscal_' + String(soc.nombre).replace(/[^a-z0-9]+/ig, '_') + '_' + mes + '.xlsx');
    if (st) st.textContent = '✓ Excel descargado.';
  } catch (e) { if (st) st.textContent = 'Error: ' + ((e && e.message) || e); }
};

function poblarFiltrosPanel() {
  const selMes = document.getElementById('pvMes');
  const selLocal = document.getElementById('pvLocal');
  const hoy = new Date();
  if (!PV_MES) PV_MES = hoy.getFullYear() + '-' + String(hoy.getMonth() + 1).padStart(2, '0');
  const opsMes = [];
  const ytdVal = hoy.getFullYear() + '-YTD';
  opsMes.push('<option value="' + ytdVal + '"' + (PV_MES === ytdVal ? ' selected' : '') + '>Acumulado ' + hoy.getFullYear() + ' (YTD)</option>');
  for (let i = 0; i < 18; i++) {
    const d = new Date(hoy.getFullYear(), hoy.getMonth() - i, 1);
    const val = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
    if (val < MES_MIN) break;
    opsMes.push('<option value="' + val + '"' + (val === PV_MES ? ' selected' : '') + '>' + MESES_CORTO[d.getMonth()] + ' ' + d.getFullYear() + '</option>');
  }
  selMes.innerHTML = opsMes.join('');

  const reales = panelLocalesReales();
  const puedeTodos = isMaster() || isAdmin() || (((currentUser && currentUser.locales_asignados) || []).indexOf(getSlugTransversal()) !== -1);
  const validos = (puedeTodos ? ['__ALL__'] : []).concat(reales);
  if (!PV_LOCAL || validos.indexOf(PV_LOCAL) === -1) PV_LOCAL = validos.length ? validos[0] : '';
  let optsLoc = '';
  if (puedeTodos) optsLoc += '<option value="__ALL__"' + (PV_LOCAL === '__ALL__' ? ' selected' : '') + '>Todos los locales</option>';
  optsLoc += reales.map(function(l) {
    return '<option value="' + esc(l) + '"' + (l === PV_LOCAL ? ' selected' : '') + '>' + esc(localLabel(l)) + '</option>';
  }).join('');
  selLocal.innerHTML = optsLoc;
  const wrap = document.getElementById('pvLocalWrap');
  if (wrap) wrap.style.display = validos.length > 1 ? '' : 'none';
}

window.onFiltroPanel = function() {
  PV_MES = document.getElementById('pvMes').value;
  PV_LOCAL = document.getElementById('pvLocal').value;
  cargarPanelActivo();
};

function _pvEsYTD(mes) { return typeof mes === 'string' && mes.indexOf('YTD') !== -1; }
function _pvAnioYTD(mes) { return mes.slice(0, 4); }
function _pvRango(mes) {
  if (_pvEsYTD(mes)) { const y = _pvAnioYTD(mes); return { desde: y + '-01-01', hasta: y + '-12-31' }; }
  const p = mes.split('-'); const y = parseInt(p[0], 10), m = parseInt(p[1], 10);
  const last = new Date(y, m, 0).getDate();
  return { desde: mes + '-01', hasta: mes + '-' + String(last).padStart(2, '0') };
}
// Objetivos acumulados del año (YTD): suma por mes (con arrastre del ultimo objetivo cargado) y promedia los % objetivo.
async function _ytdObjetivos(locales, anioY) {
  const _pf = function(x){ const v = parseFloat(x); return isFinite(v) ? v : null; };
  const hoy = new Date();
  const curNum = (hoy.getFullYear() === parseInt(anioY, 10)) ? (hoy.getMonth() + 1) : 12;
  const allObjs = await api('objetivos_ventas?local=in.(' + locales.map(encodeURIComponent).join(',') +
    ')&mes=lte.' + anioY + '-' + String(curNum).padStart(2, '0') + '&select=*&order=mes.asc') || [];
  const byLoc = {}; locales.forEach(function(l){ byLoc[l] = []; });
  allObjs.forEach(function(o){ if (byLoc[o.local]) byLoc[o.local].push(o); });
  let objVN = 0; const pctAcc = { cm: [], cl: [], go: [], ga: [] };
  locales.forEach(function(l){
    const list = byLoc[l]; let last = null, lp = { cm: null, cl: null, go: null, ga: null }, idx = 0;
    for (let mm = 1; mm <= curNum; mm++) {
      const mk = anioY + '-' + String(mm).padStart(2, '0');
      while (idx < list.length && list[idx].mes <= mk) {
        const o = list[idx];
        const ov = parseFloat(o.objetivo); if (isFinite(ov)) last = ov;
        if (_pf(o.obj_cm_pct) != null) lp.cm = _pf(o.obj_cm_pct);
        if (_pf(o.obj_cl_pct) != null) lp.cl = _pf(o.obj_cl_pct);
        if (_pf(o.obj_go_pct) != null) lp.go = _pf(o.obj_go_pct);
        if (_pf(o.obj_ga_pct) != null) lp.ga = _pf(o.obj_ga_pct);
        idx++;
      }
      if (last != null) objVN += last;
    }
    if (lp.cm != null) pctAcc.cm.push(lp.cm);
    if (lp.cl != null) pctAcc.cl.push(lp.cl);
    if (lp.go != null) pctAcc.go.push(lp.go);
    if (lp.ga != null) pctAcc.ga.push(lp.ga);
  });
  const avg = function(a){ return a.length ? a.reduce(function(s, x){ return s + x; }, 0) / a.length : null; };
  return { objVN: objVN, objPct: { cm: avg(pctAcc.cm), cl: avg(pctAcc.cl), go: avg(pctAcc.go), ga: avg(pctAcc.ga) } };
}

async function cargarPanelVentas() {
  const body = document.getElementById('pvBody');
  body.innerHTML = '<div class="loading">Cargando...</div>';
  await asegurarPropConfig();
  const loc = PV_LOCAL;
  if (!loc) { body.innerHTML = '<div class="empty-list">No tenés un local asignado para ver.</div>'; return; }
  const agregado = esLocalAgregado(loc);
  const reales = panelLocalesReales();
  if (agregado && !reales.length) { body.innerHTML = '<div class="empty-list">No hay locales con ventas para consolidar.</div>'; return; }
  const locFilter = agregado
    ? 'local=in.(' + reales.map(encodeURIComponent).join(',') + ')'
    : 'local=eq.' + encodeURIComponent(loc);
  try {
    const r = _pvRango(PV_MES);
    const cierres = await api('cierres_caja?' + locFilter +
      '&fecha=gte.' + r.desde + '&fecha=lte.' + r.hasta + '&select=*&order=fecha.desc,id.desc') || [];
    const esYTD = _pvEsYTD(PV_MES);
    let objetivo = null, objetivoHeredado = false;
    try {
      if (esYTD) {
        const yv = await _ytdObjetivos(agregado ? reales : [loc], _pvAnioYTD(PV_MES));
        if (yv.objVN > 0) objetivo = { objetivo: yv.objVN, mes: PV_MES };
      } else if (agregado) {
        const allObjs = await api('objetivos_ventas?local=in.(' + reales.map(encodeURIComponent).join(',') + ')&mes=lte.' + PV_MES + '&select=*&order=mes.desc') || [];
        const seen = {}; let sum = 0, count = 0, anyHer = false;
        allObjs.forEach(function(o) { if (!seen[o.local]) { seen[o.local] = 1; sum += parseFloat(o.objetivo) || 0; count++; if (o.mes !== PV_MES) anyHer = true; } });
        if (count) { objetivo = { objetivo: sum, mes: PV_MES }; objetivoHeredado = anyHer; }
      } else {
        const objs = await api('objetivos_ventas?local=eq.' + encodeURIComponent(loc) + '&mes=eq.' + PV_MES + '&select=*') || [];
        if (objs.length) { objetivo = objs[0]; }
        else {
          const prev = await api('objetivos_ventas?local=eq.' + encodeURIComponent(loc) + '&mes=lt.' + PV_MES + '&select=*&order=mes.desc&limit=1') || [];
          if (prev.length) { objetivo = prev[0]; objetivoHeredado = true; }
        }
      }
    } catch (e) { /* la tabla puede no existir todavia */ }
    const hoy = new Date();
    const sd = new Date(hoy.getFullYear(), hoy.getMonth() - 5, 1);
    const evolDesde = sd.getFullYear() + '-' + String(sd.getMonth() + 1).padStart(2, '0') + '-01';
    const evolData = await api('cierres_caja?' + locFilter +
      '&fecha=gte.' + evolDesde + '&select=fecha,ventas_total,ventas_mostrador,moneda&order=fecha.asc') || [];
    renderPanelVentas(cierres, objetivo, evolData, objetivoHeredado, agregado, esYTD);
  } catch (e) {
    body.innerHTML = '<div class="empty-list" style="color:var(--c-error)">No se pudieron cargar los datos.<br><span style="font-size:11px;opacity:.7">' + esc(String((e && e.message) || e)) + '</span></div>';
  }
}

function _pvMoney(n) { return '$' + formatNumber(n); }

function renderPanelVentas(cierres, objetivo, evolData, objetivoHeredado, agregado, esYTD) {
  const perLbl = esYTD ? 'del año' : 'del mes';
  const perLbl2 = esYTD ? 'este año' : 'este mes';
  const body = document.getElementById('pvBody');
  const brutoVentas = cierres.reduce(function(s, c) { return s + computablePesos(c); }, 0);
  const netoVentas = cierres.reduce(function(s, c) { return s + netoPesos(c); }, 0);
  const mostradorTotal = cierres.reduce(function(s, c) { return s + mostradorPesos(c); }, 0);
  const pax = cierres.reduce(function(s, c) { return s + (parseInt(c.pax, 10) || 0); }, 0);
  // Ticket promedio: SOLO ventas de salón mediodía/noche ("Resto"). Eventos, especiales y mostrador no cuentan.
  const restoC = cierres.filter(esRestoTurno);
  const salonVentasResto = restoC.reduce(function(s, c) { return s + salonPesos(c); }, 0);
  const salonNetoResto = restoC.reduce(function(s, c) { return s + salonNetoPesos(c); }, 0);
  const paxResto = restoC.reduce(function(s, c) { return s + (parseInt(c.pax, 10) || 0); }, 0);
  const promBruto = paxResto > 0 ? salonVentasResto / paxResto : null;
  const promNeto = paxResto > 0 ? salonNetoResto / paxResto : null;
  const nTurnos = cierres.length;
  const promPaxTurno = nTurnos > 0 ? pax / nTurnos : null;
  const promVtaBrutoTurno = nTurnos > 0 ? brutoVentas / nTurnos : null;
  const promVtaNetoTurno = nTurnos > 0 ? netoVentas / nTurnos : null;

  let html = '';
  if (agregado) html += '<div class="cierre-hint" style="margin-bottom:12px">Vista consolidada: suma de todos los locales.</div>';
  html += '<div class="pv-cards">' +
    '<div class="pv-card"><div class="pv-card-label">Ventas (bruto)</div><div class="pv-card-valor">' + _pvMoney(brutoVentas) + '</div><div class="pv-sub">Neto ' + _pvMoney(netoVentas) + '</div></div>' +
    '<div class="pv-card"><div class="pv-card-label">Comensales</div><div class="pv-card-valor">' + formatNumber(pax) + '</div></div>' +
    '<div class="pv-card"><div class="pv-card-label">Turnos cargados</div><div class="pv-card-valor">' + nTurnos + '</div></div>' +
    '<div class="pv-card"><div class="pv-card-label">Prom. x comensal</div><div class="pv-card-valor">' + (promBruto != null ? _pvMoney(promBruto) : '—') + '</div><div class="pv-sub">' + (promNeto != null ? 'Neto ' + _pvMoney(promNeto) + ' · solo salón MD/noche' : 'solo salón MD/noche') + '</div></div>' +
    '<div class="pv-card"><div class="pv-card-label">Prom. pax x turno</div><div class="pv-card-valor">' + (promPaxTurno != null ? formatNumber(Math.round(promPaxTurno)) : '—') + '</div></div>' +
    '<div class="pv-card"><div class="pv-card-label">Prom. vtas x turno</div><div class="pv-card-valor">' + (promVtaBrutoTurno != null ? _pvMoney(promVtaBrutoTurno) : '—') + '</div><div class="pv-sub">' + (promVtaNetoTurno != null ? 'Neto ' + _pvMoney(promVtaNetoTurno) : '') + '</div></div>' +
    (mostradorTotal > 0 ? '<div class="pv-card"><div class="pv-card-label">Ventas mostrador</div><div class="pv-card-valor">' + _pvMoney(mostradorTotal) + '</div><div class="pv-sub">Incluidas en el total. No computan en el promedio por comensal</div></div>' : '') +
  '</div>';

  html += '<div class="pv-objcol">';
  html += '<div class="pv-obj-head"><span class="est-section-title">Objetivo ' + perLbl + '</span>';
  if ((isMaster() || isAdmin()) && !agregado) {
    html += '<button class="btn-ghost pv-obj-edit" onclick="abrirObjetivo()"><i class="ti ti-pencil"></i> ' + ((objetivo && !objetivoHeredado) ? 'Editar' : 'Cargar') + '</button>';
  }
  html += '</div>';
  if (objetivo) {
    if (agregado) html += '<div class="cierre-hint" style="margin-bottom:10px">Suma de los objetivos de cada local' + (objetivoHeredado ? ' (algunos heredados del mes anterior)' : '') + '.</div>';
    else if (objetivoHeredado) html += '<div class="cierre-hint" style="margin-bottom:10px">Objetivo heredado de ' + esc(objetivo.mes) + ' — se puede editar para este mes.</div>';
    const objNeto = parseFloat(objetivo.objetivo) || 0;
    const objBruto = objNeto * IVA_COEF;
    const pct = objBruto > 0 ? (brutoVentas / objBruto) * 100 : 0;
    const pctClamp = Math.max(0, Math.min(100, pct));
    const cumplido = pct >= 100;
    html += '<div class="pv-bar-wrap"><div class="pv-bar' + (cumplido ? ' ok' : '') + '" style="width:' + pctClamp.toFixed(1) + '%"></div></div>';
    html += '<div class="pv-obj-pct">' + pct.toFixed(0) + '% del objetivo</div>';
    html += '<div class="est-tabla">' +
      '<div class="est-tabla-head"><span></span><span>Bruto</span><span>Neto</span></div>' +
      '<div class="est-tabla-fila"><span>Objetivo</span><span>' + _pvMoney(objBruto) + '</span><span>' + _pvMoney(objNeto) + '</span></div>' +
      '<div class="est-tabla-fila"><span>Vendido</span><span>' + _pvMoney(brutoVentas) + '</span><span>' + _pvMoney(netoVentas) + '</span></div>' +
      '<div class="est-tabla-fila"><span>' + (cumplido ? 'Excedente' : 'Falta') + '</span><span>' + _pvMoney(Math.abs(objBruto - brutoVentas)) + '</span><span>' + _pvMoney(Math.abs(objNeto - netoVentas)) + '</span></div>' +
    '</div>';
  } else {
    html += '<div class="cierre-hint">Todavía no hay objetivo cargado para ' + perLbl2 + '.</div>';
  }
  html += '</div>';

  const porMes = {};
  evolData.forEach(function(c) { const k = String(c.fecha).slice(0, 7); porMes[k] = (porMes[k] || 0) + computablePesos(c); });
  const hoy = new Date();
  const meses = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(hoy.getFullYear(), hoy.getMonth() - i, 1);
    const k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
    meses.push({ k: k, label: MESES_CORTO[d.getMonth()], val: porMes[k] || 0 });
  }
  const maxV = Math.max.apply(null, meses.map(function(m) { return m.val; }).concat([1]));
  html += '<div class="est-section-title">Evolución (últimos 6 meses)</div>';
  html += '<div class="pv-evol">' + meses.map(function(m) {
    const h = maxV > 0 ? Math.round((m.val / maxV) * 100) : 0;
    return '<div class="pv-evol-col">' +
      '<div class="pv-evol-val">' + (m.val > 0 ? formatNumber(Math.round(m.val / 1000)) + 'k' : '') + '</div>' +
      '<div class="pv-evol-barwrap"><div class="pv-evol-bar' + (m.k === PV_MES ? ' cur' : '') + '" style="height:' + Math.max(h, 2) + '%"></div></div>' +
      '<div class="pv-evol-label">' + m.label + '</div>' +
    '</div>';
  }).join('') + '</div>';

  html += '<div class="est-section-title">Detalle ' + perLbl + '</div>';
  if (!cierres.length) {
    html += '<div class="empty-list">No hay cierres cargados en ' + perLbl2 + '.</div>';
  } else {
    html += '<div class="pv-detalle">' + cierres.map(function(c) {
      const v = computablePesos(c);
      const most = mostradorPesos(c);
      const p = parseInt(c.pax, 10) || 0;
      const pr = p > 0 ? salonPesos(c) / p : null;
      const obs = c.observaciones ? '<div class="pv-det-obs"><i class="ti ti-message-circle"></i> ' + esc(c.observaciones) + '</div>' : '';
      return '<div class="pv-det-row">' +
        '<div class="pv-det-top"><span class="pv-det-fecha">' + (agregado ? esc(localLabel(c.local)) + ' · ' : '') + fmtFechaCorta(String(c.fecha).slice(0, 10)) + ' · ' + esc(ccTurnoLabel(c.turno)) + '</span>' +
        '<span class="pv-det-venta">' + _pvMoney(v) + '</span></div>' +
        '<div class="pv-det-sub">' + p + ' comensales' + (pr != null ? ' · ' + _pvMoney(pr) + '/comensal · neto ' + _pvMoney(netoPesos(c)) : '') + (most > 0 ? ' · mostrador ' + _pvMoney(most) : '') + (c.moneda === 'USD' ? ' · USD ' + formatNumber(c.ventas_total || 0) : '') + '</div>' +
        obs +
      '</div>';
    }).join('') + '</div>';
  }
  body.innerHTML = html;
}

function _pvSemana(fechaStr) {
  const dd = parseInt(String(fechaStr).slice(8, 10), 10) || 1;
  return Math.min(5, Math.floor((dd - 1) / 7) + 1);
}
// byCuenta (cuenta_id -> monto firmado) armado desde los COMPROBANTES del mes para un conjunto de locales.
async function _byCuentaComps(locs, desde, hasta, excluirInterno) {
  const by = {};
  if (!locs || !locs.length) return by;
  let comps = [];
  try { comps = await apiAll('comprobantes?select=id,tipo,es_interno,neto&estado=neq.anulado&fecha_emision=gte.' + desde + '&fecha_emision=lte.' + hasta) || []; }
  catch (e) { try { comps = await apiAll('comprobantes?select=id,tipo,neto&estado=neq.anulado&fecha_emision=gte.' + desde + '&fecha_emision=lte.' + hasta) || []; } catch (e2) { return by; } }
  if (!comps.length) return by;
  const tipoById = {}, internoById = {}, netoById = {};
  comps.forEach(function(c){ tipoById[c.id] = c.tipo; internoById[c.id] = (c.es_interno === true); netoById[c.id] = parseFloat(c.neto); });
  const ids = comps.map(function(c){ return c.id; });
  // Traemos TODAS las distribuciones de cada comprobante para repartir el NETO en la misma
  // proporción en que se distribuyó (al EERR va el neto, aunque se haya distribuido por el bruto).
  const sumDistByComp = {}, allDist = [];
  for (let i = 0; i < ids.length; i += 100) {
    const b = ids.slice(i, i + 100);
    let d = [];
    try { d = await api('comprobante_distribuciones?select=comprobante_id,local,cuenta_id,monto&comprobante_id=in.(' + b.join(',') + ')') || []; } catch (e) {}
    d.forEach(function(x){ sumDistByComp[x.comprobante_id] = (sumDistByComp[x.comprobante_id] || 0) + Math.abs(parseFloat(x.monto) || 0); allDist.push(x); });
  }
  const locSet = {}; locs.forEach(function(l){ locSet[l] = 1; });
  allDist.forEach(function(x){
    if (!locSet[x.local]) return;
    if (excluirInterno && internoById[x.comprobante_id]) return;  // netea las transferencias internas en el consolidado
    const neto = netoById[x.comprobante_id];
    const sumD = sumDistByComp[x.comprobante_id] || 0;
    // Factor que lleva lo distribuido al neto. Si el comprobante no tiene neto cargado, se usa tal cual.
    const factor = (neto && neto > 0 && sumD > 0) ? (neto / sumD) : 1;
    const sgn = cmpEsNC(tipoById[x.comprobante_id]) ? -1 : 1;
    by[x.cuenta_id] = (by[x.cuenta_id] || 0) + sgn * (parseFloat(x.monto) || 0) * factor;
  });
  return by;
}
// Total de ventas internas del Depósito Central en el mes (= compras internas de los locales a DC).
async function _ventasInternasDC(desde, hasta) {
  let comps = [];
  try { comps = await apiAll('comprobantes?select=id,tipo,total,es_interno&estado=neq.anulado&es_interno=eq.true&fecha_emision=gte.' + desde + '&fecha_emision=lte.' + hasta) || []; } catch (e) { return 0; }
  return comps.reduce(function(s, c){ const sgn = cmpEsNC(c.tipo) ? -1 : 1; return s + sgn * (parseFloat(c.total) || 0); }, 0);
}
// byCuenta a partir de MOVIMIENTOS bancarios conciliados y CATEGORIZADOS (no atados a un
// comprobante ni a una OP: ej. comisiones bancarias, impuestos de débito). Un débito (importe<0)
// suma como egreso (+); un crédito (importe>0) resta. Así el EERR toma estos movimientos.
async function _byCuentaMovs(locs, desde, hasta) {
  const by = {};
  if (!locs || !locs.length) return by;
  const locSet = {}; locs.forEach(function(l){ locSet[l] = 1; });
  let movs = [];
  try { movs = await apiAll('movimientos_bancarios?estado=eq.conciliado&cuenta_id=not.is.null&orden_pago_id=is.null&comprobante_id=is.null&fecha=gte.' + desde + '&fecha=lte.' + hasta + '&select=cuenta_id,local,importe') || []; } catch (e) { return by; }
  // Excluir cuentas de grupo SOCIOS (impuestos/retiros fuera del P&L operativo): solo entran egresos/ingresos operativos.
  const esSocios = {}; (PLAN_CUENTAS || []).forEach(function(c){ if (c.grupo === 'SOCIOS') esSocios[String(c.id)] = 1; });
  movs.forEach(function(m){ if (!locSet[m.local]) return; if (esSocios[String(m.cuenta_id)]) return; by[m.cuenta_id] = (by[m.cuenta_id] || 0) + (-(parseFloat(m.importe) || 0)); });
  return by;
}
function _mergeBy(target, extra) { Object.keys(extra || {}).forEach(function(cid){ target[cid] = (target[cid] || 0) + extra[cid]; }); return target; }
// Suma de egresos operativos (CM + CL + GO) de un byCuenta. Sirve para el pool de GA de Azuca Admin.
function _egresosCMCLGO(by) {
  let s = 0;
  Object.keys(by).forEach(function(cid){
    const c = PLAN_CUENTAS.find(function(p){ return String(p.id) === String(cid); });
    if (c && (c.grupo === 'CM' || c.grupo === 'CL' || c.grupo === 'GO')) s += by[cid];
  });
  return s;
}

async function cargarPanelResultados() {
  const body = document.getElementById('pvBody');
  body.innerHTML = '<div class="loading">Cargando...</div>';
  const loc = PV_LOCAL;
  if (!loc) { body.innerHTML = '<div class="empty-list">No tenés un local asignado para ver.</div>'; return; }
  const agregado = esLocalAgregado(loc);
  const reales = panelLocalesReales();
  if (agregado && !reales.length) { body.innerHTML = '<div class="empty-list">No hay locales para consolidar.</div>'; return; }
  const locFilter = agregado ? 'local=in.(' + reales.map(encodeURIComponent).join(',') + ')' : 'local=eq.' + encodeURIComponent(loc);
  const esYTD = _pvEsYTD(PV_MES);
  try {
    const r = _pvRango(PV_MES);
    const cierres = await api('cierres_caja?' + locFilter + '&fecha=gte.' + r.desde + '&fecha=lte.' + r.hasta + '&select=*&order=fecha.asc,id.asc') || [];
    if (!PLAN_CUENTAS.length) { try { PLAN_CUENTAS = await api('plan_cuentas?order=grupo,orden,nombre') || []; } catch (e) {} }
    // Desde 12/2026 (plan nuevo) los egresos salen de los COMPROBANTES; hasta 11/2026 (y YTD), de resultado_cuenta (planilla, historia).
    const esNuevo = _planVigentePara(PV_MES) && !esYTD;
    let byCuenta = {}, gaInfo = null;
    if (esNuevo) {
      // En consolidado se excluye Azuca Admin (su costo entra como GA prorrateado) y se netean las transferencias internas de DC.
      const locsByc = agregado ? reales.filter(function(l){ return l !== '1-AZUCA'; }) : [loc];
      byCuenta = await _byCuentaComps(locsByc, r.desde, r.hasta, agregado);
      // Sumar movimientos bancarios categorizados (comisiones, impuestos, etc.) al EERR.
      _mergeBy(byCuenta, await _byCuentaMovs(locsByc, r.desde, r.hasta));
      // Pool de GA = egresos de Azuca Admin (1-AZUCA) en el mes.
      const poolBy = await _byCuentaComps(['1-AZUCA'], r.desde, r.hasta, false);
      _mergeBy(poolBy, await _byCuentaMovs(['1-AZUCA'], r.desde, r.hasta));
      const pool = _egresosCMCLGO(poolBy);
      let ga = 0;
      if (agregado) ga = pool;                                   // consolidado: todo el costo de Admin (= suma de shares)
      else if (loc === '1-AZUCA' || loc === 'DEPOSITO') ga = 0;  // Admin y Depósito no reciben GA
      else {
        let pct = 0;
        try {
          const pr = await api('ga_prorrateo?local=eq.' + encodeURIComponent(loc) + '&mes=eq.' + PV_MES + '&select=porcentaje') || [];
          if (pr.length) pct = parseFloat(pr[0].porcentaje) || 0;
          else { const prev = await api('ga_prorrateo?local=eq.' + encodeURIComponent(loc) + '&mes=lt.' + PV_MES + '&select=porcentaje&order=mes.desc&limit=1') || []; if (prev.length) pct = parseFloat(prev[0].porcentaje) || 0; }
        } catch (e) {}
        ga = pct / 100 * pool;
      }
      // Depósito Central: sus ventas internas a los locales (para mostrar su margen ≈ 0 en su vista).
      let dcVentas = null;
      if (!agregado && loc === 'DEPOSITO') dcVentas = await _ventasInternasDC(r.desde, r.hasta);
      gaInfo = { ga: ga, pool: pool, dcVentas: dcVentas };
    } else {
      const rcRows = esYTD
        ? (await api('resultado_cuenta?' + locFilter + '&mes=gte.' + _pvAnioYTD(PV_MES) + '-01&mes=lte.' + _pvAnioYTD(PV_MES) + '-12&select=cuenta_id,monto') || [])
        : (await api('resultado_cuenta?' + locFilter + '&mes=eq.' + PV_MES + '&select=cuenta_id,monto') || []);
      rcRows.forEach(function(x){ byCuenta[x.cuenta_id] = (byCuenta[x.cuenta_id] || 0) + (parseFloat(x.monto) || 0); });
    }
    const comp = _vnComp(cierres);  // ventas automáticas consolidadas desde los cierres
    // Objetivos (con herencia del mes anterior si no hay del mes actual) — igual que Panel de Ventas
    const _pf = function(x){ const v = parseFloat(x); return isFinite(v) ? v : null; };
    let objVN = 0; const objPct = { cm: null, cl: null, go: null, ga: null };
    try {
      if (esYTD) {
        const yobj = await _ytdObjetivos(agregado ? reales : [loc], _pvAnioYTD(PV_MES));
        objVN = yobj.objVN; objPct.cm = yobj.objPct.cm; objPct.cl = yobj.objPct.cl; objPct.go = yobj.objPct.go; objPct.ga = yobj.objPct.ga;
      } else if (agregado) {
        const allObjs = await api('objetivos_ventas?local=in.(' + reales.map(encodeURIComponent).join(',') + ')&mes=lte.' + PV_MES + '&select=*&order=mes.desc') || [];
        const seen = {}; const acc = { cm:[], cl:[], go:[], ga:[] };
        allObjs.forEach(function(o){ if (!seen[o.local]) { seen[o.local] = 1; objVN += parseFloat(o.objetivo) || 0;
          if (_pf(o.obj_cm_pct) != null) acc.cm.push(_pf(o.obj_cm_pct));
          if (_pf(o.obj_cl_pct) != null) acc.cl.push(_pf(o.obj_cl_pct));
          if (_pf(o.obj_go_pct) != null) acc.go.push(_pf(o.obj_go_pct));
          if (_pf(o.obj_ga_pct) != null) acc.ga.push(_pf(o.obj_ga_pct)); } });
        const avg = function(a){ return a.length ? a.reduce(function(s2, x){ return s2 + x; }, 0) / a.length : null; };
        objPct.cm = avg(acc.cm); objPct.cl = avg(acc.cl); objPct.go = avg(acc.go); objPct.ga = avg(acc.ga);
      } else {
        let ob = null;
        const oo = await api('objetivos_ventas?local=eq.' + encodeURIComponent(loc) + '&mes=eq.' + PV_MES + '&select=*') || [];
        if (oo.length) ob = oo[0];
        else { const prev = await api('objetivos_ventas?local=eq.' + encodeURIComponent(loc) + '&mes=lt.' + PV_MES + '&select=*&order=mes.desc&limit=1') || []; if (prev.length) ob = prev[0]; }
        if (ob) { objVN = parseFloat(ob.objetivo) || 0; objPct.cm = _pf(ob.obj_cm_pct); objPct.cl = _pf(ob.obj_cl_pct); objPct.go = _pf(ob.obj_go_pct); objPct.ga = _pf(ob.obj_ga_pct); }
      }
    } catch (e) {}
    renderPanelResultadosHier(agregado, byCuenta, comp, objPct, objVN, esYTD, gaInfo);
  } catch (e) {
    body.innerHTML = '<div class="empty-list" style="color:var(--c-error)">No se pudieron cargar los datos.</div>';
  }
}

const RES_GO_SUBS = [
  ['go_alquiler','Alquiler'], ['go_serv_imp','Serv e Impuestos'], ['go_lavanderia','Lavandería'],
  ['go_mantenim','Mantenim, Rep y Rep'], ['go_imprenta','Imprenta y Librería'], ['go_limpieza','Limpieza y Descartables'],
  ['go_bienes_salon','Bienes de Uso Salón'], ['go_bienes_cocina','Bienes de Uso Cocina'], ['go_traslados','Traslados Personal'], ['go_bancos_tjtas','Bcos y Tjtas'], ['go_iibb','IIBB'], ['go_otros','Otros']
];
const RES_NUM_FIELDS = ['cm_alimentos', 'cm_bebidas', 'cm_otros', 'cl_sueldos_adic', 'cl_931', 'ga', 'vn_dif_fact', 'vn_apoyo'].concat(RES_GO_SUBS.map(function(p){ return p[0]; }));
function renderPanelResultados(agregado, locales, salesByLocal, resByLocal, objPct, objVN, esYTD) {
  objPct = objPct || {};
  const body = document.getElementById('pvBody');
  const sum = function(fld){ return locales.reduce(function(s2, l){ const rr = resByLocal[l]; return s2 + (rr ? (parseFloat(rr[fld]) || 0) : 0); }, 0); };
  const sumC = function(k){ return locales.reduce(function(s2, l){ const c = salesByLocal[l]; return s2 + (c ? (c[k] || 0) : 0); }, 0); };
  const vResto = sumC('resto'), vMost = sumC('most'), vEventos = sumC('eventos'), vEspeciales = sumC('especiales');
  const vDif = sumC('difFact'), vApoyo = sumC('apoyo');
  const VN_CM = vResto + vMost + vEventos + vEspeciales;   // base para CM (ventas que generan mercadería)
  const VN = VN_CM + vDif + vApoyo;                         // Ventas Netas totales (base para CB, CL, GO, GA)
  const cmA = sum('cm_alimentos'), cmB = sum('cm_bebidas'), cmO = sum('cm_otros'); const CM = cmA + cmB + cmO;
  const CB = VN - CM;
  const clS = sum('cl_sueldos_adic'), cl931 = sum('cl_931'); const CL = clS + cl931;
  let GO = 0; const goVals = {}; RES_GO_SUBS.forEach(function(pp){ goVals[pp[0]] = sum(pp[0]); GO += goVals[pp[0]]; });
  const GA = sum('ga');
  const EBITDA = CB - CL - GO - GA;
  const m = function(v){ return _pvMoney(Math.round(v)); };
  const pcB = function(v, base){ return base > 0 ? (v / base * 100).toFixed(1) + '%' : '—'; };
  const opct = function(x){ return (x != null) ? x.toFixed(1) + '%' : '—'; };
  const oCM = objPct.cm, oCL = objPct.cl, oGO = objPct.go, oGA = objPct.ga;
  const hayObj = (oCM != null || oCL != null || oGO != null || oGA != null);
  // Montos objetivo: CM sobre la base VN_CM; CL/GO/GA sobre VN total
  const cmObjM = (oCM != null) ? oCM / 100 * VN_CM : null;
  const clObjM = (oCL != null) ? oCL / 100 * VN : null;
  const goObjM = (oGO != null) ? oGO / 100 * VN : null;
  const gaObjM = (oGA != null) ? oGA / 100 * VN : null;
  const cbObjM = (cmObjM != null) ? (VN - cmObjM) : null;
  const cbObjPct = (cbObjM != null && VN > 0) ? (cbObjM / VN * 100) : null;
  const ebObjM = hayObj ? ((cbObjM != null ? cbObjM : VN) - (clObjM || 0) - (goObjM || 0) - (gaObjM || 0)) : null;
  const ebObjPct = (ebObjM != null && VN > 0) ? (ebObjM / VN * 100) : null;
  const cat = function(label, val, base, color, dark, objMonto, objPctVal) {
    return '<div style="display:flex;align-items:center;gap:8px;background:' + color + ';color:' + (dark ? '#1a1a1a' : '#fff') + ';font-weight:700;padding:8px 10px;border-radius:6px;margin-top:8px">' +
      '<span style="flex:1;min-width:0;font-size:11.5px;line-height:1.15">' + label + '</span>' +
      '<span style="flex:0 0 112px;text-align:right;white-space:nowrap;font-size:11px">' + m(val) + '</span>' +
      '<span style="flex:0 0 48px;text-align:right;font-size:11px">' + pcB(val, base) + '</span>' +
      '<span class="pv-objcol" style="flex:0 0 100px;text-align:right;white-space:nowrap;font-size:10px;opacity:.85">' + (objMonto != null ? m(objMonto) : '—') + '</span>' +
      '<span class="pv-objcol" style="flex:0 0 48px;text-align:right;font-size:10px;opacity:.85">' + opct(objPctVal) + '</span></div>';
  };
  const sub = function(label, val) {
    return '<div style="display:flex;align-items:center;gap:4px;padding:4px 10px 4px 18px;border-bottom:1px solid var(--c-cream-border);font-size:12px;color:var(--c-cream)">' +
      '<span style="flex:1;min-width:0;opacity:.85;line-height:1.15">' + esc(label) + '</span>' +
      '<span style="flex:0 0 112px;text-align:right;white-space:nowrap;font-size:11px">' + m(val) + '</span>' +
      '<span style="flex:0 0 48px;text-align:right;opacity:.7;font-size:11px">' + pcB(val, VN) + '</span>' +
      '<span class="pv-objcol" style="flex:0 0 100px"></span><span class="pv-objcol" style="flex:0 0 48px"></span></div>';
  };
  let html = '<div class="est-section-title" style="margin:0 0 8px">' + (esYTD ? 'Acumulado del año (neto)' : 'Resultado del mes (neto)') + '</div>';
  if (agregado) html += '<div class="cierre-hint" style="margin-bottom:8px">Vista consolidada: suma de todos los locales.</div>';
  if (esYTD) html += '<div class="cierre-hint" style="margin-bottom:8px"><i class="ti ti-calendar-stats"></i> Suma de todos los meses cargados del año.</div>';
  html += '<div style="display:flex;gap:8px;padding:0 10px 3px;font-size:9px;opacity:.5;font-weight:700">' +
    '<span style="flex:1"></span><span style="flex:0 0 112px;text-align:right">MONTO</span><span style="flex:0 0 48px;text-align:right">%</span>' +
    '<span class="pv-objcol" style="flex:0 0 100px;text-align:right">$ OBJ</span><span class="pv-objcol" style="flex:0 0 48px;text-align:right">% OBJ</span></div>';
  html += cat('VN - Ventas Netas', VN, VN, '#2E7D32', false, (objVN > 0 ? objVN : null), null);
  html += sub('Resto (MD/noche)', vResto) + sub('Mostrador / Eventos / Especiales', vMost + vEventos + vEspeciales) + sub('Dif. facturación mínima', vDif) + sub('Apoyo comercial', vApoyo);
  html += cat('CM - Costo de Mercadería', CM, VN_CM, '#C77DAE', false, cmObjM, oCM);
  html += sub('Alimentos', cmA) + sub('Bebidas', cmB) + sub('Otros', cmO);
  html += cat('CB - Contribución Bruta <span style="font-weight:400;font-size:10px;opacity:.8">(VN − CM)</span>', CB, VN, '#0E9AA7', false, cbObjM, cbObjPct);
  html += cat('CL - Costo Laboral', CL, VN, '#C87A2C', false, clObjM, oCL);
  html += sub('Sueldos + Adic', clS) + sub('931', cl931);
  html += cat('GO - Gastos Operativos', GO, VN, '#2D7FC4', false, goObjM, oGO);
  html += RES_GO_SUBS.map(function(pp){ return sub(pp[1], goVals[pp[0]]); }).join('');
  html += cat('GA - Gastos Azuca', GA, VN, '#6FA8DC', false, gaObjM, oGA);
  html += cat('EBITDA <span style="font-weight:400;font-size:10px;opacity:.8">(CB − CL − GO − GA)</span>', EBITDA, VN, '#E8C400', true, ebObjM, ebObjPct);
  html += '<div class="cierre-hint" style="margin-top:12px"><i class="ti ti-info-circle"></i> El % de CM es sobre las ventas con mercadería (Resto + Mostrador + Eventos + Especiales). El % de CB, CL, GO, GA y EBITDA es sobre las Ventas Netas totales (que además suman Dif. facturación mínima y Apoyo comercial). Resto, Mostrador, Eventos y Especiales salen de los cierres; Dif. facturación mínima y Apoyo comercial se cargan en la planilla de resultados.</div>';
  body.innerHTML = html;
}

// Panel de Resultados jerárquico (grupo > cuenta > subcuenta) leyendo resultado_cuenta + cierres.
// ¿El período (YYYY-MM) usa el plan nuevo? Dic/2026 en adelante. Acumulado/YTD u otros → plan nuevo.
function _planVigentePara(mesStr) { const m = String(mesStr || ''); return /^\d{4}-\d{2}$/.test(m) ? (m >= '2026-12') : true; }
// Corte del plan de cuentas por período: hasta nov/2026 se muestran las cuentas VIEJAS (legacy),
// desde dic/2026 las NUEVAS. Solo aplica a CM/CL/GO (VN, GA y SOCIOS se muestran siempre).
function _planVisiblePanel(c, mesStr) {
  if (c.grupo !== 'CM' && c.grupo !== 'CL' && c.grupo !== 'GO') return true;
  const m = String(mesStr || '');
  const nuevo = /^\d{4}-\d{2}$/.test(m) ? (m >= '2026-12') : true; // acumulado/YTD u otros: plan nuevo
  return nuevo ? (c.vigente !== false) : (c.vigente === false);
}
// Despliega / pliega las subcuentas de una cuenta en el Panel de Resultados.
window.pvToggleSub = function(cid) {
  const el = document.getElementById('pvsub-' + cid);
  const car = document.getElementById('pvcar-' + cid);
  if (!el) return;
  const abierto = el.style.display !== 'none';
  el.style.display = abierto ? 'none' : '';
  if (car) car.style.transform = abierto ? '' : 'rotate(90deg)';
};
function renderPanelResultadosHier(agregado, byCuenta, comp, objPct, objVN, esYTD, gaInfo) {
  objPct = objPct || {};
  const body = document.getElementById('pvBody');
  const subs = {}; PLAN_CUENTAS.forEach(function(c){ if (c.parent_id) (subs[c.parent_id] = subs[c.parent_id] || []).push(c); });
  const cuentasDe = function(g){ return PLAN_CUENTAS.filter(function(c){ return c.grupo === g && !c.parent_id && _planVisiblePanel(c, PV_MES); }).sort(function(a,b){ return (a.orden||0)-(b.orden||0); }); };
  const subsDe = function(id){ return (subs[id] || []).filter(function(s){ return _planVisiblePanel(s, PV_MES); }).slice().sort(function(a,b){ return (a.orden||0)-(b.orden||0); }); };
  const cuentaTotal = function(c){
    if (c.es_automatica) return (c.codigo === 'vn_resto') ? comp.resto : (c.codigo === 'vn_mye') ? (comp.most + comp.eventos + comp.especiales) : (byCuenta[c.id] || 0);
    const hijos = subs[c.id] || [];
    const subSum = hijos.reduce(function(s, x){ return s + (byCuenta[x.id] || 0); }, 0);
    // Si la cuenta tiene subcuentas con datos, el total es la suma de las subcuentas (se ignora el monto viejo del padre).
    const hayData = hijos.some(function(x){ return (byCuenta[x.id] || 0) !== 0; });
    return (hijos.length && hayData) ? subSum : (byCuenta[c.id] || 0);
  };
  const grpTotal = function(g){ return cuentasDe(g).filter(function(c){ return !c.es_automatica; }).reduce(function(s,c){ return s + cuentaTotal(c); }, 0); };
  const dcV = (gaInfo && gaInfo.dcVentas != null) ? gaInfo.dcVentas : 0;  // ventas internas del Depósito (solo en su vista)
  const VN_CM = comp.resto + comp.most + comp.eventos + comp.especiales;
  const VN = VN_CM + grpTotal('VN') + dcV;
  const CM = grpTotal('CM'), CL = grpTotal('CL'), GO = grpTotal('GO');
  // GA: desde 12/2026 es el prorrateo del EBITDA de Azuca Admin (gaInfo); antes, la suma de la cuenta GA.
  const GA = gaInfo ? gaInfo.ga : grpTotal('GA');
  const CB = VN - CM;
  const EBITDA = CB - CL - GO - GA;
  const m = function(v){ return _pvMoney(Math.round(v||0)); };
  const pcB = function(v, base){ return base > 0 ? (v / base * 100).toFixed(1) + '%' : '—'; };
  const opct = function(x){ return (x != null) ? x.toFixed(1) + '%' : '—'; };
  const oCM = objPct.cm, oCL = objPct.cl, oGO = objPct.go, oGA = objPct.ga;
  const hayObj = (oCM != null || oCL != null || oGO != null || oGA != null);
  const cmObjM = (oCM != null) ? oCM / 100 * VN_CM : null;
  const clObjM = (oCL != null) ? oCL / 100 * VN : null;
  const goObjM = (oGO != null) ? oGO / 100 * VN : null;
  const gaObjM = (oGA != null) ? oGA / 100 * VN : null;
  const cbObjM = (cmObjM != null) ? (VN - cmObjM) : null;
  const cbObjPct = (cbObjM != null && VN > 0) ? (cbObjM / VN * 100) : null;
  const ebObjM = hayObj ? ((cbObjM != null ? cbObjM : VN) - (clObjM || 0) - (goObjM || 0) - (gaObjM || 0)) : null;
  const ebObjPct = (ebObjM != null && VN > 0) ? (ebObjM / VN * 100) : null;
  const cat = function(label, val, base, color, dark, objMonto, objPctVal) {
    return '<div style="display:flex;align-items:center;gap:8px;background:' + color + ';color:' + (dark ? '#1a1a1a' : '#fff') + ';font-weight:700;padding:8px 10px;border-radius:6px;margin-top:8px">' +
      '<span style="flex:1;min-width:0;font-size:11.5px;line-height:1.15">' + label + '</span>' +
      '<span style="flex:0 0 112px;text-align:right;white-space:nowrap;font-size:11px">' + m(val) + '</span>' +
      '<span style="flex:0 0 48px;text-align:right;font-size:11px">' + pcB(val, base) + '</span>' +
      '<span class="pv-objcol" style="flex:0 0 100px;text-align:right;white-space:nowrap;font-size:10px;opacity:.85">' + (objMonto != null ? m(objMonto) : '—') + '</span>' +
      '<span class="pv-objcol" style="flex:0 0 48px;text-align:right;font-size:10px;opacity:.85">' + opct(objPctVal) + '</span></div>';
  };
  const cuentaRow = function(c, label, val, tieneSubs) {
    const onclick = tieneSubs ? ' onclick="pvToggleSub(' + c.id + ')"' : '';
    const cursor = tieneSubs ? 'cursor:pointer;' : '';
    const caret = tieneSubs
      ? '<i class="ti ti-chevron-right" id="pvcar-' + c.id + '" style="font-size:13px;opacity:.6;flex:0 0 auto;transition:transform .15s"></i>'
      : '<span style="flex:0 0 13px"></span>';
    return '<div class="pv-cta-row"' + onclick + ' style="' + cursor + 'display:flex;align-items:center;gap:8px;padding:5px 10px 5px 10px;border-bottom:1px solid var(--c-cream-border);font-size:12.5px;color:var(--c-cream)">' +
      caret +
      '<span style="flex:1;min-width:0;line-height:1.15">' + esc(label) + '</span>' +
      '<span style="flex:0 0 112px;text-align:right;white-space:nowrap;font-size:11px">' + m(val) + '</span>' +
      '<span style="flex:0 0 48px;text-align:right;opacity:.7;font-size:11px">' + pcB(val, VN) + '</span>' +
      '<span class="pv-objcol" style="flex:0 0 100px"></span><span class="pv-objcol" style="flex:0 0 48px"></span></div>';
  };
  const sub = function(label, val) {
    return '<div style="display:flex;align-items:center;gap:8px;padding:4px 10px 4px 26px;border-bottom:1px solid var(--c-cream-border);font-size:11.5px;color:var(--c-cream)">' +
      '<span style="flex:1;min-width:0;opacity:.8;line-height:1.15">' + esc(label) + '</span>' +
      '<span style="flex:0 0 112px;text-align:right;white-space:nowrap;font-size:11px">' + m(val) + '</span>' +
      '<span style="flex:0 0 48px;text-align:right;opacity:.6;font-size:11px">' + pcB(val, VN) + '</span>' +
      '<span class="pv-objcol" style="flex:0 0 100px"></span><span class="pv-objcol" style="flex:0 0 48px"></span></div>';
  };
  const bloque = function(g){
    let s = '';
    cuentasDe(g).forEach(function(c){
      const val = cuentaTotal(c);
      const inact = (c.activo === false);
      const hijos = subsDe(c.id).filter(function(sc){ const sv = byCuenta[sc.id] || 0; return !(sc.activo === false && Math.abs(sv) < 1); });
      const tieneSubs = hijos.length > 0;
      if (!(inact && Math.abs(val) < 1)) s += cuentaRow(c, c.nombre + (c.es_automatica ? ' (auto)' : '') + (inact ? ' · inactiva' : ''), val, tieneSubs);
      if (tieneSubs) {
        // Subcuentas plegadas por defecto; se despliegan al tocar la cuenta.
        s += '<div id="pvsub-' + c.id + '" class="pv-subs" style="display:none">';
        hijos.forEach(function(sc){ const sv = byCuenta[sc.id] || 0; const si = (sc.activo === false); s += sub('↳ ' + sc.nombre + (si ? ' · inactiva' : ''), sv); });
        s += '</div>';
      }
    });
    return s;
  };
  let html = '<div class="est-section-title" style="margin:0 0 8px">' + (esYTD ? 'Acumulado del año (neto)' : 'Resultado del mes (neto)') + '</div>';
  if (agregado) html += '<div class="cierre-hint" style="margin-bottom:8px">Vista consolidada: suma de todos los locales.</div>';
  if (esYTD) html += '<div class="cierre-hint" style="margin-bottom:8px"><i class="ti ti-calendar-stats"></i> Suma de todos los meses cargados del año.</div>';
  html += '<div style="display:flex;gap:8px;padding:0 10px 3px;font-size:9px;opacity:.5;font-weight:700">' +
    '<span style="flex:1"></span><span style="flex:0 0 112px;text-align:right">MONTO</span><span style="flex:0 0 48px;text-align:right">%</span>' +
    '<span class="pv-objcol" style="flex:0 0 100px;text-align:right">$ OBJ</span><span class="pv-objcol" style="flex:0 0 48px;text-align:right">% OBJ</span></div>';
  html += cat('VN - Ventas Netas', VN, VN, '#2E7D32', false, (objVN > 0 ? objVN : null), null);
  html += bloque('VN');
  if (dcV) html += cuentaRow({ id: 'dcv' }, 'Ventas internas a locales', dcV, false);
  html += cat('CM - Costo de Mercadería', CM, VN_CM, '#C77DAE', false, cmObjM, oCM);
  html += bloque('CM');
  html += cat('CB - Contribución Bruta <span style="font-weight:400;font-size:10px;opacity:.8">(VN − CM)</span>', CB, VN, '#0E9AA7', false, cbObjM, cbObjPct);
  html += cat('CL - Costo Laboral', CL, VN, '#C87A2C', false, clObjM, oCL);
  html += bloque('CL');
  html += cat('GO - Gastos Operativos', GO, VN, '#2D7FC4', false, goObjM, oGO);
  html += bloque('GO');
  html += cat('GA - Gastos Azuca' + (gaInfo ? ' <span style="font-weight:400;font-size:10px;opacity:.85">(prorrateo Azuca Admin)</span>' : ''), GA, VN, '#6FA8DC', false, gaObjM, oGA);
  if (!gaInfo) html += bloque('GA');
  html += cat('EBITDA <span style="font-weight:400;font-size:10px;opacity:.8">(CB − CL − GO − GA)</span>', EBITDA, VN, '#E8C400', true, ebObjM, ebObjPct);
  html += '<div class="cierre-hint" style="margin-top:12px"><i class="ti ti-info-circle"></i> El % de CM es sobre las ventas con mercadería (Resto + Mostrador + Eventos + Especiales). El % de CB, CL, GO, GA y EBITDA es sobre las Ventas Netas totales. Las VN marcadas (auto) salen de los cierres; el resto se carga en la planilla. Cada cuenta suma sus subcuentas, y cada grupo suma sus cuentas.</div>';
  body.innerHTML = html;
}

// ============ PANEL NUEVO (en pruebas) — lee resultado_cuenta + plan de cuentas ============
let PN_LOCAL = '', PN_MES = '';
async function openPanelNuevo() {
  if (!isMaster() && !isAdmin()) { showDashboard(); return; }
  showView('vPanelNuevo');
  try { PLAN_CUENTAS = await api('plan_cuentas?order=grupo,orden,nombre') || PLAN_CUENTAS; } catch (e) {}
  const selM = document.getElementById('pnMes');
  const hoy = new Date(); const ops = [];
  for (let i = 0; i < 24; i++) { const d = new Date(hoy.getFullYear(), hoy.getMonth() - i, 1); const val = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); if (val < MES_MIN) break; ops.push('<option value="' + val + '">' + MESES_CORTO[d.getMonth()] + ' ' + d.getFullYear() + '</option>'); }
  selM.innerHTML = ops.join(''); PN_MES = selM.value;
  const locs = _goLocales();
  const selL = document.getElementById('pnLocal');
  selL.innerHTML = '<option value="__ALL__">Todos (consolidado)</option>' + locs.map(function(l){ return '<option value="' + esc(l) + '">' + esc(localLabel(l)) + '</option>'; }).join('');
  PN_LOCAL = selL.value;
  document.getElementById('pnValid').innerHTML = '';
  renderPanelNuevo();
}
window.openPanelNuevo = openPanelNuevo;

async function _pnData(locales, mes) {
  const locFilter = 'local=in.(' + locales.map(encodeURIComponent).join(',') + ')';
  const rows = await api('resultado_cuenta?' + locFilter + '&mes=eq.' + mes + '&select=cuenta_id,monto') || [];
  const byCuenta = {}; rows.forEach(function(r){ byCuenta[r.cuenta_id] = (byCuenta[r.cuenta_id] || 0) + (parseFloat(r.monto) || 0); });
  const rr = _pvRango(mes);
  const cier = await api('cierres_caja?' + locFilter + '&fecha=gte.' + rr.desde + '&fecha=lte.' + rr.hasta + '&select=*') || [];
  const cierByL = {}; cier.forEach(function(c){ (cierByL[c.local] = cierByL[c.local] || []).push(c); });
  let resto = 0, most = 0, eventos = 0, especiales = 0;
  locales.forEach(function(l){ const comp = _vnComp(cierByL[l] || []); resto += comp.resto || 0; most += comp.most || 0; eventos += comp.eventos || 0; especiales += comp.especiales || 0; });
  return { byCuenta: byCuenta, resto: resto, most: most, eventos: eventos, especiales: especiales };
}
function _pnSubsByParent() { const o = {}; PLAN_CUENTAS.forEach(function(c){ if (c.parent_id) (o[c.parent_id] = o[c.parent_id] || []).push(c); }); return o; }
function _pnTotales(d) {
  const subs = _pnSubsByParent();
  const cuentaTotal = function(c){ const h = subs[c.id] || []; const ss = h.reduce(function(s, x){ return s + (d.byCuenta[x.id] || 0); }, 0); const hay = h.some(function(x){ return (d.byCuenta[x.id] || 0) !== 0; }); return (h.length && hay) ? ss : (d.byCuenta[c.id] || 0); };
  const grp = function(g){ return PLAN_CUENTAS.filter(function(c){ return c.grupo === g && !c.parent_id && !c.es_automatica; }).reduce(function(s, c){ return s + cuentaTotal(c); }, 0); };
  const CM = grp('CM'), CL = grp('CL'), GO = grp('GO'), GA = grp('GA');
  const vnCargables = grp('VN');
  const VN_CM = d.resto + d.most + d.eventos + d.especiales;
  const VN = VN_CM + vnCargables;
  const CB = VN - CM;
  return { VN: VN, VN_CM: VN_CM, CM: CM, CB: CB, CL: CL, GO: GO, GA: GA, EBITDA: CB - CL - GO - GA };
}
function _pnTotalesViejo(resRows, d) {
  const sum = function(f){ return resRows.reduce(function(s, r){ return s + (parseFloat(r[f]) || 0); }, 0); };
  const CM = sum('cm_alimentos') + sum('cm_bebidas') + sum('cm_otros');
  const CL = sum('cl_sueldos_adic') + sum('cl_931');
  let GO = 0; RES_GO_SUBS.forEach(function(p){ GO += sum(p[0]); });
  const GA = sum('ga');
  const vnCargables = sum('vn_dif_fact') + sum('vn_apoyo');
  const VN_CM = d.resto + d.most + d.eventos + d.especiales;
  const VN = VN_CM + vnCargables;
  const CB = VN - CM;
  return { VN: VN, VN_CM: VN_CM, CM: CM, CB: CB, CL: CL, GO: GO, GA: GA, EBITDA: CB - CL - GO - GA };
}
window.renderPanelNuevo = async function() {
  const body = document.getElementById('pnBody');
  const sL = document.getElementById('pnLocal'); PN_LOCAL = sL ? sL.value : '__ALL__';
  const sM = document.getElementById('pnMes'); PN_MES = sM ? sM.value : PN_MES;
  body.innerHTML = '<div class="loading">Cargando...</div>';
  try {
    const locales = (PN_LOCAL === '__ALL__') ? _goLocales() : [PN_LOCAL];
    const d = await _pnData(locales, PN_MES);
    const t = _pnTotales(d);
    const subs = _pnSubsByParent();
    const cuentaTotal = function(c){ const h = subs[c.id] || []; const ss = h.reduce(function(s, x){ return s + (d.byCuenta[x.id] || 0); }, 0); const hay = h.some(function(x){ return (d.byCuenta[x.id] || 0) !== 0; }); return (h.length && hay) ? ss : (d.byCuenta[c.id] || 0); };
    const m = function(v){ return _pvMoney(Math.round(v || 0)); };
    const COL = { VN: '#2E7D32', CM: '#C77DAE', CL: '#C87A2C', GO: '#2D7FC4', GA: '#6FA8DC' };
    const gtotByG = { VN: t.VN, CM: t.CM, CL: t.CL, GO: t.GO, GA: t.GA };
    let html = '';
    ['VN', 'CM', 'CL', 'GO', 'GA'].forEach(function(g){
      html += '<div style="background:' + COL[g] + ';color:#fff;font-weight:700;padding:7px 10px;border-radius:6px;margin-top:10px;display:flex"><span style="flex:1">' + g + '</span><span>' + m(gtotByG[g]) + '</span></div>';
      PLAN_CUENTAS.filter(function(c){ return c.grupo === g && !c.parent_id && _planVisiblePanel(c, PN_MES); }).forEach(function(c){
        let ctot;
        if (c.es_automatica) { ctot = (c.codigo === 'vn_resto') ? d.resto : (c.codigo === 'vn_mye') ? (d.most + d.eventos + d.especiales) : (d.byCuenta[c.id] || 0); }
        else ctot = cuentaTotal(c);
        const inact = (c.activo === false);
        if (inact && Math.abs(ctot) < 1) return;
        html += '<div style="display:flex;padding:5px 10px 5px 14px;border-bottom:1px solid var(--c-cream-border);color:var(--c-cream);font-size:13px"><span style="flex:1">' + esc(c.nombre) + (c.es_automatica ? ' <span style="opacity:.5;font-size:10px">(auto)</span>' : '') + (inact ? ' <span style="opacity:.5;font-size:10px">(inactiva)</span>' : '') + '</span><span>' + m(ctot) + '</span></div>';
        (subs[c.id] || []).filter(function(s){ return _planVisiblePanel(s, PN_MES); }).forEach(function(s){
          const stot = d.byCuenta[s.id] || 0; if (s.activo === false && Math.abs(stot) < 1) return;
          html += '<div style="display:flex;padding:3px 10px 3px 30px;border-bottom:1px solid var(--c-cream-border);color:var(--c-cream);opacity:.8;font-size:12px"><span style="flex:1">↳ ' + esc(s.nombre) + '</span><span>' + m(stot) + '</span></div>';
        });
      });
    });
    html += '<div style="background:#0E9AA7;color:#fff;font-weight:700;padding:7px 10px;border-radius:6px;margin-top:10px;display:flex"><span style="flex:1">CB · Contribución Bruta (VN − CM)</span><span>' + m(t.CB) + '</span></div>';
    html += '<div style="background:#E8C400;color:#1a1a1a;font-weight:700;padding:7px 10px;border-radius:6px;margin-top:8px;display:flex"><span style="flex:1">EBITDA</span><span>' + m(t.EBITDA) + '</span></div>';
    body.innerHTML = html;
  } catch (e) { body.innerHTML = '<div class="empty-list" style="color:var(--c-error)">No se pudo cargar: ' + ((e && e.message) || e) + '</div>'; }
};
window.validarPanelNuevo = async function() {
  const box = document.getElementById('pnValid');
  box.innerHTML = '<div class="loading">Comparando todos los meses y locales...</div>';
  try {
    const locs = _goLocales();
    const resAll = await apiAll('resultados_mensuales?select=*') || [];
    const mesesSet = {}; resAll.forEach(function(r){ mesesSet[r.mes] = 1; });
    const mesesArr = Object.keys(mesesSet).sort();
    const resByLM = {}; resAll.forEach(function(r){ resByLM[r.local + '|' + r.mes] = r; });
    const keys = ['VN', 'CM', 'CL', 'GO', 'GA', 'EBITDA'];
    const difs = [];
    for (let mi = 0; mi < mesesArr.length; mi++) {
      const mes = mesesArr[mi];
      for (let li = 0; li < locs.length; li++) {
        const l = locs[li];
        const d = await _pnData([l], mes);
        const nuevo = _pnTotales(d);
        const rr = resByLM[l + '|' + mes];
        const viejo = _pnTotalesViejo(rr ? [rr] : [], d);
        keys.forEach(function(k){ if (Math.abs((nuevo[k] || 0) - (viejo[k] || 0)) > 1) difs.push({ mes: mes, local: l, campo: k, viejo: viejo[k], nuevo: nuevo[k] }); });
      }
    }
    if (!difs.length) {
      box.innerHTML = '<div style="background:#2E7D32;color:#fff;padding:10px 12px;border-radius:7px;font-weight:700"><i class="ti ti-circle-check"></i> Coinciden al peso. ' + mesesArr.length + ' meses × ' + locs.length + ' locales comparados. El Panel nuevo da los mismos números que el actual.</div>';
      return;
    }
    let h = '<div style="background:var(--c-error);color:#fff;padding:10px 12px;border-radius:7px;font-weight:700;margin-bottom:8px"><i class="ti ti-alert-triangle"></i> ' + difs.length + ' diferencia(s). Columnas: mes · local · rubro · Panel actual · Panel nuevo</div>';
    h += '<div style="max-height:300px;overflow:auto;border:1px solid var(--c-cream-border);border-radius:7px">';
    difs.slice(0, 300).forEach(function(x){ h += '<div style="display:flex;gap:6px;padding:5px 10px;border-bottom:1px solid var(--c-cream-border);font-size:12px"><span style="flex:0 0 64px">' + x.mes + '</span><span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(localLabel(x.local)) + '</span><span style="flex:0 0 54px">' + x.campo + '</span><span style="flex:0 0 96px;text-align:right">' + _pvMoney(Math.round(x.viejo || 0)) + '</span><span style="flex:0 0 96px;text-align:right;font-weight:700">' + _pvMoney(Math.round(x.nuevo || 0)) + '</span></div>'; });
    h += '</div>';
    box.innerHTML = h;
  } catch (e) { box.innerHTML = '<div class="empty-list" style="color:var(--c-error)">Error al validar: ' + ((e && e.message) || e) + '</div>'; }
};

// ---- Objetivo del mes (solo admin) ----
let OBJ_LOCAL = '', OBJ_MES = '';
window.abrirObjetivo = function() {
  if (!isMaster() && !isAdmin()) return;
  OBJ_LOCAL = PV_LOCAL; OBJ_MES = PV_MES;
  document.getElementById('objetivoError').textContent = '';
  document.getElementById('objetivoContexto').textContent = localLabel(PV_LOCAL) + ' · ' + PV_MES;
  document.getElementById('objetivoInput').value = '';
  initMoneyInput('objetivoInput');
  const _setObjPct = function(o){ document.getElementById('objCmPct').value = (o && o.obj_cm_pct != null) ? o.obj_cm_pct : ''; document.getElementById('objClPct').value = (o && o.obj_cl_pct != null) ? o.obj_cl_pct : ''; document.getElementById('objGoPct').value = (o && o.obj_go_pct != null) ? o.obj_go_pct : ''; };
  _setObjPct(null);
  document.getElementById('modalObjetivo').classList.add('show');
  api('objetivos_ventas?local=eq.' + encodeURIComponent(PV_LOCAL) + '&mes=eq.' + PV_MES + '&select=*').then(function(objs) {
    if (objs && objs.length) { setMoneyVal('objetivoInput', parseFloat(objs[0].objetivo) || 0); _setObjPct(objs[0]); return; }
    return api('objetivos_ventas?local=eq.' + encodeURIComponent(PV_LOCAL) + '&mes=lt.' + PV_MES + '&select=*&order=mes.desc&limit=1').then(function(prev) {
      if (prev && prev.length) { setMoneyVal('objetivoInput', parseFloat(prev[0].objetivo) || 0); _setObjPct(prev[0]); }
    });
  }).catch(function() {});
};
window.cerrarObjetivo = function() { document.getElementById('modalObjetivo').classList.remove('show'); };
window.guardarObjetivo = async function() {
  const err = document.getElementById('objetivoError'); err.textContent = '';
  const val = parseMiles(document.getElementById('objetivoInput').value);
  if (!val || val <= 0) { err.textContent = 'Ingresá un objetivo válido.'; return; }
  const _gpct = function(id){ const el = document.getElementById(id); const v = parseFloat(String(el ? el.value : '').replace(',', '.')); return (isFinite(v) && v >= 0) ? v : null; };
  const _cm = _gpct('objCmPct'), _cl = _gpct('objClPct'), _go = _gpct('objGoPct');
  const btn = document.getElementById('objetivoGuardarBtn');
  btn.disabled = true; const t = btn.textContent; btn.textContent = 'Guardando...';
  try {
    const ex = await api('objetivos_ventas?local=eq.' + encodeURIComponent(OBJ_LOCAL) + '&mes=eq.' + OBJ_MES + '&select=id') || [];
    if (ex.length) {
      await api('objetivos_ventas?id=eq.' + ex[0].id, { method: 'PATCH', body: JSON.stringify({ objetivo: val, obj_cm_pct: _cm, obj_cl_pct: _cl, obj_go_pct: _go, creado_por: currentUser.id }) });
    } else {
      await api('objetivos_ventas', { method: 'POST', body: JSON.stringify({ local: OBJ_LOCAL, mes: OBJ_MES, objetivo: val, obj_cm_pct: _cm, obj_cl_pct: _cl, obj_go_pct: _go, creado_por: currentUser.id, creado_en: new Date().toISOString() }) });
    }
    toast('✓ Objetivo guardado', 'success');
    cerrarObjetivo();
    cargarPanelActivo();
  } catch (e) {
    err.textContent = 'No se pudo guardar: ' + ((e && e.message) || e);
  } finally { btn.disabled = false; btn.textContent = t; }
};

// ============ GESTIÓN DE ESTADÍSTICAS — planillas (Fase 2) ============
let _xlsxP = null;
function ensureXLSX() {
  if (window.XLSX) return Promise.resolve(window.XLSX);
  if (_xlsxP) return _xlsxP;
  // Usamos xlsx-js-style (fork compatible de SheetJS que SÍ permite estilos de celda). Si no carga, caemos a la versión estándar (sin estilos) para no romper ninguna descarga.
  _xlsxP = new Promise(function(resolve, reject){
    const cargar = function(src, next){
      const sc = document.createElement('script');
      sc.src = src;
      sc.onload = function(){ resolve(window.XLSX); };
      sc.onerror = function(){ if (next) next(); else { _xlsxP = null; reject(new Error('No se pudo cargar la librería de Excel.')); } };
      document.head.appendChild(sc);
    };
    cargar('https://cdn.jsdelivr.net/npm/xlsx-js-style@1.2.0/dist/xlsx.bundle.js', function(){
      cargar('https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js', null);
    });
  });
  return _xlsxP;
}
// Estilo básico para los Excel: título, encabezados y fila(s) de total. opts: {nCols, titleRows[], headerRows[], totalRows[], moneyFromCol}
function _xlsEstilizar(ws, opts){
  opts = opts || {};
  try {
    const XL = window.XLSX; if (!XL || !XL.utils || !ws['!ref']) return ws;
    const rng = XL.utils.decode_range(ws['!ref']);
    const nCols = (opts.nCols != null) ? opts.nCols : (rng.e.c + 1);
    const moneyFrom = (opts.moneyFromCol != null) ? opts.moneyFromCol : 1;
    const titleRows = opts.titleRows || [];
    const headerRows = opts.headerRows || [];
    const totalRows = opts.totalRows || [];
    const COL_HEADER = '1C1A17', TXT_HEADER = 'FFFFFF', COL_TOTAL = 'EFE6D6', COL_TITLE = 'C8862C';
    const borde = { style: 'thin', color: { rgb: 'D9D2C5' } };
    const allBorders = { top: borde, bottom: borde, left: borde, right: borde };
    for (let r = rng.s.r; r <= rng.e.r; r++) {
      const esTitulo = titleRows.indexOf(r) >= 0;
      const esHeader = headerRows.indexOf(r) >= 0;
      const esTotal = totalRows.indexOf(r) >= 0;
      for (let c = rng.s.c; c <= rng.e.c; c++) {
        const addr = XL.utils.encode_cell({ r: r, c: c });
        let cell = ws[addr]; if (!cell) { cell = ws[addr] = { t: 's', v: '' }; }
        const s = { border: allBorders, alignment: { vertical: 'center' } };
        if (esTitulo) { s.font = { bold: true, sz: 13, color: { rgb: 'FFFFFF' } }; s.fill = { fgColor: { rgb: COL_TITLE } }; s.alignment = { vertical: 'center', horizontal: 'left' }; }
        else if (esHeader) { s.font = { bold: true, color: { rgb: TXT_HEADER } }; s.fill = { fgColor: { rgb: COL_HEADER } }; s.alignment = { vertical: 'center', horizontal: c >= moneyFrom ? 'right' : 'left' }; }
        else { if (esTotal) { s.font = { bold: true }; s.fill = { fgColor: { rgb: COL_TOTAL } }; }
               if (c >= moneyFrom && typeof cell.v === 'number') { cell.z = '#,##0'; s.alignment = { vertical: 'center', horizontal: 'right' }; }
               else s.alignment = { vertical: 'center', horizontal: 'left' }; }
        cell.s = s;
      }
    }
    // anchos de columna
    if (!ws['!cols']) { const cols = []; for (let c = 0; c < nCols; c++) cols.push({ wch: c === 0 ? 34 : 15 }); ws['!cols'] = cols; }
  } catch (e) {}
  return ws;
}
// ====== Reportes personalizados (Paula) ======
function _repMeses(d, h){ const out=[]; if(!d||!h) return out; let p=String(d).split('-').map(Number), q=String(h).split('-').map(Number); let ay=p[0],am=p[1],by=q[0],bm=q[1],g=0; while((ay<by||(ay===by&&am<=bm))&&g++<240){ out.push(ay+'-'+String(am).padStart(2,'0')); am++; if(am>12){am=1;ay++;} } return out; }
function _repFinMes(m){ const a=String(m).split('-').map(Number); const last=new Date(a[0], a[1], 0).getDate(); return m+'-'+String(last).padStart(2,'0'); }
function _repMesLabel(m){ const mm=['','Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic']; const a=String(m).split('-'); return (mm[parseInt(a[1],10)]||a[1])+'-'+String(a[0]).slice(2); }
// Monto por cuenta para un rango de meses: planilla (hasta 11/2026) + comprobantes y movimientos conciliados (desde 12/2026). Misma fuente que el Panel.
async function _reporteBy(locs, desdeMes, hastaMes){
  const by = {};
  if (!locs || !locs.length) return by;
  const meses = _repMeses(desdeMes, hastaMes);
  const pre = meses.filter(function(m){ return m <= '2026-11'; });
  const post = meses.filter(function(m){ return m >= '2026-12'; });
  if (pre.length) {
    const locF = 'local=in.(' + locs.map(function(l){ return encodeURIComponent(l); }).join(',') + ')';
    let rc = [];
    try { rc = await apiAll('resultado_cuenta?mes=gte.' + pre[0] + '&mes=lte.' + pre[pre.length-1] + '&' + locF + '&select=cuenta_id,monto,mes') || []; } catch (e) {}
    const preSet = {}; pre.forEach(function(m){ preSet[m] = 1; });
    rc.forEach(function(r){ if (preSet[r.mes]) by[r.cuenta_id] = (by[r.cuenta_id] || 0) + (parseFloat(r.monto) || 0); });
  }
  if (post.length) {
    const desde = post[0] + '-01', hasta = _repFinMes(post[post.length - 1]);
    _mergeBy(by, await _byCuentaComps(locs, desde, hasta, false));
    _mergeBy(by, await _byCuentaMovs(locs, desde, hasta));
  }
  return by;
}
window.abrirReportes = async function(){
  if (!(isMaster() || isAdmin())) { toast('Solo administradores', 'error'); return; }
  if (!PLAN_CUENTAS || !PLAN_CUENTAS.length) { try { PLAN_CUENTAS = await api('plan_cuentas?order=grupo,orden,nombre') || []; } catch (e) {} }
  const hoy = hoyStr().slice(0, 7);
  document.getElementById('repDesde').value = hoy.slice(0, 4) + '-01';
  document.getElementById('repHasta').value = hoy;
  const tv = (typeof getSlugTransversal === 'function') ? getSlugTransversal() : 'TRANSVERSAL';
  const locs = getLocalesActivos().filter(function(l){ return l !== tv; });
  document.getElementById('repLocales').innerHTML = locs.map(function(l){ return '<label style="display:inline-flex;align-items:center;gap:5px;font-size:12.5px;border:1px solid var(--c-cream-border);border-radius:8px;padding:4px 8px"><input type="checkbox" class="repLoc" value="' + esc(l) + '" checked> ' + esc(localLabel(l)) + '</label>'; }).join('');
  const grupos = []; (PLAN_CUENTAS || []).forEach(function(c){ if (c.grupo && grupos.indexOf(c.grupo) < 0) grupos.push(c.grupo); });
  const ordenG = ['VN', 'CM', 'CL', 'GO', 'GA', 'SOCIOS'];
  grupos.sort(function(a, b){ return (ordenG.indexOf(a) < 0 ? 99 : ordenG.indexOf(a)) - (ordenG.indexOf(b) < 0 ? 99 : ordenG.indexOf(b)); });
  const pref = function(g){ return (typeof PC_GRUPO_PREFIJO !== 'undefined' && PC_GRUPO_PREFIJO[g]) || g; };
  document.getElementById('repGrupos').innerHTML = grupos.map(function(g){ return '<label style="display:inline-flex;align-items:center;gap:5px;font-size:12.5px;border:1px solid var(--c-cream-border);border-radius:8px;padding:4px 8px"><input type="checkbox" class="repGru" value="' + esc(g) + '"' + (g !== 'SOCIOS' ? ' checked' : '') + '> ' + esc(pref(g)) + '</label>'; }).join('');
  document.getElementById('repStatus').textContent = '';
  document.getElementById('modalReportes').classList.add('show');
};
window.cerrarReportes = function(){ document.getElementById('modalReportes').classList.remove('show'); };
// ====== Reporte de subcuentas e insumos (detalle, Paula) ======
window.abrirRepDetalle = async function(){
  if (!(isMaster() || isAdmin())) { toast('Solo administradores', 'error'); return; }
  if (!PLAN_CUENTAS || !PLAN_CUENTAS.length) { try { PLAN_CUENTAS = await api('plan_cuentas?order=grupo,orden,nombre') || []; } catch (e) {} }
  const hoy = hoyStr();
  document.getElementById('rdDesde').value = hoy.slice(0, 8) + '01';
  document.getElementById('rdHasta').value = hoy;
  const tv = (typeof getSlugTransversal === 'function') ? getSlugTransversal() : 'TRANSVERSAL';
  const locs = getLocalesActivos().filter(function(l){ return l !== tv; });
  document.getElementById('rdLocal').innerHTML = '<option value="">Todos</option>' + locs.map(function(l){ return '<option value="' + esc(l) + '">' + esc(localLabel(l)) + '</option>'; }).join('');
  const subs = (PLAN_CUENTAS || []).filter(function(c){ return !c.es_automatica; }).slice().sort(function(a, b){ return _nombreCuenta(a.id).localeCompare(_nombreCuenta(b.id)); });
  document.getElementById('rdSubcuenta').innerHTML = '<option value="">Todas</option>' + subs.map(function(c){ return '<option value="' + c.id + '">' + esc(_nombreCuenta(c.id)) + '</option>'; }).join('');
  try { await stockCargarInsumosCache(); } catch (e) {}
  const arts = Object.keys(ST_INSUMOS || {}).map(function(k){ return ST_INSUMOS[k]; });
  document.getElementById('rdInsumoList').innerHTML = arts.map(function(a){ return '<option value="' + esc(_insLabel(a)) + '"></option>'; }).join('');
  document.getElementById('rdInsumo').value = '';
  document.getElementById('rdStatus').textContent = '';
  document.getElementById('modalRepDetalle').classList.add('show');
};
window.cerrarRepDetalle = function(){ document.getElementById('modalRepDetalle').classList.remove('show'); };
window.repDetalleGenerar = async function(){
  const st = document.getElementById('rdStatus'); st.textContent = 'Generando...';
  try {
    if (!PLAN_CUENTAS || !PLAN_CUENTAS.length) PLAN_CUENTAS = await api('plan_cuentas?order=grupo,orden,nombre') || [];
    const desde = document.getElementById('rdDesde').value, hasta = document.getElementById('rdHasta').value;
    if (!desde || !hasta || desde > hasta) { st.textContent = 'Revisá las fechas (desde / hasta).'; return; }
    const fLocal = document.getElementById('rdLocal').value;
    const fSub = document.getElementById('rdSubcuenta').value;
    const insTxt = (document.getElementById('rdInsumo').value || '').trim();
    try { await stockCargarInsumosCache(); } catch (e) {}
    const arts = Object.keys(ST_INSUMOS || {}).map(function(k){ return ST_INSUMOS[k]; });
    const fIns = insTxt ? _insResolve(arts, insTxt) : null;
    if (insTxt && !fIns) { st.textContent = 'No encontré ese insumo. Elegilo de la lista.'; return; }
    const comps = await apiAll('comprobantes?estado=neq.anulado&fecha_emision=gte.' + desde + '&fecha_emision=lte.' + hasta + '&select=id,tipo,numero,punto_venta,neto,proveedor_id,razon_social_id,fecha_emision,tiene_insumos,deposito_insumos') || [];
    if (!comps.length) { st.textContent = 'No hay comprobantes en ese período.'; return; }
    const ids = comps.map(function(c){ return c.id; });
    const provIds = Array.from(new Set(comps.map(function(c){ return c.proveedor_id; }).filter(Boolean)));
    const rsIds = Array.from(new Set(comps.map(function(c){ return c.razon_social_id; }).filter(Boolean)));
    const provMap = {}; if (provIds.length) { (await api('proveedores?id=in.(' + provIds.join(',') + ')&select=id,razon_social') || []).forEach(function(p){ provMap[p.id] = p.razon_social; }); }
    const rsMap = {}; if (rsIds.length) { (await api('razones_sociales?id=in.(' + rsIds.join(',') + ')&select=id,nombre') || []).forEach(function(r){ rsMap[r.id] = r.nombre; }); }
    const distByC = {}, insByC = {};
    for (let i = 0; i < ids.length; i += 100) { const ch = ids.slice(i, i + 100);
      (await api('comprobante_distribuciones?comprobante_id=in.(' + ch.join(',') + ')&select=comprobante_id,local,cuenta_id,monto') || []).forEach(function(x){ (distByC[x.comprobante_id] = distByC[x.comprobante_id] || []).push(x); });
      (await api('comprobante_insumos?comprobante_id=in.(' + ch.join(',') + ')&select=comprobante_id,articulo_id,cantidad,precio_unit,monto') || []).forEach(function(x){ (insByC[x.comprobante_id] = insByC[x.comprobante_id] || []).push(x); });
    }
    const num = function(x){ return parseFloat(x) || 0; };
    const rows = [];
    comps.forEach(function(c){
      const neto = num(c.neto), prov = provMap[c.proveedor_id] || '', rs = rsMap[c.razon_social_id] || '';
      const fecha = String(c.fecha_emision || '').slice(0, 10), nro = [c.punto_venta, c.numero].filter(Boolean).join('-');
      const sgn = cmpEsNC(c.tipo) ? -1 : 1;
      const ins = (insByC[c.id] || []).filter(function(x){ return x.articulo_id; });
      if (ins.length) {
        const sumIns = ins.reduce(function(s, x){ return s + Math.abs(num(x.monto) || (num(x.cantidad) * num(x.precio_unit))); }, 0);
        const factor = (neto > 0 && sumIns > 0) ? neto / sumIns : 1;
        const local = c.deposito_insumos || 'DEPOSITO';
        ins.forEach(function(x){ const a = ST_INSUMOS[x.articulo_id] || {}; const subId = a.subcuenta_id || null; const m = num(x.monto) || (num(x.cantidad) * num(x.precio_unit));
          rows.push({ sub: subId, subNom: subId ? _nombreCuenta(subId) : '(sin subcuenta)', insumo: a.nombre || ('#' + x.articulo_id), insId: x.articulo_id, local: local, prov: prov, rs: rs, fecha: fecha, tipo: c.tipo || '', nro: nro, neto: Math.round(sgn * m * factor) });
        });
      } else {
        const dist = (distByC[c.id] || []); const sumD = dist.reduce(function(s, x){ return s + Math.abs(num(x.monto)); }, 0);
        const factor = (neto > 0 && sumD > 0) ? neto / sumD : 1;
        dist.forEach(function(x){ rows.push({ sub: x.cuenta_id, subNom: x.cuenta_id ? _nombreCuenta(x.cuenta_id) : '(sin subcuenta)', insumo: '', insId: null, local: x.local || '', prov: prov, rs: rs, fecha: fecha, tipo: c.tipo || '', nro: nro, neto: Math.round(sgn * num(x.monto) * factor) }); });
      }
    });
    let out = rows;
    if (fLocal) out = out.filter(function(r){ return r.local === fLocal; });
    if (fSub) out = out.filter(function(r){ return String(r.sub) === String(fSub); });
    if (fIns) out = out.filter(function(r){ return String(r.insId) === String(fIns.id); });
    if (!out.length) { st.textContent = 'No hay filas para esos filtros.'; return; }
    out.sort(function(a, b){ return String(a.fecha).localeCompare(String(b.fecha)) || String(a.subNom).localeCompare(String(b.subNom)); });
    const XLSX = await ensureXLSX();
    const titulo = 'Subcuentas e insumos · ' + desde + ' a ' + hasta + (fLocal ? ' · ' + (localLabel(fLocal) || fLocal) : '');
    const header = ['Subcuenta', 'Insumo', 'Local', 'Proveedor', 'Razón social', 'Fecha de emisión', 'Tipo de comprobante', 'Número de comprobante', 'Neto'];
    const aoa = [[titulo], header];
    out.forEach(function(r){ aoa.push([r.subNom, r.insumo, localLabel(r.local) || r.local, r.prov, r.rs, r.fecha, r.tipo, r.nro, r.neto]); });
    const tot = out.reduce(function(s, r){ return s + r.neto; }, 0);
    aoa.push(['TOTAL', '', '', '', '', '', '', '', Math.round(tot)]);
    const ws = XLSX.utils.aoa_to_sheet(aoa);
    ws['!merges'] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: header.length - 1 } }];
    _xlsEstilizar(ws, { nCols: header.length, titleRows: [0], headerRows: [1], totalRows: [aoa.length - 1], moneyFromCol: 8 });
    const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'Subcuentas-Insumos');
    XLSX.writeFile(wb, 'Reporte_subcuentas_insumos_' + desde + '_a_' + hasta + '.xlsx');
    st.textContent = '✓ Excel descargado (' + out.length + ' filas).';
  } catch (e) { document.getElementById('rdStatus').textContent = 'Error: ' + ((e && e.message) || e); }
};
window.repGenerar = async function(){
  const st = document.getElementById('repStatus'); st.textContent = 'Generando...';
  try {
    if (!PLAN_CUENTAS || !PLAN_CUENTAS.length) { PLAN_CUENTAS = await api('plan_cuentas?order=grupo,orden,nombre') || []; }
    const desde = document.getElementById('repDesde').value, hasta = document.getElementById('repHasta').value;
    if (!desde || !hasta || desde > hasta) { st.textContent = 'Revisá el período (desde / hasta).'; return; }
    const nivel = document.getElementById('repNivel').value, disp = document.getElementById('repDisp').value;
    const locs = Array.from(document.querySelectorAll('.repLoc:checked')).map(function(x){ return x.value; });
    const grus = Array.from(document.querySelectorAll('.repGru:checked')).map(function(x){ return x.value; });
    if (!locs.length) { st.textContent = 'Elegí al menos un local.'; return; }
    if (!grus.length) { st.textContent = 'Elegí al menos un capítulo.'; return; }
    const gruSet = {}; grus.forEach(function(g){ gruSet[g] = 1; });
    const byId = {}; PLAN_CUENTAS.forEach(function(c){ byId[c.id] = c; });
    const pref = function(g){ return (typeof PC_GRUPO_PREFIJO !== 'undefined' && PC_GRUPO_PREFIJO[g]) || g; };
    function fila(cid){ const c = byId[cid]; if (!c || !gruSet[c.grupo]) return null;
      if (nivel === 'capitulo') return { key: 'g:' + c.grupo, label: pref(c.grupo), grupo: c.grupo, orden: 0 };
      if (nivel === 'cuenta') { const pid = c.parent_id || c.id; const p = byId[pid] || c; return { key: 'c:' + pid, label: pref(p.grupo) + ' · ' + p.nombre, grupo: p.grupo, orden: (p.orden || 0) }; }
      return { key: 's:' + c.id, label: _nombreCuenta(c.id), grupo: c.grupo, orden: (c.orden || 0) };
    }
    let cols, dataByCol = {};
    if (disp === 'meses') { const meses = _repMeses(desde, hasta); cols = meses.map(function(m){ return { key: m, label: _repMesLabel(m) }; }); for (let i = 0; i < meses.length; i++) dataByCol[meses[i]] = await _reporteBy(locs, meses[i], meses[i]); }
    else { cols = locs.map(function(l){ return { key: l, label: localLabel(l) }; }); for (let i = 0; i < locs.length; i++) dataByCol[locs[i]] = await _reporteBy([locs[i]], desde, hasta); }
    const rowsMap = {};
    cols.forEach(function(col){ const by = dataByCol[col.key] || {}; Object.keys(by).forEach(function(cid){ const f = fila(cid); if (!f) return; const row = rowsMap[f.key] || (rowsMap[f.key] = { label: f.label, grupo: f.grupo, orden: f.orden, vals: {} }); row.vals[col.key] = (row.vals[col.key] || 0) + by[cid]; }); });
    let rows = Object.keys(rowsMap).map(function(k){ return rowsMap[k]; }).filter(function(r){ return cols.some(function(c){ return Math.round(r.vals[c.key] || 0) !== 0; }); });
    if (!rows.length) { st.textContent = 'No hay datos para esos filtros.'; return; }
    const ordenG = ['VN', 'CM', 'CL', 'GO', 'GA', 'SOCIOS'];
    rows.sort(function(a, b){ const ga = ordenG.indexOf(a.grupo), gb = ordenG.indexOf(b.grupo); if (ga !== gb) return (ga < 0 ? 99 : ga) - (gb < 0 ? 99 : gb); if (a.orden !== b.orden) return a.orden - b.orden; return String(a.label).localeCompare(String(b.label)); });
    const XLSX = await ensureXLSX();
    const titulo = 'Reporte · ' + _repMesLabel(desde) + ' a ' + _repMesLabel(hasta) + ' · ' + (disp === 'meses' ? 'por mes' : 'por local');
    const header = ['Cuenta'].concat(cols.map(function(c){ return c.label; })).concat(['Total']);
    const aoa = [[titulo], header]; const titleRows = [0], headerRows = [1], totalRows = [];
    const totCol = {}; cols.forEach(function(c){ totCol[c.key] = 0; });
    const subG = {}; let curG = null;
    function pushSub(g){ if (g == null) return; const s = subG[g] || {}; let t = 0; const r = [pref(g) + ' · TOTAL'].concat(cols.map(function(c){ t += (s[c.key] || 0); return Math.round(s[c.key] || 0); })); r.push(Math.round(t)); aoa.push(r); totalRows.push(aoa.length - 1); }
    rows.forEach(function(r){ if (curG !== null && r.grupo !== curG) pushSub(curG); curG = r.grupo; let rt = 0; const line = [r.label]; cols.forEach(function(c){ const v = Math.round(r.vals[c.key] || 0); line.push(v); rt += v; totCol[c.key] += v; subG[r.grupo] = subG[r.grupo] || {}; subG[r.grupo][c.key] = (subG[r.grupo][c.key] || 0) + v; }); line.push(rt); aoa.push(line); });
    if (curG !== null) pushSub(curG);
    let gtot = 0; const tline = ['TOTAL GENERAL'].concat(cols.map(function(c){ gtot += totCol[c.key]; return Math.round(totCol[c.key]); })); tline.push(Math.round(gtot)); aoa.push(tline); totalRows.push(aoa.length - 1);
    const ws = XLSX.utils.aoa_to_sheet(aoa);
    ws['!merges'] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: header.length - 1 } }];
    _xlsEstilizar(ws, { nCols: header.length, titleRows: titleRows, headerRows: headerRows, totalRows: totalRows, moneyFromCol: 1 });
    const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'Reporte');
    XLSX.writeFile(wb, 'Reporte_' + desde + '_a_' + hasta + '.xlsx');
    st.textContent = '✓ Excel descargado.';
  } catch (e) { document.getElementById('repStatus').textContent = 'Error: ' + ((e && e.message) || e); }
};
function _goLocales() { return getLocalesActivos().filter(function(l){ return !/transversal/i.test(l); }); }
function _nz(x){ const v = parseFloat(x); return isFinite(v) ? v : 0; }

window.abrirGestionEst = function() {
  if (!isMaster() && !isAdmin()) return;
  const modal = document.getElementById('modalGestionEst');
  if (!modal) { toast('No encuentro el módulo. Actualizá la app (Ctrl+Shift+R) y probá de nuevo.', 'error'); return; }
  const sel = document.getElementById('gestMes');
  if (sel) {
    const hoy = new Date();
    const ops = [];
    for (let i = 0; i < 18; i++) {
      const d = new Date(hoy.getFullYear(), hoy.getMonth() - i, 1);
      const val = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
      if (val < MES_MIN) break;
      ops.push('<option value="' + val + '"' + (val === PV_MES ? ' selected' : '') + '>' + MESES_CORTO[d.getMonth()] + ' ' + d.getFullYear() + '</option>');
    }
    sel.innerHTML = ops.join('');
  }
  const locSel = document.getElementById('gestObjLocal');
  if (locSel) locSel.innerHTML = _optsLocalesGest('');
  const st = document.getElementById('gestStatus'); if (st) st.textContent = '';
  modal.style.display = '';
  modal.classList.add('show');
  try { if (typeof cargarObjGest === 'function') cargarObjGest(); } catch (e) {}
};
window.cerrarGestionEst = function() { document.getElementById('modalGestionEst').classList.remove('show'); };

// ============ GA · Prorrateo de Azuca Admin (porcentaje por local, por mes) ============
let GA_MES = '';
// Locales operativos que reciben GA (se excluyen Transversal, Azuca Admin y Depósito Central).
function _gaLocales() {
  const excl = { 'TRANSVERSAL': 1, '1-AZUCA': 1, 'DEPOSITO': 1 };
  return getLocalesActivos().filter(function(l){ return !excl[l]; });
}
window.abrirGA = function() {
  if (!isMaster() && !isAdmin()) return;
  const sel = document.getElementById('gaMes');
  const hoy = new Date(); const ops = [];
  for (let i = 0; i < 18; i++) {
    const d = new Date(hoy.getFullYear(), hoy.getMonth() - i, 1);
    const val = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
    if (val < MES_MIN) break;
    ops.push('<option value="' + val + '">' + MESES_CORTO[d.getMonth()] + ' ' + d.getFullYear() + '</option>');
  }
  sel.innerHTML = ops.join('');
  if (/^\d{4}-\d{2}$/.test(PV_MES)) sel.value = PV_MES;
  if (!sel.value) sel.selectedIndex = 0;
  document.getElementById('gaError').textContent = '';
  document.getElementById('modalGA').classList.add('show');
  gaCargar();
};
window.closeGA = function() { document.getElementById('modalGA').classList.remove('show'); };
window.gaOnMes = function() { gaCargar(); };
async function gaCargar() {
  GA_MES = document.getElementById('gaMes').value;
  const cont = document.getElementById('gaLista'); cont.innerHTML = '<div class="loading">Cargando...</div>';
  let map = {}, heredado = false;
  try {
    const rows = await api('ga_prorrateo?mes=eq.' + GA_MES + '&select=local,porcentaje') || [];
    if (rows.length) { rows.forEach(function(r){ map[r.local] = parseFloat(r.porcentaje) || 0; }); }
    else {
      const prev = await api('ga_prorrateo?mes=lt.' + GA_MES + '&select=local,porcentaje,mes&order=mes.desc') || [];
      if (prev.length) { const m0 = prev[0].mes; prev.filter(function(r){ return r.mes === m0; }).forEach(function(r){ map[r.local] = parseFloat(r.porcentaje) || 0; }); heredado = true; }
    }
  } catch (e) {}
  gaRender(map, heredado);
}
function gaRender(map, heredado) {
  const cont = document.getElementById('gaLista');
  const locs = _gaLocales();
  let html = heredado ? '<div style="font-size:11.5px;color:#C87A2C;margin-bottom:6px">Heredado del mes anterior — guardá para fijarlo en este mes.</div>' : '';
  html += locs.map(function(l){
    const v = (map[l] != null) ? map[l] : '';
    return '<div style="display:flex;align-items:center;gap:8px;padding:5px 0;border-bottom:1px solid var(--c-cream-border)">' +
      '<span style="flex:1;min-width:0">' + esc(localLabel(l)) + '</span>' +
      '<input type="number" min="0" max="100" step="0.01" value="' + v + '" data-local="' + esc(l) + '" oninput="gaCalcSuma()" class="ga-pct" style="width:90px;text-align:right;padding:5px 8px"><span style="color:var(--c-muted)">%</span>' +
    '</div>';
  }).join('');
  cont.innerHTML = html;
  gaCalcSuma();
}
window.gaCalcSuma = function() {
  let s = 0; document.querySelectorAll('#gaLista .ga-pct').forEach(function(i){ s += parseFloat(i.value) || 0; });
  s = Math.round(s * 100) / 100;
  const ok = Math.abs(s - 100) < 0.01;
  const el = document.getElementById('gaSuma');
  if (el) el.innerHTML = 'Suma: <span style="color:' + (ok ? '#3BA55D' : '#E5534B') + '">' + s + '%</span>' + (ok ? '' : ' (debe ser 100%)');
};
window.guardarGA = async function() {
  const err = document.getElementById('gaError'); err.textContent = '';
  const vals = []; let s = 0;
  document.querySelectorAll('#gaLista .ga-pct').forEach(function(i){ const v = parseFloat(i.value) || 0; s += v; vals.push({ local: i.getAttribute('data-local'), porcentaje: v }); });
  s = Math.round(s * 100) / 100;
  if (Math.abs(s - 100) > 0.01) { err.textContent = 'Los porcentajes deben sumar 100% (ahora suman ' + s + '%).'; return; }
  const btn = document.getElementById('gaGuardarBtn'); btn.disabled = true; const t = btn.textContent; btn.textContent = 'Guardando...';
  try {
    for (let k = 0; k < vals.length; k++) {
      const v = vals[k];
      const ex = await api('ga_prorrateo?local=eq.' + encodeURIComponent(v.local) + '&mes=eq.' + GA_MES + '&select=id') || [];
      if (ex.length) await api('ga_prorrateo?id=eq.' + ex[0].id, { method: 'PATCH', body: JSON.stringify({ porcentaje: v.porcentaje, actualizado_en: new Date().toISOString() }) });
      else await api('ga_prorrateo', { method: 'POST', body: JSON.stringify({ local: v.local, mes: GA_MES, porcentaje: v.porcentaje, creado_por: currentUser ? currentUser.id : null }) });
    }
    closeGA(); toast('✓ Prorrateo de GA guardado', 'success');
  } catch (e) { err.textContent = 'No se pudo guardar: ' + ((e && e.message) || e); }
  finally { btn.disabled = false; btn.textContent = t; }
};

function _optsLocalesGest(selm) {
  return _goLocales().map(function(l){ return '<option value="' + esc(l) + '"' + (l === selm ? ' selected' : '') + '>' + esc(localLabel(l)) + '</option>'; }).join('');
}
window.cargarObjGest = async function() {
  const locEl = document.getElementById('gestObjLocal'); if (!locEl) return;
  const loc = locEl.value; const mes = document.getElementById('gestMes').value;
  const st = document.getElementById('gestObjStatus'); if (st) st.textContent = '';
  document.getElementById('gestObjVta').value = ''; initMoneyInput('gestObjVta');
  document.getElementById('gestObjCm').value = ''; document.getElementById('gestObjCl').value = ''; document.getElementById('gestObjGo').value = '';
  if (!loc) return;
  try {
    let src = null;
    const objs = await api('objetivos_ventas?local=eq.' + encodeURIComponent(loc) + '&mes=eq.' + mes + '&select=*') || [];
    if (objs.length) src = objs[0];
    else { const prev = await api('objetivos_ventas?local=eq.' + encodeURIComponent(loc) + '&mes=lt.' + mes + '&select=*&order=mes.desc&limit=1') || []; if (prev.length) { src = prev[0]; if (st) st.textContent = 'Heredado del mes anterior — guardá para fijarlo en este mes.'; } }
    if (src) {
      setMoneyVal('gestObjVta', parseFloat(src.objetivo) || 0);
      if (src.obj_cm_pct != null) document.getElementById('gestObjCm').value = src.obj_cm_pct;
      if (src.obj_cl_pct != null) document.getElementById('gestObjCl').value = src.obj_cl_pct;
      if (src.obj_go_pct != null) document.getElementById('gestObjGo').value = src.obj_go_pct;
      if (src.obj_ga_pct != null) { const _g = document.getElementById('gestObjGa'); if (_g) _g.value = src.obj_ga_pct; }
    }
  } catch (e) {}
};
window.guardarObjGest = async function() {
  const loc = document.getElementById('gestObjLocal').value;
  const mes = document.getElementById('gestMes').value;
  const st = document.getElementById('gestObjStatus');
  if (!loc) { if (st) st.textContent = 'Elegí un local.'; return; }
  const val = parseMiles(document.getElementById('gestObjVta').value);
  const gp = function(id){ const v = parseFloat(String(document.getElementById(id).value || '').replace(',', '.')); return (isFinite(v) && v >= 0) ? v : null; };
  const rec = { objetivo: (val > 0 ? val : 0), obj_cm_pct: gp('gestObjCm'), obj_cl_pct: gp('gestObjCl'), obj_go_pct: gp('gestObjGo'), obj_ga_pct: gp('gestObjGa'), creado_por: currentUser.id };
  try {
    const ex = await api('objetivos_ventas?local=eq.' + encodeURIComponent(loc) + '&mes=eq.' + mes + '&select=id') || [];
    if (ex.length) await api('objetivos_ventas?id=eq.' + ex[0].id, { method: 'PATCH', body: JSON.stringify(rec) });
    else await api('objetivos_ventas', { method: 'POST', body: JSON.stringify(Object.assign({ local: loc, mes: mes, creado_en: new Date().toISOString() }, rec)) });
    if (st) st.textContent = '✓ Objetivos guardados.';
    toast('✓ Objetivos guardados', 'success');
    cargarPanelActivo();
  } catch (e) { if (st) st.textContent = 'Error: ' + ((e && e.message) || e); }
};

const RES_ROWS = [
  ['VN - Resto (MD o noche)', null, 'resto'],
  ['VN - Mostrador', null, 'most'],
  ['VN - Eventos', null, 'eventos'],
  ['VN - Especiales', null, 'especiales'],
  ['VN - Dif Fact mínima', 'vn_dif_fact'],
  ['VN - Apoyo Comercial', 'vn_apoyo'],
  ['CM - Alimentos','cm_alimentos'], ['CM - Bebidas','cm_bebidas'], ['CM - Otros','cm_otros'],
  ['CL - Sueldos + Adic','cl_sueldos_adic'], ['CL - 931','cl_931'],
  ['GO - Alquiler','go_alquiler'], ['GO - Serv e Impuestos','go_serv_imp'], ['GO - Lavander\u00eda','go_lavanderia'], ['GO - Mantenim, Rep y Rep','go_mantenim'], ['GO - Imprenta y Librer\u00eda','go_imprenta'], ['GO - Limpieza y Descartables','go_limpieza'], ['GO - Bienes de Uso Sal\u00f3n','go_bienes_salon'], ['GO - Bienes de Uso Cocina','go_bienes_cocina'], ['GO - Traslados Personal','go_traslados'], ['GO - Bcos y Tjtas','go_bancos_tjtas'], ['GO - IIBB','go_iibb'], ['GO - Otros','go_otros'],
  ['GA - Gastos Azuca','ga']
];
window.descargarPlanillaResultados = async function() {
  const st = document.getElementById('gestStatus'); st.textContent = 'Preparando...';
  const mes = document.getElementById('gestMes').value;
  try {
    const XLSX = await ensureXLSX();
    if (!PLAN_CUENTAS.length) { PLAN_CUENTAS = await api('plan_cuentas?order=grupo,orden,nombre') || []; }
    const locales = _goLocales();
    // valores ya cargados por cuenta (para no empezar de cero)
    const byLC = {};
    (await api('resultado_cuenta?mes=eq.' + mes + '&select=local,cuenta_id,monto') || []).forEach(function(r){ byLC[r.local + '|' + r.cuenta_id] = parseFloat(r.monto) || 0; });
    // ventas autom\u00e1ticas (referencia) por local desde los cierres
    const rr = _pvRango(mes);
    const cier = await apiAll('cierres_caja?fecha=gte.' + rr.desde + '&fecha=lte.' + rr.hasta + '&select=*') || [];
    const cierByL = {}; cier.forEach(function(c){ (cierByL[c.local] = cierByL[c.local] || []).push(c); });
    const compByL = {}; locales.forEach(function(l){ compByL[l] = _vnComp(cierByL[l] || []); });
    const autoVal = function(c, l){ const comp = compByL[l] || {}; return (c.codigo === 'vn_resto') ? (comp.resto || 0) : (c.codigo === 'vn_mye') ? ((comp.most || 0) + (comp.eventos || 0) + (comp.especiales || 0)) : 0; };
    // filas de carga: subcuentas activas, o la cuenta si no tiene subcuentas activas
    const subs = {}; PLAN_CUENTAS.forEach(function(c){ if (c.parent_id) (subs[c.parent_id] = subs[c.parent_id] || []).push(c); });
    const leaves = [];
    ['VN', 'CM', 'CL', 'GO', 'GA'].forEach(function(g){
      PLAN_CUENTAS.filter(function(c){ return c.grupo === g && !c.parent_id && c.activo !== false; }).sort(function(a,b){ return (a.orden||0)-(b.orden||0); }).forEach(function(c){
        const hijos = (subs[c.id] || []).filter(function(s){ return s.activo !== false; }).sort(function(a,b){ return (a.orden||0)-(b.orden||0); });
        if (hijos.length) hijos.forEach(function(s){ leaves.push(s); });
        else leaves.push(c);
      });
    });
    // Columna "ID" al final: identifica la cuenta sin depender del nombre (evita colisiones por mayúsculas o renombres al subir).
    const header = ['Rubro'].concat(locales.map(function(l){ return localLabel(l); })).concat(['ID']);
    const data = [header];
    leaves.forEach(function(c){
      const fila = [_nombreCuenta(c.id) + (c.es_automatica ? '  (auto \u2014 no editar)' : '')];
      locales.forEach(function(l){ fila.push(Math.round(c.es_automatica ? autoVal(c, l) : (byLC[l + '|' + c.id] || 0))); });
      fila.push(c.id);
      data.push(fila);
    });
    const ws = XLSX.utils.aoa_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Resultados ' + mes);
    XLSX.writeFile(wb, 'Planilla_Resultados_' + mes + '.xlsx');
    st.textContent = 'Planilla descargada desde el plan de cuentas. Las filas "(auto \u2014 no editar)" salen de los cierres. Complet\u00e1 el resto por subcuenta y volv\u00e9 a subirla. No cambies las columnas "Rubro" ni "ID".';
  } catch (e) { st.textContent = 'Error: ' + ((e && e.message) || e); }
};
window.subirPlanillaResultados = async function(input) {
  const file = input.files[0]; if (!file) return;
  const st = document.getElementById('gestStatus'); st.textContent = 'Procesando...';
  const mes = document.getElementById('gestMes').value;
  try {
    const XLSX = await ensureXLSX();
    const buf = await file.arrayBuffer();
    const wb = XLSX.read(buf, { type: 'array' });
    const ws = wb.Sheets[wb.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(ws, { header: 1 });
    if (!rows.length) { st.textContent = 'La planilla est\u00e1 vac\u00eda.'; input.value = ''; return; }
    if (!PLAN_CUENTAS.length) { PLAN_CUENTAS = await api('plan_cuentas?order=grupo,orden,nombre') || []; }
    const header = rows[0];
    const locales = _goLocales();
    const labelToSlug = {}; locales.forEach(function(l){ labelToSlug[String(localLabel(l)).trim().toLowerCase()] = l; });
    const colSlug = {};
    for (let c = 1; c < header.length; c++) { const sl = labelToSlug[String(header[c] || '').trim().toLowerCase()]; if (sl) colSlug[c] = sl; }
    const normWS = function(x){ return String(x || '').replace(/\s+/g, ' ').trim(); };          // conserva mayúsculas
    const norm = function(x){ return normWS(x).toLowerCase(); };
    // Columna "ID" (planilla nueva): permite mapear por id de cuenta, sin depender del nombre.
    let idCol = -1;
    for (let c = 0; c < header.length; c++) { if (norm(header[c]) === 'id') { idCol = c; break; } }
    const cuentaById = {}; PLAN_CUENTAS.forEach(function(c){ if (!c.es_automatica) cuentaById[String(c.id)] = c; });
    // Fallback por nombre: exacto (respeta mayúsculas, así "Alimentos" no matchea "ALIMENTOS") y, para nombres sin ambigüedad, en minúscula.
    const exactMap = {}, lowerMap = {}, lowerCount = {};
    PLAN_CUENTAS.forEach(function(c){ if (c.es_automatica) return; const nm = normWS(_nombreCuenta(c.id)); exactMap[nm] = c; const lk = nm.toLowerCase(); lowerCount[lk] = (lowerCount[lk] || 0) + 1; lowerMap[lk] = c; });
    const resolver = function(row){
      if (idCol >= 0) { const idv = parseInt(row[idCol], 10); if (isFinite(idv) && cuentaById[String(idv)]) return cuentaById[String(idv)]; }
      const nmE = normWS(String(row[0]).replace(/\(auto[^)]*\)/i, ''));
      if (exactMap[nmE]) return exactMap[nmE];
      const lk = nmE.toLowerCase();
      if (lowerCount[lk] === 1) return lowerMap[lk]; // solo si no es ambiguo (evita colisiones)
      return null;
    };
    const upserts = [];
    const nowISO = new Date().toISOString();
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i]; if (!row || row[0] == null) continue;
      const cuenta = resolver(row);
      if (!cuenta) continue; // encabezado, fila autom\u00e1tica o rubro desconocido/ambiguo sin ID
      Object.keys(colSlug).forEach(function(c){ const v = parseFloat(row[c]); upserts.push({ local: colSlug[c], mes: mes, cuenta_id: cuenta.id, monto: isFinite(v) ? v : 0, creado_por: currentUser ? currentUser.id : null, actualizado_en: nowISO }); });
    }
    if (!upserts.length) { st.textContent = 'No se reconoci\u00f3 ninguna fila. \u00bfSe modific\u00f3 la columna "Rubro"? Descarg\u00e1 la planilla de nuevo.'; input.value = ''; return; }
    // Consolidar filas repetidas (misma cuenta/local/mes): se suman los montos.
    // Si no, el upsert falla con "ON CONFLICT ... cannot affect row a second time".
    const _byKey = {};
    upserts.forEach(function(u){ const k = u.local + '|' + u.mes + '|' + u.cuenta_id; if (_byKey[k]) { _byKey[k].monto += u.monto; } else { _byKey[k] = u; } });
    const dedup = Object.keys(_byKey).map(function(k){ return _byKey[k]; });
    const CH = 200;
    for (let k = 0; k < dedup.length; k += CH) {
      await api('resultado_cuenta?on_conflict=local,mes,cuenta_id', { method: 'POST', headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify(dedup.slice(k, k + CH)) });
    }
    const locN = Object.keys(colSlug).length;
    st.textContent = '\u2713 ' + locN + ' locales cargados para ' + mes + ' (' + dedup.length + ' valores).';
    toast('\u2713 Planilla de resultados cargada', 'success');
    cargarPanelActivo();
  } catch (e) { st.textContent = 'Error: ' + ((e && e.message) || e); }
  finally { input.value = ''; }
};
window.descargarPlanillaGO = async function() {
  const st = document.getElementById('gestStatus'); st.textContent = 'Preparando...';
  const mes = document.getElementById('gestMes').value;
  try {
    const XLSX = await ensureXLSX();
    const locales = _goLocales();
    const byLocal = {};
    (await api('gastos_operativos?mes=eq.' + mes + '&select=*') || []).forEach(function(r){ byLocal[r.local] = r; });
    const faltan = locales.filter(function(l){ return !byLocal[l]; });
    if (faltan.length) {
      const seen = {};
      (await api('gastos_operativos?mes=lt.' + mes + '&select=*&order=mes.desc') || []).forEach(function(r){ if (!byLocal[r.local] && !seen[r.local]) { seen[r.local] = 1; byLocal[r.local] = r; } });
    }
    const data = [['Local','Alquileres','Servicios','Mantenimiento','Lavanderia','Marketing','Sistemas','Otros']];
    locales.forEach(function(l){ const r = byLocal[l] || {};
      data.push([localLabel(l), _nz(r.alquileres), _nz(r.servicios), _nz(r.mantenimiento), _nz(r.lavanderia), _nz(r.marketing), _nz(r.sistemas), _nz(r.otros)]);
    });
    const ws = XLSX.utils.aoa_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'GO ' + mes);
    XLSX.writeFile(wb, 'Planilla_GO_' + mes + '.xlsx');
    st.textContent = 'Planilla descargada. Editá los valores y volvé a subirla.';
  } catch (e) { st.textContent = 'Error: ' + ((e && e.message) || e); }
};

window.subirPlanillaGO = async function(input) {
  const file = input.files && input.files[0]; if (!file) return;
  const st = document.getElementById('gestStatus'); st.textContent = 'Procesando...';
  const mes = document.getElementById('gestMes').value;
  try {
    const XLSX = await ensureXLSX();
    const wb = XLSX.read(await file.arrayBuffer(), { type: 'array' });
    const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1 });
    const rev = {}; getLocalesActivos().forEach(function(l){ rev[String(localLabel(l)).trim().toLowerCase()] = l; });
    const pN = function(x){ if (x == null || x === '') return 0; if (typeof x === 'number') return x; const v = parseFloat(String(x).replace(/[^0-9,.-]/g, '').replace(/\./g, '').replace(',', '.')); return isFinite(v) ? v : 0; };
    let n = 0;
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i]; if (!row || row[0] == null || row[0] === '') continue;
      const slug = rev[String(row[0]).trim().toLowerCase()]; if (!slug) continue;
      const rec = { local: slug, mes: mes, alquileres: pN(row[1]), servicios: pN(row[2]), mantenimiento: pN(row[3]), lavanderia: pN(row[4]), marketing: pN(row[5]), sistemas: pN(row[6]), otros: pN(row[7]), creado_por: currentUser.id, actualizado_en: new Date().toISOString() };
      const ex = await api('gastos_operativos?local=eq.' + encodeURIComponent(slug) + '&mes=eq.' + mes + '&select=id') || [];
      if (ex.length) await api('gastos_operativos?id=eq.' + ex[0].id, { method: 'PATCH', body: JSON.stringify(rec) });
      else await api('gastos_operativos', { method: 'POST', body: JSON.stringify(rec) });
      n++;
    }
    st.textContent = '✓ ' + n + ' locales cargados para ' + mes + '.';
    toast('✓ Planilla GO cargada', 'success');
    cargarPanelActivo();
  } catch (e) { st.textContent = 'Error: ' + ((e && e.message) || e); }
  finally { input.value = ''; }
};

window.descargarPlanillaCM = async function() {
  const st = document.getElementById('gestStatus'); st.textContent = 'Preparando...';
  const mes = document.getElementById('gestMes').value;
  try {
    const XLSX = await ensureXLSX();
    const locales = _goLocales();
    const byLocal = {};
    (await api('costos_mercaderia?mes=eq.' + mes + '&select=*') || []).forEach(function(r){ byLocal[r.local] = r; });
    const faltan = locales.filter(function(l){ return !byLocal[l]; });
    if (faltan.length) {
      const seen = {};
      (await api('costos_mercaderia?mes=lt.' + mes + '&select=*&order=mes.desc') || []).forEach(function(r){ if (!byLocal[r.local] && !seen[r.local]) { seen[r.local] = 1; byLocal[r.local] = r; } });
    }
    const data = [['Local','Alimentos','Bebida','Extras']];
    locales.forEach(function(l){ const r = byLocal[l] || {}; data.push([localLabel(l), _nz(r.alimentos), _nz(r.bebida), _nz(r.extras)]); });
    const ws = XLSX.utils.aoa_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'CM ' + mes);
    XLSX.writeFile(wb, 'Planilla_CM_' + mes + '.xlsx');
    st.textContent = 'Planilla descargada. Editá los valores y volvé a subirla.';
  } catch (e) { st.textContent = 'Error: ' + ((e && e.message) || e); }
};

window.subirPlanillaCM = async function(input) {
  const file = input.files && input.files[0]; if (!file) return;
  const st = document.getElementById('gestStatus'); st.textContent = 'Procesando...';
  const mes = document.getElementById('gestMes').value;
  try {
    const XLSX = await ensureXLSX();
    const wb = XLSX.read(await file.arrayBuffer(), { type: 'array' });
    const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1 });
    const rev = {}; getLocalesActivos().forEach(function(l){ rev[String(localLabel(l)).trim().toLowerCase()] = l; });
    const pN = function(x){ if (x == null || x === '') return 0; if (typeof x === 'number') return x; const v = parseFloat(String(x).replace(/[^0-9,.-]/g, '').replace(/\./g, '').replace(',', '.')); return isFinite(v) ? v : 0; };
    let n = 0;
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i]; if (!row || row[0] == null || row[0] === '') continue;
      const slug = rev[String(row[0]).trim().toLowerCase()]; if (!slug) continue;
      const rec = { local: slug, mes: mes, alimentos: pN(row[1]), bebida: pN(row[2]), extras: pN(row[3]), creado_por: currentUser.id, actualizado_en: new Date().toISOString() };
      const ex = await api('costos_mercaderia?local=eq.' + encodeURIComponent(slug) + '&mes=eq.' + mes + '&select=id') || [];
      if (ex.length) await api('costos_mercaderia?id=eq.' + ex[0].id, { method: 'PATCH', body: JSON.stringify(rec) });
      else await api('costos_mercaderia', { method: 'POST', body: JSON.stringify(rec) });
      n++;
    }
    st.textContent = '✓ ' + n + ' locales cargados para ' + mes + '.';
    toast('✓ Planilla CM cargada', 'success');
    cargarPanelActivo();
  } catch (e) { st.textContent = 'Error: ' + ((e && e.message) || e); }
  finally { input.value = ''; }
};

function _mesInfo(mes) {
  const p = mes.split('-'); const y = +p[0], mm = +p[1];
  const dias = new Date(y, mm, 0).getDate();
  const hoy = new Date();
  const cur = hoy.getFullYear() + '-' + String(hoy.getMonth()+1).padStart(2,'0');
  let transc;
  if (mes < cur) transc = dias; else if (mes > cur) transc = 0; else transc = Math.min(dias, hoy.getDate());
  return { dias: dias, transc: transc };
}

async function _fetchCLData(mes) {
  const emps = await apiAll('empleados?activo=eq.true&select=id,local,es_multilocal,eventual,externo') || [];
  const sueldosArr = await apiAll('sueldos_mensuales?mes=eq.' + mes + '&select=empleado_id,sueldo') || [];
  const aportesArr = await apiAll('costos_laborales_local?mes=eq.' + mes + '&select=local,aportes,adicionales') || [];
  const r = _pvRango(mes);
  const turnos = await apiAll('roster_turnos?dia=gte.' + r.desde + '&dia=lte.' + r.hasta + '&es_off=eq.false&select=empleado_id,dia,semana_id') || [];
  const semIds = Array.from(new Set(turnos.map(function(t){ return t.semana_id; }).filter(Boolean)));
  const semLocal = {};
  if (semIds.length) {
    (await api('roster_semanas?id=in.(' + semIds.join(',') + ')&select=id,local') || []).forEach(function(sm){ semLocal[sm.id] = sm.local; });
  }
  const sueldos = {}; sueldosArr.forEach(function(x){ sueldos[x.empleado_id] = parseFloat(x.sueldo) || 0; });
  const aportes = {}; aportesArr.forEach(function(x){ aportes[x.local] = { ap: parseFloat(x.aportes)||0, ad: parseFloat(x.adicionales)||0 }; });
  return { emps: emps, sueldos: sueldos, aportes: aportes, turnos: turnos, semLocal: semLocal };
}

function _computeCLPorLocal(mes, data) {
  const info = _mesInfo(mes), dias = info.dias, transc = info.transc;
  const perLocal = {};
  const add = function(loc, v){ if (!loc || !v) return; perLocal[loc] = (perLocal[loc]||0) + v; };
  const empDay = {};
  data.turnos.forEach(function(t){
    const diaNum = parseInt(String(t.dia).slice(8,10),10) || 0;
    if (diaNum > transc) return;
    const loc = data.semLocal[t.semana_id]; if (!loc) return;
    if (!empDay[t.empleado_id]) empDay[t.empleado_id] = {};
    if (!empDay[t.empleado_id][t.dia]) empDay[t.empleado_id][t.dia] = {};
    empDay[t.empleado_id][t.dia][loc] = 1;
  });
  data.emps.forEach(function(e){
    if (e.externo) return;
    const S = data.sueldos[e.id]; if (!S) return;
    if (e.eventual) {
      const days = empDay[e.id] || {};
      Object.keys(days).forEach(function(d){ Object.keys(days[d]).forEach(function(loc){ add(loc, S); }); });
    } else if (e.es_multilocal) {
      const valorDia = dias > 0 ? S/dias : 0;
      const days = empDay[e.id] || {};
      for (let d = 1; d <= transc; d++) {
        const ds = mes + '-' + String(d).padStart(2,'0');
        const locs = days[ds] ? Object.keys(days[ds]) : [];
        if (locs.length) { locs.forEach(function(loc){ add(loc, valorDia / locs.length); }); }
        else { add(e.local, valorDia); }
      }
    } else {
      add(e.local, (dias > 0 ? S/dias : 0) * transc);
    }
  });
  const factor = dias > 0 ? (transc/dias) : 0;
  Object.keys(data.aportes).forEach(function(loc){ add(loc, (data.aportes[loc].ap + data.aportes[loc].ad) * factor); });
  return perLocal;
}

window.descargarPlanillaCL = async function() {
  const st = document.getElementById('gestStatus'); st.textContent = 'Preparando...';
  const mes = document.getElementById('gestMes').value;
  try {
    const XLSX = await ensureXLSX();
    const emps = (await apiAll('empleados?activo=eq.true&select=id,apellido,nombre_p,nombre,local,es_multilocal,eventual,externo&order=local.asc,apellido.asc') || []).filter(function(e){ return !e.externo; });
    const sueldos = {};
    (await apiAll('sueldos_mensuales?mes=eq.' + mes + '&select=empleado_id,sueldo') || []).forEach(function(r){ sueldos[r.empleado_id] = r.sueldo; });
    const faltan = emps.filter(function(e){ return sueldos[e.id] == null; });
    if (faltan.length) {
      const seen = {};
      (await apiAll('sueldos_mensuales?mes=lt.' + mes + '&select=empleado_id,sueldo,mes&order=mes.desc') || []).forEach(function(r){ if (sueldos[r.empleado_id] == null && !seen[r.empleado_id]) { seen[r.empleado_id] = 1; sueldos[r.empleado_id] = r.sueldo; } });
    }
    const tipo = function(e){ return e.eventual ? 'Eventual' : (e.es_multilocal ? 'Multilocal' : 'Fijo'); };
    const s1 = [['ID','Empleado','Local','Tipo','Sueldo']];
    emps.forEach(function(e){ const nom = ((e.apellido||'') + ' ' + (e.nombre_p||e.nombre||'')).trim(); s1.push([e.id, nom, localLabel(e.local), tipo(e), _nz(sueldos[e.id])]); });
    const locales = _goLocales();
    const apPrev = {};
    (await api('costos_laborales_local?mes=eq.' + mes + '&select=*') || []).forEach(function(r){ apPrev[r.local] = r; });
    const faltanL = locales.filter(function(l){ return !apPrev[l]; });
    if (faltanL.length) { const seen = {}; (await api('costos_laborales_local?mes=lt.' + mes + '&select=*&order=mes.desc') || []).forEach(function(r){ if (!apPrev[r.local] && !seen[r.local]) { seen[r.local] = 1; apPrev[r.local] = r; } }); }
    const s2 = [['Local','Aportes','Adicionales']];
    locales.forEach(function(l){ const r = apPrev[l] || {}; s2.push([localLabel(l), _nz(r.aportes), _nz(r.adicionales)]); });
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(s1), 'Sueldos');
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(s2), 'Aportes-Adic');
    XLSX.writeFile(wb, 'Planilla_CL_' + mes + '.xlsx');
    st.textContent = 'Planilla descargada (hojas: Sueldos y Aportes-Adic). Completá y volvé a subirla.';
  } catch (e) { st.textContent = 'Error: ' + ((e && e.message) || e); }
};

window.subirPlanillaCL = async function(input) {
  const file = input.files && input.files[0]; if (!file) return;
  const st = document.getElementById('gestStatus'); st.textContent = 'Procesando...';
  const mes = document.getElementById('gestMes').value;
  try {
    const XLSX = await ensureXLSX();
    const wb = XLSX.read(await file.arrayBuffer(), { type: 'array' });
    const pN = function(x){ if (x == null || x === '') return 0; if (typeof x === 'number') return x; const v = parseFloat(String(x).replace(/[^0-9,.-]/g, '').replace(/\./g, '').replace(',', '.')); return isFinite(v) ? v : 0; };
    let nS = 0, nA = 0;
    const wsS = wb.Sheets['Sueldos'] || wb.Sheets[wb.SheetNames[0]];
    if (wsS) {
      const rows = XLSX.utils.sheet_to_json(wsS, { header: 1 });
      for (let i = 1; i < rows.length; i++) {
        const row = rows[i]; if (!row || row[0] == null || row[0] === '') continue;
        const empId = parseInt(row[0], 10); if (!empId) continue;
        const rec = { empleado_id: empId, mes: mes, sueldo: pN(row[4]), creado_por: currentUser.id, actualizado_en: new Date().toISOString() };
        const ex = await api('sueldos_mensuales?empleado_id=eq.' + empId + '&mes=eq.' + mes + '&select=id') || [];
        if (ex.length) await api('sueldos_mensuales?id=eq.' + ex[0].id, { method: 'PATCH', body: JSON.stringify(rec) });
        else await api('sueldos_mensuales', { method: 'POST', body: JSON.stringify(rec) });
        nS++;
      }
    }
    const wsA = wb.Sheets['Aportes-Adic'];
    if (wsA) {
      const rev = {}; getLocalesActivos().forEach(function(l){ rev[String(localLabel(l)).trim().toLowerCase()] = l; });
      const rows = XLSX.utils.sheet_to_json(wsA, { header: 1 });
      for (let i = 1; i < rows.length; i++) {
        const row = rows[i]; if (!row || row[0] == null || row[0] === '') continue;
        const slug = rev[String(row[0]).trim().toLowerCase()]; if (!slug) continue;
        const rec = { local: slug, mes: mes, aportes: pN(row[1]), adicionales: pN(row[2]), creado_por: currentUser.id, actualizado_en: new Date().toISOString() };
        const ex = await api('costos_laborales_local?local=eq.' + encodeURIComponent(slug) + '&mes=eq.' + mes + '&select=id') || [];
        if (ex.length) await api('costos_laborales_local?id=eq.' + ex[0].id, { method: 'PATCH', body: JSON.stringify(rec) });
        else await api('costos_laborales_local', { method: 'POST', body: JSON.stringify(rec) });
        nA++;
      }
    }
    st.textContent = '✓ ' + nS + ' sueldos y ' + nA + ' locales cargados para ' + mes + '.';
    toast('✓ Planilla CL cargada', 'success');
    cargarPanelActivo();
  } catch (e) { st.textContent = 'Error: ' + ((e && e.message) || e); }
  finally { input.value = ''; }
};

let EST_MES = '', EST_LOCAL = '';

function openMisEstadisticas() {
  if (!isMaster() && !isAdmin()) { showDashboard(); return; }
  showView('vMisEstadisticas');
  poblarFiltrosEst();
  cargarEstadisticas();
}
window.openMisEstadisticas = openMisEstadisticas;

function poblarFiltrosEst() {
  const selMes   = document.getElementById('estMes');
  const selLocal = document.getElementById('estLocal');
  const hoy = new Date();
  if (!EST_MES) {
    EST_MES = hoy.getFullYear() + '-' + String(hoy.getMonth() + 1).padStart(2, '0');
  }
  const opsMes = [];
  for (let i = 0; i < 18; i++) {
    const d = new Date(hoy.getFullYear(), hoy.getMonth() - i, 1);
    const val = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
    if (val < MES_MIN) break;
    const label = MESES_CORTO[d.getMonth()] + ' ' + d.getFullYear();
    opsMes.push('<option value="' + val + '"' + (val === EST_MES ? ' selected' : '') + '>' + label + '</option>');
  }
  selMes.innerHTML = opsMes.join('');
  const locales = getLocalesActivos().filter(function(l) { return !/transversal/i.test(l); });
  selLocal.innerHTML = '<option value="">Todos los locales</option>' +
    locales.map(function(l) {
      return '<option value="' + esc(l) + '"' + (l === EST_LOCAL ? ' selected' : '') + '>' + esc(localLabel(l)) + '</option>';
    }).join('');
}

window.onFiltroEst = function() {
  EST_MES   = document.getElementById('estMes').value;
  EST_LOCAL = document.getElementById('estLocal').value;
  cargarEstadisticas();
};

async function cargarEstadisticas() {
  const elRes  = document.getElementById('estResumen');
  const elList = document.getElementById('estLista');
  elRes.innerHTML  = '<div class="loading">Cargando estadísticas...</div>';
  elList.innerHTML = '';
  await asegurarPropConfig();
  try {
    let q = 'cierres_caja?select=*&order=fecha.desc,id.desc';
    if (EST_MES) {
      const parts = EST_MES.split('-');
      const y = parseInt(parts[0], 10), m = parseInt(parts[1], 10);
      const lastDay = new Date(y, m, 0).getDate();
      q += '&fecha=gte.' + EST_MES + '-01&fecha=lte.' + EST_MES + '-' + String(lastDay).padStart(2, '0');
    }
    if (EST_LOCAL) {
      q += '&local=eq.' + encodeURIComponent(EST_LOCAL);
    }
    const data = await api(q) || [];
    renderEstadisticas(data);
  } catch (e) {
    elRes.innerHTML  = '<div class="empty-list" style="color:var(--c-error)">No se pudieron cargar los datos.<br><span style="font-size:11px;opacity:.7">' + esc(String((e && e.message) || e)) + '</span></div>';
    elList.innerHTML = '';
  }
}

function renderEstadisticas(data) {
  const elRes  = document.getElementById('estResumen');
  const elList = document.getElementById('estLista');

  if (!data.length) {
    elRes.innerHTML  = '<div class="empty-list">No hay cierres para este período.</div>';
    elList.innerHTML = '';
    return;
  }

  const totalVentas = data.reduce(function(s, c) { return s + computablePesos(c); }, 0);
  const salonVentasEst = data.reduce(function(s, c) { return s + salonPesos(c); }, 0);
  const totalPax    = data.reduce(function(s, c) { return s + (parseInt(c.pax, 10) || 0); }, 0);
  const promGlobal  = totalPax > 0 ? salonVentasEst / totalPax : null;

  elRes.innerHTML =
    '<div class="est-cards">' +
      '<div class="est-card"><div class="est-card-label">Ventas totales</div><div class="est-card-valor">$' + formatNumber(totalVentas) + '</div></div>' +
      '<div class="est-card"><div class="est-card-label">Pax total</div><div class="est-card-valor">' + formatNumber(totalPax) + '</div></div>' +
      '<div class="est-card"><div class="est-card-label">Prom. por pax</div><div class="est-card-valor">' + (promGlobal != null ? '$' + formatNumber(promGlobal) : '—') + '</div></div>' +
      '<div class="est-card"><div class="est-card-label">Turnos</div><div class="est-card-valor">' + data.length + '</div></div>' +
    '</div>';

  let html = '';

  if (!EST_LOCAL) {
    const porLocal = {};
    data.forEach(function(c) {
      if (!porLocal[c.local]) porLocal[c.local] = { ventas: 0, salon: 0, pax: 0 };
      porLocal[c.local].ventas += computablePesos(c);
      porLocal[c.local].salon  += salonPesos(c);
      porLocal[c.local].pax    += parseInt(c.pax, 10) || 0;
    });
    const locs = Object.keys(porLocal).sort(function(a, b) { return porLocal[b].ventas - porLocal[a].ventas; });
    html += '<div class="est-section-title">Por local</div>' +
      '<div class="est-tabla">' +
        '<div class="est-tabla-head"><span>Local</span><span>Ventas</span><span>Pax</span><span>Prom/pax</span></div>' +
        locs.map(function(loc) {
          const r = porLocal[loc];
          const pr = r.pax > 0 ? r.salon / r.pax : null;
          return '<div class="est-tabla-fila">' +
            '<span>' + esc(localLabel(loc)) + '</span>' +
            '<span>$' + formatNumber(r.ventas) + '</span>' +
            '<span>' + formatNumber(r.pax) + '</span>' +
            '<span>' + (pr != null ? '$' + formatNumber(pr) : '—') + '</span>' +
          '</div>';
        }).join('') +
      '</div>';
  }

  html += '<div class="est-section-title">Cierres del período</div>' +
    data.map(function(c) {
      const prom = (c.pax && c.pax > 0) ? salonPesos(c) / c.pax : null;
      return '<div class="ped-sub">' +
          pedFecha(c.fecha) + ' · ' + esc(ccTurnoLabel(c.turno)) + ' · ' + (c.pax || 0) + ' pax' +
          (prom != null ? ' · $' + formatNumber(prom) + '/pax' : '') +
          (c.observaciones ? '<br><span style="font-style:italic;opacity:.7">' + esc(c.observaciones) + '</span>' : '') +
        '</div>' +
      '</div>';
    }).join('');

  elList.innerHTML = html;
}

// ================================================================
//  ACADEMIA AZUCA
// ================================================================

let ACADEMIA_PAPERS          = [];
let ACADEMIA_INTENTOS_USER   = [];
let ACADEMIA_PREGUNTAS_CACHE = {}; // { paperId: [...preguntas] }
let ACADEMIA_QUIZ_ACTIVO     = null; // { paperId, preguntas, respuestas:{} }
let ACADEMIA_NIVEL_SEL       = 1;
let ACADEMIA_PAPER_VIENDO    = null;
let ACADEMIA_EDIT_PAPER_ID   = null;
let ACADEMIA_EDIT_PREGUNTAS  = [];

const ACADEMIA_NIVELES = {
  1: { label: 'Nivel 1 · Iniciante',  color: '#5DCAA5', icon: 'ti-seedling' },
  2: { label: 'Nivel 2 · Avanzado',   color: '#EF9F27', icon: 'ti-flame'    },
  3: { label: 'Nivel 3 · Formadores', color: '#7F77DD', icon: 'ti-crown'    }
};
let ACADEMIA_VIEW = 'lista'; // 'lista' = selector de nivel, 'nivel' = dentro de un nivel

// ── Vista empleado ────────────────────────────────────────────

async function openAcademia() {
  ACADEMIA_VIEW = 'lista';
  showView('vBiblioteca');
  const cont  = document.getElementById('bibContenido');
  const chips = document.getElementById('bibChips');
  chips.innerHTML = '';
  cont.innerHTML  = '<div class="loading">Cargando Academia...</div>';

  try {
    const [resPapers, resIntentos] = await Promise.allSettled([
      api('academia_papers?activo=eq.true&order=nivel.asc,unidad.asc'),
      api('academia_intentos?user_id=eq.' + currentUser.id)
    ]);
    if (resPapers.status === 'rejected') {
      cont.innerHTML = '<div class="loading" style="color:var(--c-error)">Error al cargar Academia</div>';
      return;
    }
    ACADEMIA_PAPERS        = resPapers.value  || [];
    ACADEMIA_INTENTOS_USER = resIntentos.status === 'fulfilled' ? (resIntentos.value || []) : [];
  } catch (e) {
    cont.innerHTML = '<div class="loading" style="color:var(--c-error)">Error al cargar Academia</div>';
    return;
  }
  renderAcademiaView();
}
window.openAcademia = openAcademia;

function _acadMejores() {
  const m = {};
  ACADEMIA_INTENTOS_USER.forEach(i => {
    if (!m[i.paper_id] || i.puntaje > m[i.paper_id].puntaje) m[i.paper_id] = i;
  });
  return m;
}

function _nivelCompletado(n, mejores) {
  const papers = ACADEMIA_PAPERS.filter(p => p.nivel === n);
  if (!papers.length) return false;
  return papers.every(p => mejores[p.id] && mejores[p.id].aprobado);
}

function renderAcademiaView() {
  if (ACADEMIA_VIEW === 'nivel') renderAcademiaNivel();
  else renderAcademiaLista();
}

function renderAcademiaLista() {
  const chips = document.getElementById('bibChips');
  const cont  = document.getElementById('bibContenido');

  chips.innerHTML = `<button class="bib-chip" onclick="openMiBiblioteca()">
    <i class="ti ti-arrow-left"></i> Biblioteca
  </button>`;

  const mejores = _acadMejores();

  const nivConfig = [
    { n:1, reqPrev: null },
    { n:2, reqPrev: 1    },
    { n:3, reqPrev: 2    }
  ];

  cont.innerHTML = '<div class="acad-niveles-lista">' +
    nivConfig.map(({ n, reqPrev }) => {
      const nc       = ACADEMIA_NIVELES[n] || { label:'Nivel '+n, color:'#888', icon:'ti-book' };
      const desbloq  = reqPrev === null || _nivelCompletado(reqPrev, mejores);
      const completado = _nivelCompletado(n, mejores);
      const papers   = ACADEMIA_PAPERS.filter(p => p.nivel === n);
      const aprobados = papers.filter(p => mejores[p.id] && mejores[p.id].aprobado).length;
      const prevLabel = reqPrev ? (ACADEMIA_NIVELES[reqPrev]||{label:'Nivel '+reqPrev}).label : '';

      return `
        <div class="acad-nivel-card${!desbloq?' acad-nivel-card--locked':completado?' acad-nivel-card--done':''}"
             ${desbloq ? `onclick="selAcadNivel(${n})"` : ''}>
          <div class="acad-nivel-icon" style="background:${nc.color}22;color:${!desbloq?'var(--c-muted)':nc.color}">
            <i class="ti ${!desbloq?'ti-lock':nc.icon}"></i>
          </div>
          <div class="acad-nivel-info">
            <div class="acad-nivel-nombre" style="color:${!desbloq?'var(--c-muted)':'inherit'}">${nc.label}</div>
            <div class="acad-nivel-estado">
              ${!desbloq
                ? `<span class="acad-lock-msg">Completá ${prevLabel} para desbloquear</span>`
                : papers.length
                  ? `<span class="acad-progress-txt">${aprobados} de ${papers.length} aprobado${papers.length!==1?'s':''}</span>`
                  : '<span class="acad-progress-txt">Sin contenido aún</span>'
              }
            </div>
          </div>
          ${desbloq && completado ? `<div class="acad-nivel-check"><i class="ti ti-circle-check-filled"></i></div>` : ''}
          ${desbloq && !completado ? `<i class="ti ti-chevron-right acad-nivel-arrow"></i>` : ''}
        </div>`;
    }).join('') +
  '</div>';
}

function renderAcademiaNivel() {
  const chips    = document.getElementById('bibChips');
  const cont     = document.getElementById('bibContenido');
  const nc       = ACADEMIA_NIVELES[ACADEMIA_NIVEL_SEL] || { label:'Nivel '+ACADEMIA_NIVEL_SEL, color:'#888' };

  chips.innerHTML = `<button class="bib-chip" onclick="volverListaNiveles()">
    <i class="ti ti-arrow-left"></i> Academia
  </button>`;

  const papersNivel = ACADEMIA_PAPERS.filter(p => p.nivel === ACADEMIA_NIVEL_SEL);

  if (!papersNivel.length) {
    cont.innerHTML = '<div class="bib-empty"><i class="ti ti-books"></i><div class="bib-empty-title">Todavía no hay contenido para este nivel.</div></div>';
    return;
  }

  const mejores = _acadMejores();
  const unidades = [...new Set(papersNivel.map(p => p.unidad))].sort((a,b) => a-b);

  cont.innerHTML = `
    <div class="acad-nivel-header">
      <span class="acad-nivel-pill" style="background:${nc.color}22;color:${nc.color};border:1px solid ${nc.color}55">
        <i class="ti ${nc.icon||'ti-book'}"></i> ${nc.label}
      </span>
    </div>
    <div class="acad-unidades">
      ${unidades.map(u => {
        const uPapers = papersNivel.filter(p => p.unidad === u);
        return `
          <div class="acad-unidad-grupo">
            <div class="acad-unidad-titulo">Unidad ${u}</div>
            <div class="acad-items">
              ${uPapers.map(p => {
                const it = mejores[p.id];
                const ok = it && it.aprobado;
                const hz = !!it;
                return `
                  <div class="acad-item acad-item--paper${ok?' acad-item--done':''}" onclick="openPaperReader(${p.id})">
                    <div class="acad-item-icon acad-item-icon--paper"><i class="ti ti-file-text"></i></div>
                    <div class="acad-item-body">
                      <div class="acad-item-tipo">Paper</div>
                      <div class="acad-item-titulo">${esc(p.titulo)}</div>
                    </div>
                    <div class="acad-item-arrow">${ok?'<i class="ti ti-check acad-item-check"></i>':'<i class="ti ti-chevron-right"></i>'}</div>
                  </div>
                  <div class="acad-item acad-item--quiz${ok?' acad-item--done':hz?' acad-item--revisar':''}" onclick="openQuizAcademia(${p.id})">
                    <div class="acad-item-icon acad-item-icon--quiz"><i class="ti ti-list-check"></i></div>
                    <div class="acad-item-body">
                      <div class="acad-item-tipo">Quiz</div>
                      <div class="acad-item-titulo">${esc(p.titulo)}</div>
                      ${hz?`<div class="acad-item-score${ok?' acad-item-score--ok':' acad-item-score--rev'}">${it.puntaje}/${it.total_preguntas} · ${ok?'Aprobado ✓':'A reforzar'}</div>`:''}
                    </div>
                    <div class="acad-item-arrow">${ok?'<i class="ti ti-check acad-item-check"></i>':hz?'<i class="ti ti-refresh"></i>':'<i class="ti ti-chevron-right"></i>'}</div>
                  </div>`;
              }).join('')}
            </div>
          </div>`;
      }).join('')}
    </div>`;
}

window.selAcadNivel = function(n) {
  ACADEMIA_NIVEL_SEL = n;
  ACADEMIA_VIEW = 'nivel';
  renderAcademiaView();
};
window.volverListaNiveles = function() {
  ACADEMIA_VIEW = 'lista';
  renderAcademiaView();
};

function renderPaperMd(txt) {
  const lines = (txt || '').split('\n');
  let html = '', inUl = false;
  const flush = () => { if (inUl) { html += '</ul>'; inUl = false; } };
  for (const l of lines) {
    if      (l.startsWith('# '))  { flush(); html += `<h2 class="paper-h2">${esc(l.slice(2))}</h2>`; }
    else if (l.startsWith('## ')) { flush(); html += `<h3 class="paper-h3">${esc(l.slice(3))}</h3>`; }
    else if (l.startsWith('> '))  { flush(); html += `<div class="paper-callout">${esc(l.slice(2))}</div>`; }
    else if (l.startsWith('- '))  { if (!inUl) { html += '<ul class="paper-ul">'; inUl = true; } html += `<li>${esc(l.slice(2))}</li>`; }
    else if (l.trim() === '')     { flush(); }
    else                          { flush(); html += `<p class="paper-p">${esc(l)}</p>`; }
  }
  flush();
  return html;
}

async function openPaperReader(paperId) {
  const paper = ACADEMIA_PAPERS.find(p => p.id === paperId);
  if (!paper) return;
  ACADEMIA_PAPER_VIENDO = paper;

  const it = ACADEMIA_INTENTOS_USER
    .filter(i => i.paper_id === paperId)
    .sort((a, b) => b.puntaje - a.puntaje)[0] || null;

  document.getElementById('paperReaderMeta').textContent =
    (ACADEMIA_NIVELES[paper.nivel]||{label:'N'+paper.nivel}).label + ' · Unidad ' + paper.unidad;
  document.getElementById('paperReaderTitulo').textContent = paper.titulo;

  const bodyEl = document.getElementById('paperReaderBody');
  if (paper.url) {
    bodyEl.innerHTML = `
      <div class="paper-pdf-wrap">
        ${paper.subtitulo ? `<p class="paper-pdf-sub">${esc(paper.subtitulo)}</p>` : ''}
        <a class="paper-pdf-btn" href="${esc(paper.url)}" target="_blank" rel="noopener noreferrer">
          <i class="ti ti-file-text"></i> Abrir PDF
        </a>
        <p class="paper-pdf-hint">Se abre en una nueva pestaña</p>
      </div>`;
  } else {
    bodyEl.innerHTML = renderPaperMd(paper.contenido);
  }

  const btn = document.getElementById('paperReaderBtnQuiz');
  btn.innerHTML = it
    ? `<i class="ti ti-refresh"></i> Repetir quiz · mejor nota: ${it.puntaje}/${it.total_preguntas}`
    : '<i class="ti ti-pencil-check"></i> Hacer el quiz';

  const modal = document.getElementById('modalPaperReader');
  modal.classList.add('show');
  modal.querySelector('.paper-reader-scroll').scrollTop = 0;
}
window.openPaperReader = openPaperReader;

window.closePaperReader = function() {
  document.getElementById('modalPaperReader').classList.remove('show');
};

window.iniciarQuiz = async function() {
  if (!ACADEMIA_PAPER_VIENDO) return;
  closePaperReader();
  await openQuizAcademia(ACADEMIA_PAPER_VIENDO.id);
};

window.openQuizAcademia = openQuizAcademia;
async function openQuizAcademia(paperId) {
  if (!ACADEMIA_PREGUNTAS_CACHE[paperId]) {
    try {
      const d = await api('academia_preguntas?paper_id=eq.' + paperId + '&order=orden.asc');
      ACADEMIA_PREGUNTAS_CACHE[paperId] = d || [];
    } catch (e) { toast('Error al cargar el quiz: ' + ((e && e.message) || e), 'error'); return; }
  }

  const pregs = ACADEMIA_PREGUNTAS_CACHE[paperId];
  if (!pregs.length) { toast('Este paper todavía no tiene quiz cargado', 'error'); return; }

  ACADEMIA_QUIZ_ACTIVO = { paperId, preguntas: pregs, respuestas: {} };

  const paper = ACADEMIA_PAPERS.find(p => p.id === paperId);
  document.getElementById('quizModalTitulo').textContent = 'Quiz · ' + (paper ? paper.titulo : '');
  document.getElementById('quizPreguntas').innerHTML = pregs.map((p, i) => `
    <div class="quiz-preg" id="qpreg_${p.id}">
      <div class="quiz-preg-num">Pregunta ${i + 1} de ${pregs.length}</div>
      <div class="quiz-preg-texto">${esc(p.enunciado)}</div>
      <div class="quiz-opciones">
        ${['a','b','c','d'].map(op => `
          <label class="quiz-op" id="qop_${p.id}_${op}">
            <input type="radio" name="q${p.id}" value="${op}" onchange="selResp(${p.id},'${op}')">
            <span class="quiz-op-letra">${op.toUpperCase()}</span>
            <span class="quiz-op-txt">${esc(p['opcion_'+op])}</span>
          </label>`).join('')}
      </div>
    </div>`).join('');

  document.getElementById('quizFormSection').style.display    = '';
  document.getElementById('quizResultadoSection').style.display = 'none';
  document.getElementById('btnEnviarQuiz').disabled   = false;
  document.getElementById('btnEnviarQuiz').textContent = 'Enviar respuestas';

  const modal = document.getElementById('modalQuizAcademia');
  modal.classList.add('show');
  modal.querySelector('.quiz-scroll').scrollTop = 0;
}

window.selResp = function(pregId, op) {
  if (!ACADEMIA_QUIZ_ACTIVO) return;
  ACADEMIA_QUIZ_ACTIVO.respuestas[pregId] = op;
  const preg = document.getElementById('qpreg_' + pregId);
  if (preg) {
    preg.querySelectorAll('.quiz-op').forEach(el => el.classList.remove('quiz-op--sel'));
    const sel = document.getElementById('qop_' + pregId + '_' + op);
    if (sel) sel.classList.add('quiz-op--sel');
  }
};

window.enviarQuiz = async function() {
  if (!ACADEMIA_QUIZ_ACTIVO) return;
  const { paperId, preguntas, respuestas } = ACADEMIA_QUIZ_ACTIVO;

  const sinResp = preguntas.filter(p => !respuestas[p.id]);
  if (sinResp.length) {
    toast(`Falt${sinResp.length > 1 ? 'an' : 'a'} ${sinResp.length} pregunta${sinResp.length > 1 ? 's' : ''} sin responder`, 'error');
    const el = document.getElementById('qpreg_' + sinResp[0].id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }

  let correctas = 0;
  preguntas.forEach(p => { if (respuestas[p.id] === p.respuesta_correcta) correctas++; });
  const total    = preguntas.length;
  const pct      = Math.round(correctas / total * 100);
  const aprobado = pct >= 75;

  const btn = document.getElementById('btnEnviarQuiz');
  btn.disabled = true; btn.textContent = 'Guardando...';

  try {
    const rec = {
      paper_id: paperId,
      user_id: currentUser.id,
      empleado_id: currentUser.empleado_id || null,
      puntaje: correctas,
      total_preguntas: total,
      aprobado,
      local: currentUser.local || null,
      completado_en: new Date().toISOString()
    };
    await api('academia_intentos', { method: 'POST', body: JSON.stringify(rec) });
    ACADEMIA_INTENTOS_USER.push({ ...rec, id: Date.now() });
  } catch (e) {
    toast('Error al guardar el resultado: ' + ((e && e.message) || e), 'error');
    btn.disabled = false; btn.textContent = 'Enviar respuestas';
    return;
  }

  document.getElementById('quizFormSection').style.display = 'none';
  const resEl = document.getElementById('quizResultadoSection');
  resEl.style.display = '';
  resEl.innerHTML = `
    <div class="quiz-resultado ${aprobado ? 'quiz-res--ok' : 'quiz-res--revisar'}">
      <i class="ti ${aprobado ? 'ti-circle-check' : 'ti-refresh'} quiz-res-icon"></i>
      <div class="quiz-res-score">${correctas}<span>/${total}</span></div>
      <div class="quiz-res-pct">${pct}%</div>
      <p class="quiz-res-msg">${aprobado
        ? 'Buen trabajo. Aprobaste el quiz con éxito.'
        : 'Te recomendamos releer el paper y volver a intentarlo cuando estés listo.'}</p>
      <button class="btn-primary" onclick="cerrarQuiz()">
        <i class="ti ti-arrow-left"></i> Volver a la Academia
      </button>
    </div>`;
};

window.cerrarQuiz = function() {
  document.getElementById('modalQuizAcademia').classList.remove('show');
  ACADEMIA_QUIZ_ACTIVO = null;
  renderAcademiaView();
};

// ── Admin: lista de papers ────────────────────────────────────

async function openAdminAcademia() {
  showView('vAdminBiblioteca');
  try {
    ACADEMIA_PAPERS = await api('academia_papers?order=nivel.asc,unidad.asc') || [];
  } catch (e) { toast('Error al cargar papers: ' + ((e && e.message) || e), 'error'); return; }
  switchBibTab('academia');
}
window.openAdminAcademia = openAdminAcademia;

function renderAdminPapersList() {
  const cont  = document.getElementById('acadPanelPapers');
  if (!cont) return;
  const NCOL  = { 1:'#5DCAA5', 2:'#EF9F27', 3:'#7F77DD' };
  let html = `<button class="btn-primary-full" style="margin-bottom:14px" onclick="openFormPaper(null)">
    <i class="ti ti-plus"></i> Nuevo paper
  </button>`;

  if (!ACADEMIA_PAPERS.length) {
    html += '<div class="bib-empty"><i class="ti ti-books"></i><div class="bib-empty-title">No hay papers cargados todavía</div></div>';
  } else {
    html += '<div class="acad-admin-lista">' +
      ACADEMIA_PAPERS.map(p => `
        <div class="acad-admin-item">
          <span class="acad-nivel-dot" style="background:${NCOL[p.nivel]||'#888'}"></span>
          <div class="acad-admin-item-info">
            <div class="acad-admin-item-tit">${esc(p.titulo)}</div>
            <div class="acad-admin-item-meta">Nivel ${p.nivel} · Unidad ${p.unidad}${!p.activo?' · <em style="opacity:.55">Inactivo</em>':''}</div>
          </div>
          <div class="acad-admin-item-actions">
            <button class="bib-btn-edit"   onclick="openFormPaper(${p.id})" title="Editar"><i class="ti ti-edit"></i></button>
            <button class="bib-btn-delete" onclick="borrarPaper(${p.id})"   title="Eliminar"><i class="ti ti-trash"></i></button>
          </div>
        </div>`).join('') + '</div>';
  }
  cont.innerHTML = html;
}

window.switchAcademiaSubTab = function(tab) {
  ['papers','progreso'].forEach(t => {
    document.getElementById('acadSubTab_' + t).classList.toggle('active', t === tab);
    document.getElementById('acadPanel_'  + t).style.display = t === tab ? '' : 'none';
  });
  if (tab === 'progreso') cargarProgresoAcademia();
};

async function cargarProgresoAcademia() {
  const cont = document.getElementById('acadPanel_progreso');
  if (!cont) return;
  cont.innerHTML = '<div class="loading">Cargando progreso...</div>';
  try {
    const [intentos, emps] = await Promise.all([
      api('academia_intentos?order=completado_en.desc'),
      api('empleados?activo=eq.true&select=id,nombre,apellido,nombre_p,local&order=apellido.asc')
    ]);
    renderProgresoAcademia(intentos || [], emps || []);
  } catch (e) {
    cont.innerHTML = '<div class="loading" style="color:var(--c-error)">Error al cargar progreso</div>';
  }
}

function renderProgresoAcademia(intentos, emps) {
  const mejores = {};
  intentos.forEach(i => {
    const k = `${i.empleado_id}_${i.paper_id}`;
    if (!mejores[k] || i.puntaje > mejores[k].puntaje) mejores[k] = i;
  });

  const papers  = [...ACADEMIA_PAPERS].sort((a,b) => a.nivel-b.nivel || a.unidad-b.unidad);
  const locales = [...new Set(emps.map(e => e.local).filter(Boolean))].sort();
  const cont    = document.getElementById('acadPanel_progreso');

  cont.innerHTML = `
    <div style="margin-bottom:12px">
      <select id="acadFiltroLocal" class="form-input" style="max-width:220px" onchange="renderTablaProgreso()">
        <option value="">Todos los locales</option>
        ${locales.map(l => `<option value="${esc(l)}">${esc(localLabel(l))}</option>`).join('')}
      </select>
    </div>
    <div id="acadTablaProgreso"></div>`;

  window._ACAD_PROG = { mejores, papers, emps };
  window.renderTablaProgreso();
}

window.renderTablaProgreso = function() {
  const { mejores, papers, emps } = window._ACAD_PROG || {};
  if (!emps) return;
  const filtro  = (document.getElementById('acadFiltroLocal')||{}).value || '';
  const empsFil = filtro ? emps.filter(e => e.local === filtro) : emps;
  const NCOL    = { 1:'#5DCAA5', 2:'#EF9F27', 3:'#7F77DD' };

  if (!papers.length) {
    document.getElementById('acadTablaProgreso').innerHTML = '<div class="bib-empty">No hay papers cargados</div>';
    return;
  }
  if (!empsFil.length) {
    const _atp0 = document.getElementById('acadTablaProgreso'); if (_atp0) _atp0.innerHTML = '<div class="bib-empty">Sin empleados para este filtro</div>';
    return;
  }

  const _atpEl = document.getElementById('acadTablaProgreso'); if (_atpEl) _atpEl.innerHTML = `
    <div class="acad-prog-wrap">
      <table class="acad-prog-tabla">
        <thead><tr>
          <th class="acad-prog-th-emp">Empleado</th>
          ${papers.map(p => `<th title="${esc(p.titulo)}">
            <div style="color:${NCOL[p.nivel]||'#888'};font-size:9px;font-weight:700">N${p.nivel}</div>
            <div style="font-size:10px">U${p.unidad}</div>
          </th>`).join('')}
        </tr></thead>
        <tbody>
          ${empsFil.map(e => {
            const nom = [e.apellido, e.nombre_p||e.nombre].filter(Boolean).join(', ') || 'Emp#'+e.id;
            return `<tr>
              <td class="acad-prog-td-nom">${esc(nom)}</td>
              ${papers.map(p => {
                const it = mejores[`${e.id}_${p.id}`];
                if (!it) return '<td class="acad-prog-td-vacio">—</td>';
                return `<td class="${it.aprobado?'acad-prog-td-ok':'acad-prog-td-rev'}">${it.puntaje}/${it.total_preguntas}</td>`;
              }).join('')}
            </tr>`;
          }).join('')}
        </tbody>
      </table>
    </div>`;
};

// ── Form: crear / editar paper ────────────────────────────────

async function openFormPaper(paperId) {
  ACADEMIA_EDIT_PAPER_ID  = paperId || null;
  ACADEMIA_EDIT_PREGUNTAS = [];

  document.getElementById('formPaperModalTitulo').textContent = paperId ? 'Editar paper' : 'Nuevo paper';

  if (paperId) {
    const p = ACADEMIA_PAPERS.find(x => x.id === paperId);
    if (!p) return;
    document.getElementById('papTitulo').value    = p.titulo;
    document.getElementById('papNivel').value     = p.nivel;
    document.getElementById('papUnidad').value    = p.unidad;
    document.getElementById('papSubtitulo').value = p.subtitulo || '';
    document.getElementById('papUrl').value       = p.url || '';
    document.getElementById('papActivo').checked  = p.activo !== false;

    try {
      let pregs = ACADEMIA_PREGUNTAS_CACHE[paperId];
      if (!pregs) {
        pregs = await api('academia_preguntas?paper_id=eq.'+paperId+'&order=orden.asc') || [];
        ACADEMIA_PREGUNTAS_CACHE[paperId] = pregs;
      }
      ACADEMIA_EDIT_PREGUNTAS = pregs.map(q => ({ ...q }));
    } catch (e) {}
  } else {
    ['papTitulo','papSubtitulo','papUrl'].forEach(id => (document.getElementById(id).value = ''));
    document.getElementById('papNivel').value   = '1';
    document.getElementById('papUnidad').value  = '1';
    document.getElementById('papActivo').checked = true;
  }

  renderPregEditor();
  document.getElementById('modalFormPaper').classList.add('show');
  document.getElementById('modalFormPaper').querySelector('.modal-scrollable').scrollTop = 0;
}
window.openFormPaper = openFormPaper;

window.closeFormPaper = function() {
  document.getElementById('modalFormPaper').classList.remove('show');
};

function renderPregEditor() {
  const cont = document.getElementById('pregEditor');
  if (!cont) return;
  if (!ACADEMIA_EDIT_PREGUNTAS.length) {
    cont.innerHTML = '<div style="padding:10px 0;font-size:13px;color:var(--c-muted)">Todavía sin preguntas. Agregá la primera.</div>';
    return;
  }
  cont.innerHTML = ACADEMIA_EDIT_PREGUNTAS.map((q, i) => `
    <div class="preg-ed-item">
      <div class="preg-ed-hdr">
        <span class="preg-ed-num">Pregunta ${i+1}</span>
        <button class="bib-btn-delete" onclick="delPreg(${i})"><i class="ti ti-trash"></i></button>
      </div>
      <textarea class="form-input preg-ed-enunciado" placeholder="Enunciado de la pregunta…"
        oninput="updPreg(${i},'enunciado',this.value)">${esc(q.enunciado||'')}</textarea>
      ${['a','b','c','d'].map(op => `
        <div class="preg-ed-op-row">
          <input type="radio" name="ok_${i}" value="${op}" ${q.respuesta_correcta===op?'checked':''}
            onchange="updPreg(${i},'respuesta_correcta','${op}')">
          <span class="preg-ed-letra">${op.toUpperCase()}.</span>
          <input type="text" class="form-input" value="${esc(q['opcion_'+op]||'')}"
            placeholder="Opción ${op.toUpperCase()}"
            oninput="updPreg(${i},'opcion_${op}',this.value)">
        </div>`).join('')}
    </div>`).join('');
}

window.addPreg = function() {
  ACADEMIA_EDIT_PREGUNTAS.push({
    orden: ACADEMIA_EDIT_PREGUNTAS.length + 1,
    enunciado: '', opcion_a: '', opcion_b: '', opcion_c: '', opcion_d: '',
    respuesta_correcta: 'a'
  });
  renderPregEditor();
  setTimeout(() => {
    const sc = document.getElementById('modalFormPaper').querySelector('.modal-scrollable');
    if (sc) sc.scrollTop = sc.scrollHeight;
  }, 50);
};

window.delPreg = function(i) {
  ACADEMIA_EDIT_PREGUNTAS.splice(i, 1);
  ACADEMIA_EDIT_PREGUNTAS.forEach((q, idx) => (q.orden = idx + 1));
  renderPregEditor();
};

window.updPreg = function(i, field, val) {
  if (ACADEMIA_EDIT_PREGUNTAS[i]) ACADEMIA_EDIT_PREGUNTAS[i][field] = val;
};

window.guardarPaper = async function() {
  const titulo    = document.getElementById('papTitulo').value.trim();
  const nivel     = parseInt(document.getElementById('papNivel').value);
  const unidad    = parseInt(document.getElementById('papUnidad').value);
  const subtitulo = document.getElementById('papSubtitulo').value.trim();
  const url       = document.getElementById('papUrl').value.trim();
  const activo    = document.getElementById('papActivo').checked;

  if (!titulo) { toast('Falta el título', 'error'); return; }
  if (!url)    { toast('Falta el link al PDF', 'error'); return; }

  for (let i = 0; i < ACADEMIA_EDIT_PREGUNTAS.length; i++) {
    const q = ACADEMIA_EDIT_PREGUNTAS[i];
    if (!q.enunciado.trim())
      { toast(`Pregunta ${i+1}: falta el enunciado`, 'error'); return; }
    if (!q.opcion_a.trim()||!q.opcion_b.trim()||!q.opcion_c.trim()||!q.opcion_d.trim())
      { toast(`Pregunta ${i+1}: completá todas las opciones`, 'error'); return; }
  }

  const btn = document.getElementById('btnGuardarPaper');
  btn.disabled = true; btn.textContent = 'Guardando...';

  try {
    const body = { titulo, nivel, unidad, url, activo, subtitulo: subtitulo || null };
    let paperId = ACADEMIA_EDIT_PAPER_ID;

    if (paperId) {
      await api('academia_papers?id=eq.' + paperId, { method:'PATCH', body: JSON.stringify(body) });
    } else {
      body.creado_por = currentUser.id;
      const res  = await api('academia_papers', { method:'POST', body: JSON.stringify(body) });
      const nuevo = Array.isArray(res) ? res[0] : res;
      paperId = nuevo.id;
    }

    await api('academia_preguntas?paper_id=eq.' + paperId, { method:'DELETE' });
    if (ACADEMIA_EDIT_PREGUNTAS.length) {
      await api('academia_preguntas', {
        method: 'POST',
        body: JSON.stringify(ACADEMIA_EDIT_PREGUNTAS.map((q, i) => ({
          paper_id: paperId, orden: i+1,
          enunciado: q.enunciado,
          opcion_a: q.opcion_a, opcion_b: q.opcion_b, opcion_c: q.opcion_c, opcion_d: q.opcion_d,
          respuesta_correcta: q.respuesta_correcta
        })))
      });
    }
    ACADEMIA_PREGUNTAS_CACHE[paperId] = null;

    toast(ACADEMIA_EDIT_PAPER_ID ? 'Paper actualizado' : 'Paper creado');
    closeFormPaper();
    ACADEMIA_PAPERS = await api('academia_papers?order=nivel.asc,unidad.asc') || [];
    renderAdminPapersList();
  } catch (e) {
    toast('Error al guardar el paper: ' + ((e && e.message) || e), 'error');
  } finally {
    btn.disabled = false; btn.textContent = 'Guardar paper';
  }
};

window.borrarPaper = async function(paperId) {
  const p = ACADEMIA_PAPERS.find(x => x.id === paperId);
  if (!p) return;
  const ok = await showConfirm({
    title: '¿Eliminar paper?',
    msg: `Vas a eliminar "${p.titulo}" y todas sus preguntas. No se puede deshacer.`,
    type: 'danger', danger: true, okLabel: 'Eliminar', cancelLabel: 'Cancelar'
  });
  if (!ok) return;
  try {
    await api('academia_preguntas?paper_id=eq.' + paperId, { method:'DELETE' });
    await api('academia_papers?id=eq.' + paperId, { method:'DELETE' });
    toast('Paper eliminado');
    ACADEMIA_PAPERS = await api('academia_papers?order=nivel.asc,unidad.asc') || [];
    renderAdminPapersList();
  } catch (e) { toast('Error al eliminar: ' + ((e && e.message) || e), 'error'); }
};

// ── fin ACADEMIA ──────────────────────────────────────────────

// ============================================
// AUTO-ACTUALIZACIÓN (evita quedar con versión vieja cacheada)
// ============================================
function _versionActual() {
  const s = document.querySelector('script[src*="app.js"]');
  const m = s && s.src.match(/[?&]v=([^&"']+)/);
  return m ? m[1] : '';
}
async function chequearActualizacion(auto) {
  try {
    const vActual = _versionActual();
    const html = await fetch('index.html?ts=' + Date.now(), { cache: 'no-store' }).then(function(r){ return r.text(); });
    const m = html.match(/app\.js\?v=([^"'&]+)/);
    const vUltima = m ? m[1] : '';
    if (!vActual || !vUltima || vActual === vUltima) return;
    if (auto) {
      if (sessionStorage.getItem('azu_upd_' + vUltima)) return;
      sessionStorage.setItem('azu_upd_' + vUltima, '1');
      location.replace(location.pathname + '?u=' + Date.now());
    } else {
      mostrarBannerActualizar();
    }
  } catch (e) { /* sin conexión: ignorar */ }
}
function mostrarBannerActualizar() {
  if (document.getElementById('azuUpdBanner')) return;
  const b = document.createElement('div');
  b.id = 'azuUpdBanner'; b.className = 'azu-upd-banner';
  const t = document.createElement('span'); t.textContent = 'Hay una versión nueva de la app. ';
  const btn = document.createElement('button'); btn.textContent = 'Actualizar';
  btn.onclick = function() { location.replace(location.pathname + '?u=' + Date.now()); };
  b.appendChild(t); b.appendChild(btn); document.body.appendChild(b);
}
setTimeout(function() { chequearActualizacion(true); }, 2500);
setInterval(function() { chequearActualizacion(false); }, 5 * 60 * 1000);

init();

})();
