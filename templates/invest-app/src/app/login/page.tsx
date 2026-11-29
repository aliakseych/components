import Link from "next/link";
import { Suspense } from "react";
import { LoginForm } from "@/components/login-form";
import { Logo } from "@/components/logo";
import { Button } from "@/components/kit/tactile-button";
import { ContentCard } from "@/components/kit/content-card";
import { Screen } from "@/components/screen";
import { useTitle } from "@/lib/use-title";

export default function LoginPage() {
  useTitle("Вход");
  return (
    <Screen nav={false}>
      <div className="my-auto space-y-6">
        <Logo />
        <ContentCard title="Вход" description="Демо-профиль заполнен: деньги ненастоящие.">
          <Suspense><LoginForm /></Suspense>
        </ContentCard>
        <Button asChild variant="secondary" className="w-full"><Link href="/register">Создать аккаунт</Link></Button>
      </div>
    </Screen>
  );
}
