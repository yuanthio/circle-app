import express from "express";
import { handleLogin, handleRegister } from "../controllers/auth";
import { authMiddleware } from "../middlewares/auth";

const router = express.Router();

router.post("/auth/register", handleRegister);
router.post("/auth/login", handleLogin);

router.get("/home", authMiddleware, (req, res) => {
  res.json({
    status: "success",
    message: "Welcome to Home Page (protected)",
    user: (req as any).user,
  });
});

export default router;