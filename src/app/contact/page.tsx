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
      {business.email && <p>Email <SupportEmail /></p>}
      {business.whatsapp && <p>WhatsApp <WhatsApp /></p>}
      {!business.email && !business.whatsapp && <p>Message us on <a href="https://www.instagram.com/theroreclub/">Instagram</a>.</p>}
      <p>For an existing purchase, include your order number. For sizing help, include the product name and colour.</p>
      {business.address && <><h2>Business address</h2><p>{business.name && <>{business.name}<br /></>}{business.address}</p></>}
      <h2>Raise a grievance</h2>
      {business.grievanceOfficer && <p>Grievance officer: {business.grievanceOfficer}</p>}
      <p>Contact customer support above with your order reference, the issue and the outcome you are seeking.</p>
    </article></div>
  );
}
