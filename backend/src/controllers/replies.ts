import { prisma } from "../prisma/client";
import { Request, Response } from "express";
import { io } from "../app";

export async function getThreadReplies(req: Request, res: Response) {
  try {
    const threadId = Number(req.query.thread_id);

    if (!threadId) {
      return res.status(400).json({
        code: 400,
        status: "error",
        message: "thread_id is required",
      });
    }

    const replies = await prisma.replies.findMany({
      where: { thread_id: threadId },
      orderBy: { created_at: "desc" },
      include: {
        user: {
          select: {
            id: true,
            username: true,
            full_name: true,
            photo_profile: true,
          },
        },
      },
    });

    const formatted = replies.map((r) => ({
      id: r.id,
      content: r.content,
      image: r.image,
      created_at: r.created_at,
      user: {
        id: r.user.id,
        username: r.user.username,
        name: r.user.full_name,
        profile_picture: r.user.photo_profile,
      },
    }));

    return res.json({
      code: 200,
      status: "success",
      message: "Get Data Thread Successfully",
      data: {
        replies: formatted,
      },
    });
  } catch (err) {
    return res.status(500).json({
      code: 500,
      status: "error",
      message: "Failed to get replies",
    });
  }
}

export async function postReply(req: Request, res: Response) {
  try {
    const userId = (req as any).user.id;
    const threadId = Number(req.query.thread_id);

    if (!threadId) {
      return res.status(400).json({
        code: 400,
        status: "error",
        message: "thread_id is required",
      });
    }

    const { content } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : null;

    if (!content) {
      return res.status(400).json({
        code: 400,
        status: "error",
        message: "Content is required",
      });
    }

    const reply = await prisma.replies.create({
      data: {
        thread_id: threadId,
        user_id: userId,
        content,
        image,
        created_by: userId,
        updated_by: userId,
      },
      include: {
        user: {
          select: {
            id: true,
            username: true,
            full_name: true,
            photo_profile: true,
          },
        },
      },
    });

    await prisma.threads.update({
      where: { id: threadId },
      data: {
        number_of_replies: {
          increment: 1,
        },
      },
    });

    const formattedReply = {
      id: reply.id,
      content: reply.content,
      image: reply.image,
      created_at: reply.created_at,
      user: {
        id: reply.user.id,
        username: reply.user.username,
        name: reply.user.full_name,
        profile_picture: reply.user.photo_profile,
      },
    };

    io.emit("reply:new", {
      threadId,
      reply: formattedReply,
    });

    return res.json({
      code: 200,
      status: "success",
      message: "reply berhasil diposting.",
      data: {
        tweet: formattedReply,
      },
    });

  } catch (err) {
    console.log(err);
    return res.status(500).json({
      code: 500,
      status: "error",
      message: "Invalid thread content",
    });
  }
}
