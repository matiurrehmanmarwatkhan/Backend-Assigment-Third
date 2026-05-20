import { Router } from "express";
import { createUser, getAllUsers, getSingleUser } from "../controllers/user.js";

const router = Router();

router.post("/user", createUser);
router.get("/users", getAllUsers);
router.get("/user/:id", getSingleUser);

export default router;
