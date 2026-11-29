import { storeMetadata } from "@/lib/store-metadata";
import { SITE_NAME } from "@/config/site";
import { business } from "@/config/business";
import { SupportEmail, WhatsApp } from "@/components/layout/BusinessContact";

export const metadata = storeMetadata(`Contact | ${SITE_NAME}`,
  "Contact customer support about sizing, payments, delivery or returns.", "/contact");

export default function Page() {
  return (
    <div className="privacy-page"><article>
      <h1>Contact {SITE_NAME}</h1>
      <h2>Customer support</h2>
      <p>Email <SupportEmail /> or reach us on WhatsApp at <WhatsApp />. For an existing purchase, include your order number and the email you used at checkout. For sizing help, include the product name and colour.</p>
      <h2>Business address</h2>
      <p>{business.name}<br />{business.address}</p>
      <h2>Raise a grievance</h2>
      <p>Grievance officer: {business.grievanceOfficer}. Include your order reference, a description of the issue and the outcome you are seeking.</p>
    </article></div>
  );
}
