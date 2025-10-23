import users from "../data/users.json" with { type: "json" };
import { saveUsers } from "../utils/fileHandler.js";


//obtener a todos los usuarios
export const getUsers = (req, res) => {
    return res.json(users);
};


//obtener un usuario por id
export const getUserById = (req, res) => {
    const id = Number(req.params.id); //se asume que el id es un numero
    const user = users.find(u => u.id == req.params.id);
    if (user == undefined) {
        return res.status(404).json({ "message": `No se encontró un usuario con el id ${id}` });
    }
    return res.json(user);
};


//agregar un usuario
export const addUser = (req, res) => {
    const idJSON = users[users.length - 1].id + 1; //se asume que el json no esta vacio

    const data = { "id": idJSON, ...req.body };
    if (data === '') {
        return res.status(400).json({ "message": "error al agregar usuario" });
    }
    users.push(data);
    saveUsers(users, res, "usuario agregado exitosamente");
};


//actualizar un usuario
export const updateUser = (req, res) => {
    const idUser = Number(req.params.id);
    const userIndex = users.findIndex( u => u.id === idUser);

    if(userIndex == -1){
        return res.status(404).json({ "message": "Usuario no encontrado"});
    }
    users[userIndex] = {...users[userIndex], ...req.body};
    saveUsers(users, res, "usuario actualizado exitosamente");

};

export const deleteUser = (req, res) => {
    const idUser = Number(req.params.id);
    const userIndex = users.findIndex(u => u.id === idUser);
    if(userIndex === -1){
        return res.status(404).json({ "message": "usuario no econtrado"});
    }
    users.splice(userIndex, 1);
    saveUsers(users, res, "usuario eliminado exitosamente");
};