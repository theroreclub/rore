import { SITE_NAME } from "@/config/site";
export const metadata = {
  title: `Shopping bag | ${SITE_NAME}`,
  description: "Review your merch, sizes, quantities, and shipping before checkout.",
  robots: { index: false },
};

export default function BagLayout({ children }: { children: React.ReactNode }) {
  return children;
}
