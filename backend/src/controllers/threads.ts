import { Request, Response } from "express";
import { prisma } from "../prisma/client";
import { io } from "../app";
import client from "../utils/redisClient";

export async function getThreads(req: Request, res: Response) {
  try {
    const userId = (req as any).user.id;
    const cacheKey = `threads`;
    const cacheThreads = await client.get(cacheKey);
    if (cacheThreads) {
      console.log("CACHE HIT" + cacheThreads);
      return res
        .status(200)
        .json({ code: 200, status: "success", data: JSON.parse(cacheThreads) });
    }
    console.log("CACHE MISS");
    const threads = await prisma.threads.findMany({
      orderBy: { created_at: "desc" },
      include: {
        created_by_thread: {
          select: {
            id: true,
            username: true,
            full_name: true,
            photo_profile: true,
          },
        },
        _count: {
          select: { likes: true, replies: true },
        },
        likes: {
          where: { user_id: userId },
          select: { id: true },
        },
      },
    });

    const formatted = threads.map((t) => ({
      ...t,
      liked_by_user: t.likes.length > 0,
      likes_count: t._count.likes,
      replies_count: t._count.replies,
      created_at: t.created_at,
    }));

    await client.setEx(cacheKey, 60, JSON.stringify(formatted));

    res.json({ data: formatted });
  } catch (err) {
    res.status(500).json({ message: "Gagal mendapatkan data" });
  }
}

export async function getThreadDetail(req: Request, res: Response) {
  try {
    const threadId = Number(req.params.id);
    const userId = (req as any).user.id;

    const thread = await prisma.threads.findUnique({
      where: { id: threadId },
      include: {
        created_by_thread: {
          select: {
            id: true,
            username: true,
            full_name: true,
            photo_profile: true,
          },
        },
        _count: { select: { likes: true, replies: true } },
        likes: {
          where: { user_id: userId },
          select: { id: true },
        },
      },
    });

    if (!thread) {
      return res.status(404).json({
        code: 404,
        status: "error",
        message: "Thread Not Found",
      });
    }

    const formatted = {
      id: thread.id,
      content: thread.content,
      image: thread.image,
      created_at: thread.created_at,
      likes: thread._count.likes,
      replies: thread._count.replies,
      liked_by_user: thread.likes.length > 0,
      user: {
        id: thread.created_by_thread.id,
        username: thread.created_by_thread.username,
        name: thread.created_by_thread.full_name,
        profile_picture: thread.created_by_thread.photo_profile,
      },
    };

    return res.json({
      code: 200,
      status: "success",
      message: "Get Data Thread Successfully",
      data: formatted,
    });
  } catch (error) {
    return res.status(500).json({
      code: 500,
      status: "error",
      message: "Failed to get thread detail",
    });
  }
}

export async function postThread(req: Request, res: Response) {
  try {
    const userId = (req as any).user.id;
    const { content } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : null;

    const newThread = await prisma.threads.create({
      data: {
        content,
        image,
        created_by: userId,
        updated_by: userId,
      },
    });

    const fullThread = await prisma.threads.findUnique({
      where: { id: newThread.id },
      include: {
        created_by_thread: {
          select: {
            id: true,
            username: true,
            full_name: true,
            photo_profile: true,
          },
        },
        _count: {
          select: { likes: true },
        },
        likes: {
          where: { user_id: userId },
          select: { id: true },
        },
      },
    });

    const formatted = {
      ...fullThread,
      liked_by_user: fullThread!.likes.length > 0,
      likes_count: fullThread!._count.likes,
    };

    res.status(201).json({
      code: 200,
      status: "success",
      message: "Thread created successfully",
      thread: formatted,
    });
    io.emit("thread:new", formatted);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Gagal post" });
  }
}
