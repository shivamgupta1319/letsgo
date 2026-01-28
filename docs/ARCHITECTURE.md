# Backend Architecture & Code Standards

This document outlines the architecture, code patterns, and technology stack used in the backend server. It serves as a guide for maintaining consistency in structure and implementation for new features or projects.

## Technology Stack

- **Framework:** [NestJS](https://nestjs.com/) (v10) - A progressive Node.js framework for building efficient, reliable and scalable server-side applications.
- **Language:** TypeScript (v5.1) - Statically typed superset of JavaScript, targeting ES2021.
- **Database:** PostgreSQL - Relational database system.
- **ORM:** [TypeORM](https://typeorm.io/) (v0.3) - Object-Relational Mapping for TypeScript.
- **Real-time:** [Socket.io](https://socket.io/) - For real-time, bi-directional communication (Gateways).
- **Queue/Jobs:** [Bull](https://github.com/OptimalBits/bull) (Redis-based) - For handling background jobs and message queues.
- **Cloud Storage:** AWS S3 - For file storage.
- **Authentication:** Passport + JWT (JSON Web Tokens).
- **Validation:** `class-validator` and `class-transformer`.
- **Logging:** Winston.

## Directory Structure

The project follows a modular structure where features are encapsulated within their own directories.

\`\`\`text
src/
├── config/             # Configuration files (Environment variables, loading strategies)
├── constants/          # Application-wide constants
├── db/                 # Database layer
│   ├── entities/           # TypeORM Entity definitions
│   ├── entities-service/   # Data access layer (Repository wrappers)
│   └── migrations/         # Database migration files
├── decorators/         # Custom decorators (e.g., Auth decorators)
├── error/              # Global error handling and exception filters
├── interceptors/       # NestJS interceptors
├── modules/            # Feature modules (The core application logic)
│   ├── user/
│   ├── auth/
│   └── ...
├── utils/              # Helper utility functions
├── app.module.ts       # Root module importing all feature modules
└── main.ts             # Application entry point
\`\`\`

## Code Patterns

### 1. Feature Modules
Logic is organized into **Feature Modules** (e.g., `UserModule`, `AuthModule`). Each module typically consists of:
- **`*.module.ts`**: The configuration module file.
- **`*.controller.ts`**: Handles HTTP requests, input validation, and response formatting.
- **`*.service.ts`**: Contains the core business logic.
- **`dto/`**: Data Transfer Objects defining the shape of data for requests/responses.

### 2. Data Access Layer
We use a dedicated **Entity Service** pattern to abstract direct database operations from the business logic.
- **Entities**: Defined in `src/db/entities`. These map directly to database tables.
- **Entity Services**: Located in `src/db/entities-service`. These extend a `BaseService` and wrap the standard TypeORM Repository. They correspond to specific entities (e.g., `UserEntityService` for `UserEntity`).
  - **Purpose**: To encapsulate complex database queries, reuse query logic, and keep the main Services clean.
  - **Usage**: Main Services (e.g., `UserService`) inject `UserEntityService` instead of the raw TypeORM `Repository`.

### 3. Real-time Communication (Gateways)
WebSockets are handled using NestJS **Gateways**.
- **File Naming**: `*.gateway.ts`.
- **Location**: Inside the relevant feature module (e.g., `modules/messages/messages.gateway.ts`).
- **Function**: Handles socket events, connection management, and broadcasting.

### 4. Background Jobs (Processors)
Heavy or asynchronous tasks are offloaded to **Queues** using Bull.
- **File Naming**: `*.processor.ts`.
- **Location**: Inside the relevant feature module.
- **Function**: Defines the worker logic that processes jobs added to the queue.

### 5. Authentication
- **Guards**: `src/modules/auth/guards/jwt-guard.guard.ts` is used globally (or per route) to protect endpoints.
- **Strategy**: Passport JWT strategy is configured in the `AuthModule`.

### 6. Error Handling
- **Global Filter**: `AppErrorExceptionFilter` in `src/error` handles exceptions globally and formats the response.
- **Validation**: `ValidationPipe` is enabled globally with `whitelist: true` to strip invalid properties.

## Database & Migrations

- **Entities**: New tables are defined as classes in `src/db/entities`.
- **Migrations**: Changes to the schema are managed via migrations in `src/db/migrations`.
- **Commands**:
  - `npm run migration:generate --name=Name`: Generate a new migration based on entity changes.
  - `npm run migration:up`: Run pending migrations.
  - `npm run migration:down`: Revert the last migration.

## External Services & Libraries

- **AWS SDK**: For S3 interactions (File Uploads).
- **Firebase Admin**: For Push Notifications.
- **Agora**: For Video/Audio calls and Live Shows.
- **PayPal**: For payment processing.
- **Winston**: For structured logging.

## Naming Conventions

- **Files**: Kebab-case (e.g., `user.controller.ts`, `user-profile.entity.ts`).
- **Directories**: Kebab-case.
- **Classes**: PascalCase (e.g., `UserController`, `UserEntity`).
- **Interfaces/Types**: PascalCase.
- **Variables/Functions**: camelCase.
- **Environment Variables**: CAPS_SNAKE_CASE (e.g., `DATABASE_URL`).

## Development Workflow

1.  **Create Module**: `nest g module modules/name`.
2.  **Create Entity**: Add `*.entity.ts` in `src/db/entities`.
3.  **Create Entity Service**: Add `*-entity.service.ts` in `src/db/entities-service`, extending `BaseService`.
4.  **Create Service/Controller**: Implement business logic and API endpoints.
5.  **DTOs**: Define request/response shapes in `dto/` using `class-validator` decorators.
6.  **Migration**: Generate and run migration to update DB schema.
