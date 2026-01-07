import { Request, Response } from "express";
import { prisma } from "../prisma/client";
import { io } from "../app";

export async function getProfile(req: Request, res: Response) {
  try {
    const userId = (req as any).user.id;

    const followingCount = await prisma.follow.count({
      where: { follower_id: userId }, 
    });

    const followerCount = await prisma.follow.count({
      where: { following_id: userId }, 
    });

    const user = await prisma.users.findUnique({
      where: { id: userId },
      select: {
        id: true,
        username: true,
        full_name: true,
        photo_profile: true,
        cover_photo: true,
        bio: true,
      },
    });

    if (!user) return res.status(404).json({ message: "User not found" });

    return res.json({
      id: user.id,
      username: user.username,
      name: user.full_name,
      photo_profile: user.photo_profile
        ? `/uploads/${user.photo_profile}`
        : null,
      cover_photo: user.cover_photo ? `/uploads/${user.cover_photo}` : null,
      bio: user.bio,
      follower_count: followerCount,
      following_count: followingCount,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
}

export async function updateProfile(req: Request, res: Response) {
  try {
    const userId = (req as any).user.id;
    const { username, full_name, bio } = req.body;

    const photo_profile =
      req.files && (req.files as any).photo_profile
        ? (req.files as any).photo_profile[0].filename
        : undefined;

    const cover_photo =
      req.files && (req.files as any).cover_photo
        ? (req.files as any).cover_photo[0].filename
        : undefined;

    const updated = await prisma.users.update({
      where: { id: userId },
      data: {
        username,
        full_name,
        bio,
        photo_profile: photo_profile ?? undefined,
        cover_photo: cover_photo ?? undefined,
        updated_by: userId,
      },
      include: { follower: true, following: true },
    });

    const updatedData = {
      id: updated.id,
      username: updated.username,
      name: updated.full_name,
      bio: updated.bio,
      photo_profile: updated.photo_profile
        ? `/uploads/${updated.photo_profile}`
        : null,
      cover_photo: updated.cover_photo
        ? `/uploads/${updated.cover_photo}`
        : null,
      follower_count: updated.follower.length,
      following_count: updated.following.length,
    };

    io.emit("profile:update", { userId, updatedData });

    return res.json({
      message: "Profile updated successfully",
      data: updatedData,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
}

export async function getMyThreads(req: Request, res: Response) {
  try {
    const userId = (req as any).user.id;

    const threads = await prisma.threads.findMany({
      where: { created_by: userId },
      orderBy: { created_at: "desc" },
      select: {
        id: true,
        content: true,
        image: true,
        created_at: true,
        likes: true,
        replies: true,
        created_by_thread: {
          select: {
            id: true,
            username: true,
            full_name: true,
            photo_profile: true,
          },
        },
      },
    });

    const formatted = threads.map((t) => ({
      id: t.id,
      content: t.content,
      image: t.image,
      created_at: t.created_at,
      likes_count: t.likes.length,
      replies_count: t.replies.length,
      created_by_thread: t.created_by_thread,
    }));

    return res.json({ threads: formatted });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal Server Error" });
  }
}
