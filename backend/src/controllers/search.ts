import { Request, Response } from "express";
import { prisma } from "../prisma/client";

export async function searchUsers(req: Request, res: Response) {
  try {
    const keyword = req.query.keyword as string;
    const userId = (req as any).user.id;

    if (!keyword || keyword.trim() === "") {
      return res.status(400).json({
        status: "error",
        message: "Query 'keyword' is required",
      });
    }

    const users = await prisma.users.findMany({
      where: {
        id: { not: userId },
        OR: [
          { username: { contains: keyword, mode: "insensitive" } },
          { full_name: { contains: keyword, mode: "insensitive" } },
        ],
      },
      select: {
        id: true,
        username: true,
        full_name: true,
        photo_profile: true,
        follower: { select: { follower_id: true } },
      },
      orderBy: { username: "asc" },
    });

    const following = await prisma.follow.findMany({
      where: { follower_id: userId },
      select: { following_id: true },
    });

    const followingIds = following.map(f => f.following_id);

    const formatted = users.map((u) => ({
      id: u.id,
      username: u.username,
      name: u.full_name,
      avatar: u.photo_profile,
      followers: u.follower.length,
      is_following: followingIds.includes(u.id), // 👈 PENTING
    }));

    return res.json({
      status: "success",
      data: { users: formatted },
    });
  } catch (err) {
    return res.status(500).json({
      status: "error",
      message: "Failed to fetch user data.",
    });
  }
}

