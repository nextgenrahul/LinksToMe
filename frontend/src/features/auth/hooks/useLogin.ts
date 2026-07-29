// src/features/auth/hooks/useLogin.ts
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { loginApi } from "../api/login.api";

export function useLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      await loginApi({ email, password });

      navigate("/", { replace: true });
    } catch (error) {
      alert((error as Error).message);
    }
  }

  return {
    email,
    password,
    setEmail,
    setPassword,
    handleSubmit,
  };
}
