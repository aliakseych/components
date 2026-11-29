import { Suspense } from "react";
import { TokenManager } from "@/components/agent/token-manager";
import { ContentCard } from "@/components/kit/content-card";
import { PageHeader } from "@/components/kit/page-header";
import { BackLink, Gate, Screen } from "@/components/screen";
import { useApi } from "@/lib/use-api";
import { useTitle } from "@/lib/use-title";
import type { AgentToken } from "@/lib/types";

export default function AgentsPage() {
  useTitle("Подключить ИИ");
  return (
    <Screen>
      <BackLink fallback="/account" />
      <Suspense><Agents /></Suspense>
    </Screen>
  );
}

function Agents() {
  const { data: tokens, status } = useApi<{ items: AgentToken[] }>("/agent/tokens/", { auth: true });
  return (
    <Gate status={status}>
      <PageHeader title="Подключить ИИ" description="Claude, ChatGPT или Cursor смогут анализировать ваш счёт и предлагать действия." />
      <ContentCard title="Что может ИИ">
        <ul className="list-disc space-y-1 pl-5 text-sm">
          <li>Смотреть сделки и компании</li>
          <li>Видеть портфель</li>
          <li>Предлагать вложения и пополнения</li>
        </ul>
        <p className="mt-3 text-sm text-muted-foreground">Деньги двигаете только вы: каждое действие подтверждается жестом.</p>
      </ContentCard>
      {tokens && <TokenManager initialTokens={tokens.items} />}
    </Gate>
  );
}
