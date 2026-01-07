import express from "express";
import { getThreads, postThread, getThreadDetail } from "../controllers/threads";
import { authMiddleware } from "../middlewares/auth";
import { likeThread, unlikeThread } from "../controllers/likes";
import { upload } from "../utils/multer";

const router = express.Router();

router.get("/threads", authMiddleware, getThreads);
router.get("/thread/:id", authMiddleware, getThreadDetail);
router.post("/threads", authMiddleware, upload.single("image") ,postThread);
router.post("/threads/:id/like", authMiddleware, likeThread);
router.delete("/threads/:id/like", authMiddleware, unlikeThread);

export default router;