import { SITE_NAME } from "@/config/site";
import { AccountPage } from "@/components/auth/AccountPage";

export const metadata = {
  title: `Sign in | ${SITE_NAME}`,
  robots: { index: false },
  description: `Sign in to ${SITE_NAME} to manage your account, delivery addresses, and orders.`,
};

export default function Page({ searchParams }: PageProps<"/login">) {
  return <AccountPage searchParams={searchParams} />;
}
