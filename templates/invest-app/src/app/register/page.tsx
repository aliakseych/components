import Link from "next/link";
import { Logo } from "@/components/logo";
import { Button } from "@/components/kit/tactile-button";
import { ContentCard } from "@/components/kit/content-card";
import { RegisterForm } from "@/components/register-form";
import { Screen } from "@/components/screen";
import { useTitle } from "@/lib/use-title";

export default function RegisterPage() {
  useTitle("Регистрация");
  return (
    <Screen nav={false}>
      <div className="my-auto space-y-6">
        <Logo />
        <ContentCard title="Создать аккаунт">
          <RegisterForm />
        </ContentCard>
        <Button asChild variant="secondary" className="w-full"><Link href="/login">Уже есть аккаунт</Link></Button>
      </div>
    </Screen>
  );
}
