# Sistema de Gestión del Restaurante MariaConchita

Aplicación web y móvil para automatizar los procesos operativos de MariaConchita, restaurante de comidas rápidas en Bogotá: pedidos, cocina, pagos, inventario, personal y reportes.

Proyecto formativo del SENA, Tecnólogo en Análisis y Desarrollo de Software (ADSO), ficha 3186630.

- **Aprendiz:** Andrés Fabián Cárdenas Torres
- **Instructor:** Jorge Enrique Portella Cleves

![Logo de MariaConchita](docs/imagenes/logo.png)
<!-- [IMAGEN] Poner el logo en docs/imagenes/logo.png -->

## Enlaces

| Recurso | Enlace |
| --- | --- |
| Aplicación web | https://mariaconchita.onrender.com |
| Video de sustentación | [COMPLETAR enlace de YouTube] |
| App Android (APK) | [COMPLETAR enlace de la Release v1.0 en GitHub] |
| Estado del servicio | https://mariaconchita.onrender.com/salud |

> El servicio gratuito entra en reposo tras 15 minutos sin uso. La primera carga puede tardar cerca de un minuto; espera y no recargues.

## Usuarios de demostración

| Rol | Correo | Plataforma |
| --- | --- | --- |
| Administrador | andres@mariaconchita.com | Web |
| Cajero | cajero@mariaconchita.com | Web |
| Cocinero | cocinero@mariaconchita.com | Web |
| Mesero | mesero@mariaconchita.com | App Android |

Contraseña de demostración: contraprueba123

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

![Arquitectura](docs/imagenes/arquitectura.png)
<!-- [IMAGEN] Diagrama de arquitectura del informe académico -->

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
.postman
Backup
mariaconchita-sistema
postman
mariaconchita-sistema\android
mariaconchita-sistema\backend
mariaconchita-sistema\docs
mariaconchita-sistema\frontend
mariaconchita-sistema\android\.kotlin
mariaconchita-sistema\android\app
mariaconchita-sistema\android\gradle
mariaconchita-sistema\android\.kotlin\sessions
mariaconchita-sistema\android\app\src
mariaconchita-sistema\android\gradle\wrapper
mariaconchita-sistema\backend\scripts
mariaconchita-sistema\backend\src
mariaconchita-sistema\backend\tests
mariaconchita-sistema\backend\src\config
mariaconchita-sistema\backend\src\controllers
mariaconchita-sistema\backend\src\middlewares
mariaconchita-sistema\backend\src\repositories
mariaconchita-sistema\backend\src\routes
mariaconchita-sistema\backend\src\services
mariaconchita-sistema\backend\tests\services
mariaconchita-sistema\docs\Diagrama de Actividades Proyecto MatiaConchita
mariaconchita-sistema\frontend\css
mariaconchita-sistema\frontend\img
mariaconchita-sistema\frontend\js
mariaconchita-sistema\frontend\pages
mariaconchita-sistema\frontend\css\base
mariaconchita-sistema\frontend\css\componentes
mariaconchita-sistema\frontend\css\vistas
mariaconchita-sistema\frontend\pages\admin
postman\collections
postman\documents
postman\environments
postman\flows
postman\globals
postman\mocks
postman\specs
postman\collections\MariaConchita - AA3 EV01
postman\collections\MariaConchita - AA3 EV01\.resources
postman\collections\MariaConchita - AA3 EV01\00 Preparación (auxiliares, sin casos)
postman\collections\MariaConchita - AA3 EV01\01 Autenticación e inventario
postman\collections\MariaConchita - AA3 EV01\02 Menú
postman\collections\MariaConchita - AA3 EV01\03 Caja (apertura)
postman\collections\MariaConchita - AA3 EV01\04 Pedidos
postman\collections\MariaConchita - AA3 EV01\05 Pagos
postman\collections\MariaConchita - AA3 EV01\06 Caja (cierre)
postman\collections\MariaConchita - AA3 EV01\07 Inventario
postman\collections\MariaConchita - AA3 EV01\08 Empleados
postman\collections\MariaConchita - AA3 EV01\09 Turnos
postman\collections\MariaConchita - AA3 EV01\10 Reportes y dashboard
```

## Ejecución local

Requisitos: Node.js y MySQL.

1. Clonar el repositorio y entrar a la carpeta `backend`.
2. Crear la base de datos e importar el esquema (ver `docs/`).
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

Añade también la variable con el nombre de la base de datos que use `backend/src/config/db.js`. En producción se agrega `DB_SSL=true`.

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

Para compilarla desde el código, abrir la carpeta de Android en Android Studio y definir en `local.properties`:

```
api.url=https://mariaconchita.onrender.com/api/
```

<!-- [COMPLETAR] Confirmar si api.url termina en /api/ o en la raíz, según BuildConfig.API_URL -->

![App del mesero](docs/imagenes/app-mesero.png)
<!-- [IMAGEN] Captura de la app del mesero -->

## Capturas

| Pantalla | Imagen |
| --- | --- |
| Inicio de sesión | ![login](docs/imagenes/login.png) |
| Menú | ![menu](docs/imagenes/menu.png) |
| Cocina | ![cocina](docs/imagenes/cocina.png) |
| Caja | ![caja](docs/imagenes/caja.png) |
| Dashboard | ![dashboard](docs/imagenes/dashboard.png) |

<!-- [IMAGEN] Guardar cada captura en docs/imagenes con el nombre indicado -->

## Pruebas

Los casos de prueba están en `docs/casos-de-prueba.md` (25 casos con entradas, resultado esperado y estado).

## Documentación

- Manual de usuario: `docs/manual-usuario.md`
- Manual técnico: `docs/manual-tecnico.md`
- Casos de prueba: `docs/casos-de-prueba.md`

<!-- [COMPLETAR] Exportar los documentos desde Claude a Markdown o PDF y guardarlos en docs/ con estos nombres -->

## Autor

Andrés Fabián Cárdenas Torres, aprendiz SENA ADSO, ficha 3186630.
