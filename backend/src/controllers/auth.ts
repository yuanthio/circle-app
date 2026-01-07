import { Request, Response } from "express";
import { loginUser, registerUser } from "../services/auth";
import { signToken } from "../utils/jwt";
import { loginSchema, registerSchema } from "../validation/auth";

export async function handleRegister(req: Request, res: Response) {
  try {
    const { error } = registerSchema.validate(req.body);
    if (error) {
      res.status(400).json({ code: 400, message: error.message });
      return;
    }

    const { username, full_name, email, password } = req.body;

    try {
      const data = await registerUser(username, full_name, email, password);
      const token = signToken({
        id: data.id,
        username: data.username,
        full_name: data.full_name,
        email: data.email,
      });

      res.status(201).json({
        code: 200,
        status: "success",
        message: "Registrasi berhasil. Akun berhasil dibuat.",
        data: {
          user_id: data.id,
          username: data.username,
          email: data.email,
          token,
        },
      });
    } catch (err: any) {
      // CEK ERROR PRISMA EMAIL SUDAH TERDAFTAR
      if (
        err.code === "P2002" &&
        err.meta?.target?.includes("email")
      ) {
        return res.status(400).json({
          code: 400,
          status: "error",
          message: "Email already registered",
        });
      }

      return res.status(400).json({
        code: 400,
        status: "error",
        message: err.message || "Registration failed",
      });
    }
  } catch {
    return res.status(500).json({
      code: 500,
      status: "error",
      message: "Server error",
    });
  }
}

export async function handleLogin(req: Request, res: Response) {
  try {
    const { error } = loginSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ code: 400, message: error.message });
    }

    const { email, password } = req.body;

    try {
      const data = await loginUser(email, password);
      const token = signToken({ id: data.id, email: data.email });

      return res.status(200).json({
        code: 200,
        status: "success",
        message: "Login successful.",
        data: {
          user_id: data.id,
          username: data.username,
          email: data.email,
          token,
        },
      });

    } catch (err: any) {
      return res.status(400).json({
        code: 400,
        status: "error",
        message: err.message || "Invalid credentials",
      });
    }
  } catch {
    return res.status(500).json({
      code: 500,
      status: "error",
      message: "Server error",
    });
  }
}

