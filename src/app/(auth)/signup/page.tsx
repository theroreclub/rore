import { SITE_NAME } from "@/config/site";
import { AccountPage } from "@/components/auth/AccountPage";

export const metadata = {
  title: `Create an account | ${SITE_NAME}`,
  robots: { index: false },
  description: `Create a ${SITE_NAME} account to save addresses and track your merch orders.`,
};

export default function Page({ searchParams }: PageProps<"/signup">) {
  return <AccountPage signup searchParams={searchParams} />;
}
