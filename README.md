# Sistema de Gestión del Restaurante MariaConchita

Aplicación web y móvil para automatizar los procesos operativos de MariaConchita, restaurante de comidas rápidas en Bogotá: pedidos, cocina, pagos, inventario, personal y reportes.

Proyecto formativo del SENA, Tecnólogo en Análisis y Desarrollo de Software (ADSO), ficha 3186630.

- **Aprendiz:** Andrés Fabián Cárdenas Torres
- **Instructor:** Jorge Enrique Portella Cleves

## Enlaces

| Recurso | Enlace |
| --- | --- |
| Aplicación web | https://mariaconchita.onrender.com |
| Estado del servicio | https://mariaconchita.onrender.com/salud |
| Repositorio | https://github.com/andresfabianbk-ops/MariaConchita |
| Video de sustentación | [COMPLETAR enlace de YouTube] |
| App Android (APK) | [COMPLETAR enlace de la Release v1.0 en GitHub] |

> El servicio gratuito entra en reposo tras 15 minutos sin uso. La primera carga puede tardar cerca de un minuto; espera y no recargues.

## Usuarios de demostración

| Rol | Correo | Plataforma |
| --- | --- | --- |
| Administrador | andres@mariaconchita.com | Web |
| Cajero | cajero@mariaconchita.com | Web |
| Cocinero | cocinero@mariaconchita.com | Web |
| Mesero | [COMPLETAR correo del Mesero] | App Android |

Contraseña de demostración: **[COMPLETAR]**

Son cuentas de demostración. Tres intentos fallidos de inicio de sesión bloquean la cuenta; el Administrador puede reactivarla.

## Funcionalidades

- **Menú digital:** categorías y productos con borrado lógico.
- **Pedidos:** toma de pedidos por mesa desde la app Android y envío a cocina.
- **Cocina:** cola de pedidos con estados Pendiente, En preparación, Listo y Entregado.
- **Caja y pagos:** apertura con fondo, cobro por método de pago, factura automática, impresión con `window.print()` y cierre con arqueo.
- **Inventario:** descuento de insumos por receta, devolución al cancelar, niveles Agotado, Bajo y Normal, y movimientos manuales.
- **Empleados y turnos:** altas con validaciones, bloqueo por intentos fallidos, registro de ingreso y salida.
- **Reportes:** resumen, productos más vendidos y compras y mermas, con exportación a PDF y Excel.

### Fuera del alcance

Factura por correo electrónico, factura electrónica DIAN, pasarelas de pago (Nequi, Daviplata, PSE) y control de ingreso por huella biométrica.

## Roles

| Rol | Plataforma | Qué hace |
| --- | --- | --- |
| Administrador | Panel web | Menú, empleados, inventario y reportes |
| Cajero | Panel web | Caja, cobros y facturas |
| Cocinero | Panel web | Preparación de pedidos |
| Mesero | App Android | Turno y toma de pedidos |

El cliente no es actor del software.

## Arquitectura

Cliente-servidor por capas. La web y la app Android usan la misma API REST.

```
Cliente (web / Android) → Router → Controller → Service → Repository → MySQL
```

| Capa | Responsabilidad |
| --- | --- |
| Router | Rutas, token y rol |
| Controller | Lee la petición y traduce errores a HTTP |
| Service | Reglas de negocio |
| Repository | Consultas SQL y transacciones |

![Arquitectura](docs/Diagrama%20de%20arquitectura.png)

## Diagramas

| Diagrama | Archivo |
| --- | --- |
| Casos de uso | [docs/Diagrama casos de uso.png](docs/Diagrama%20casos%20de%20uso.png) |
| Modelo entidad-relación | [docs/Diagrama MER.png](docs/Diagrama%20MER.png) |
| BPMN-03 Selección y orden de pedidos | [docs/Diagrama BPMN 3.png](docs/Diagrama%20BPMN%203.png) |
| BPMN-04 Preparación y entrega | [docs/Diagrama BPMN 4.png](docs/Diagrama%20BPMN%204.png) |
| BPMN-05 Cobro del pedido | [docs/Diagrama BMPN 5.png](docs/Diagrama%20BMPN%205.png) |

## Tecnologías

| Parte | Tecnología |
| --- | --- |
| Backend | Node.js, Express (JavaScript, CommonJS) |
| Base de datos | MySQL con mysql2; TiDB Cloud en producción |
| Seguridad | bcrypt y JWT |
| Web | HTML, CSS y JavaScript puro |
| Android | Kotlin y OkHttp |
| Hosting | Render (servidor) y TiDB Cloud (base de datos) |

## Estructura del repositorio

```
mariaconchita-sistema/
├── android/                 App Android del Mesero (Kotlin + OkHttp)
│   └── app/src/
├── backend/
│   ├── src/
│   │   ├── config/          Conexión a la base de datos (db.js)
│   │   ├── controllers/     Controllers
│   │   ├── middlewares/     Token y roles
│   │   ├── repositories/    Consultas SQL
│   │   ├── routes/          Rutas
│   │   ├── services/        Reglas de negocio
│   │   └── index.js         Arranque del servidor
│   ├── tests/services/      Pruebas con Jest
│   └── package.json
├── docs/                    Diagramas, manuales y casos de prueba
├── frontend/
│   ├── css/
│   ├── img/
│   ├── js/
│   └── pages/               caja, cocina, pedidos y panel admin
└── README.md
```

## Ejecución local

Requisitos: Node.js y MySQL.

1. Clonar el repositorio y entrar a la carpeta `backend`.
2. Crear la base de datos e importar el esquema (archivo `.sql` en `docs/`).
3. Crear el archivo `.env` en `backend` con estas variables:

```
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=[tu contraseña de MySQL]
DB_NAME=mariaconchita_db
JWT_SECRET=[una clave larga y secreta]
```

En producción se agrega `DB_SSL=true`.

4. Instalar dependencias y arrancar:

```
npm install
node src/index.js
```

5. Abrir http://localhost:3000. Express sirve la API y las páginas del frontend.

> El archivo `.env` no se sube al repositorio.

## App Android

1. Descargar el APK de la Release v1.0 y copiarlo al celular.
2. Permitir la instalación desde orígenes desconocidos cuando el teléfono lo pida.
3. Abrir la app e iniciar sesión con el usuario Mesero.

Para compilarla desde el código, abrir la carpeta `android` en Android Studio y definir en `local.properties`:

```
api.url=https://mariaconchita.onrender.com/api
```

## Pruebas

- **Pruebas unitarias con Jest:** servicios de empleados y menú, 34 pruebas, 72,56 % de cobertura de sentencias. Se ejecutan en `backend` con `npx jest --coverage`.
- **Casos de prueba funcionales:** [docs/Casos de prueba.pdf](docs/Casos%20de%20prueba.pdf), 25 casos con entradas, resultado esperado y estado.

## Documentación

- [Manual de usuario](docs/Manual%20de%20usuario.pdf)
- [Manual técnico](docs/Manual%20tecnico.pdf)
- [Casos de prueba](docs/Casos%20de%20prueba.pdf)

## Autor

Andrés Fabián Cárdenas Torres, aprendiz SENA ADSO, ficha 3186630.
