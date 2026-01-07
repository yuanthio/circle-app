import { Request, Response } from "express";
import { prisma } from "../prisma/client";
import { io } from "../app";

export async function likeThread(req: Request, res: Response) {
  try {
    const userId = (req as any).user.id;
    const threadId = Number(req.params.id);

    await prisma.likes.create({
      data: {
        user_id: userId,
        thread_id: threadId,
        created_by: userId,
      },
    });

    res.json({ message: "Thread liked" });
    io.emit("thread:liked", { threadId, userId });
  } catch (err: any) {
    if (err.code === "P2002") {
      return res.status(400).json({ message: "Already liked" });
    }
    return res.status(500).json({ message: "Failed to like thread" });
  }
}

export async function unlikeThread(req: Request, res: Response) {
  try {
    const userId = (req as any).user.id;
    const threadId = Number(req.params.id);

    await prisma.likes.delete({
      where: {
        user_id_thread_id: {
          user_id: userId,
          thread_id: threadId,
        },
      },
    });

    res.json({ message: "Thread unliked" });
    io.emit("thread:unliked", { threadId, userId });
  } catch (err) {
    return res.status(500).json({ message: "Failed to unlike thread" });
  }
}
