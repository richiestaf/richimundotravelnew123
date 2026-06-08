# DOCUMENTACIÓN TÉCNICA - MÓDULOS ADICIONALES MUNDO TRAVEL

## Fecha de Actualización: Abril 2026
## Versión: 2.0

---

# TABLA DE CONTENIDOS

1. [Actualización de Requerimientos](#1-actualización-de-requerimientos)
2. [Modelado de Casos de Uso](#2-modelado-de-casos-de-uso)
3. [Diagrama de Clases](#3-diagrama-de-clases)
4. [Diagrama de Actividades](#4-diagrama-de-actividades)
5. [Diagrama de Secuencia](#5-diagrama-de-secuencia)
6. [Modelo Relacional de Base de Datos](#6-modelo-relacional-de-base-de-datos)

---

# 1. ACTUALIZACIÓN DE REQUERIMIENTOS

## 1.1 Módulo de Ciberseguridad e Identidad

### Requerimientos Funcionales

| ID | Requerimiento | Prioridad | Descripción |
|----|---------------|-----------|-------------|
| SEC-RF-001 | Autenticación Multifactor (MFA) | Alta | El sistema debe permitir habilitar MFA mediante código TOTP (Google Authenticator) o SMS |
| SEC-RF-002 | Login Seguro | Alta | El usuario debe autenticarse con email y contraseña, con opción de recordar dispositivo por 30 días |
| SEC-RF-003 | Hashing de Contraseñas | Alta | Todas las contraseñas deben almacenarse usando BCrypt con factor de costo mínimo de 12 |
| SEC-RF-004 | Control de Acceso RBAC | Alta | El sistema debe gestionar 3 roles: Cliente, Asesor, Admin con permisos diferenciados |
| SEC-RF-005 | Gestión de Sesiones | Media | Las sesiones deben expirar después de 24 horas de inactividad |
| SEC-RF-006 | Recuperación de Contraseña | Media | Envío de enlace de recuperación válido por 1 hora |
| SEC-RF-007 | Bloqueo por Intentos Fallidos | Alta | Bloquear cuenta después de 5 intentos fallidos por 15 minutos |
| SEC-RF-008 | Auditoría de Accesos | Media | Registrar todos los intentos de login (exitosos y fallidos) con IP y timestamp |

### Requerimientos No Funcionales

| ID | Requerimiento | Métrica | Descripción |
|----|---------------|---------|-------------|
| SEC-RNF-001 | Tiempo de Autenticación | < 2 segundos | El proceso de login completo no debe exceder 2 segundos |
| SEC-RNF-002 | Disponibilidad | 99.9% | El módulo de autenticación debe estar disponible 99.9% del tiempo |
| SEC-RNF-003 | Cifrado en Tránsito | TLS 1.3 | Todas las comunicaciones deben usar TLS 1.3 mínimo |
| SEC-RNF-004 | Compatibilidad MFA | TOTP RFC 6238 | El MFA debe ser compatible con apps estándar (Google Auth, Authy) |
| SEC-RNF-005 | Escalabilidad | 10,000 usuarios | Soportar autenticación concurrente de hasta 10,000 usuarios |

---

## 1.2 Módulo de Reservas y Gestión Migratoria

### Requerimientos Funcionales

| ID | Requerimiento | Prioridad | Descripción |
|----|---------------|-----------|-------------|
| RES-RF-001 | Búsqueda de Vuelos | Alta | Consultar disponibilidad en tiempo real mediante API de Amadeus/Skyscanner |
| RES-RF-002 | Búsqueda de Hoteles | Alta | Consultar disponibilidad mediante API de Booking/Expedia |
| RES-RF-003 | Reserva de Paquetes | Alta | Permitir reservar vuelo + hotel + experiencias en una transacción |
| RES-RF-004 | Carga de Documentos | Alta | Subir pasaportes, visas y documentos con cifrado AES-256 |
| RES-RF-005 | Validación de Archivos | Alta | Validar tipo (PDF, JPG, PNG) y tamaño máximo de 5 MB |
| RES-RF-006 | Seguimiento de Trámites | Media | Dashboard para ver estado de solicitudes de visa/pasaporte |
| RES-RF-007 | Notificaciones | Media | Alertas por email/SMS sobre cambios en reservas o trámites |
| RES-RF-008 | Cancelación de Reservas | Media | Permitir cancelar con políticas según proveedor |
| RES-RF-009 | Historial de Documentos | Baja | Mantener historial de versiones de documentos subidos |

### Requerimientos No Funcionales

| ID | Requerimiento | Métrica | Descripción |
|----|---------------|---------|-------------|
| RES-RNF-001 | Tiempo de Respuesta API | < 3 segundos | Las consultas a APIs externas deben responder en menos de 3 segundos |
| RES-RNF-002 | Cifrado de Archivos | AES-256-GCM | Todos los documentos sensibles cifrados con AES-256-GCM |
| RES-RNF-003 | Límite de Carga | 5 MB máx | Ningún archivo puede exceder 5 MB |
| RES-RNF-004 | Retención de Datos | 5 años | Documentos migratorios retenidos por 5 años según regulación |
| RES-RNF-005 | Disponibilidad APIs | Fallback | Implementar caché y fallback si APIs externas no responden |

---

## 1.3 Módulo de Inteligencia Artificial (IA)

### Requerimientos Funcionales

| ID | Requerimiento | Prioridad | Descripción |
|----|---------------|-----------|-------------|
| IA-RF-001 | Asesor Virtual | Alta | Chatbot conversacional que recibe preferencias del usuario |
| IA-RF-002 | Análisis de Presupuesto | Alta | Procesar rango de presupuesto y filtrar opciones viables |
| IA-RF-003 | Preferencias de Clima | Alta | Considerar preferencias climáticas (tropical, templado, frío) |
| IA-RF-004 | Recomendación de Destinos | Alta | Generar top 5 destinos personalizados según variables |
| IA-RF-005 | Lógica Difusa | Alta | Implementar sistema de inferencia difusa para decisiones |
| IA-RF-006 | Árbol de Decisión | Media | Modelo de clasificación para categorizar preferencias |
| IA-RF-007 | Historial de Consultas | Media | Guardar consultas previas para mejorar recomendaciones |
| IA-RF-008 | Feedback del Usuario | Baja | Permitir calificar recomendaciones para reentrenamiento |

### Requerimientos No Funcionales

| ID | Requerimiento | Métrica | Descripción |
|----|---------------|---------|-------------|
| IA-RNF-001 | Tiempo de Respuesta | < 4 segundos | El algoritmo debe retornar resultados en máximo 4 segundos |
| IA-RNF-002 | Precisión | > 85% | Las recomendaciones deben tener precisión superior al 85% |
| IA-RNF-003 | Escalabilidad | 1,000 consultas/min | Soportar hasta 1,000 consultas concurrentes por minuto |
| IA-RNF-004 | Disponibilidad | 99.5% | El servicio de IA debe estar disponible 99.5% del tiempo |
| IA-RNF-005 | Modelo Actualizable | Mensual | El modelo debe poder reentrenarse mensualmente |

---

## 1.4 Módulo de Business Intelligence (BI)

### Requerimientos Funcionales

| ID | Requerimiento | Prioridad | Descripción |
|----|---------------|-----------|-------------|
| BI-RF-001 | Dashboard en Tiempo Real | Alta | Visualización de métricas actualizadas cada 30 segundos |
| BI-RF-002 | Análisis de Demanda | Alta | Gráficos de destinos más solicitados por período |
| BI-RF-003 | Reporte de Ingresos | Alta | Visualización de ingresos por día/semana/mes/año |
| BI-RF-004 | Métricas de Soporte | Media | Tickets abiertos, tiempo de resolución, satisfacción |
| BI-RF-005 | Análisis de Membresías | Media | Distribución de usuarios por nivel de membresía |
| BI-RF-006 | Predicción de Demanda | Media | Proyecciones basadas en datos históricos |
| BI-RF-007 | Exportación de Reportes | Baja | Exportar a PDF, Excel, CSV |
| BI-RF-008 | Filtros Personalizados | Baja | Filtrar datos por fecha, destino, tipo de servicio |

### Requerimientos No Funcionales

| ID | Requerimiento | Métrica | Descripción |
|----|---------------|---------|-------------|
| BI-RNF-001 | Latencia de Dashboard | < 2 segundos | El dashboard debe cargar en menos de 2 segundos |
| BI-RNF-002 | Aislamiento de Consultas | Separación | Las consultas BI no deben afectar transacciones OLTP |
| BI-RNF-003 | Retención de Datos | 3 años | Datos históricos disponibles por 3 años mínimo |
| BI-RNF-004 | Actualización | 30 segundos | Datos actualizados cada 30 segundos máximo |
| BI-RNF-005 | Concurrencia | 50 usuarios | Soportar 50 usuarios simultáneos en dashboards |

---

## 1.5 Módulo de Soporte y Comunicación

### Requerimientos Funcionales

| ID | Requerimiento | Prioridad | Descripción |
|----|---------------|-----------|-------------|
| SUP-RF-001 | Chat en Vivo | Alta | Comunicación en tiempo real entre cliente y asesor |
| SUP-RF-002 | Sistema de Tickets | Alta | Crear, asignar y dar seguimiento a tickets de soporte |
| SUP-RF-003 | Historial de Conversaciones | Alta | Guardar todas las conversaciones para referencia |
| SUP-RF-004 | Transferencia de Chat | Media | Transferir conversación a otro asesor disponible |
| SUP-RF-005 | Respuestas Predefinidas | Media | Banco de respuestas rápidas para asesores |
| SUP-RF-006 | Notificaciones Push | Media | Alertas cuando hay mensajes nuevos |
| SUP-RF-007 | Evaluación del Servicio | Baja | Encuesta de satisfacción al cerrar ticket |
| SUP-RF-008 | Adjuntar Archivos | Baja | Enviar imágenes y documentos en el chat |

### Requerimientos No Funcionales

| ID | Requerimiento | Métrica | Descripción |
|----|---------------|---------|-------------|
| SUP-RNF-001 | Latencia de Mensajes | < 200 ms | La entrega de mensajes debe ser menor a 200 milisegundos |
| SUP-RNF-002 | Protocolo | WebSockets | Usar WebSockets para comunicación bidireccional |
| SUP-RNF-003 | Reconexión Automática | 5 segundos | Reconectar automáticamente si se pierde conexión |
| SUP-RNF-004 | Persistencia | Garantizada | Mensajes no se pierden aunque el usuario se desconecte |
| SUP-RNF-005 | Escalabilidad | 500 chats | Soportar 500 chats simultáneos activos |

---

# 2. MODELADO DE CASOS DE USO

## 2.1 Diagrama de Casos de Uso - Módulo de Ciberseguridad

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    MÓDULO DE CIBERSEGURIDAD E IDENTIDAD                 │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│    ┌─────────┐                                                         │
│    │ Cliente │                                                         │
│    └────┬────┘                                                         │
│         │                                                               │
│         ├──────────────► ○ CU-001: Iniciar Sesión                      │
│         │                      │                                        │
│         │                      └──────► <<include>> ○ Validar MFA      │
│         │                                                               │
│         ├──────────────► ○ CU-002: Registrarse                         │
│         │                      │                                        │
│         │                      └──────► <<include>> ○ Hash Password    │
│         │                                                               │
│         ├──────────────► ○ CU-003: Recuperar Contraseña                │
│         │                                                               │
│         └──────────────► ○ CU-004: Configurar MFA                      │
│                                                                         │
│    ┌─────────┐                                                         │
│    │ Asesor  │                                                         │
│    └────┬────┘                                                         │
│         │                                                               │
│         ├──────────────► ○ CU-001: Iniciar Sesión                      │
│         │                                                               │
│         └──────────────► ○ CU-005: Acceder Docs Clientes               │
│                                │                                        │
│                                └──────► <<include>> ○ Verificar RBAC   │
│                                                                         │
│    ┌─────────┐                                                         │
│    │  Admin  │                                                         │
│    └────┬────┘                                                         │
│         │                                                               │
│         ├──────────────► ○ CU-001: Iniciar Sesión                      │
│         │                                                               │
│         ├──────────────► ○ CU-006: Gestionar Roles                     │
│         │                                                               │
│         ├──────────────► ○ CU-007: Ver Auditoría de Accesos            │
│         │                                                               │
│         └──────────────► ○ CU-008: Desbloquear Usuarios                │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

## 2.2 Diagrama de Casos de Uso - Módulo de Reservas

```
┌─────────────────────────────────────────────────────────────────────────┐
│                 MÓDULO DE RESERVAS Y GESTIÓN MIGRATORIA                 │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│    ┌─────────┐                                                         │
│    │ Cliente │                                                         │
│    └────┬────┘                                                         │
│         │                                                               │
│         ├──────────────► ○ CU-101: Buscar Vuelos                       │
│         │                      │                                        │
│         │                      └──────► <<include>> ○ Consultar API    │
│         │                                                               │
│         ├──────────────► ○ CU-102: Buscar Hoteles                      │
│         │                      │                                        │
│         │                      └──────► <<include>> ○ Consultar API    │
│         │                                                               │
│         ├──────────────► ○ CU-103: Reservar Paquete                    │
│         │                      │                                        │
│         │                      └──────► <<include>> ○ Procesar Pago    │
│         │                                                               │
│         ├──────────────► ○ CU-104: Subir Documentos                    │
│         │                      │                                        │
│         │                      ├──────► <<include>> ○ Validar Archivo  │
│         │                      │                                        │
│         │                      └──────► <<include>> ○ Cifrar AES-256   │
│         │                                                               │
│         ├──────────────► ○ CU-105: Ver Estado de Trámites              │
│         │                                                               │
│         └──────────────► ○ CU-106: Cancelar Reserva                    │
│                                                                         │
│    ┌─────────┐                                                         │
│    │ Asesor  │                                                         │
│    └────┬────┘                                                         │
│         │                                                               │
│         ├──────────────► ○ CU-107: Gestionar Reservas                  │
│         │                                                               │
│         ├──────────────► ○ CU-108: Actualizar Estado Trámite           │
│         │                                                               │
│         └──────────────► ○ CU-109: Ver Documentos Cliente              │
│                                                                         │
│                         ┌────────────────┐                              │
│                         │  API Externa   │                              │
│                         │ (Amadeus/Book) │                              │
│                         └───────┬────────┘                              │
│                                 │                                       │
│                                 └──────► ○ Proveer Disponibilidad      │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

## 2.3 Diagrama de Casos de Uso - Módulo de IA

```
┌─────────────────────────────────────────────────────────────────────────┐
│                   MÓDULO DE INTELIGENCIA ARTIFICIAL                     │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│    ┌─────────┐                                                         │
│    │ Cliente │                                                         │
│    └────┬────┘                                                         │
│         │                                                               │
│         ├──────────────► ○ CU-201: Iniciar Chat con Asesor IA          │
│         │                                                               │
│         ├──────────────► ○ CU-202: Ingresar Preferencias               │
│         │                      │                                        │
│         │                      ├──────► Presupuesto                     │
│         │                      ├──────► Clima preferido                 │
│         │                      ├──────► Tipo de viaje                   │
│         │                      └──────► Fechas tentativas               │
│         │                                                               │
│         ├──────────────► ○ CU-203: Recibir Recomendaciones             │
│         │                      │                                        │
│         │                      └──────► <<include>> ○ Lógica Difusa    │
│         │                                                               │
│         ├──────────────► ○ CU-204: Calificar Recomendación             │
│         │                                                               │
│         └──────────────► ○ CU-205: Ver Historial de Consultas          │
│                                                                         │
│    ┌─────────┐                                                         │
│    │  Admin  │                                                         │
│    └────┬────┘                                                         │
│         │                                                               │
│         ├──────────────► ○ CU-206: Ver Métricas de IA                  │
│         │                                                               │
│         ├──────────────► ○ CU-207: Ajustar Parámetros Modelo           │
│         │                                                               │
│         └──────────────► ○ CU-208: Reentrenar Modelo                   │
│                                                                         │
│                         ┌────────────────┐                              │
│                         │   Motor IA     │                              │
│                         │ (Fuzzy Logic)  │                              │
│                         └───────┬────────┘                              │
│                                 │                                       │
│                                 └──────► ○ Procesar Inferencia         │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

## 2.4 Diagrama de Casos de Uso - Módulo BI

```
┌─────────────────────────────────────────────────────────────────────────┐
│                  MÓDULO DE BUSINESS INTELLIGENCE                        │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│    ┌─────────┐                                                         │
│    │  Admin  │                                                         │
│    └────┬────┘                                                         │
│         │                                                               │
│         ├──────────────► ○ CU-301: Ver Dashboard Principal             │
│         │                      │                                        │
│         │                      └──────► <<include>> ○ Actualizar Data  │
│         │                                                               │
│         ├──────────────► ○ CU-302: Analizar Demanda Destinos           │
│         │                                                               │
│         ├──────────────► ○ CU-303: Ver Reporte de Ingresos             │
│         │                                                               │
│         ├──────────────► ○ CU-304: Analizar Tickets Soporte            │
│         │                                                               │
│         ├──────────────► ○ CU-305: Ver Métricas Membresías             │
│         │                                                               │
│         ├──────────────► ○ CU-306: Generar Predicciones                │
│         │                                                               │
│         ├──────────────► ○ CU-307: Exportar Reportes                   │
│         │                      │                                        │
│         │                      ├──────► <<extend>> PDF                  │
│         │                      ├──────► <<extend>> Excel                │
│         │                      └──────► <<extend>> CSV                  │
│         │                                                               │
│         └──────────────► ○ CU-308: Configurar Alertas                  │
│                                                                         │
│    ┌─────────┐                                                         │
│    │ Asesor  │                                                         │
│    └────┬────┘                                                         │
│         │                                                               │
│         └──────────────► ○ CU-309: Ver Métricas Propias                │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

## 2.5 Diagrama de Casos de Uso - Módulo Soporte

```
┌─────────────────────────────────────────────────────────────────────────┐
│                   MÓDULO DE SOPORTE Y COMUNICACIÓN                      │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│    ┌─────────┐                                                         │
│    │ Cliente │                                                         │
│    └────┬────┘                                                         │
│         │                                                               │
│         ├──────────────► ○ CU-401: Iniciar Chat en Vivo                │
│         │                      │                                        │
│         │                      └──────► <<include>> ○ Conectar WS      │
│         │                                                               │
│         ├──────────────► ○ CU-402: Crear Ticket de Soporte             │
│         │                                                               │
│         ├──────────────► ○ CU-403: Ver Estado de Tickets               │
│         │                                                               │
│         ├──────────────► ○ CU-404: Adjuntar Archivos                   │
│         │                                                               │
│         └──────────────► ○ CU-405: Evaluar Servicio                    │
│                                                                         │
│    ┌─────────┐                                                         │
│    │ Asesor  │                                                         │
│    └────┬────┘                                                         │
│         │                                                               │
│         ├──────────────► ○ CU-406: Atender Chat                        │
│         │                                                               │
│         ├──────────────► ○ CU-407: Gestionar Tickets                   │
│         │                                                               │
│         ├──────────────► ○ CU-408: Transferir Conversación             │
│         │                                                               │
│         └──────────────► ○ CU-409: Usar Respuestas Rápidas             │
│                                                                         │
│    ┌─────────┐                                                         │
│    │  Admin  │                                                         │
│    └────┬────┘                                                         │
│         │                                                               │
│         ├──────────────► ○ CU-410: Gestionar Respuestas Predefinidas   │
│         │                                                               │
│         └──────────────► ○ CU-411: Ver Métricas de Soporte             │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

---

# 3. DIAGRAMA DE CLASES

## 3.1 Módulo de Ciberseguridad e Identidad

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                           DIAGRAMA DE CLASES - SEGURIDAD                        │
└─────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────┐       ┌─────────────────────────┐
│        Usuario          │       │          Rol            │
├─────────────────────────┤       ├─────────────────────────┤
│ - id: UUID              │       │ - id: UUID              │
│ - email: String         │       │ - nombre: String        │
│ - password_hash: String │       │ - descripcion: String   │
│ - nombre: String        │       │ - permisos: Permiso[]   │
│ - telefono: String      │       │ - created_at: DateTime  │
│ - mfa_enabled: Boolean  │       └───────────┬─────────────┘
│ - mfa_secret: String    │                   │
│ - intentos_fallidos: Int│                   │ 1..*
│ - bloqueado_hasta: Date │       ┌───────────┴─────────────┐
│ - ultimo_login: DateTime│       │        Permiso          │
│ - created_at: DateTime  │       ├─────────────────────────┤
├─────────────────────────┤       │ - id: UUID              │
│ + login(email, pass)    │       │ - recurso: String       │
│ + verificarMFA(codigo)  │       │ - accion: String        │
│ + hashPassword(pass)    │  *    │ - condiciones: JSON     │
│ + incrementarIntentos() │◄──────┤                         │
│ + bloquearCuenta()      │       └─────────────────────────┘
│ + desbloquear()         │
└───────────┬─────────────┘
            │
            │ 1
            ▼
┌─────────────────────────┐       ┌─────────────────────────┐
│        Sesion           │       │     AuditoriaAcceso     │
├─────────────────────────┤       ├─────────────────────────┤
│ - id: UUID              │       │ - id: UUID              │
│ - usuario_id: UUID      │       │ - usuario_id: UUID      │
│ - token: String         │       │ - accion: String        │
│ - ip_address: String    │       │ - ip_address: String    │
│ - user_agent: String    │       │ - user_agent: String    │
│ - dispositivo: String   │       │ - exitoso: Boolean      │
│ - recordar: Boolean     │       │ - detalles: JSON        │
│ - expira_en: DateTime   │       │ - timestamp: DateTime   │
│ - created_at: DateTime  │       └─────────────────────────┘
├─────────────────────────┤
│ + validar(): Boolean    │
│ + revocar(): void       │
│ + extender(): void      │
└─────────────────────────┘

┌─────────────────────────┐
│    RecuperacionPass     │
├─────────────────────────┤
│ - id: UUID              │
│ - usuario_id: UUID      │
│ - token: String         │
│ - usado: Boolean        │
│ - expira_en: DateTime   │
│ - created_at: DateTime  │
├─────────────────────────┤
│ + validarToken(): Bool  │
│ + marcarUsado(): void   │
└─────────────────────────┘
```

## 3.2 Módulo de Reservas y Gestión Migratoria

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                         DIAGRAMA DE CLASES - RESERVAS                           │
└─────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────┐       ┌─────────────────────────┐
│        Reserva          │       │         Vuelo           │
├─────────────────────────┤       ├─────────────────────────┤
│ - id: UUID              │       │ - id: UUID              │
│ - usuario_id: UUID      │       │ - aerolinea: String     │
│ - tipo: TipoReserva     │       │ - numero_vuelo: String  │
│ - estado: EstadoReserva │       │ - origen: String        │
│ - fecha_reserva: Date   │  1..* │ - destino: String       │
│ - fecha_viaje: Date     │◄──────┤ - fecha_salida: DateTime│
│ - total: Decimal        │       │ - fecha_llegada: DateTime
│ - moneda: String        │       │ - precio: Decimal       │
│ - notas: String         │       │ - clase: ClaseVuelo     │
│ - created_at: DateTime  │       │ - asientos_disp: Int    │
├─────────────────────────┤       ├─────────────────────────┤
│ + calcularTotal()       │       │ + buscarDisponibilidad()│
│ + confirmar()           │       │ + reservar()            │
│ + cancelar()            │       │ + cancelar()            │
└───────────┬─────────────┘       └─────────────────────────┘
            │
            │ 1..*                 ┌─────────────────────────┐
            ▼                     │         Hotel           │
┌─────────────────────────┐       ├─────────────────────────┤
│      ItemReserva        │       │ - id: UUID              │
├─────────────────────────┤       │ - nombre: String        │
│ - id: UUID              │       │ - direccion: String     │
│ - reserva_id: UUID      │       │ - ciudad: String        │
│ - tipo: TipoItem        │       │ - pais: String          │
│ - referencia_id: UUID   │       │ - estrellas: Int        │
│ - cantidad: Int         │  1..* │ - precio_noche: Decimal │
│ - precio_unitario: Dec  │◄──────┤ - amenidades: String[]  │
│ - subtotal: Decimal     │       │ - habitaciones_disp: Int│
└─────────────────────────┘       ├─────────────────────────┤
                                  │ + buscarDisponibilidad()│
                                  │ + reservar()            │
                                  └─────────────────────────┘

┌─────────────────────────┐       ┌─────────────────────────┐
│    DocumentoMigratorio  │       │     TramiteMigratorio   │
├─────────────────────────┤       ├─────────────────────────┤
│ - id: UUID              │       │ - id: UUID              │
│ - usuario_id: UUID      │       │ - usuario_id: UUID      │
│ - tipo: TipoDocumento   │       │ - tipo: TipoTramite     │
│ - nombre_archivo: String│  *    │ - estado: EstadoTramite │
│ - ruta_cifrada: String  │◄──────┤ - pais_destino: String  │
│ - mime_type: String     │       │ - fecha_solicitud: Date │
│ - tamaño_bytes: Int     │       │ - fecha_cita: DateTime  │
│ - hash_sha256: String   │       │ - costo: Decimal        │
│ - clave_aes: String     │       │ - notas: String         │
│ - iv: String            │       │ - created_at: DateTime  │
│ - created_at: DateTime  │       ├─────────────────────────┤
├─────────────────────────┤       │ + actualizarEstado()    │
│ + cifrar(archivo)       │       │ + asignarCita()         │
│ + descifrar(clave)      │       │ + completar()           │
│ + validarTamaño()       │       └─────────────────────────┘
│ + validarTipo()         │
└─────────────────────────┘

<<enumeration>>               <<enumeration>>
┌─────────────────┐           ┌─────────────────┐
│  TipoDocumento  │           │  EstadoTramite  │
├─────────────────┤           ├─────────────────┤
│ PASAPORTE       │           │ PENDIENTE       │
│ VISA            │           │ EN_PROCESO      │
│ IDENTIFICACION  │           │ CITA_PROGRAMADA │
│ COMPROBANTE     │           │ COMPLETADO      │
│ OTRO            │           │ RECHAZADO       │
└─────────────────┘           └─────────────────┘
```

## 3.3 Módulo de Inteligencia Artificial

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                            DIAGRAMA DE CLASES - IA                              │
└─────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────┐       ┌─────────────────────────┐
│      ConsultaIA         │       │    PreferenciaUsuario   │
├─────────────────────────┤       ├─────────────────────────┤
│ - id: UUID              │       │ - id: UUID              │
│ - usuario_id: UUID      │  1    │ - consulta_id: UUID     │
│ - sesion_id: UUID       │◄──────┤ - presupuesto_min: Dec  │
│ - estado: EstadoConsulta│       │ - presupuesto_max: Dec  │
│ - timestamp: DateTime   │       │ - clima: TipoClima[]    │
│ - tiempo_respuesta_ms:Int       │ - tipo_viaje: TipoViaje │
├─────────────────────────┤       │ - duracion_dias: Int    │
│ + iniciar()             │       │ - fecha_inicio: Date    │
│ + procesarEntrada()     │       │ - fecha_fin: Date       │
│ + generarRespuesta()    │       │ - viajeros: Int         │
│ + cerrar()              │       │ - intereses: String[]   │
└───────────┬─────────────┘       └─────────────────────────┘
            │
            │ 1..*
            ▼
┌─────────────────────────┐       ┌─────────────────────────┐
│     Recomendacion       │       │      MotorFuzzy         │
├─────────────────────────┤       ├─────────────────────────┤
│ - id: UUID              │       │ - reglas: ReglaFuzzy[]  │
│ - consulta_id: UUID     │       │ - variables: Variable[] │
│ - destino_id: UUID      │       │ - conjuntos: Conjunto[] │
│ - score: Float          │       ├─────────────────────────┤
│ - ranking: Int          │       │ + fuzzificar(entrada)   │
│ - razones: String[]     │◄──────┤ + aplicarReglas()       │
│ - precio_estimado: Dec  │       │ + defuzzificar()        │
│ - calificacion_user: Int│       │ + inferir(prefs): Rec[] │
└─────────────────────────┘       └───────────┬─────────────┘
                                              │
                                              │ usa
                                              ▼
┌─────────────────────────┐       ┌─────────────────────────┐
│       ReglaFuzzy        │       │    ConjuntoDifuso       │
├─────────────────────────┤       ├─────────────────────────┤
│ - id: UUID              │       │ - id: UUID              │
│ - nombre: String        │       │ - nombre: String        │
│ - antecedente: String   │       │ - variable: String      │
│ - consecuente: String   │       │ - tipo: TipoConjunto    │
│ - peso: Float           │       │ - parametros: Float[]   │
│ - activa: Boolean       │       ├─────────────────────────┤
├─────────────────────────┤       │ + pertenencia(x): Float │
│ + evaluar(entrada): Float       │ + graficar(): void      │
└─────────────────────────┘       └─────────────────────────┘

┌─────────────────────────┐
│    ArbolDecision        │
├─────────────────────────┤
│ - id: UUID              │
│ - raiz: NodoDecision    │
│ - precision: Float      │
│ - ultima_actualizacion  │
├─────────────────────────┤
│ + predecir(entrada)     │
│ + entrenar(datos)       │
│ + podar()               │
│ + exportar()            │
└─────────────────────────┘

<<enumeration>>               <<enumeration>>
┌─────────────────┐           ┌─────────────────┐
│   TipoClima     │           │   TipoViaje     │
├─────────────────┤           ├─────────────────┤
│ TROPICAL        │           │ AVENTURA        │
│ TEMPLADO        │           │ RELAX           │
│ FRIO            │           │ CULTURAL        │
│ DESERTICO       │           │ ROMANTICO       │
│ MONTAÑA         │           │ FAMILIAR        │
└─────────────────┘           │ NEGOCIOS        │
                              └─────────────────┘
```

## 3.4 Módulo de Business Intelligence

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                            DIAGRAMA DE CLASES - BI                              │
└─────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────┐       ┌─────────────────────────┐
│       Dashboard         │       │        Metrica          │
├─────────────────────────┤       ├─────────────────────────┤
│ - id: UUID              │       │ - id: UUID              │
│ - nombre: String        │       │ - nombre: String        │
│ - descripcion: String   │  1..* │ - tipo: TipoMetrica     │
│ - widgets: Widget[]     │◄──────┤ - valor_actual: Decimal │
│ - filtros: Filtro[]     │       │ - valor_anterior: Dec   │
│ - refresh_rate: Int     │       │ - variacion_pct: Float  │
│ - created_at: DateTime  │       │ - periodo: Periodo      │
├─────────────────────────┤       │ - ultima_actualizacion  │
│ + cargar()              │       ├─────────────────────────┤
│ + actualizar()          │       │ + calcular()            │
│ + exportar(formato)     │       │ + comparar(periodo)     │
└─────────────────────────┘       └─────────────────────────┘

┌─────────────────────────┐       ┌─────────────────────────┐
│        Widget           │       │      ReporteDemanda     │
├─────────────────────────┤       ├─────────────────────────┤
│ - id: UUID              │       │ - id: UUID              │
│ - dashboard_id: UUID    │       │ - destino_id: UUID      │
│ - tipo: TipoWidget      │       │ - periodo: Periodo      │
│ - titulo: String        │       │ - total_reservas: Int   │
│ - consulta_sql: String  │       │ - ingresos: Decimal     │
│ - configuracion: JSON   │       │ - ocupacion_pct: Float  │
│ - posicion_x: Int       │       │ - tendencia: Tendencia  │
│ - posicion_y: Int       │       │ - proyeccion: Decimal   │
│ - ancho: Int            │       ├─────────────────────────┤
│ - alto: Int             │       │ + analizar()            │
├─────────────────────────┤       │ + predecir(meses)       │
│ + renderizar()          │       └─────────────────────────┘
│ + actualizarDatos()     │
└─────────────────────────┘

┌─────────────────────────┐       ┌─────────────────────────┐
│     ReporteIngresos     │       │    ReporteSoporte       │
├─────────────────────────┤       ├─────────────────────────┤
│ - id: UUID              │       │ - id: UUID              │
│ - periodo: Periodo      │       │ - periodo: Periodo      │
│ - ingresos_totales: Dec │       │ - tickets_abiertos: Int │
│ - por_categoria: Map    │       │ - tickets_cerrados: Int │
│ - por_destino: Map      │       │ - tiempo_promedio: Int  │
│ - por_servicio: Map     │       │ - satisfaccion_prom: Fl │
│ - comparativo: Map      │       │ - por_categoria: Map    │
├─────────────────────────┤       ├─────────────────────────┤
│ + generar()             │       │ + generar()             │
│ + comparar(periodo)     │       │ + identificarProblemas()│
│ + exportar(formato)     │       │ + exportar(formato)     │
└─────────────────────────┘       └─────────────────────────┘

┌─────────────────────────┐
│         Alerta          │
├─────────────────────────┤
│ - id: UUID              │
│ - metrica_id: UUID      │
│ - condicion: String     │
│ - umbral: Decimal       │
│ - destinatarios: String[]
│ - activa: Boolean       │
│ - ultima_ejecucion: Date│
├─────────────────────────┤
│ + evaluar(): Boolean    │
│ + notificar()           │
└─────────────────────────┘

<<enumeration>>               <<enumeration>>
┌─────────────────┐           ┌─────────────────┐
│   TipoWidget    │           │    Periodo      │
├─────────────────┤           ├─────────────────┤
│ LINEA           │           │ DIA             │
│ BARRA           │           │ SEMANA          │
│ PASTEL          │           │ MES             │
│ AREA            │           │ TRIMESTRE       │
│ KPI             │           │ AÑO             │
│ TABLA           │           │ CUSTOM          │
│ MAPA            │           └─────────────────┘
└─────────────────┘
```

## 3.5 Módulo de Soporte y Comunicación

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                          DIAGRAMA DE CLASES - SOPORTE                           │
└─────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────┐       ┌─────────────────────────┐
│     Conversacion        │       │        Mensaje          │
├─────────────────────────┤       ├─────────────────────────┤
│ - id: UUID              │       │ - id: UUID              │
│ - cliente_id: UUID      │       │ - conversacion_id: UUID │
│ - asesor_id: UUID       │  1..* │ - emisor_id: UUID       │
│ - estado: EstadoChat    │◄──────┤ - contenido: String     │
│ - canal: Canal          │       │ - tipo: TipoMensaje     │
│ - iniciada_en: DateTime │       │ - leido: Boolean        │
│ - cerrada_en: DateTime  │       │ - entregado: Boolean    │
│ - calificacion: Int     │       │ - timestamp: DateTime   │
├─────────────────────────┤       ├─────────────────────────┤
│ + iniciar()             │       │ + enviar()              │
│ + asignarAsesor(id)     │       │ + marcarLeido()         │
│ + transferir(asesor_id) │       │ + adjuntarArchivo()     │
│ + cerrar()              │       └─────────────────────────┘
│ + calificar(valor)      │
└───────────┬─────────────┘
            │
            │ extends
            ▼
┌─────────────────────────┐       ┌─────────────────────────┐
│        Ticket           │       │    ArchivoAdjunto       │
├─────────────────────────┤       ├─────────────────────────┤
│ - id: UUID              │       │ - id: UUID              │
│ - numero: String        │       │ - mensaje_id: UUID      │
│ - asunto: String        │       │ - nombre: String        │
│ - descripcion: String   │       │ - ruta: String          │
│ - prioridad: Prioridad  │  *    │ - mime_type: String     │
│ - categoria: Categoria  │◄──────┤ - tamaño_bytes: Int     │
│ - estado: EstadoTicket  │       │ - created_at: DateTime  │
│ - asignado_a: UUID      │       └─────────────────────────┘
│ - tiempo_resolucion: Int│
│ - sla_deadline: DateTime│
├─────────────────────────┤
│ + asignar(asesor_id)    │
│ + cambiarPrioridad()    │
│ + resolver()            │
│ + reabrir()             │
└─────────────────────────┘

┌─────────────────────────┐       ┌─────────────────────────┐
│   RespuestaPredefinida  │       │     WebSocketManager    │
├─────────────────────────┤       ├─────────────────────────┤
│ - id: UUID              │       │ - conexiones: Map       │
│ - titulo: String        │       │ - heartbeat_interval: Int
│ - contenido: String     │       ├─────────────────────────┤
│ - categoria: String     │       │ + conectar(userId)      │
│ - atajos: String[]      │       │ + desconectar(userId)   │
│ - activa: Boolean       │       │ + enviarMensaje(msg)    │
│ - veces_usada: Int      │       │ + broadcast(room, msg)  │
├─────────────────────────┤       │ + reconectar()          │
│ + buscar(texto)         │       │ + verificarLatencia()   │
│ + incrementarUso()      │       └─────────────────────────┘
└─────────────────────────┘

┌─────────────────────────┐
│    NotificacionPush     │
├─────────────────────────┤
│ - id: UUID              │
│ - usuario_id: UUID      │
│ - titulo: String        │
│ - cuerpo: String        │
│ - data: JSON            │
│ - leida: Boolean        │
│ - enviada_en: DateTime  │
├─────────────────────────┤
│ + enviar()              │
│ + marcarLeida()         │
└─────────────────────────┘

<<enumeration>>               <<enumeration>>
┌─────────────────┐           ┌─────────────────┐
│   EstadoChat    │           │   Prioridad     │
├─────────────────┤           ├─────────────────┤
│ ESPERANDO       │           │ BAJA            │
│ ACTIVO          │           │ MEDIA           │
│ EN_ESPERA       │           │ ALTA            │
│ TRANSFERIDO     │           │ URGENTE         │
│ CERRADO         │           └─────────────────┘
└─────────────────┘
```

---

# 4. DIAGRAMA DE ACTIVIDADES

## 4.1 Proceso de Autenticación con MFA

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│              DIAGRAMA DE ACTIVIDADES - AUTENTICACIÓN MFA                        │
└─────────────────────────────────────────────────────────────────────────────────┘

                              ●
                              │
                              ▼
                    ┌─────────────────┐
                    │ Usuario accede  │
                    │   a login       │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │ Ingresa email   │
                    │  y contraseña   │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │ Validar formato │
                    │   de campos     │
                    └────────┬────────┘
                             │
                             ▼
                      ◇ ¿Válido?
                     ╱           ╲
                   No             Sí
                   ╱               ╲
                  ▼                 ▼
        ┌─────────────────┐  ┌─────────────────┐
        │ Mostrar error   │  │ Buscar usuario  │
        │ de validación   │  │   en BD         │
        └────────┬────────┘  └────────┬────────┘
                 │                    │
                 │                    ▼
                 │              ◇ ¿Existe?
                 │             ╱           ╲
                 │           No             Sí
                 │           ╱               ╲
                 │          ▼                 ▼
                 │  ┌─────────────────┐  ┌─────────────────┐
                 │  │ Error: usuario  │  │ ¿Cuenta         │
                 │  │   no existe     │  │  bloqueada?     │
                 │  └────────┬────────┘  └────────┬────────┘
                 │           │                    │
                 │           │              ◇ ¿Bloqueada?
                 │           │             ╱           ╲
                 │           │           Sí             No
                 │           │           ╱               ╲
                 │           │          ▼                 ▼
                 │           │  ┌─────────────────┐  ┌─────────────────┐
                 │           │  │ Error: cuenta   │  │ Verificar pass  │
                 │           │  │   bloqueada     │  │  con BCrypt     │
                 │           │  └────────┬────────┘  └────────┬────────┘
                 │           │           │                    │
                 │           │           │              ◇ ¿Correcta?
                 │           │           │             ╱           ╲
                 │           │           │           No             Sí
                 │           │           │           ╱               ╲
                 │           │           │          ▼                 ▼
                 │           │           │  ┌─────────────────┐  ┌─────────────────┐
                 │           │           │  │ Incrementar     │  │ ¿MFA            │
                 │           │           │  │ intentos        │  │  habilitado?    │
                 │           │           │  └────────┬────────┘  └────────┬────────┘
                 │           │           │           │                    │
                 │           │           │     ◇ ¿5 intentos?       ◇ ¿MFA?
                 │           │           │    ╱           ╲        ╱      ╲
                 │           │           │  Sí             No    Sí        No
                 │           │           │  ╱               ╲    ╱          ╲
                 │           │           │ ▼                 ▼  ▼            ▼
                 │           │           │┌───────────┐ ┌──────────┐  ┌─────────────┐
                 │           │           ││ Bloquear  │ │ Mostrar  │  │ Crear sesión│
                 │           │           ││ cuenta    │ │ error    │  │ y token JWT │
                 │           │           │└─────┬─────┘ └────┬─────┘  └──────┬──────┘
                 │           │           │      │            │               │
                 │           │           │      ▼            │               ▼
                 │           │           │┌───────────┐      │        ┌─────────────┐
                 │           │           ││ Notificar │      │        │ Redirigir a │
                 │           │           ││ al usuario│      │        │  dashboard  │
                 │           │           │└─────┬─────┘      │        └──────┬──────┘
                 │           │           │      │            │               │
                 │           │           │      ▼            │               ▼
                 │           │           │      ●            │               ●
                 │           │           │                   │
                 │           │           │      ┌────────────┘
                 │           │           │      │
                 │           │           │      ▼
                 │           │           │ ┌─────────────────┐
                 │           │           │ │ Solicitar código│
                 │           │           │ │     TOTP        │
                 │           │           │ └────────┬────────┘
                 │           │           │          │
                 │           │           │          ▼
                 │           │           │ ┌─────────────────┐
                 │           │           │ │ Usuario ingresa │
                 │           │           │ │   código 6 dig  │
                 │           │           │ └────────┬────────┘
                 │           │           │          │
                 │           │           │          ▼
                 │           │           │    ◇ ¿Válido?
                 │           │           │   ╱           ╲
                 │           │           │ No             Sí
                 │           │           │ ╱               ╲
                 │           │           │▼                 ▼
                 │           │           │┌──────────┐ ┌─────────────┐
                 │           │           ││ Error    │ │ Crear sesión│
                 │           │           ││ código   │ │ y token JWT │
                 │           │           │└────┬─────┘ └──────┬──────┘
                 │           │           │     │              │
                 └───────────┴───────────┴─────┴──────────────┘
                                        │
                                        ▼
                              ┌─────────────────┐
                              │ Registrar en    │
                              │   auditoría     │
                              └────────┬────────┘
                                       │
                                       ▼
                                       ●
```

## 4.2 Proceso de Recomendación IA

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                  DIAGRAMA DE ACTIVIDADES - ASESOR IA                            │
└─────────────────────────────────────────────────────────────────────────────────┘

                              ●
                              │
                              ▼
                    ┌─────────────────┐
                    │ Usuario inicia  │
                    │ chat con IA     │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │ IA da bienvenida│
                    │ y solicita info │
                    └────────┬────────┘
                             │
            ┌────────────────┼────────────────┐
            │                │                │
            ▼                ▼                ▼
   ┌─────────────┐  ┌─────────────┐  ┌─────────────┐
   │ Ingresar    │  │ Seleccionar │  │ Indicar     │
   │ presupuesto │  │ tipo clima  │  │ tipo viaje  │
   │ min-max     │  │ preferido   │  │ preferido   │
   └──────┬──────┘  └──────┬──────┘  └──────┬──────┘
          │                │                │
          └────────────────┼────────────────┘
                           │
                           ▼
                  ┌─────────────────┐
                  │ Recopilar datos │
                  │  adicionales    │
                  │ (fechas, viaj.) │
                  └────────┬────────┘
                           │
                           ▼
                  ┌─────────────────┐
                  │   FUZZIFICAR    │
                  │ variables de    │
                  │    entrada      │
                  └────────┬────────┘
                           │
                           ▼
            ┌──────────────────────────────┐
            │        │          │          │
            ▼        ▼          ▼          ▼
      ┌──────────┐┌──────────┐┌──────────┐┌──────────┐
      │ Conjunto ││ Conjunto ││ Conjunto ││ Conjunto │
      │ "Barato" ││"Templado"││"Aventura"││ "Corto"  │
      │ μ=0.8    ││ μ=0.6    ││ μ=0.9    ││ μ=0.7    │
      └────┬─────┘└────┬─────┘└────┬─────┘└────┬─────┘
           │           │           │           │
           └───────────┴───────────┴───────────┘
                           │
                           ▼
                  ┌─────────────────┐
                  │  APLICAR REGLAS │
                  │     DIFUSAS     │
                  └────────┬────────┘
                           │
            ┌──────────────┼──────────────┐
            │              │              │
            ▼              ▼              ▼
    ┌─────────────┐┌─────────────┐┌─────────────┐
    │ SI pres=bajo││SI clima=temp││SI tipo=avent│
    │ Y dur=corta ││Y pres=medio ││ Y clima=any │
    │ ENTONCES    ││ ENTONCES    ││ ENTONCES    │
    │ Cancún=0.9  ││ Europa=0.8  ││ NZ=0.85     │
    └──────┬──────┘└──────┬──────┘└──────┬──────┘
           │              │              │
           └──────────────┼──────────────┘
                          │
                          ▼
                  ┌─────────────────┐
                  │  DEFUZZIFICAR   │
                  │  (centroide)    │
                  └────────┬────────┘
                           │
                           ▼
                  ┌─────────────────┐
                  │ Ordenar destinos│
                  │   por score     │
                  └────────┬────────┘
                           │
                           ▼
                    ◇ ¿< 4 segundos?
                   ╱              ╲
                 Sí                No
                 ╱                  ╲
                ▼                    ▼
       ┌─────────────┐      ┌─────────────┐
       │ Presentar   │      │ Devolver    │
       │ Top 5       │      │ resultados  │
       │ destinos    │      │ parciales   │
       └──────┬──────┘      └──────┬──────┘
              │                    │
              └─────────┬──────────┘
                        │
                        ▼
               ┌─────────────────┐
               │ Mostrar detalles│
               │ de cada destino │
               │ con razones     │
               └────────┬────────┘
                        │
                        ▼
                  ◇ ¿Usuario satisfecho?
                 ╱                    ╲
               Sí                      No
               ╱                        ╲
              ▼                          ▼
     ┌─────────────┐            ┌─────────────┐
     │ Ofrecer     │            │ Refinar     │
     │ reservar    │            │ preferencias│
     └──────┬──────┘            └──────┬──────┘
            │                          │
            │                          │ (loop)
            │                    ┌─────┘
            │                    │
            ▼                    │
     ┌─────────────┐             │
     │ Guardar     │◄────────────┘
     │ consulta    │
     │ en historial│
     └──────┬──────┘
            │
            ▼
            ●
```

## 4.3 Proceso de Carga de Documentos con Cifrado

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│              DIAGRAMA DE ACTIVIDADES - CARGA DE DOCUMENTOS                      │
└─────────────────────────────────────────────────────────────────────────────────┘

                              ●
                              │
                              ▼
                    ┌─────────────────┐
                    │ Usuario accede  │
                    │ a cargar docs   │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │ Selecciona tipo │
                    │ de documento    │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │ Selecciona      │
                    │ archivo local   │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │ Validar tipo    │
                    │ MIME del archivo│
                    └────────┬────────┘
                             │
                       ◇ ¿PDF/JPG/PNG?
                      ╱              ╲
                    No                Sí
                    ╱                  ╲
                   ▼                    ▼
          ┌─────────────┐      ┌─────────────────┐
          │ Error: tipo │      │ Validar tamaño  │
          │ no permitido│      │   del archivo   │
          └──────┬──────┘      └────────┬────────┘
                 │                      │
                 │                ◇ ¿<= 5 MB?
                 │               ╱          ╲
                 │             No            Sí
                 │             ╱              ╲
                 │            ▼                ▼
                 │   ┌─────────────┐   ┌─────────────────┐
                 │   │ Error: arch │   │ Generar clave   │
                 │   │ muy grande  │   │ AES-256 única   │
                 │   └──────┬──────┘   └────────┬────────┘
                 │          │                   │
                 │          │                   ▼
                 │          │          ┌─────────────────┐
                 │          │          │ Generar IV      │
                 │          │          │ (vector inic.)  │
                 │          │          └────────┬────────┘
                 │          │                   │
                 │          │                   ▼
                 │          │          ┌─────────────────┐
                 │          │          │ Cifrar archivo  │
                 │          │          │ con AES-256-GCM │
                 │          │          └────────┬────────┘
                 │          │                   │
                 │          │                   ▼
                 │          │          ┌─────────────────┐
                 │          │          │ Calcular hash   │
                 │          │          │    SHA-256      │
                 │          │          └────────┬────────┘
                 │          │                   │
                 │          │                   ▼
                 │          │          ┌─────────────────┐
                 │          │          │ Almacenar en    │
                 │          │          │ servidor seguro │
                 │          │          └────────┬────────┘
                 │          │                   │
                 │          │                   ▼
                 │          │          ┌─────────────────┐
                 │          │          │ Guardar metadatos│
                 │          │          │ en BD (no clave)│
                 │          │          └────────┬────────┘
                 │          │                   │
                 │          │                   ▼
                 │          │          ┌─────────────────┐
                 │          │          │ Clave en Key    │
                 │          │          │ Management Sys  │
                 │          │          └────────┬────────┘
                 │          │                   │
                 │          │                   ▼
                 │          │          ┌─────────────────┐
                 │          │          │ Confirmar carga │
                 │          │          │   exitosa       │
                 │          │          └────────┬────────┘
                 │          │                   │
                 └──────────┴───────────────────┘
                                  │
                                  ▼
                         ┌─────────────────┐
                         │ Registrar en    │
                         │   auditoría     │
                         └────────┬────────┘
                                  │
                                  ▼
                                  ●
```

---

# 5. DIAGRAMA DE SECUENCIA

## 5.1 Secuencia de Login con MFA

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                    DIAGRAMA DE SECUENCIA - LOGIN MFA                            │
└─────────────────────────────────────────────────────────────────────────────────┘

┌───────┐     ┌───────────┐     ┌───────────┐     ┌─────────┐     ┌─────────┐
│Usuario│     │  Frontend │     │AuthService│     │   BD    │     │MFAService│
└───┬───┘     └─────┬─────┘     └─────┬─────┘     └────┬────┘     └────┬────┘
    │               │                 │                │               │
    │ 1. Ingresar   │                 │                │               │
    │    email/pass │                 │                │               │
    │──────────────►│                 │                │               │
    │               │                 │                │               │
    │               │ 2. POST /login  │                │               │
    │               │ {email, pass}   │                │               │
    │               │────────────────►│                │               │
    │               │                 │                │               │
    │               │                 │ 3. SELECT user │               │
    │               │                 │ WHERE email=?  │               │
    │               │                 │───────────────►│               │
    │               │                 │                │               │
    │               │                 │ 4. user_data   │               │
    │               │                 │◄───────────────│               │
    │               │                 │                │               │
    │               │                 │ 5. bcrypt.compare(pass, hash)  │
    │               │                 │────────┐       │               │
    │               │                 │        │       │               │
    │               │                 │◄───────┘       │               │
    │               │                 │                │               │
    │               │                 │ 6. Check if mfa_enabled        │
    │               │                 │────────┐       │               │
    │               │                 │        │       │               │
    │               │                 │◄───────┘       │               │
    │               │                 │                │               │
    │               │ 7. 200 OK       │                │               │
    │               │ {requiresMFA}   │                │               │
    │               │◄────────────────│                │               │
    │               │                 │                │               │
    │ 8. Mostrar    │                 │                │               │
    │    input MFA  │                 │                │               │
    │◄──────────────│                 │                │               │
    │               │                 │                │               │
    │ 9. Ingresa    │                 │                │               │
    │    código 6dig│                 │                │               │
    │──────────────►│                 │                │               │
    │               │                 │                │               │
    │               │ 10. POST /verify-mfa             │               │
    │               │ {code, userId}  │                │               │
    │               │────────────────►│                │               │
    │               │                 │                │               │
    │               │                 │ 11. verifyTOTP │               │
    │               │                 │ (secret, code) │               │
    │               │                 │───────────────────────────────►│
    │               │                 │                │               │
    │               │                 │ 12. {valid: true}              │
    │               │                 │◄───────────────────────────────│
    │               │                 │                │               │
    │               │                 │ 13. Generar JWT token          │
    │               │                 │────────┐       │               │
    │               │                 │        │       │               │
    │               │                 │◄───────┘       │               │
    │               │                 │                │               │
    │               │                 │ 14. INSERT audit_log           │
    │               │                 │───────────────►│               │
    │               │                 │                │               │
    │               │ 15. 200 OK      │                │               │
    │               │ {token, user}   │                │               │
    │               │◄────────────────│                │               │
    │               │                 │                │               │
    │ 16. Guardar   │                 │                │               │
    │ token, redirect                 │                │               │
    │◄──────────────│                 │                │               │
    │               │                 │                │               │
```

## 5.2 Secuencia de Chat en Tiempo Real

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                 DIAGRAMA DE SECUENCIA - CHAT WEBSOCKET                          │
└─────────────────────────────────────────────────────────────────────────────────┘

┌───────┐     ┌───────────┐     ┌───────────┐     ┌─────────┐     ┌───────┐
│Cliente│     │  Frontend │     │ WS Server │     │   BD    │     │ Asesor│
└───┬───┘     └─────┬─────┘     └─────┬─────┘     └────┬────┘     └───┬───┘
    │               │                 │                │              │
    │ 1. Click      │                 │                │              │
    │   "Soporte"   │                 │                │              │
    │──────────────►│                 │                │              │
    │               │                 │                │              │
    │               │ 2. ws://connect │                │              │
    │               │ {userId, token} │                │              │
    │               │────────────────►│                │              │
    │               │                 │                │              │
    │               │                 │ 3. Validar token               │
    │               │                 │────────┐       │              │
    │               │                 │◄───────┘       │              │
    │               │                 │                │              │
    │               │ 4. WS Connected │                │              │
    │               │◄────────────────│                │              │
    │               │                 │                │              │
    │               │                 │ 5. Buscar asesor disponible    │
    │               │                 │───────────────►│              │
    │               │                 │                │              │
    │               │                 │ 6. asesor_id   │              │
    │               │                 │◄───────────────│              │
    │               │                 │                │              │
    │               │                 │ 7. Notificar   │              │
    │               │                 │ nuevo chat     │              │
    │               │                 │───────────────────────────────►│
    │               │                 │                │              │
    │               │ 8. "Conectando  │                │              │
    │               │  con asesor..." │                │              │
    │               │◄────────────────│                │              │
    │               │                 │                │              │
    │ 9. Mostrar    │                 │                │              │
    │    estado     │                 │                │              │
    │◄──────────────│                 │                │              │
    │               │                 │ 10. Asesor     │              │
    │               │                 │     acepta     │              │
    │               │                 │◄───────────────────────────────│
    │               │                 │                │              │
    │               │ 11. "Asesor     │                │              │
    │               │   conectado"    │                │              │
    │               │◄────────────────│                │              │
    │               │                 │                │              │
    │ 12. Escribe   │                 │                │              │
    │    mensaje    │                 │                │              │
    │──────────────►│                 │                │              │
    │               │                 │                │              │
    │               │ 13. WS emit     │                │              │
    │               │ {msg, room}     │                │              │
    │               │────────────────►│                │              │
    │               │                 │                │              │
    │               │                 │ 14. INSERT msg │              │
    │               │                 │───────────────►│              │
    │               │                 │                │              │
    │               │                 │ 15. Broadcast  │              │
    │               │                 │   to room      │              │
    │               │                 │───────────────────────────────►│
    │               │                 │                │              │
    │               │                 │                │   < 200ms    │
    │               │                 │                │◄─────────────│
    │               │                 │                │              │
    │               │                 │ 16. ACK        │              │
    │               │                 │ delivered      │              │
    │               │◄────────────────│                │              │
    │               │                 │                │              │
    │ 17. Mostrar ✓ │                 │                │              │
    │    entregado  │                 │                │              │
    │◄──────────────│                 │                │              │
    │               │                 │                │              │
```

## 5.3 Secuencia de Recomendación IA

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                  DIAGRAMA DE SECUENCIA - RECOMENDACIÓN IA                       │
└─────────────────────────────────────────────────────────────────────────────────┘

┌───────┐     ┌───────────┐     ┌───────────┐     ┌─────────┐     ┌─────────┐
│Usuario│     │  Frontend │     │ IAService │     │FuzzyEng │     │   BD    │
└───┬───┘     └─────┬─────┘     └─────┬─────┘     └────┬────┘     └────┬────┘
    │               │                 │                │               │
    │ 1. Ingresa    │                 │                │               │
    │   preferencias│                 │                │               │
    │──────────────►│                 │                │               │
    │               │                 │                │               │
    │               │ 2. POST /ia/recomendar           │               │
    │               │ {presupuesto, clima, tipo}       │               │
    │               │────────────────►│                │               │
    │               │                 │                │               │
    │               │                 │ 3. Iniciar timer (max 4s)      │
    │               │                 │────────┐       │               │
    │               │                 │◄───────┘       │               │
    │               │                 │                │               │
    │               │                 │ 4. fuzzificar  │               │
    │               │                 │ (presupuesto)  │               │
    │               │                 │───────────────►│               │
    │               │                 │                │               │
    │               │                 │ 5. μ_barato=0.8│               │
    │               │                 │   μ_medio=0.2  │               │
    │               │                 │◄───────────────│               │
    │               │                 │                │               │
    │               │                 │ 6. fuzzificar  │               │
    │               │                 │ (clima, tipo)  │               │
    │               │                 │───────────────►│               │
    │               │                 │                │               │
    │               │                 │ 7. valores μ   │               │
    │               │                 │◄───────────────│               │
    │               │                 │                │               │
    │               │                 │ 8. aplicarReglas               │
    │               │                 │───────────────►│               │
    │               │                 │                │               │
    │               │                 │ 9. scores por  │               │
    │               │                 │    destino     │               │
    │               │                 │◄───────────────│               │
    │               │                 │                │               │
    │               │                 │ 10. defuzzificar               │
    │               │                 │    (centroide) │               │
    │               │                 │───────────────►│               │
    │               │                 │                │               │
    │               │                 │ 11. ranking    │               │
    │               │                 │     final      │               │
    │               │                 │◄───────────────│               │
    │               │                 │                │               │
    │               │                 │ 12. SELECT destinos            │
    │               │                 │ WHERE id IN (top5)             │
    │               │                 │───────────────────────────────►│
    │               │                 │                │               │
    │               │                 │ 13. detalles   │               │
    │               │                 │     destinos   │               │
    │               │                 │◄───────────────────────────────│
    │               │                 │                │               │
    │               │                 │ 14. Verificar tiempo < 4s      │
    │               │                 │────────┐       │               │
    │               │                 │◄───────┘       │               │
    │               │                 │                │               │
    │               │                 │ 15. INSERT consulta_ia         │
    │               │                 │───────────────────────────────►│
    │               │                 │                │               │
    │               │ 16. 200 OK      │                │               │
    │               │ {recomendaciones}                │               │
    │               │◄────────────────│                │               │
    │               │                 │                │               │
    │ 17. Mostrar   │                 │                │               │
    │   Top 5 con   │                 │                │               │
    │   razones     │                 │                │               │
    │◄──────────────│                 │                │               │
    │               │                 │                │               │
```

---

# 6. MODELO RELACIONAL DE BASE DE DATOS

## 6.1 Diagrama Entidad-Relación Extendido

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                    MODELO RELACIONAL DE BASE DE DATOS                           │
└─────────────────────────────────────────────────────────────────────────────────┘

                    ┌─────────────────────────────────────┐
                    │             usuarios                │
                    ├─────────────────────────────────────┤
                    │ PK id: UUID                         │
                    │    email: VARCHAR(255) UNIQUE       │
                    │    password_hash: VARCHAR(255)      │
                    │    nombre: VARCHAR(100)             │
                    │    telefono: VARCHAR(20)            │
                    │ FK rol_id: UUID                     │
                    │    mfa_enabled: BOOLEAN DEFAULT F   │
                    │    mfa_secret: VARCHAR(32) NULL     │
                    │    intentos_fallidos: INT DEFAULT 0 │
                    │    bloqueado_hasta: TIMESTAMP NULL  │
                    │    ultimo_login: TIMESTAMP          │
                    │    activo: BOOLEAN DEFAULT TRUE     │
                    │    created_at: TIMESTAMP            │
                    │    updated_at: TIMESTAMP            │
                    └──────────────┬──────────────────────┘
                                   │
              ┌────────────────────┼────────────────────┐
              │                    │                    │
              ▼                    ▼                    ▼
┌─────────────────────┐  ┌─────────────────┐  ┌─────────────────────┐
│       roles         │  │    sesiones     │  │  auditoria_accesos  │
├─────────────────────┤  ├─────────────────┤  ├─────────────────────┤
│ PK id: UUID         │  │ PK id: UUID     │  │ PK id: UUID         │
│    nombre: VARCHAR  │  │ FK usuario_id   │  │ FK usuario_id       │
│    descripcion: TEXT│  │    token: TEXT  │  │    accion: VARCHAR  │
│    permisos: JSONB  │  │    ip: VARCHAR  │  │    ip: VARCHAR      │
│    created_at: TS   │  │    user_agent   │  │    user_agent: TEXT │
└─────────────────────┘  │    expira_en: TS│  │    exitoso: BOOLEAN │
                         │    created_at   │  │    detalles: JSONB  │
                         └─────────────────┘  │    timestamp: TS    │
                                              └─────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────┐
│                           MÓDULO DE RESERVAS                                    │
└─────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────┐       ┌─────────────────────┐       ┌─────────────────────┐
│      reservas       │       │    items_reserva    │       │       vuelos        │
├─────────────────────┤       ├─────────────────────┤       ├─────────────────────┤
│ PK id: UUID         │       │ PK id: UUID         │       │ PK id: UUID         │
│ FK usuario_id: UUID │──┐    │ FK reserva_id: UUID │◄──────│    aerolinea: VARCH │
│    tipo: ENUM       │  │    │    tipo_item: ENUM  │       │    numero_vuelo     │
│    estado: ENUM     │  │    │ FK referencia_id    │       │    origen: VARCHAR  │
│    fecha_reserva: DT│  │    │    cantidad: INT    │       │    destino: VARCHAR │
│    fecha_viaje: DATE│  └───►│    precio_unit: DEC │       │    fecha_salida: TS │
│    total: DECIMAL   │       │    subtotal: DEC    │       │    fecha_llegada: TS│
│    moneda: VARCHAR  │       └─────────────────────┘       │    precio: DECIMAL  │
│    notas: TEXT      │                                     │    clase: ENUM      │
│    created_at: TS   │                                     │    asientos_disp:INT│
└─────────────────────┘                                     └─────────────────────┘

┌─────────────────────┐       ┌─────────────────────┐
│       hoteles       │       │ documentos_migrat   │
├─────────────────────┤       ├─────────────────────┤
│ PK id: UUID         │       │ PK id: UUID         │
│    nombre: VARCHAR  │       │ FK usuario_id: UUID │
│    direccion: TEXT  │       │ FK tramite_id: UUID │
│    ciudad: VARCHAR  │       │    tipo: ENUM       │
│    pais: VARCHAR    │       │    nombre_archivo   │
│    estrellas: INT   │       │    ruta_cifrada:TEXT│
│    precio_noche: DEC│       │    mime_type:VARCHAR│
│    amenidades: JSONB│       │    tamaño_bytes: INT│
│    habitaciones_disp│       │    hash_sha256: VARCH│
└─────────────────────┘       │    iv: VARCHAR(32)  │
                              │    created_at: TS   │
┌─────────────────────┐       └─────────────────────┘
│ tramites_migratorios│
├─────────────────────┤
│ PK id: UUID         │
│ FK usuario_id: UUID │
│    tipo: ENUM       │
│    estado: ENUM     │
│    pais_destino     │
│    fecha_solicitud  │
│    fecha_cita: TS   │
│    costo: DECIMAL   │
│    notas: TEXT      │
│    created_at: TS   │
└─────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────┐
│                        MÓDULO DE INTELIGENCIA ARTIFICIAL                        │
└─────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────┐       ┌─────────────────────┐       ┌─────────────────────┐
│    consultas_ia     │       │ preferencias_usuario│       │   recomendaciones   │
├─────────────────────┤       ├─────────────────────┤       ├─────────────────────┤
│ PK id: UUID         │       │ PK id: UUID         │       │ PK id: UUID         │
│ FK usuario_id: UUID │──┐    │ FK consulta_id: UUID│◄──┐   │ FK consulta_id: UUID│
│    estado: ENUM     │  │    │    presupuesto_min  │   │   │ FK destino_id: UUID │
│    tiempo_resp_ms   │  └───►│    presupuesto_max  │   └──►│    score: FLOAT     │
│    created_at: TS   │       │    climas: JSONB    │       │    ranking: INT     │
└─────────────────────┘       │    tipo_viaje: ENUM │       │    razones: JSONB   │
                              │    duracion_dias    │       │    precio_estimado  │
                              │    fecha_inicio     │       │    calificacion: INT│
                              │    fecha_fin        │       │    created_at: TS   │
                              │    viajeros: INT    │       └─────────────────────┘
                              │    intereses: JSONB │
                              └─────────────────────┘

┌─────────────────────┐       ┌─────────────────────┐
│    reglas_fuzzy     │       │  conjuntos_difusos  │
├─────────────────────┤       ├─────────────────────┤
│ PK id: UUID         │       │ PK id: UUID         │
│    nombre: VARCHAR  │       │    nombre: VARCHAR  │
│    antecedente: TEXT│       │    variable: VARCHAR│
│    consecuente: TEXT│       │    tipo: ENUM       │
│    peso: FLOAT      │       │    parametros: JSONB│
│    activa: BOOLEAN  │       │    created_at: TS   │
│    created_at: TS   │       └─────────────────────┘
└─────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────┐
│                       MÓDULO DE BUSINESS INTELLIGENCE                           │
└─────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────┐       ┌─────────────────────┐       ┌─────────────────────┐
│     dashboards      │       │       widgets       │       │      metricas       │
├─────────────────────┤       ├─────────────────────┤       ├─────────────────────┤
│ PK id: UUID         │       │ PK id: UUID         │       │ PK id: UUID         │
│    nombre: VARCHAR  │──┐    │ FK dashboard_id     │◄──┐   │    nombre: VARCHAR  │
│    descripcion: TEXT│  └───►│    tipo: ENUM       │   └──►│    tipo: ENUM       │
│    filtros: JSONB   │       │    titulo: VARCHAR  │       │    valor_actual: DEC│
│    refresh_rate: INT│       │    consulta_sql:TEXT│       │    valor_anterior   │
│    created_at: TS   │       │    config: JSONB    │       │    variacion_pct    │
└─────────────────────┘       │    posicion_x: INT  │       │    periodo: ENUM    │
                              │    posicion_y: INT  │       │    ultima_act: TS   │
┌─────────────────────┐       │    ancho: INT       │       └─────────────────────┘
│       alertas       │       │    alto: INT        │
├─────────────────────┤       └─────────────────────┘
│ PK id: UUID         │
│ FK metrica_id: UUID │
│    condicion: VARCHAR│
│    umbral: DECIMAL  │
│    destinatarios:JSONB│
│    activa: BOOLEAN  │
│    ultima_ejecucion │
│    created_at: TS   │
└─────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────────┐
│                     MÓDULO DE SOPORTE Y COMUNICACIÓN                            │
└─────────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────┐       ┌─────────────────────┐       ┌─────────────────────┐
│   conversaciones    │       │      mensajes       │       │ archivos_adjuntos   │
├─────────────────────┤       ├─────────────────────┤       ├─────────────────────┤
│ PK id: UUID         │       │ PK id: UUID         │       │ PK id: UUID         │
│ FK cliente_id: UUID │──┐    │ FK conversacion_id  │◄──┐   │ FK mensaje_id: UUID │
│ FK asesor_id: UUID  │  └───►│ FK emisor_id: UUID  │   └──►│    nombre: VARCHAR  │
│    estado: ENUM     │       │    contenido: TEXT  │       │    ruta: TEXT       │
│    canal: ENUM      │       │    tipo: ENUM       │       │    mime_type:VARCHAR│
│    iniciada_en: TS  │       │    leido: BOOLEAN   │       │    tamaño_bytes: INT│
│    cerrada_en: TS   │       │    entregado: BOOL  │       │    created_at: TS   │
│    calificacion: INT│       │    timestamp: TS    │       └─────────────────────┘
│    created_at: TS   │       └─────────────────────┘
└─────────────────────┘
                              ┌─────────────────────┐
┌─────────────────────┐       │respuestas_predefinidas│
│       tickets       │       ├─────────────────────┤
├─────────────────────┤       │ PK id: UUID         │
│ PK id: UUID         │       │    titulo: VARCHAR  │
│ FK cliente_id: UUID │       │    contenido: TEXT  │
│ FK asesor_id: UUID  │       │    categoria: VARCHAR│
│    numero: VARCHAR  │       │    atajos: JSONB    │
│    asunto: VARCHAR  │       │    activa: BOOLEAN  │
│    descripcion: TEXT│       │    veces_usada: INT │
│    prioridad: ENUM  │       │    created_at: TS   │
│    categoria: ENUM  │       └─────────────────────┘
│    estado: ENUM     │
│    tiempo_resolucion│
│    sla_deadline: TS │
│    created_at: TS   │
│    updated_at: TS   │
└─────────────────────┘
```

## 6.2 Script SQL de Creación

```sql
-- =====================================================
-- SCRIPT DE CREACIÓN DE BASE DE DATOS
-- MUNDO TRAVEL - MÓDULOS ADICIONALES
-- =====================================================

-- TIPOS ENUMERADOS
CREATE TYPE rol_tipo AS ENUM ('CLIENTE', 'ASESOR', 'ADMIN');
CREATE TYPE estado_reserva AS ENUM ('PENDIENTE', 'CONFIRMADA', 'CANCELADA', 'COMPLETADA');
CREATE TYPE tipo_documento AS ENUM ('PASAPORTE', 'VISA', 'IDENTIFICACION', 'COMPROBANTE', 'OTRO');
CREATE TYPE estado_tramite AS ENUM ('PENDIENTE', 'EN_PROCESO', 'CITA_PROGRAMADA', 'COMPLETADO', 'RECHAZADO');
CREATE TYPE tipo_clima AS ENUM ('TROPICAL', 'TEMPLADO', 'FRIO', 'DESERTICO', 'MONTAÑA');
CREATE TYPE tipo_viaje AS ENUM ('AVENTURA', 'RELAX', 'CULTURAL', 'ROMANTICO', 'FAMILIAR', 'NEGOCIOS');
CREATE TYPE estado_chat AS ENUM ('ESPERANDO', 'ACTIVO', 'EN_ESPERA', 'TRANSFERIDO', 'CERRADO');
CREATE TYPE prioridad_ticket AS ENUM ('BAJA', 'MEDIA', 'ALTA', 'URGENTE');
CREATE TYPE tipo_widget AS ENUM ('LINEA', 'BARRA', 'PASTEL', 'AREA', 'KPI', 'TABLA', 'MAPA');
CREATE TYPE periodo AS ENUM ('DIA', 'SEMANA', 'MES', 'TRIMESTRE', 'AÑO', 'CUSTOM');

-- TABLAS DE SEGURIDAD
CREATE TABLE roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre VARCHAR(50) NOT NULL UNIQUE,
    descripcion TEXT,
    permisos JSONB DEFAULT '[]',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE usuarios (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    telefono VARCHAR(20),
    rol_id UUID REFERENCES roles(id),
    mfa_enabled BOOLEAN DEFAULT FALSE,
    mfa_secret VARCHAR(32),
    intentos_fallidos INT DEFAULT 0,
    bloqueado_hasta TIMESTAMP,
    ultimo_login TIMESTAMP,
    activo BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE sesiones (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    usuario_id UUID REFERENCES usuarios(id) ON DELETE CASCADE,
    token TEXT NOT NULL,
    ip_address VARCHAR(45),
    user_agent TEXT,
    dispositivo VARCHAR(100),
    recordar BOOLEAN DEFAULT FALSE,
    expira_en TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE auditoria_accesos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    usuario_id UUID REFERENCES usuarios(id),
    accion VARCHAR(50) NOT NULL,
    ip_address VARCHAR(45),
    user_agent TEXT,
    exitoso BOOLEAN NOT NULL,
    detalles JSONB,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- TABLAS DE RESERVAS
CREATE TABLE reservas (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    usuario_id UUID REFERENCES usuarios(id),
    tipo VARCHAR(50) NOT NULL,
    estado estado_reserva DEFAULT 'PENDIENTE',
    fecha_reserva TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_viaje DATE,
    total DECIMAL(12,2),
    moneda VARCHAR(3) DEFAULT 'MXN',
    notas TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE documentos_migratorios (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    usuario_id UUID REFERENCES usuarios(id),
    tramite_id UUID,
    tipo tipo_documento NOT NULL,
    nombre_archivo VARCHAR(255) NOT NULL,
    ruta_cifrada TEXT NOT NULL,
    mime_type VARCHAR(100),
    tamaño_bytes INT CHECK (tamaño_bytes <= 5242880), -- 5 MB
    hash_sha256 VARCHAR(64),
    iv VARCHAR(32),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tramites_migratorios (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    usuario_id UUID REFERENCES usuarios(id),
    tipo VARCHAR(50) NOT NULL,
    estado estado_tramite DEFAULT 'PENDIENTE',
    pais_destino VARCHAR(100),
    fecha_solicitud DATE DEFAULT CURRENT_DATE,
    fecha_cita TIMESTAMP,
    costo DECIMAL(10,2),
    notas TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- TABLAS DE IA
CREATE TABLE consultas_ia (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    usuario_id UUID REFERENCES usuarios(id),
    estado VARCHAR(20) DEFAULT 'ACTIVA',
    tiempo_respuesta_ms INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE preferencias_usuario (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    consulta_id UUID REFERENCES consultas_ia(id) ON DELETE CASCADE,
    presupuesto_min DECIMAL(10,2),
    presupuesto_max DECIMAL(10,2),
    climas JSONB,
    tipo_viaje tipo_viaje,
    duracion_dias INT,
    fecha_inicio DATE,
    fecha_fin DATE,
    viajeros INT DEFAULT 1,
    intereses JSONB
);

CREATE TABLE recomendaciones (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    consulta_id UUID REFERENCES consultas_ia(id) ON DELETE CASCADE,
    destino_id UUID,
    score FLOAT,
    ranking INT,
    razones JSONB,
    precio_estimado DECIMAL(10,2),
    calificacion INT CHECK (calificacion BETWEEN 1 AND 5),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE reglas_fuzzy (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre VARCHAR(100) NOT NULL,
    antecedente TEXT NOT NULL,
    consecuente TEXT NOT NULL,
    peso FLOAT DEFAULT 1.0,
    activa BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE conjuntos_difusos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre VARCHAR(100) NOT NULL,
    variable VARCHAR(50) NOT NULL,
    tipo VARCHAR(20) NOT NULL,
    parametros JSONB NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- TABLAS DE BI
CREATE TABLE dashboards (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    filtros JSONB,
    refresh_rate INT DEFAULT 30,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE widgets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    dashboard_id UUID REFERENCES dashboards(id) ON DELETE CASCADE,
    tipo tipo_widget NOT NULL,
    titulo VARCHAR(100),
    consulta_sql TEXT,
    configuracion JSONB,
    posicion_x INT DEFAULT 0,
    posicion_y INT DEFAULT 0,
    ancho INT DEFAULT 4,
    alto INT DEFAULT 3
);

CREATE TABLE metricas (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nombre VARCHAR(100) NOT NULL,
    tipo VARCHAR(50),
    valor_actual DECIMAL(15,2),
    valor_anterior DECIMAL(15,2),
    variacion_pct FLOAT,
    periodo periodo,
    ultima_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE alertas (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    metrica_id UUID REFERENCES metricas(id),
    condicion VARCHAR(50),
    umbral DECIMAL(15,2),
    destinatarios JSONB,
    activa BOOLEAN DEFAULT TRUE,
    ultima_ejecucion TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- TABLAS DE SOPORTE
CREATE TABLE conversaciones (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    cliente_id UUID REFERENCES usuarios(id),
    asesor_id UUID REFERENCES usuarios(id),
    estado estado_chat DEFAULT 'ESPERANDO',
    canal VARCHAR(20) DEFAULT 'WEB',
    iniciada_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    cerrada_en TIMESTAMP,
    calificacion INT CHECK (calificacion BETWEEN 1 AND 5),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE mensajes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversacion_id UUID REFERENCES conversaciones(id) ON DELETE CASCADE,
    emisor_id UUID REFERENCES usuarios(id),
    contenido TEXT NOT NULL,
    tipo VARCHAR(20) DEFAULT 'TEXTO',
    leido BOOLEAN DEFAULT FALSE,
    entregado BOOLEAN DEFAULT FALSE,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE archivos_adjuntos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    mensaje_id UUID REFERENCES mensajes(id) ON DELETE CASCADE,
    nombre VARCHAR(255) NOT NULL,
    ruta TEXT NOT NULL,
    mime_type VARCHAR(100),
    tamaño_bytes INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tickets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    cliente_id UUID REFERENCES usuarios(id),
    asesor_id UUID REFERENCES usuarios(id),
    numero VARCHAR(20) UNIQUE,
    asunto VARCHAR(200) NOT NULL,
    descripcion TEXT,
    prioridad prioridad_ticket DEFAULT 'MEDIA',
    categoria VARCHAR(50),
    estado VARCHAR(20) DEFAULT 'ABIERTO',
    tiempo_resolucion INT,
    sla_deadline TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE respuestas_predefinidas (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    titulo VARCHAR(100) NOT NULL,
    contenido TEXT NOT NULL,
    categoria VARCHAR(50),
    atajos JSONB,
    activa BOOLEAN DEFAULT TRUE,
    veces_usada INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ÍNDICES PARA OPTIMIZACIÓN
CREATE INDEX idx_usuarios_email ON usuarios(email);
CREATE INDEX idx_usuarios_rol ON usuarios(rol_id);
CREATE INDEX idx_sesiones_usuario ON sesiones(usuario_id);
CREATE INDEX idx_sesiones_expira ON sesiones(expira_en);
CREATE INDEX idx_auditoria_usuario ON auditoria_accesos(usuario_id);
CREATE INDEX idx_auditoria_timestamp ON auditoria_accesos(timestamp);
CREATE INDEX idx_reservas_usuario ON reservas(usuario_id);
CREATE INDEX idx_reservas_estado ON reservas(estado);
CREATE INDEX idx_documentos_usuario ON documentos_migratorios(usuario_id);
CREATE INDEX idx_consultas_usuario ON consultas_ia(usuario_id);
CREATE INDEX idx_mensajes_conversacion ON mensajes(conversacion_id);
CREATE INDEX idx_mensajes_timestamp ON mensajes(timestamp);
CREATE INDEX idx_tickets_estado ON tickets(estado);
CREATE INDEX idx_tickets_prioridad ON tickets(prioridad);

-- ROLES INICIALES
INSERT INTO roles (nombre, descripcion, permisos) VALUES
('CLIENTE', 'Usuario cliente regular', '["ver_destinos", "hacer_reservas", "subir_documentos", "chat_soporte"]'),
('ASESOR', 'Asesor de viajes', '["ver_destinos", "gestionar_reservas", "ver_documentos_cliente", "atender_chat", "gestionar_tickets"]'),
('ADMIN', 'Administrador del sistema', '["*"]');
```

---

# ANEXOS

## A. Matriz de Trazabilidad

| Requerimiento | Caso de Uso | Clase | Tabla BD |
|---------------|-------------|-------|----------|
| SEC-RF-001 | CU-001, CU-004 | Usuario, Sesion | usuarios, sesiones |
| SEC-RF-003 | CU-001 | Usuario | usuarios |
| SEC-RF-004 | CU-005, CU-006 | Rol, Permiso | roles |
| RES-RF-004 | CU-104 | DocumentoMigratorio | documentos_migratorios |
| IA-RF-001 | CU-201, CU-202 | ConsultaIA | consultas_ia |
| IA-RF-005 | CU-203 | MotorFuzzy, ReglaFuzzy | reglas_fuzzy |
| BI-RF-001 | CU-301 | Dashboard, Widget | dashboards, widgets |
| SUP-RF-001 | CU-401, CU-406 | Conversacion, Mensaje | conversaciones, mensajes |

## B. Glosario Técnico

| Término | Definición |
|---------|------------|
| MFA | Multi-Factor Authentication - Autenticación en dos o más pasos |
| BCrypt | Algoritmo de hash para contraseñas con salt automático |
| RBAC | Role-Based Access Control - Control de acceso basado en roles |
| AES-256 | Advanced Encryption Standard con clave de 256 bits |
| TOTP | Time-based One-Time Password - Contraseña de un solo uso basada en tiempo |
| WebSocket | Protocolo de comunicación bidireccional en tiempo real |
| Lógica Difusa | Sistema de inferencia que maneja grados de verdad entre 0 y 1 |
| SLA | Service Level Agreement - Acuerdo de nivel de servicio |

---

**Documento preparado por:** Equipo de Desarrollo Mundo Travel
**Fecha:** Abril 2026
**Versión:** 2.0
