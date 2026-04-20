# BCS Service

Servicio backend construido con NestJS para la plataforma BCS. Proporciona endpoints de API para los módulos de onboarding, productos y simulador con manejo de datos encriptados.

## Características

- **Módulo Onboarding**: Registro de usuarios con datos personales encriptados
- **Módulo Products**: Gestión de productos
- **Módulo Simulator**: Servicios de simulación
- **Encriptación**: Encriptación AES para datos sensibles usando crypto-js
- **Blind Index**: Búsqueda con preservación de privacidad usando índices de email hash
- **Integración MongoDB**: Persistencia de datos con Mongoose
- **Interceptor de Solicitudes**: Desencriptación automática de cuerpos de solicitud encriptados
- **Patrón Repository**: Abstracción de acceso a datos para mejor testabilidad y mantenimiento

## Prerrequisitos

- Node.js (v18+)
- pnpm
- MongoDB (local o vía Docker)

## Instalación

```bash
pnpm install
```

## Variables de Entorno

Crea un archivo `.env` en el directorio raíz basado en `.env.example`:

```env
PORT=3002
MONGO_URI=mongodb://localhost:27017/bcs
CORS_ORIGIN=http://localhost:3000
SECRET_KEY=tu-secret-key-aqui
HASH_SECRET=tu-hash-secret-aqui
```

## Configuración de MongoDB con Docker

Inicia MongoDB usando Docker Compose:

```bash
docker-compose up -d
```

Esto iniciará MongoDB en el puerto 27017 con la base de datos llamada `bcs`.

## Ejecutar la Aplicación

```bash
# desarrollo
pnpm start

# modo watch
pnpm start:dev

# modo producción
pnpm start:prod
```

## Ejecutar Tests

```bash
# tests unitarios
pnpm test

# tests e2e
pnpm test:e2e

# cobertura de tests
pnpm test:cov

# modo watch
pnpm test:watch
```

## Seeding de Productos

Para poblar la base de datos con productos iniciales:

```bash
pnpm seed:products
```

## Estructura del Proyecto

```text
src/
├── common/
│   ├── filters/       # Filtros de excepciones
│   ├── helpers/       # Utilidades (crypto, etc.)
│   ├── interceptors/  # Interceptores de solicitud/respuesta
│   └── middlewares/   # Middlewares personalizados
├── config/            # Archivos de configuración
├── modules/
│   ├── onboarding/    # Módulo de onboarding
│   ├── products/      # Módulo de productos
│   └── simulator/     # Módulo de simulador
├── seeds/             # Seeders de base de datos
├── app.module.ts      # Módulo raíz
└── main.ts            # Punto de entrada de la aplicación
```

## Patrones de Diseño

### Patrón Repository

El proyecto implementa el patrón Repository para abstraer la lógica de acceso a datos. Esto proporciona:

- **Separación de concerns**: La lógica de negocio está separada del acceso a datos
- **Testabilidad**: Facilita el mocking de repositorios en tests unitarios
- **Mantenibilidad**: Cambios en la base de datos no afectan directamente a la lógica de negocio
- **Interfaz común**: Todos los repositorios siguen la misma interfaz estándar

Cada módulo define su propio repositorio con una interfaz que extiende de `IRepository`, permitiendo operaciones CRUD estándar y consultas personalizadas.

## Endpoints de la API

### Onboarding

- `POST /onboarding` - Crear nueva solicitud de onboarding

El cuerpo debe estar encriptado con el formato:

```json
{
  "data": "<payload_encriptado>"
}
```

El interceptor desencriptará automáticamente el cuerpo de la solicitud.

### Products

- `GET /products` - Listar todos los productos
- `GET /products/:id` - Obtener producto por ID

### Simulator

- `POST /simulator` - Ejecutar simulación

## Hooks de Pre-commit

El proyecto incluye hooks de pre-commit con Husky que ejecutan:

- Tests (`pnpm test`)
- Build (`pnpm build`)
