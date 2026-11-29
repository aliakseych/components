import Link from "next/link";
import { SearchX } from "lucide-react";
import { EmptyState } from "@/components/kit/empty-state";
import { Button } from "@/components/kit/tactile-button";
import { Screen } from "@/components/screen";
import { useTitle } from "@/lib/use-title";
import type { Route } from "@/shims/router";
import AccountAgentsPage from "@/app/account/agents/page";
import AccountPage from "@/app/account/page";
import CompanyPage from "@/app/companies/[id]/page";
import DealPage from "@/app/deals/[id]/page";
import ClosedDealsPage from "@/app/deals/closed/page";
import DealsPage from "@/app/deals/page";
import LoginPage from "@/app/login/page";
import OfflinePage from "@/app/offline/page";
import OnboardingPage from "@/app/onboarding/page";
import HomePage from "@/app/page";
import PoolPage from "@/app/pools/[key]/page";
import PortfolioPage from "@/app/portfolio/[id]/page";
import RegisterPage from "@/app/register/page";

export const routes: Route[] = [
  { path: "/", Component: HomePage },
  { path: "/deals", Component: DealsPage },
  { path: "/deals/closed", Component: ClosedDealsPage },
  { path: "/deals/:id", Component: DealPage },
  { path: "/pools/:key", Component: PoolPage },
  { path: "/companies/:id", Component: CompanyPage },
  { path: "/portfolio/:id", Component: PortfolioPage },
  { path: "/account", Component: AccountPage },
  { path: "/account/agents", Component: AccountAgentsPage },
  { path: "/login", Component: LoginPage },
  { path: "/register", Component: RegisterPage },
  { path: "/onboarding", Component: OnboardingPage },
  { path: "/offline", Component: OfflinePage },
];

export function NotFoundPage() {
  useTitle("Не найдено");
  return (
    <Screen>
      <EmptyState icons={[SearchX]} title="Страница не найдена" description="Возможно, ссылка устарела или адрес введён с ошибкой." action={<Button asChild><Link href="/">На главную</Link></Button>} />
    </Screen>
  );
}
