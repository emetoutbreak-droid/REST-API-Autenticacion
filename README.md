# GA7-220501096-AA5-EV01 — Diseño y Desarrollo de Servicios Web
## API REST de Registro e Inicio de Sesión

---

## 📁 Estructura del Proyecto

```
REST_API/
├── server.js                 → Punto de entrada del servidor
├── package.json              → Configuración del proyecto y dependencias
├── .env                      → Variables de entorno (puerto, MongoDB, JWT)
├── config/
│   └── db.js                 → Conexión a MongoDB con Mongoose
├── models/
│   └── User.js               → Modelo/Esquema del usuario
├── routes/
│   └── auth.js               → Definición de rutas (registro y login)
└── controllers/
    └── authController.js     → Lógica de negocio de autenticación
```

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| Node.js | Entorno de ejecución JavaScript |
| Express.js | Framework web para construir la API |
| MongoDB | Base de datos NoSQL |
| Mongoose | ODM para modelar datos en MongoDB |
| bcryptjs | Cifrado seguro de contraseñas |
| jsonwebtoken (JWT) | Tokens de autenticación |
| dotenv | Gestión de variables de entorno |
| nodemon | Reinicio automático en desarrollo |

---

## 🚀 Pasos para ejecutar el proyecto

### Paso 1 — Requisitos previos
Asegúrate de tener instalado:
- Node.js (v16 o superior): https://nodejs.org
- MongoDB Community Server: https://www.mongodb.com/try/download/community

### Paso 2 — Instalar dependencias
Abre la terminal en la carpeta `REST_API` y ejecuta:
```bash
npm install
```

### Paso 3 — Configurar variables de entorno
Abre el archivo `.env` y ajusta los valores:
```
PORT=3000
MONGO_URI=mongodb://localhost:27017/api_autenticacion
JWT_SECRET=mi_clave_secreta_sena_2024
```

### Paso 4 — Iniciar MongoDB
Asegúrate de que el servicio de MongoDB esté corriendo en tu equipo.

### Paso 5 — Ejecutar el servidor
```bash
# Para desarrollo (con reinicio automático):
npm run dev

# Para producción:
npm start
```

Deberías ver en consola:
```
✅ MongoDB conectado: localhost
🚀 Servidor corriendo en el puerto 3000
📡 URL local: http://localhost:3000
```

---

## 📡 Endpoints de la API

### POST `/api/auth/registro`
Registra un nuevo usuario.

**Body (JSON):**
```json
{
  "nombre": "Juan Pérez",
  "email": "juan@email.com",
  "password": "123456"
}
```

**Respuesta exitosa (201):**
```json
{
  "exito": true,
  "mensaje": "✅ Usuario registrado exitosamente",
  "datos": {
    "id": "64abc...",
    "nombre": "Juan Pérez",
    "email": "juan@email.com",
    "token": "eyJhbGci..."
  }
}
```

---

### POST `/api/auth/login`
Inicia sesión de un usuario existente.

**Body (JSON):**
```json
{
  "email": "juan@email.com",
  "password": "123456"
}
```

**Respuesta exitosa (200):**
```json
{
  "exito": true,
  "mensaje": "✅ Autenticación satisfactoria",
  "datos": {
    "id": "64abc...",
    "nombre": "Juan Pérez",
    "email": "juan@email.com",
    "token": "eyJhbGci..."
  }
}
```

**Respuesta error (401):**
```json
{
  "exito": false,
  "mensaje": "❌ Error en la autenticación: email o contraseña incorrectos"
}
```

---

## 🧪 Pruebas con Postman

1. Abrir Postman
2. Crear nueva petición tipo **POST**
3. URL: `http://localhost:3000/api/auth/registro`
4. En la pestaña **Body** → seleccionar **raw** → formato **JSON**
5. Pegar el JSON con los datos del usuario
6. Hacer clic en **Send**
7. Repetir para el endpoint de login

---

*SENA — Tecnólogo en Análisis y Desarrollo de Software*
