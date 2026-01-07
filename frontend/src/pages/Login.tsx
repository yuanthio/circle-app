import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import logo from "../assets/img/circle-app.png";
import { useEffect, useState } from "react";
import { loginUser } from "@/services/auth";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function Login() {
  const nav = useNavigate();
  const { login } = useAuth();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      nav("/home");
    }
  }, []);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await loginUser(form);

      if (res.code === 200) {
        await login(res.data.token);
        nav("/home");
      } else {
        setErrorMessage(res.message || "Invalid credentials");
      }
    } catch (err: any) {
      setErrorMessage(
        err.response?.data?.message || "Something went wrong"
      );
    }
  };

  return (
    <div className="h-screen w-full flex justify-center items-center bg-zinc-900">
      <Card className="w-full max-w-sm bg-transparent text-white border-none">
        <CardHeader>
          <img src={logo} alt="" />
          <CardTitle className="text-xl">Login to Circle</CardTitle>
        </CardHeader>

        <CardContent className="flex flex-col gap-3">
          {errorMessage && (
            <Alert variant="destructive" className="p-0 bg-transparent border-none">
              <AlertTitle>Login Failed</AlertTitle>
              <AlertDescription>{errorMessage}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <Input
              id="email"
              type="email"
              placeholder="Email"
              required
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            <Input
              id="password"
              type="password"
              placeholder="Password"
              required
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />

            <Button
              variant="secondary"
              type="submit"
              className="w-full rounded-full bg-green-500 cursor-pointer"
            >
              Login
            </Button>
          </form>

          <CardAction className="text-xs w-full">
            Don't have an account yet?
            <Button asChild variant="link" className="text-green-500 text-xs">
              <Link to="/register">Create Account</Link>
            </Button>
          </CardAction>
        </CardContent>
      </Card>
    </div>
  );
}
