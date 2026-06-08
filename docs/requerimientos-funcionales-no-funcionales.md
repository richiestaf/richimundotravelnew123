# Requerimientos Funcionales y No Funcionales
## Sistema Mundo Travel

---

## MÓDULO 1: ASESOR DE INTELIGENCIA ARTIFICIAL

### 1.1 Requerimientos Funcionales

| ID | Requerimiento | Descripción | Prioridad |
|----|---------------|-------------|-----------|
| RF-AI-001 | Chat interactivo | El sistema debe permitir al usuario interactuar mediante un chat en tiempo real con el asesor de IA | Alta |
| RF-AI-002 | Análisis de preferencias | El asesor debe analizar las preferencias del usuario (presupuesto, tipo de viaje, fechas, número de personas) | Alta |
| RF-AI-003 | Recomendaciones personalizadas | El sistema debe generar recomendaciones de destinos y experiencias basadas en el perfil del usuario | Alta |
| RF-AI-004 | Filtrado inteligente | El asesor debe filtrar opciones según criterios como clima, temporada, actividades disponibles | Media |
| RF-AI-005 | Comparación de opciones | El sistema debe mostrar comparativas entre destinos sugeridos (precio, duración, actividades) | Media |
| RF-AI-006 | Historial de conversaciones | El sistema debe guardar el historial de conversaciones del usuario para referencia futura | Baja |
| RF-AI-007 | Sugerencias proactivas | El asesor debe ofrecer sugerencias adicionales como seguros, trámites de visa, experiencias complementarias | Media |
| RF-AI-008 | Integración con catálogo | Las recomendaciones deben vincularse directamente con los destinos/experiencias del catálogo para agregar al carrito | Alta |
| RF-AI-009 | Respuestas contextuales | El asesor debe recordar el contexto de la conversación para dar respuestas coherentes | Alta |
| RF-AI-010 | Soporte multiidioma | El asesor debe poder comunicarse en español e inglés | Baja |

### 1.2 Requerimientos No Funcionales

| ID | Requerimiento | Descripción | Métrica |
|----|---------------|-------------|---------|
| RNF-AI-001 | Tiempo de respuesta | El asesor debe responder en menos de 3 segundos | < 3 seg |
| RNF-AI-002 | Disponibilidad | El servicio de IA debe estar disponible 24/7 | 99.5% uptime |
| RNF-AI-003 | Precisión | Las recomendaciones deben tener al menos 85% de relevancia según feedback del usuario | >= 85% |
| RNF-AI-004 | Escalabilidad | El sistema debe soportar al menos 100 conversaciones simultáneas | 100 usuarios concurrentes |
| RNF-AI-005 | Seguridad de datos | Las conversaciones deben estar encriptadas y cumplir con políticas de privacidad | Encriptación SSL/TLS |
| RNF-AI-006 | Usabilidad | La interfaz del chat debe ser intuitiva y accesible en dispositivos móviles | WCAG 2.1 AA |

---

## MÓDULO 2: GESTIÓN DE DESTINOS

### 2.1 Requerimientos Funcionales

| ID | Requerimiento | Descripción | Prioridad |
|----|---------------|-------------|-----------|
| RF-DEST-001 | Catálogo de destinos | El sistema debe mostrar un catálogo completo de destinos turísticos con imágenes, descripción y precios | Alta |
| RF-DEST-002 | Búsqueda de destinos | El usuario debe poder buscar destinos por nombre, país, continente o rango de precio | Alta |
| RF-DEST-003 | Filtros avanzados | El sistema debe permitir filtrar por: tipo (playa, ciudad, aventura), precio, duración, calificación | Alta |
| RF-DEST-004 | Detalle de destino | El sistema debe mostrar información detallada: galería de fotos, descripción, qué incluye, itinerario, precio | Alta |
| RF-DEST-005 | Calificaciones y reseñas | El sistema debe mostrar calificaciones (estrellas) y permitir ver reseñas de otros viajeros | Media |
| RF-DEST-006 | Disponibilidad | El sistema debe mostrar la disponibilidad de fechas para cada destino | Alta |
| RF-DEST-007 | Agregar al carrito | El usuario debe poder agregar destinos al carrito especificando fecha y número de personas | Alta |
| RF-DEST-008 | Destinos destacados | El sistema debe mostrar una sección de destinos destacados/populares en la página principal | Media |
| RF-DEST-009 | Destinos relacionados | Al ver un destino, el sistema debe sugerir destinos similares o complementarios | Baja |
| RF-DEST-010 | Compartir destino | El usuario debe poder compartir un destino en redes sociales o por enlace directo | Baja |

### 2.2 Requerimientos No Funcionales

| ID | Requerimiento | Descripción | Métrica |
|----|---------------|-------------|---------|
| RNF-DEST-001 | Carga de imágenes | Las imágenes de destinos deben cargar en menos de 2 segundos | < 2 seg |
| RNF-DEST-002 | Optimización SEO | Cada destino debe tener metadatos optimizados para motores de búsqueda | Meta tags completos |
| RNF-DEST-003 | Responsive | El catálogo debe visualizarse correctamente en móvil, tablet y desktop | 100% responsive |
| RNF-DEST-004 | Paginación | El sistema debe paginar resultados mostrando máximo 12 destinos por página | 12 items/página |
| RNF-DEST-005 | Cache | Las imágenes y datos frecuentes deben estar en caché para mejorar rendimiento | Cache 24h |

---

## MÓDULO 3: GESTIÓN DE EXPERIENCIAS

### 3.1 Requerimientos Funcionales

| ID | Requerimiento | Descripción | Prioridad |
|----|---------------|-------------|-----------|
| RF-EXP-001 | Catálogo de experiencias | El sistema debe mostrar experiencias organizadas por categoría (Aventura, Naturaleza, Cultural, Relax) | Alta |
| RF-EXP-002 | Búsqueda de experiencias | El usuario debe poder buscar experiencias por nombre, tipo o destino asociado | Alta |
| RF-EXP-003 | Filtros por categoría | El sistema debe permitir filtrar por: tipo de experiencia, duración, nivel de dificultad, precio | Alta |
| RF-EXP-004 | Detalle de experiencia | El sistema debe mostrar: descripción, duración, qué incluye, requisitos, precio, galería | Alta |
| RF-EXP-005 | Experiencias por destino | Al seleccionar un destino, el sistema debe mostrar experiencias disponibles en esa ubicación | Media |
| RF-EXP-006 | Paquetes combinados | El sistema debe ofrecer paquetes que combinen destino + experiencias con descuento | Media |
| RF-EXP-007 | Agregar al carrito | El usuario debe poder agregar experiencias al carrito con fecha y número de participantes | Alta |
| RF-EXP-008 | Experiencias destacadas | El sistema debe mostrar experiencias populares o de temporada en la página principal | Media |
| RF-EXP-009 | Requisitos físicos | El sistema debe mostrar claramente los requisitos físicos o restricciones de cada experiencia | Alta |
| RF-EXP-010 | Calendario de disponibilidad | El sistema debe mostrar un calendario con fechas disponibles para cada experiencia | Media |

### 3.2 Requerimientos No Funcionales

| ID | Requerimiento | Descripción | Métrica |
|----|---------------|-------------|---------|
| RNF-EXP-001 | Categorización clara | Las experiencias deben estar claramente categorizadas con iconos distintivos | 100% categorizado |
| RNF-EXP-002 | Tiempo de carga | La página de experiencias debe cargar en menos de 3 segundos | < 3 seg |
| RNF-EXP-003 | Accesibilidad | La información de requisitos debe ser visible y legible para todos los usuarios | WCAG 2.1 AA |
| RNF-EXP-004 | Actualización en tiempo real | La disponibilidad debe actualizarse en tiempo real al hacer una reserva | Real-time sync |

---

## MÓDULO 4: TRÁMITES DE VISAS Y PASAPORTES

### 4.1 Requerimientos Funcionales - Visas

| ID | Requerimiento | Descripción | Prioridad |
|----|---------------|-------------|-----------|
| RF-VISA-001 | Catálogo de visas | El sistema debe mostrar los tipos de visa disponibles por país (USA, Canadá, Reino Unido, Australia, Schengen, Japón) | Alta |
| RF-VISA-002 | Información de requisitos | El sistema debe mostrar los requisitos específicos para cada tipo de visa | Alta |
| RF-VISA-003 | Calculadora de costos | El sistema debe mostrar el desglose de costos: tarifa consular + servicio de asesoría | Alta |
| RF-VISA-004 | Solicitud de trámite | El usuario debe poder iniciar una solicitud de trámite de visa desde la plataforma | Alta |
| RF-VISA-005 | Formulario de datos | El sistema debe recopilar los datos necesarios del solicitante mediante un formulario guiado | Alta |
| RF-VISA-006 | Carga de documentos | El usuario debe poder subir los documentos requeridos (pasaporte, fotos, comprobantes) | Alta |
| RF-VISA-007 | Seguimiento de trámite | El usuario debe poder consultar el estado de su trámite de visa en tiempo real | Alta |
| RF-VISA-008 | Notificaciones | El sistema debe enviar notificaciones por email sobre el avance del trámite | Media |
| RF-VISA-009 | Cita consular | El sistema debe permitir agendar o mostrar información sobre citas consulares | Media |
| RF-VISA-010 | Historial de trámites | El usuario debe poder ver el historial de sus trámites de visa anteriores | Baja |

### 4.2 Requerimientos Funcionales - Pasaportes

| ID | Requerimiento | Descripción | Prioridad |
|----|---------------|-------------|-----------|
| RF-PASS-001 | Tipos de trámite | El sistema debe ofrecer: Primera vez, Renovación, Reposición por robo/extravío | Alta |
| RF-PASS-002 | Información de precios SRE | El sistema debe mostrar los precios oficiales de la SRE más el cargo por asesoría | Alta |
| RF-PASS-003 | Requisitos por tipo | El sistema debe mostrar los requisitos específicos según el tipo de trámite | Alta |
| RF-PASS-004 | Solicitud de asesoría | El usuario debe poder solicitar el servicio de asesoría para su trámite de pasaporte | Alta |
| RF-PASS-005 | Agenda de citas | El sistema debe mostrar información sobre cómo agendar cita en la SRE | Media |
| RF-PASS-006 | Checklist de documentos | El sistema debe proporcionar una lista de verificación de documentos necesarios | Alta |
| RF-PASS-007 | Seguimiento | El usuario debe poder dar seguimiento a su solicitud de asesoría | Media |
| RF-PASS-008 | Pago de servicio | El usuario debe poder pagar el servicio de asesoría en línea | Alta |

### 4.3 Requerimientos No Funcionales - Trámites

| ID | Requerimiento | Descripción | Métrica |
|----|---------------|-------------|---------|
| RNF-TRAM-001 | Seguridad de documentos | Los documentos subidos deben estar encriptados y almacenados de forma segura | Encriptación AES-256 |
| RNF-TRAM-002 | Privacidad | Los datos personales deben cumplir con regulaciones de protección de datos (LFPDPPP) | 100% compliance |
| RNF-TRAM-003 | Respaldo | Los documentos y datos deben tener respaldo automático diario | Backup diario |
| RNF-TRAM-004 | Tiempo de respuesta | Las notificaciones de cambio de estado deben enviarse en menos de 5 minutos | < 5 min |
| RNF-TRAM-005 | Disponibilidad | El módulo de trámites debe estar disponible 24/7 | 99.9% uptime |
| RNF-TRAM-006 | Auditoría | El sistema debe registrar todas las acciones sobre documentos sensibles | Log completo |

---

## MÓDULO 5: SISTEMA DE PAGOS

### 5.1 Requerimientos Funcionales

| ID | Requerimiento | Descripción | Prioridad |
|----|---------------|-------------|-----------|
| RF-PAG-001 | Carrito de compras | El sistema debe mantener un carrito de compras con los items seleccionados por el usuario | Alta |
| RF-PAG-002 | Resumen de compra | El sistema debe mostrar un resumen detallado antes del pago (items, cantidades, precios, total) | Alta |
| RF-PAG-003 | Aplicar cupones | El usuario debe poder aplicar códigos de descuento (MUNDOTRAVEL20, VERANO2025, PRIMERAVEZ) | Alta |
| RF-PAG-004 | Canjear puntos | El usuario debe poder usar sus puntos de membresía como descuento ($1 MXN por punto) | Alta |
| RF-PAG-005 | Métodos de pago | El sistema debe aceptar: tarjeta de crédito/débito, transferencia bancaria, PayPal | Alta |
| RF-PAG-006 | Procesamiento seguro | El sistema debe procesar pagos de forma segura mediante pasarela de pagos certificada | Alta |
| RF-PAG-007 | Confirmación de pago | El sistema debe mostrar confirmación inmediata y enviar comprobante por email | Alta |
| RF-PAG-008 | Facturación | El usuario debe poder solicitar factura con sus datos fiscales | Media |
| RF-PAG-009 | Pagos en parcialidades | El sistema debe ofrecer opción de pago en meses sin intereses (según tarjeta) | Media |
| RF-PAG-010 | Historial de pagos | El usuario debe poder consultar su historial de pagos y descargar comprobantes | Media |
| RF-PAG-011 | Reembolsos | El sistema debe permitir solicitar reembolsos según políticas de cancelación | Alta |
| RF-PAG-012 | Acumulación de puntos | Al completar una compra, el sistema debe acreditar puntos según el monto ($1,000 MXN = 1 punto) | Alta |

### 5.2 Requerimientos No Funcionales

| ID | Requerimiento | Descripción | Métrica |
|----|---------------|-------------|---------|
| RNF-PAG-001 | Seguridad PCI-DSS | El procesamiento de tarjetas debe cumplir con estándar PCI-DSS | Certificación PCI-DSS |
| RNF-PAG-002 | Encriptación | Todos los datos de pago deben transmitirse con encriptación SSL/TLS | TLS 1.3 |
| RNF-PAG-003 | Tiempo de procesamiento | El procesamiento de pago no debe exceder 10 segundos | < 10 seg |
| RNF-PAG-004 | Disponibilidad | El sistema de pagos debe estar disponible 99.99% del tiempo | 99.99% uptime |
| RNF-PAG-005 | Concurrencia | El sistema debe soportar múltiples transacciones simultáneas | 50 tx/segundo |
| RNF-PAG-006 | Auditoría | Todas las transacciones deben quedar registradas con timestamp y datos de auditoría | Log inmutable |
| RNF-PAG-007 | Recuperación | En caso de fallo, el sistema no debe cobrar sin confirmar la transacción | 0% cobros duplicados |

---

## MÓDULO 6: PROGRAMA DE MEMBRESÍAS

### 6.1 Requerimientos Funcionales

| ID | Requerimiento | Descripción | Prioridad |
|----|---------------|-------------|-----------|
| RF-MEM-001 | Niveles de membresía | El sistema debe manejar 3 niveles: Silver (15+ pts), Gold (50+ pts), Premium (110+ pts) | Alta |
| RF-MEM-002 | Acumulación de puntos | El sistema debe acreditar 1 punto por cada $1,000 MXN de compra | Alta |
| RF-MEM-003 | Visualización de puntos | El usuario debe poder ver su saldo de puntos y nivel de membresía actual | Alta |
| RF-MEM-004 | Beneficios por nivel | El sistema debe mostrar y aplicar beneficios según nivel (5%, 10%, 15% descuento) | Alta |
| RF-MEM-005 | Canje de puntos | El usuario debe poder canjear puntos por descuentos en compras | Alta |
| RF-MEM-006 | Historial de puntos | El usuario debe ver el historial de acumulación y canje de puntos | Media |
| RF-MEM-007 | Notificación de nivel | El sistema debe notificar al usuario cuando sube de nivel de membresía | Media |
| RF-MEM-008 | Beneficios exclusivos | Los miembros Premium deben tener acceso a ofertas y destinos exclusivos | Media |
| RF-MEM-009 | Expiración de puntos | El sistema debe manejar políticas de expiración de puntos (12 meses sin actividad) | Baja |
| RF-MEM-010 | Progreso visual | El usuario debe ver su progreso hacia el siguiente nivel de membresía | Media |

### 6.2 Requerimientos No Funcionales

| ID | Requerimiento | Descripción | Métrica |
|----|---------------|-------------|---------|
| RNF-MEM-001 | Actualización en tiempo real | Los puntos deben actualizarse inmediatamente después de cada compra | < 5 seg |
| RNF-MEM-002 | Precisión | El cálculo de puntos debe ser 100% preciso sin errores de redondeo | 100% precisión |
| RNF-MEM-003 | Consistencia | El nivel de membresía debe ser consistente en toda la plataforma | 100% consistente |
| RNF-MEM-004 | Historial inmutable | El historial de puntos no debe poder modificarse manualmente | Inmutable |

---

## MÓDULO 7: PANEL DE ADMINISTRACIÓN

### 7.1 Submódulo: Dashboard

| ID | Requerimiento | Descripción | Prioridad |
|----|---------------|-------------|-----------|
| RF-DASH-001 | Métricas en tiempo real | El dashboard debe mostrar ventas totales, reservas del mes, usuarios activos | Alta |
| RF-DASH-002 | Gráficas de rendimiento | El sistema debe mostrar gráficas de ventas vs meta, destinos más vendidos | Alta |
| RF-DASH-003 | Distribución de usuarios | El dashboard debe mostrar usuarios por nivel de membresía (pie chart) | Media |
| RF-DASH-004 | Actividad reciente | El sistema debe mostrar las últimas reservas y transacciones | Alta |
| RF-DASH-005 | Indicadores clave (KPIs) | El dashboard debe mostrar KPIs: tasa de conversión, ticket promedio, satisfacción | Media |

### 7.2 Submódulo: Gestión de Destinos (Admin)

| ID | Requerimiento | Descripción | Prioridad |
|----|---------------|-------------|-----------|
| RF-ADEST-001 | CRUD de destinos | El admin debe poder crear, leer, actualizar y eliminar destinos | Alta |
| RF-ADEST-002 | Gestión de imágenes | El admin debe poder subir y gestionar la galería de imágenes de cada destino | Alta |
| RF-ADEST-003 | Configuración de precios | El admin debe poder establecer y modificar precios base y de temporada | Alta |
| RF-ADEST-004 | Gestión de disponibilidad | El admin debe poder configurar fechas disponibles y cupos | Alta |
| RF-ADEST-005 | Búsqueda y filtros | El admin debe poder buscar destinos por nombre y filtrar por estado | Media |
| RF-ADEST-006 | Activar/Desactivar | El admin debe poder activar o desactivar destinos sin eliminarlos | Alta |

### 7.3 Submódulo: Gestión de Experiencias (Admin)

| ID | Requerimiento | Descripción | Prioridad |
|----|---------------|-------------|-----------|
| RF-AEXP-001 | CRUD de experiencias | El admin debe poder crear, leer, actualizar y eliminar experiencias | Alta |
| RF-AEXP-002 | Categorización | El admin debe poder asignar categorías a cada experiencia | Alta |
| RF-AEXP-003 | Configuración de requisitos | El admin debe poder definir requisitos físicos y restricciones | Media |
| RF-AEXP-004 | Vinculación a destinos | El admin debe poder vincular experiencias a destinos específicos | Media |
| RF-AEXP-005 | Gestión de precios | El admin debe poder establecer precios y ofertas especiales | Alta |

### 7.4 Submódulo: Gestión de Reservas

| ID | Requerimiento | Descripción | Prioridad |
|----|---------------|-------------|-----------|
| RF-ARES-001 | Listado de reservas | El admin debe ver todas las reservas con filtros por estado y fecha | Alta |
| RF-ARES-002 | Detalle de reserva | El admin debe ver el detalle completo de cada reserva | Alta |
| RF-ARES-003 | Cambio de estado | El admin debe poder cambiar el estado: Pendiente, Confirmada, Cancelada | Alta |
| RF-ARES-004 | Búsqueda | El admin debe poder buscar reservas por cliente, destino o código | Media |
| RF-ARES-005 | Exportar datos | El admin debe poder exportar listados de reservas a Excel/CSV | Baja |

### 7.5 Submódulo: Gestión de Usuarios

| ID | Requerimiento | Descripción | Prioridad |
|----|---------------|-------------|-----------|
| RF-AUSR-001 | Listado de usuarios | El admin debe ver todos los usuarios registrados con su información | Alta |
| RF-AUSR-002 | Detalle de usuario | El admin debe ver: datos personales, membresía, puntos, historial de compras | Alta |
| RF-AUSR-003 | Gestión de membresía | El admin debe poder ajustar manualmente el nivel de membresía si es necesario | Media |
| RF-AUSR-004 | Activar/Desactivar | El admin debe poder activar o desactivar cuentas de usuario | Alta |
| RF-AUSR-005 | Búsqueda | El admin debe poder buscar usuarios por nombre, email o membresía | Media |

### 7.6 Submódulo: Publicidad

| ID | Requerimiento | Descripción | Prioridad |
|----|---------------|-------------|-----------|
| RF-APUB-001 | Crear campañas | El admin debe poder crear campañas publicitarias con nombre, descripción y fechas | Alta |
| RF-APUB-002 | Gestión de banners | El admin debe poder subir y configurar banners promocionales | Alta |
| RF-APUB-003 | Programación | El admin debe poder programar inicio y fin de campañas | Media |
| RF-APUB-004 | Métricas | El admin debe ver métricas de rendimiento de cada campaña | Media |
| RF-APUB-005 | Activar/Desactivar | El admin debe poder activar o pausar campañas activas | Alta |

### 7.7 Submódulo: Gestión de Precios

| ID | Requerimiento | Descripción | Prioridad |
|----|---------------|-------------|-----------|
| RF-APRE-001 | Precios de destinos | El admin debe poder ver y modificar precios de todos los destinos | Alta |
| RF-APRE-002 | Precios de experiencias | El admin debe poder ver y modificar precios de todas las experiencias | Alta |
| RF-APRE-003 | Precios de temporada | El admin debe poder configurar incrementos/descuentos por temporada | Media |
| RF-APRE-004 | Historial de cambios | El sistema debe registrar el historial de cambios de precios | Media |
| RF-APRE-005 | Precios en lote | El admin debe poder aplicar cambios de precio a múltiples items | Baja |

### 7.8 Submódulo: Ofertas y Cupones

| ID | Requerimiento | Descripción | Prioridad |
|----|---------------|-------------|-----------|
| RF-AOFE-001 | Crear cupones | El admin debe poder crear códigos de descuento con porcentaje o monto fijo | Alta |
| RF-AOFE-002 | Vigencia | El admin debe poder establecer fecha de inicio y fin de cada cupón | Alta |
| RF-AOFE-003 | Límite de usos | El admin debe poder limitar el número de usos por cupón | Media |
| RF-AOFE-004 | Condiciones | El admin debe poder establecer condiciones (monto mínimo, productos específicos) | Media |
| RF-AOFE-005 | Estadísticas | El admin debe ver cuántas veces se ha usado cada cupón | Media |
| RF-AOFE-006 | Activar/Desactivar | El admin debe poder activar o desactivar cupones manualmente | Alta |

### 7.9 Submódulo: Gestión de Pagos

| ID | Requerimiento | Descripción | Prioridad |
|----|---------------|-------------|-----------|
| RF-APAG-001 | Historial de transacciones | El admin debe ver todas las transacciones con filtros por fecha y estado | Alta |
| RF-APAG-002 | Detalle de transacción | El admin debe ver el detalle completo de cada transacción | Alta |
| RF-APAG-003 | Ingresos totales | El admin debe ver el total de ingresos por período (día, semana, mes) | Alta |
| RF-APAG-004 | Pagos pendientes | El admin debe ver y gestionar pagos pendientes de confirmación | Alta |
| RF-APAG-005 | Reembolsos | El admin debe poder procesar reembolsos y ver historial de los mismos | Alta |
| RF-APAG-006 | Exportar reportes | El admin debe poder exportar reportes financieros | Media |

### 7.10 Submódulo: Reportes

| ID | Requerimiento | Descripción | Prioridad |
|----|---------------|-------------|-----------|
| RF-AREP-001 | Reporte de ventas | El admin debe poder generar reportes de ventas por período | Alta |
| RF-AREP-002 | Reporte de usuarios | El admin debe poder generar reportes de nuevos usuarios y actividad | Media |
| RF-AREP-003 | Destinos populares | El admin debe ver reportes de destinos y experiencias más vendidos | Media |
| RF-AREP-004 | Análisis de membresías | El admin debe ver reportes de distribución y comportamiento de membresías | Media |
| RF-AREP-005 | Exportar datos | El admin debe poder exportar reportes en PDF, Excel o CSV | Media |
| RF-AREP-006 | Reportes programados | El admin debe poder programar envío automático de reportes por email | Baja |

### 7.11 Requerimientos No Funcionales del Panel Admin

| ID | Requerimiento | Descripción | Métrica |
|----|---------------|-------------|---------|
| RNF-ADM-001 | Autenticación segura | El acceso al panel debe requerir credenciales de administrador | 2FA opcional |
| RNF-ADM-002 | Roles y permisos | El sistema debe soportar diferentes niveles de acceso administrativo | RBAC |
| RNF-ADM-003 | Auditoría | Todas las acciones del admin deben quedar registradas con timestamp | Log completo |
| RNF-ADM-004 | Sesión segura | Las sesiones de admin deben expirar después de 30 minutos de inactividad | 30 min timeout |
| RNF-ADM-005 | Responsive | El panel debe ser funcional en tablets y desktop | >= 768px |
| RNF-ADM-006 | Rendimiento | Las búsquedas y filtros deben responder en menos de 2 segundos | < 2 seg |
| RNF-ADM-007 | Backup | Los datos administrativos deben respaldarse cada 6 horas | Backup cada 6h |

---

## RESUMEN DE REQUERIMIENTOS

| Módulo | RF (Funcionales) | RNF (No Funcionales) |
|--------|------------------|----------------------|
| Asesor de IA | 10 | 6 |
| Destinos | 10 | 5 |
| Experiencias | 10 | 4 |
| Trámites (Visas/Pasaportes) | 18 | 6 |
| Sistema de Pagos | 12 | 7 |
| Membresías | 10 | 4 |
| Panel Admin (10 submódulos) | 51 | 7 |
| **TOTAL** | **121** | **39** |

---

## MATRIZ DE TRAZABILIDAD

| Módulo | Proceso de Negocio | Actores | Dependencias |
|--------|-------------------|---------|--------------|
| Asesor IA | Captación y recomendación | Cliente, Sistema IA | Destinos, Experiencias |
| Destinos | Venta de paquetes turísticos | Cliente, Admin | Pagos, Membresías |
| Experiencias | Venta de actividades | Cliente, Admin | Pagos, Membresías |
| Trámites | Servicios de documentación | Cliente, Admin, Consulados | Pagos |
| Pagos | Procesamiento de transacciones | Cliente, Pasarela de pagos | Membresías |
| Membresías | Fidelización de clientes | Cliente, Sistema | Pagos |
| Admin | Gestión operativa | Administrador | Todos los módulos |

---

*Documento generado para el proyecto Mundo Travel*
*Fecha: Marzo 2026*
*Versión: 1.0*
