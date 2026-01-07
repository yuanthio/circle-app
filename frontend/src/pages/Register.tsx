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
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { registerUser } from "@/services/auth";
import { useAuth } from "@/hooks/useAuth";

// SHADCN ALERT
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";

export default function Register() {
  const nav = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    username: "",
    full_name: "",
    email: "",
    password: "",
  });

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      nav("/home");
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await registerUser(form);

      if (res.code === 200) {
        await login(res.data.token);
        nav("/home");
      } else {
        setErrorMessage(res.message || "Registration failed");
      }
    } catch (err: any) {
      setErrorMessage(
        err.response?.data?.message || err.message || "Something went wrong"
      );
    }
  };

  return (
    <div className="h-screen w-full flex justify-center items-center bg-zinc-900">
      <Card className="w-full max-w-sm bg-transparent text-white border-none">
        <CardHeader>
          <img src={logo} alt="" />
          <CardTitle className="text-xl">Create account Circle</CardTitle>
        </CardHeader>

        <CardContent className="flex flex-col gap-3">
          {errorMessage && (
            <Alert variant="destructive" className="p-0 bg-transparent border-none">
              <AlertTitle>Registration Failed</AlertTitle>
              <AlertDescription>{errorMessage}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <Input
              type="text"
              placeholder="Username"
              required
              onChange={(e) => setForm({ ...form, username: e.target.value })}
            />
            <Input
              type="text"
              placeholder="Full Name"
              required
              onChange={(e) => setForm({ ...form, full_name: e.target.value })}
            />
            <Input
              type="email"
              placeholder="Email"
              required
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <Input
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
              Create
            </Button>
          </form>

          <CardAction className="text-xs w-full">
            Already have account?
            <Button asChild variant="link" className="text-green-500 text-xs">
              <Link to="/login">Login</Link>
            </Button>
          </CardAction>
        </CardContent>
      </Card>
    </div>
  );
}
