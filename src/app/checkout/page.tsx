import type { Metadata } from "next";
import { Suspense } from "react";
import CheckoutClient from "@/components/checkout/CheckoutClient";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Secure checkout",
  description:
    "Complete your Studio Ayena order — white-glove delivery, insured transit and installation by our fitters.",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <div className="pt-[100px] md:pt-[112px]">
      <div className="border-b border-ink/10 bg-parchment/40">
        <div className="shell flex flex-wrap items-center justify-between gap-3 py-2.5">
          <p className="text-[9px] tracking-[0.18em] text-ink/50 uppercase">
            <span className="text-sage">●</span> A curator is online · average reply
            in 9 minutes
          </p>
          <p className="text-[9px] tracking-[0.18em] text-ink/40 uppercase">
            <Link href="/shipping" className="transition-colors hover:text-ink">
              Delivery & returns
            </Link>
            <span className="mx-2">/</span>
            <Link href="/care" className="transition-colors hover:text-ink">
              Care & installation
            </Link>
          </p>
        </div>
      </div>
      <Suspense
        fallback={
          <div className="shell py-24 text-center text-[11px] tracking-[0.2em] text-ink/40 uppercase">
            Preparing your checkout…
          </div>
        }
      >
        <CheckoutClient />
      </Suspense>
    </div>
  );
}
