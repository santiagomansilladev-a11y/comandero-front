# Plan de Implementación - Iteración 1

Este documento detalla el plan para implementar el backend (NestJS + Base de Datos SQL) e integrarlo con el frontend existente, reemplazando los datos simulados (`mock.ts`).

## 1. Base de Datos (SQL)

Se utilizará una base de datos relacional (MySQL/MariaDB). El script SQL `database_schema.sql` (en la raíz) contiene la definición de tablas y datos iniciales.

### Entidades Principales
- **Waiters (`waiters`)**: Camareros con PIN de acceso.
- **Categories (`categories`)**: Categorías de productos (Bebidas, Entrantes, etc.).
- **Products (`products`)**: Productos del menú con precios.
- **Modifiers (`modifiers`)**: Modificadores de productos (ej. punto de la carne).
- **Restaurant Tables (`restaurant_tables`)**: Mesas físicas y su estado.
- **Orders (`orders`)**: Pedidos asociados a mesas y camareros.
- **Order Items (`order_items`)**: Detalles del pedido (productos, cantidad).

## 2. Backend (NestJS)

El backend se estructura en módulos para manejar cada entidad.

### Pasos de Implementación
1.  **Configuración de Base de Datos**: Configurar TypeORM para conectar con la base de datos SQL.
2.  **Módulos y Servicios**:
    - `AuthModule`: Validación básica de PIN de camareros.
    - `MenuModule`: Endpoints para obtener categorías, productos y modificadores (`GET /products`, `GET /categories`).
    - `TablesModule`: Gestión de estado de mesas (`GET /tables`, `PATCH /tables/:id/status`).
    - `OrdersModule`: Creación y actualización de pedidos (`POST /orders`, `GET /orders/:tableId`).
3.  **API Endpoints Clave**:
    - `GET /api/menu`: Devuelve la estructura completa del menú.
    - `GET /api/tables`: Estado actual de todas las mesas.
    - `POST /api/orders`: Crear un nuevo pedido.

## 3. Frontend (React/Next.js)

Integración de la API para reemplazar `mock.ts`.

### Pasos de Implementación
1.  **Servicios API**: Crear `services/api.ts` para centralizar llamadas HTTP (axios/fetch).
2.  **Hooks de Data**: Crear custom hooks (ej. `useMenu`, `useTables`) para gestionar la carga de datos.
3.  **Reemplazo de Mocks**:
    - Actualizar `Sidebar.tsx` para cargar categorías desde la API.
    - Actualizar `ModifierModal.tsx` para usar modificadores reales.
    - Actualizar `dashboard/table/[id]/page.tsx` para leer y escribir pedidos en la base de datos.
4.  **Gestión de Estado**: Asegurar que el estado local se actualice optimísticamente mientras se confirma en el backend.

## 4. Verificación
- Ejecutar scripts SQL en HeidiSQL.
- Verificar conexión del Backend.
- Probar flujo completo: Abrir mesa -> Añadir productos -> Enviar a cocina -> Cerrar mesa.
