"use client";

import { resetClientSession } from "@/lib/client-session";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { Button } from "@/components/kit/tactile-button";
import { api } from "@/lib/api";

export function LogoutButton() {
  const router = useRouter();
  return (
    <Button
      variant="secondary"
      className="w-full"
      onClick={async () => {
        await api("/auth/logout/", { method: "POST" });
        // The cached home page may still hold the balance: clear it before leaving.
        await resetClientSession();
        router.push("/login");
        router.refresh();
      }}
    >
      <LogOut />
      Выйти
    </Button>
  );
}
