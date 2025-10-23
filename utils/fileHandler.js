import { writeFile } from 'fs';

export function saveUsers(users, res, message) {
    writeFile('./data/users.json', JSON.stringify(users, null, 2), err => {
        if (err) {
            console.log("Error guardando archivo", err);
            return res.status(500).json({ message: "Error del servidor"});
        }
        return res.status(200).json({ message });
    });
};