import express from "express";
import { getProfile, updateProfile, getMyThreads } from "../controllers/profile";
import { authMiddleware } from "../middlewares/auth";
import { upload } from "../utils/multer";

const router = express.Router();

router.get("/profile", authMiddleware, getProfile);
router.get("/profile/threads", authMiddleware, getMyThreads);
router.put(
  "/profile",
  authMiddleware,
  upload.fields([
    { name: "photo_profile", maxCount: 1 },
    { name: "cover_photo", maxCount: 1 }
  ]),
  updateProfile
);

export default router;
