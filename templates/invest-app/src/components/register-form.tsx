"use client";

import { resetClientSession } from "@/lib/client-session";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FormField } from "@/components/kit/form-field";
import { Button } from "@/components/kit/tactile-button";
import { Input } from "@/components/ui/input";
import { api, ApiError } from "@/lib/api";
import type { Investor } from "@/lib/types";

export function RegisterForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    setError("");
    try {
      await api<Investor>("/auth/register/", { method: "POST", body: JSON.stringify({ name, phone, password }) });
      await resetClientSession();
      router.push("/onboarding");
      router.refresh();
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Не удалось создать аккаунт");
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <FormField label="Имя">
        <Input autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} />
      </FormField>
      <FormField label="Телефон">
        <Input type="tel" inputMode="tel" autoComplete="tel" placeholder="+998 90 123 45 67" required value={phone} onChange={(e) => setPhone(e.target.value)} />
      </FormField>
      <FormField label="Пароль" hint="Не меньше 6 символов" error={error || undefined}>
        <Input type="password" autoComplete="new-password" minLength={6} required value={password} onChange={(e) => setPassword(e.target.value)} />
      </FormField>
      <Button type="submit" className="w-full" disabled={pending}>{pending ? "Создаём…" : "Создать аккаунт"}</Button>
    </form>
  );
}
