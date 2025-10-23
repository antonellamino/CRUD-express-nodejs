# CRUD  hecho con Express y NodeJS

Este proyecto es una API simple construida con Node.js y Express que permite realizar operaciones CRUD (crear, leer, actualizar y eliminar) sobre una lista de usuarios almacenados en un archivo JSON.

## Tecnologías utilizadas
- Node.js
- Express
- JavaScript (ES Modules)
- File System (fs)

## Cómo ejecutar el proyecto

1. Clonar el repositorio:
   ```bash
      git clone https://github.com/tuusuario/crud-express-nodejs.git
   ```

2. Instalar dependencias
     ```bash
        npm install
    ```

4. Ejecutar el servidor
    ```bash
        npm start
   ```

6. EL servidor se ejecutará en 
   http://localhost:3000
   

###  🔗 **Rutas disponibles**

| Método | Ruta           | Descripción                |
|--------|----------------|----------------------------|
| GET    | /users         | Obtiene todos los usuarios |
| GET    | /users/:id     | Obtiene un usuario por ID  |
| POST   | /users         | Crea un nuevo usuario      |
| PUT    | /users/:id     | Actualiza un usuario       |
| DELETE | /users/:id     | Elimina un usuario         |


## Estructura del proyecto
crud-express-nodejs/  
├── controllers/  
│   └── usersController.js  
├── data/  
│   └── users.json  
├── routes/  
│   └── usersRoutes.js  
├── utils/  
│   └── fileHandler.js  
├── server.js  
└── package.json