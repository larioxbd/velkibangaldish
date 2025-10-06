'use client';
import { useSystem } from "@/lib/system";
import Link from "next/link";

export default function Header() {
  const { settings } = useSystem();
  const logoUrl = settings.site_logo_url;

  return (
    <div className="header">
        <Link href={"/"} className="logo-container">
          {logoUrl ? (<img src={logoUrl} alt={settings.site_name || 'সাইটের নাম'} />) : (<h3> {settings.site_name || 'সাইটের নাম'}</h3>)}
        </Link>

      <a href={`https://wa.me/${settings.customer_service}`} target='_blank' className="customer-service-btn" style={{ marginLeft: "-25px" }}>কাস্টমার সার্ভিস</a>
    </div>
  );
}