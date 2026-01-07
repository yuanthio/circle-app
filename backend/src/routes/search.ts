import express from "express";
import { searchUsers } from "../controllers/search";
import { authMiddleware } from "../middlewares/auth";

const router = express.Router();

router.get("/search", authMiddleware, searchUsers);

export default router;
