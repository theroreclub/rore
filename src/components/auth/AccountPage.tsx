import { Suspense } from "react";
import { AccountForm } from "./AccountForm";
import { returnPath } from "@/lib/return-path";

type Props = { signup?: boolean; searchParams: Promise<Record<string, string | string[] | undefined>> };

async function RequestedForm({ signup, searchParams }: Props) {
  const params = await searchParams;
  const destination = returnPath(typeof params.callbackUrl === "string" ? params.callbackUrl : null);
  return <AccountForm signup={signup} destination={destination} registered={params.registered === "1"} />;
}

export function AccountPage(props: Props) {
  return <Suspense fallback={<AccountForm signup={props.signup} />}><RequestedForm {...props} /></Suspense>;
}
