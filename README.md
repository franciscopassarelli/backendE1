# 🛒 Shopping Tenis Backend API

API REST desarrollada con Node.js y Express para la gestión de un carrito de compras. Que será una tienda de productos tenis luego.

Este proyecto fue realizado como parte de un trabajo práctico de desarrollo de aplicaciones web SPA.

---

# 📌 Características

La API permite:

* Listar productos disponibles
* Agregar productos al carrito
* Eliminar productos del carrito
* Calcular el total de la compra
* Documentar endpoints con Swagger/OpenAPI
* Ejecutar tests unitarios

---

# 🧱 Arquitectura

El proyecto utiliza una arquitectura en capas (Layered Architecture), separando responsabilidades para lograr un código más mantenible y escalable.

## Estructura del proyecto

```txt
src/
│
├── controllers/
│   ├── cart.controller.js
│   └── products.controller.js
│
├── data/
│   └── store.js
│
├── routes/
│   ├── cart.routes.js
│   └── products.routes.js
│
├── swagger/
│   └── swagger.js
│
├── test/
│   ├── cart.test.js
│   └── products.test.js
│
├── app.js
└── server.js
```

## Explicación de carpetas

### routes/

Define las rutas y endpoints de la API.

### controllers/

Contiene la lógica de negocio y manejo de requests/responses.

### data/

Simula una persistencia en memoria utilizando arrays.

### swagger/

Configuración de Swagger/OpenAPI para la documentación interactiva.

### test/

Tests unitarios realizados con Jest y Supertest.

---

# 🚀 Tecnologías utilizadas

* Node.js
* Express
* Swagger / OpenAPI
* Jest
* Supertest
* Nodemon

---

# ⚙️ Instalación

## 1. Clonar el repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
```

## 2. Entrar al proyecto

```bash
cd backendE1
```

## 3. Instalar dependencias

```bash
npm install
```

---

# ▶️ Ejecutar el proyecto

```bash
npm run dev
```

El servidor se ejecutará en:

```txt
http://localhost:3000
```

---

# 📚 Documentación Swagger

La documentación interactiva se encuentra disponible en:

```txt
http://localhost:3000/api-docs
```

Desde Swagger se pueden probar todos los endpoints de la API.

---

# 🔌 Endpoints disponibles

## Productos

### Obtener todos los productos

```http
GET /api/products
```

---

## Carrito

### Obtener carrito

```http
GET /api/cart
```

### Agregar producto al carrito

```http
POST /api/cart
```

### Body

```json
{
  "productId": 1
}
```

---

### Eliminar producto del carrito

```http
DELETE /api/cart/:id
```

Ejemplo:

```http
DELETE /api/cart/1
```

---

### Obtener total del carrito

```http
GET /api/cart/total
```

---

# 🧪 Tests

Los tests fueron realizados con Jest y Supertest.

## Ejecutar tests

```bash
npm test
```

## Tests implementados

* Obtener productos
* Agregar productos al carrito
* Obtener total del carrito

---

# 📦 Persistencia

En esta primera etapa, la persistencia se realiza en memoria utilizando arrays JavaScript.

Los datos se reinician automáticamente al reiniciar el servidor.

---

# 🛠️ Posibles mejoras futuras

* Integración con MongoDB 
* Persistencia real de datos
* Frontend SPA con React
* Autenticación de usuarios
* Validaciones avanzadas
* Deploy del backend
* Tests E2E

---

# 👨‍💻 Autor

Francisco Passarelli
