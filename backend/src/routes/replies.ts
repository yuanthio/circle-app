import express from "express";
import { authMiddleware } from "../middlewares/auth";
import { getThreadReplies, postReply } from "../controllers/replies";
import { upload } from "../utils/multer";

const router = express.Router();

router.get("/reply", authMiddleware, getThreadReplies);
router.post("/reply", authMiddleware, upload.single("image"), postReply);

export default router;
