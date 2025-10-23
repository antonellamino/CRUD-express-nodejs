import express from 'express';
import usersRoutes from "./routes/usersRoutes.js"

const app = express();

app.use(express.json());

app.use("/users", usersRoutes)

const PORT = 3000;


app.listen(PORT, () => {
    console.log(`express server listening on port ${PORT}`);
});