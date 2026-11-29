"use client";

import { resetClientSession } from "@/lib/client-session";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { FormField } from "@/components/kit/form-field";
import { Button } from "@/components/kit/tactile-button";
import { Input } from "@/components/ui/input";
import { api, ApiError } from "@/lib/api";
import type { Investor } from "@/lib/types";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [phone, setPhone] = useState("998901234567");
  const [password, setPassword] = useState("demo1234");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    setError("");
    try {
      await api<Investor>("/auth/login/", { method: "POST", body: JSON.stringify({ phone, password }) });
      // Cached pages of the guest or previous user are no longer valid.
      await resetClientSession();
      const next = searchParams.get("next");
      router.push(next?.startsWith("/") && !next.startsWith("//") ? next : "/");
      router.refresh();
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Не удалось войти");
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <FormField label="Телефон">
        <Input type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
      </FormField>
      <FormField label="Пароль" error={error || undefined}>
        <Input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </FormField>
      <Button type="submit" className="w-full" disabled={pending}>{pending ? "Входим…" : "Войти"}</Button>
    </form>
  );
}
