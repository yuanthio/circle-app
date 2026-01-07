import express from "express";
import { authMiddleware } from "../middlewares/auth";
import { getFollows, followUser, unfollowUser, getSuggestedFollows } from "../controllers/follows";

const router = express.Router();

router.get("/follows", authMiddleware, getFollows);
router.get("/follows/suggested", authMiddleware, getSuggestedFollows);
router.post("/follows", authMiddleware, followUser);
router.delete("/follows", authMiddleware, unfollowUser);

export default router;
