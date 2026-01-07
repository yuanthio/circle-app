import { Request, Response } from "express";
import { prisma } from "../prisma/client";
import { io } from "../app";

export async function getFollows(req: Request, res: Response) {
  try {
    const userId = (req as any).user.id;
    const type = req.query.type;

    if (!type)
      return res.status(400).json({
        status: "error",
        message: "Query 'type' required (followers | following)",
      });

    if (type === "followers") {
      const allUsers = await prisma.users.findMany({
        where: { id: { not: userId } },
        select: {
          id: true,
          username: true,
          full_name: true,
          photo_profile: true,
        },
      });

      const following = await prisma.follow.findMany({
        where: { follower_id: userId },
        select: { following_id: true },
      });

      const followingIds = following.map((f) => f.following_id);

      const formatted = allUsers.map((u) => ({
        id: u.id,
        username: u.username,
        name: u.full_name,
        avatar: u.photo_profile,
        is_following: followingIds.includes(u.id),
      }));

      return res.json({
        status: "success",
        data: { followers: formatted },
      });
    }

    if (type === "following") {
      const following = await prisma.follow.findMany({
        where: { follower_id: userId },
        include: {
          following_user: {
            select: {
              id: true,
              username: true,
              full_name: true,
              photo_profile: true,
            },
          },
        },
      });

      const formatted = following.map((f) => ({
        id: f.following_user.id,
        username: f.following_user.username,
        name: f.following_user.full_name,
        avatar: f.following_user.photo_profile,
        is_following: true,
      }));

      return res.json({
        status: "success",
        data: { following: formatted },
      });
    }

    return res.status(400).json({
      status: "error",
      message: "type must be 'followers' or 'following'",
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      status: "error",
      message: "Failed to fetch follower data. Please try again later.",
    });
  }
}

export async function getSuggestedFollows(req: Request, res: Response) {
  try {
    const userId = (req as any).user.id;

    // 1️⃣ Ambil semua user kecuali current user
    const allUsers = await prisma.users.findMany({
      where: { id: { not: userId } },
      select: {
        id: true,
        username: true,
        full_name: true,
        photo_profile: true,
      },
    });

    // 2️⃣ Ambil user yang sudah di-follow
    const following = await prisma.follow.findMany({
      where: { follower_id: userId },
      select: { following_id: true },
    });
    const followingIds = following.map((f) => f.following_id);

    // 3️⃣ Hitung jumlah followers tiap user
    const followerCounts = await prisma.follow.groupBy({
      by: ["following_id"],
      _count: { follower_id: true },
    });
    const followerMap = new Map(
      followerCounts.map((f) => [f.following_id, f._count.follower_id])
    );

    // 4️⃣ Teman dari teman (user yang di-follow temanmu tapi belum kamu follow)
    const friendsOfFriends = await prisma.follow.findMany({
      where: { follower_id: { in: followingIds }, NOT: { following_id: userId } },
      select: { following_id: true },
    });
    const friendsOfFriendsIds = friendsOfFriends.map((f) => f.following_id);

    // 5️⃣ Filter & format
    const suggested = allUsers
      .filter((u) => !followingIds.includes(u.id)) // belum di-follow
      .map((u) => ({
        id: u.id,
        username: u.username,
        name: u.full_name,
        avatar: u.photo_profile,
        is_following: false,
        followersCount: followerMap.get(u.id) || 0,
        isFriendOfFriend: friendsOfFriendsIds.includes(u.id),
      }))
      // urutkan: teman dari teman dulu, lalu follower terbanyak
      .sort((a, b) => {
        if (a.isFriendOfFriend && !b.isFriendOfFriend) return -1;
        if (!a.isFriendOfFriend && b.isFriendOfFriend) return 1;
        return b.followersCount - a.followersCount;
      })
      .slice(0, 10); // batasi jumlah suggested

    return res.json({
      status: "success",
      data: { suggested },
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      status: "error",
      message: "Failed to fetch suggested follows.",
    });
  }
}

export async function followUser(req: Request, res: Response) {
  try {
    const followerId = (req as any).user.id;
    const { followed_user_id } = req.body;

    if (!followed_user_id)
      return res.status(400).json({
        status: "error",
        message: "'followed_user_id' required",
      });

    await prisma.follow.create({
      data: {
        follower_id: followerId,
        following_id: followed_user_id,
        created_by: followerId,
        updated_by: followerId,
      },
    });

    // Emit update with payload
    io.emit("follow:update", {
      followerId,
      followedUserId: followed_user_id,
      type: "follow",
    });

    return res.json({
      status: "success",
      message: "You have successfully followed the user.",
      data: {
        user_id: followed_user_id,
        is_following: true,
      },
    });
  } catch (err) {
    return res.status(500).json({
      status: "error",
      message: "Failed to follow the user. Please try again later.",
    });
  }
}

export async function unfollowUser(req: Request, res: Response) {
  try {
    const followerId = (req as any).user.id;
    const { followed_id } = req.body;

    if (!followed_id)
      return res.status(400).json({
        status: "error",
        message: "'followed_id' required",
      });

    await prisma.follow.deleteMany({
      where: {
        follower_id: followerId,
        following_id: followed_id,
      },
    });

    io.emit("follow:update", {
      followerId,
      followedUserId: followed_id,
      type: "unfollow",
    });

    return res.json({
      status: "success",
      message: "You have successfully unfollowed the user.",
      data: {
        user_id: followed_id,
        is_following: false,
      },
    });
  } catch (err) {
    return res.status(500).json({
      status: "error",
      message: "Failed to unfollow the user. Please try again later.",
    });
  }
}

