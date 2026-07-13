# ExamenFinalFabianaMendoza — Videoclub (Node.js + Express + MySQL)

CRUD completo (alta, baja, modificación, búsqueda) sobre la tabla **socios**, conectado a tu base de datos MySQL real.

## Requisitos
- **Node.js** instalado (https://nodejs.org — bajate la versión LTS)
- **MySQL** corriendo (por ejemplo, vía XAMPP — solo necesitás el módulo MySQL prendido, Apache no hace falta acá)

## Pasos para correrlo

### 1. Crear la base de datos
Abrí phpMyAdmin (o tu cliente de MySQL preferido) y ejecutá el script `sql/videoclub.sql`. Esto crea la base `videoclub` con todas las tablas y 2 socios de ejemplo.

### 2. Configurar la conexión
Abrí `config/db.js` y ajustá usuario/contraseña si tu MySQL no es el típico de XAMPP (`root` sin contraseña).

### 3. Instalar dependencias
Abrí la terminal en VS Code, parate en la carpeta del proyecto y corré:
```
npm install
```
Esto descarga Express y el driver de MySQL (mysql2). Se crea una carpeta `node_modules` — es normal, no la toques.

### 4. Levantar el servidor
```
npm start
```
Deberías ver en la terminal:
```
🎬 Servidor corriendo en http://localhost:3000
✅ Conexión a MySQL (base "videoclub") establecida correctamente.
```
Si en cambio ves un ❌, revisá que MySQL esté corriendo y que los datos en `config/db.js` sean correctos.

### 5. Abrir en el navegador
Andá a: **http://localhost:3000**

Dejá la terminal abierta mientras usás la app — ahí vive el servidor. Para cortarlo, `Ctrl + C` en la terminal.

## Estructura del proyecto

```
ExamenFinal_Node/
├── server.js              → arranca Express y sirve todo
├── config/db.js           → conexión (pool) a MySQL
├── routes/socios.js       → API REST: GET/POST/PUT/DELETE /api/socios
├── public/
│   ├── index.html
│   ├── css/style.css
│   └── js/app.js          → frontend, habla con la API vía fetch()
├── sql/videoclub.sql       → script de creación de la base completa
└── package.json
```

## Cómo funciona la conexión (para entender qué hace cada parte)

1. El **navegador** (public/js/app.js) nunca toca MySQL directamente — le pide datos al servidor con `fetch('/api/socios')`.
2. El **servidor Node/Express** (routes/socios.js) recibe esa petición, ejecuta la consulta SQL contra MySQL usando el driver `mysql2`, y devuelve el resultado como JSON.
3. El navegador dibuja esos datos en la tabla.

Esta separación (frontend ↔ API ↔ base de datos) es el mismo patrón que usarías con PHP, solo que acá todo el código —tanto cliente como servidor— está en JavaScript.

## Indicadores cubiertos
- ✅ Alta (POST /api/socios)
- ✅ Baja (DELETE /api/socios/:id, con confirmación)
- ✅ Búsqueda (GET /api/socios?q=...)
- ✅ Modificación (PUT /api/socios/:id)
- ✅ Dashboard con menú principal a los módulos
