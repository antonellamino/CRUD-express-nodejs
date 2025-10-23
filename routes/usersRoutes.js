import { Router } from "express";
import {getUsers, getUserById, addUser, updateUser, deleteUser } from "../controllers/usersController.js";

const router = Router();

router.get("/", getUsers);
router.get("/:id", getUserById);
router.post("/", addUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

export default router;
