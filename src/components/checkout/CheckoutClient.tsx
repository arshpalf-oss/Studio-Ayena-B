"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { ArrowLeft, ArrowRight, Check, Lock, Shield, Truck } from "../Icons";

type Step = 0 | 1 | 2;

const steps = ["Delivery", "Payment", "Confirmation"] as const;

type Form = {
  email: string;
  firstName: string;
  lastName: string;
  address1: string;
  address2: string;
  city: string;
  postcode: string;
  country: string;
  phone: string;
  shipping: "white-glove" | "standard" | "studio";
  install: boolean;
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
  gift: boolean;
};

const initialForm: Form = {
  email: "",
  firstName: "",
  lastName: "",
  address1: "",
  address2: "",
  city: "",
  postcode: "",
  country: "United Kingdom",
  phone: "",
  shipping: "white-glove",
  install: false,
  cardName: "",
  cardNumber: "",
  expiry: "",
  cvc: "",
  gift: false,
};

const shippingOptions = [
  {
    id: "studio" as const,
    label: "Studio collection",
    detail: "Collect from 14 Bruton Place, Mayfair, by appointment",
    price: 0,
  },
  {
    id: "white-glove" as const,
    label: "White-glove delivery & install",
    detail: "Two-person install, levelling, packaging removed",
    price: 9500,
  },
  {
    id: "standard" as const,
    label: "Insured courier",
    detail: "Curbside, crated, 3–5 working days",
    price: 4500,
  },
];

const INSTALL_PRICE = 18000;

export default function CheckoutClient() {
  const { lines, subtotal, clearCart, giftNote, setGiftNote, hydrated } = useCart();
  const [step, setStep] = useState<Step>(0);
  const [form, setForm] = useState<Form>(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [orderId, setOrderId] = useState<string | null>(null);
  const [summaryOpen, setSummaryOpen] = useState(false);

  const shippingCost = useMemo(() => {
    if (form.shipping === "studio") return 0;
    if (subtotal >= 250000 && form.shipping === "white-glove") return 0;
    return shippingOptions.find((option) => option.id === form.shipping)?.price ?? 0;
  }, [form.shipping, subtotal]);

  const installCost = form.install ? INSTALL_PRICE : 0;
  const deliveryIncluded = subtotal >= 250000;
  // Prices are GST-inclusive, so the tax line is a breakdown, not an addition.
  const taxes = useMemo(() => Math.round(subtotal - subtotal / 1.18), [subtotal]);
  const total = subtotal + shippingCost + installCost;

  // Snapshot the order before the cart is emptied, for the confirmation screen.
  const [placed, setPlaced] = useState<{
    id: string;
    total: number;
    pieces: number;
  } | null>(null);

  const update = <K extends keyof Form>(key: K, value: Form[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: "" }));
  };

  const validateDelivery = () => {
    const next: Record<string, string> = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email))
      next.email = "A valid email is required for your order record.";
    if (form.firstName.trim().length < 2) next.firstName = "Please enter a first name.";
    if (form.lastName.trim().length < 2) next.lastName = "Please enter a surname.";
    if (form.address1.trim().length < 4) next.address1 = "Please enter a street address.";
    if (form.city.trim().length < 2) next.city = "Please enter a city or town.";
    if (form.postcode.trim().length < 3) next.postcode = "Please enter a postcode.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const validatePayment = () => {
    const next: Record<string, string> = {};
    if (form.cardName.trim().length < 3) next.cardName = "Name on card is required.";
    if (form.cardNumber.replace(/\s/g, "").length < 15)
      next.cardNumber = "Enter a 16-digit card number.";
    if (!/^\d{2}\s?\/\s?\d{2}$/.test(form.expiry.trim()))
      next.expiry = "Use MM / YY.";
    if (!/^\d{3,4}$/.test(form.cvc.trim())) next.cvc = "3 or 4 digits.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const next = () => {
    if (step === 0 && !validateDelivery()) return;
    if (step === 1) {
      if (!validatePayment()) return;
      const id = `AYN-${Math.random().toString(36).slice(2, 7).toUpperCase()}-${new Date()
        .getFullYear()
        .toString()
        .slice(2)}`;
      setPlaced({ id, total, pieces: lines.reduce((sum, line) => sum + line.quantity, 0) });
      setOrderId(id);
      clearCart();
      setStep(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setStep((current) => Math.min(2, current + 1) as Step);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isEmpty = hydrated && lines.length === 0 && step !== 2;

  if (isEmpty) {
    return (
      <div className="shell py-24">
        <div className="mx-auto flex max-w-[480px] flex-col items-center text-center">
          <span className="grid size-16 place-items-center rounded-full border border-ink/12 text-gold">
            <Truck className="size-6" />
          </span>
          <h1 className="mt-6 font-display text-[34px] leading-tight">
            Your selection is empty.
          </h1>
          <p className="mt-3 text-[13px] leading-7 text-ink/55">
            Nothing has been reserved yet. The vault holds twelve pieces; the
            atelier will make anything else.
          </p>
          <div className="mt-7 flex gap-3">
            <Link href="/shop" className="btn">
              Browse mirrors
            </Link>
            <Link href="/atelier" className="btn btn-outline">
              Commission
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="shell py-16 md:py-24">
        <div className="mx-auto max-w-[760px]">
          <div className="text-center">
            <span className="mx-auto grid size-16 place-items-center rounded-full border border-gold/40 bg-parchment text-gold">
              <Check className="size-6" />
            </span>
            <p className="mt-6 eyebrow text-gold">Commission confirmed</p>
            <h1 className="mt-4 font-display text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.02]">
              Thank you, {form.firstName || "friend"}.
              <br />
              <span className="italic">Your mirror has a file.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-[480px] text-[13px] leading-[1.9] text-ink/60">
              A curator will write to{" "}
              <span className="text-ink">{form.email || "your inbox"}</span> within
              four hours with your order dossier, delivery window and — for
              commissions — the drawing date.
            </p>
          </div>

          <div className="mt-10 grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Order", placed?.id ?? orderId ?? "AYN-PENDING"],
              ["Delivered to", `${form.city || "—"}, ${form.country}`],
              ["Pieces", String(placed?.pieces ?? 1)],
              ["Total paid", formatPrice(placed?.total ?? 0)],
            ].map(([label, value]) => (
              <div key={label} className="bg-ivory px-4 py-4">
                <p className="text-[10.5px] tracking-[0.16em] text-ink/65 uppercase">{label}</p>
                <p className="mt-1 text-[13.5px]">{value}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 border border-ink/10 p-6">
            <p className="eyebrow text-ink/40">What happens now</p>
            <ol className="mt-4 space-y-4">
              {[
                {
                  title: "Order dossier",
                  body: "Provenance, condition photographs and care notes, or the drawing brief for a commission.",
                },
                {
                  title: "Delivery call",
                  body: "Our logistics partner calls within one working day to agree a two-hour window.",
                },
                {
                  title: "Installation",
                  body: "Two fitters level and anchor the piece, then take every scrap of packaging away.",
                },
              ].map((item, index) => (
                <li key={item.title} className="flex gap-4">
                  <span className="font-display text-[18px] leading-none text-gold">
                    0{index + 1}
                  </span>
                  <div>
                    <p className="text-[11px] tracking-[0.1em] uppercase">{item.title}</p>
                    <p className="mt-1 text-[11.5px] leading-5 text-ink/55">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/shop" className="btn flex-1">
              Continue browsing
            </Link>
            <Link href="/journal" className="btn btn-outline flex-1">
              Read the care guide
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="shell py-10 md:py-14">
      <div className="flex flex-col gap-2 pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-[9px] tracking-[0.18em] text-ink/45 uppercase transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-3" /> Continue browsing
          </Link>
          <h1 className="mt-3 font-display text-[clamp(2rem,4.4vw,3rem)] leading-none">
            Secure checkout
          </h1>
        </div>
        <div className="flex items-center gap-2">
          {steps.map((label, index) => (
            <div key={label} className="flex items-center gap-2">
              <span
                className={cn(
                  "flex items-center gap-2 text-[9px] tracking-[0.16em] uppercase",
                  index === step ? "text-ink" : index < step ? "text-sage" : "text-ink/30",
                )}
              >
                <span
                  className={cn(
                    "grid size-4 place-items-center rounded-full border text-[7px]",
                    index === step
                      ? "border-ink bg-ink text-ivory"
                      : index < step
                        ? "border-sage text-sage"
                        : "border-ink/25",
                  )}
                >
                  {index < step ? "✓" : index + 1}
                </span>
                {label}
              </span>
              {index < steps.length - 1 && <span className="h-px w-5 bg-ink/15" />}
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <div>
          {step === 0 && (
            <div className="space-y-9">
              <Section title="Contact" number="01">
                <Field
                  label="Email"
                  type="email"
                  value={form.email}
                  onChange={(value) => update("email", value)}
                  error={errors.email}
                  autoComplete="email"
                  placeholder="you@example.com"
                />
                <Field
                  label="Telephone (for the delivery call)"
                  type="tel"
                  value={form.phone}
                  onChange={(value) => update("phone", value)}
                  autoComplete="tel"
                  placeholder="Optional"
                />
              </Section>

              <Section title="Delivery address" number="02">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    label="First name"
                    value={form.firstName}
                    onChange={(value) => update("firstName", value)}
                    error={errors.firstName}
                    autoComplete="given-name"
                  />
                  <Field
                    label="Surname"
                    value={form.lastName}
                    onChange={(value) => update("lastName", value)}
                    error={errors.lastName}
                    autoComplete="family-name"
                  />
                </div>
                <Field
                  label="Address"
                  value={form.address1}
                  onChange={(value) => update("address1", value)}
                  error={errors.address1}
                  autoComplete="address-line1"
                  placeholder="House, street"
                />
                <Field
                  label="Apartment, wing, estate"
                  value={form.address2}
                  onChange={(value) => update("address2", value)}
                  autoComplete="address-line2"
                  placeholder="Optional"
                />
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    label="City"
                    value={form.city}
                    onChange={(value) => update("city", value)}
                    error={errors.city}
                    autoComplete="address-level2"
                  />
                  <Field
                    label="Postcode"
                    value={form.postcode}
                    onChange={(value) => update("postcode", value)}
                    error={errors.postcode}
                    autoComplete="postal-code"
                  />
                </div>
                <label className="block">
                  <span className="label">Country</span>
                  <select
                    value={form.country}
                    onChange={(event) => update("country", event.target.value)}
                    className="field appearance-none"
                    autoComplete="country-name"
                  >
                    {[
                      "United Kingdom",
                      "France",
                      "Italy",
                      "Switzerland",
                      "United States",
                      "United Arab Emirates",
                      "Singapore",
                      "Australia",
                      "Other",
                    ].map((country) => (
                      <option key={country}>{country}</option>
                    ))}
                  </select>
                </label>
              </Section>

              <Section title="Delivery method" number="03">
                <div className="space-y-2.5">
                  {shippingOptions.map((option) => {
                    const free =
                      option.id === "white-glove" && deliveryIncluded;
                    const price =
                      option.id === "studio" ? 0 : free ? 0 : option.price;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => update("shipping", option.id)}
                        className={cn(
                          "flex w-full items-center gap-4 border px-4 py-3.5 text-left transition-all duration-300",
                          form.shipping === option.id
                            ? "border-ink bg-parchment/40"
                            : "border-ink/12 hover:border-ink/35",
                        )}
                      >
                        <span
                          className={cn(
                            "grid size-4 shrink-0 place-items-center rounded-full border",
                            form.shipping === option.id
                              ? "border-ink"
                              : "border-ink/25",
                          )}
                        >
                          {form.shipping === option.id && (
                            <span className="size-2 rounded-full bg-ink" />
                          )}
                        </span>
                        <span className="flex-1">
                          <span className="block text-[11.5px]">{option.label}</span>
                          <span className="block text-[10px] leading-4 text-ink/45">
                            {option.detail}
                          </span>
                        </span>
                        <span className="text-[11px] tabular-nums">
                          {price === 0 ? (
                            <span className="text-sage">Included</span>
                          ) : (
                            formatPrice(price)
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => update("install", !form.install)}
                  className={cn(
                    "mt-3 flex w-full items-start gap-4 border px-4 py-3.5 text-left transition-all duration-300",
                    form.install ? "border-ink bg-parchment/40" : "border-ink/12",
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 grid size-4 shrink-0 place-items-center border",
                      form.install ? "border-ink bg-ink text-ivory" : "border-ink/25",
                    )}
                  >
                    {form.install && <Check className="size-2.5" />}
                  </span>
                  <span className="flex-1">
                    <span className="block text-[11.5px]">
                      Add professional installation
                    </span>
                    <span className="block text-[10px] leading-4 text-ink/45">
                      Wall survey, masonry anchors, levelling to cornice
                    </span>
                  </span>
                  <span className="text-[11px] tabular-nums">+{formatPrice(INSTALL_PRICE)}</span>
                </button>
              </Section>

              <Section title="Gift note" number="04">
                <textarea
                  value={giftNote}
                  onChange={(event) => setGiftNote(event.target.value)}
                  rows={3}
                  maxLength={240}
                  placeholder="If this is a gift, we will hand-write your note on letterpress card."
                  className="field resize-none text-[13px]"
                />
                <p className="mt-1 text-right text-[9px] text-ink/35">
                  {giftNote.length}/240
                </p>
              </Section>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-9">
              <Section title="Card details" number="01">
                <div className="flex flex-wrap items-center gap-2 border border-ink/10 bg-parchment/40 px-4 py-3 text-[10px] text-ink/55">
                  <Lock className="size-3.5 text-sage" />
                  Demo checkout — enter any valid-format card. No card is charged
                  and no card data leaves this browser.
                </div>
                <Field
                  label="Name on card"
                  value={form.cardName}
                  onChange={(value) => update("cardName", value)}
                  error={errors.cardName}
                  autoComplete="cc-name"
                />
                <Field
                  label="Card number"
                  value={form.cardNumber}
                  onChange={(value) =>
                    update(
                      "cardNumber",
                      value
                        .replace(/[^\d]/g, "")
                        .slice(0, 16)
                        .replace(/(\d{4})(?=\d)/g, "$1 "),
                    )
                  }
                  error={errors.cardNumber}
                  autoComplete="cc-number"
                  placeholder="4242 4242 4242 4242"
                  inputMode="numeric"
                />
                <div className="grid grid-cols-2 gap-5">
                  <Field
                    label="Expiry"
                    value={form.expiry}
                    onChange={(value) => {
                      const digits = value.replace(/[^\d]/g, "").slice(0, 4);
                      update(
                        "expiry",
                        digits.length > 2
                          ? `${digits.slice(0, 2)} / ${digits.slice(2)}`
                          : digits,
                      );
                    }}
                    error={errors.expiry}
                    autoComplete="cc-exp"
                    placeholder="MM / YY"
                    inputMode="numeric"
                  />
                  <Field
                    label="CVC"
                    value={form.cvc}
                    onChange={(value) =>
                      update("cvc", value.replace(/[^\d]/g, "").slice(0, 4))
                    }
                    error={errors.cvc}
                    autoComplete="cc-csc"
                    placeholder="123"
                    inputMode="numeric"
                  />
                </div>
              </Section>

              <Section title="Billing address" number="02">
                <p className="text-[12px] leading-6 text-ink/60">
                  {form.address1 ? (
                    <>
                      {form.firstName} {form.lastName}
                      <br />
                      {form.address1}
                      {form.address2 ? `, ${form.address2}` : ""}
                      <br />
                      {form.city} {form.postcode}
                      <br />
                      {form.country}
                    </>
                  ) : (
                    "Same as delivery address."
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => setStep(0)}
                  className="mt-3 text-[10px] tracking-[0.14em] uppercase underline underline-offset-4"
                >
                  Edit address
                </button>
              </Section>

              <div className="border border-ink/10 p-5">
                <div className="flex items-start gap-3">
                  <Shield className="mt-0.5 size-4 shrink-0 text-gold" />
                  <div>
                    <p className="text-[10px] tracking-[0.16em] uppercase">
                      Insured in transit, guaranteed for a decade
                    </p>
                    <p className="mt-1.5 text-[11px] leading-5 text-ink/55">
                      Every piece is insured to full value until it is hanging on
                      your wall. Commissioned mirrors carry a ten-year structural
                      guarantee; stock pieces may be returned within 30 days.
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep(0)}
                className="inline-flex items-center gap-2 text-[9px] tracking-[0.16em] text-ink/45 uppercase hover:text-ink"
              >
                <ArrowLeft className="size-3" /> Back to delivery
              </button>
            </div>
          )}
        </div>

        {/* Order summary */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="border border-ink/10 bg-parchment/25">
            <button
              type="button"
              onClick={() => setSummaryOpen((open) => !open)}
              className="flex w-full items-center justify-between px-5 py-4 lg:pointer-events-none"
            >
              <span className="text-[9px] tracking-[0.2em] uppercase">
                Summary · {lines.length} {lines.length === 1 ? "piece" : "pieces"}
              </span>
              <span className="text-[11px] tabular-nums">{formatPrice(total)}</span>
            </button>

            <div
              className={cn(
                "grid overflow-hidden transition-[grid-template-rows] duration-500 lg:grid-rows-[1fr]",
                summaryOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="min-h-0">
                <ul className="divide-y divide-ink/8 border-t border-ink/10 px-5">
                  {lines.map((line) => (
                    <li key={line.key} className="flex gap-3.5 py-4">
                      <div className="relative grid size-16 shrink-0 place-items-center overflow-hidden bg-parchment">
                        {line.image ? (
                          <Image
                            src={line.image}
                            alt=""
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        ) : (
                          <span className="font-brand text-lg text-ink/25">A</span>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-[15px] leading-tight">
                          {line.name}
                        </p>
                        <p className="truncate text-[9px] tracking-[0.08em] text-ink/45 uppercase">
                          {line.sizeLabel}
                        </p>
                        <p className="mt-0.5 text-[10px] text-ink/40">
                          Qty {line.quantity}
                        </p>
                      </div>
                      <span className="text-[11px] tabular-nums">
                        {formatPrice(line.price * line.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="space-y-2 border-t border-ink/10 px-5 py-4 text-[11.5px]">
                  <Row label="Subtotal" value={formatPrice(subtotal)} />
                  <Row
                    label="Delivery"
                    value={
                      form.shipping === "studio"
                        ? "Collection"
                        : shippingCost === 0
                          ? "Included"
                          : formatPrice(shippingCost)
                    }
                  />
                  {form.install && (
                    <Row label="Installation" value={formatPrice(installCost)} />
                  )}
                  <Row label="GST included (18%)" value={formatPrice(taxes)} />
                  <div className="flex items-baseline justify-between border-t border-ink/10 pt-2.5">
                    <span className="font-display text-[17px]">Total</span>
                    <span className="text-[15px] tabular-nums">{formatPrice(total)}</span>
                  </div>
                  <p className="text-[9px] leading-4 text-ink/40">
                    Duties and taxes included. No further charges on delivery.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <button type="button" onClick={next} className="btn mt-4 w-full">
            {step === 0 ? "Continue to payment" : `Pay ${formatPrice(total)}`}
            <ArrowRight className="size-3.5" />
          </button>

          <div className="mt-3 flex items-center justify-center gap-3 text-[9px] tracking-[0.1em] text-ink/40 uppercase">
            <Lock className="size-3" /> Secure 256-bit
            <span className="h-3 w-px bg-ink/15" />
            Insured transit
          </div>

          <button
            type="button"
            onClick={() => setStep(step === 1 ? 0 : 1)}
            className="mt-4 w-full text-center text-[9px] tracking-[0.14em] text-ink/40 uppercase underline underline-offset-4 hover:text-ink"
          >
            {step === 0 ? "Skip to payment" : "Back to delivery"}
          </button>

          <div className="mt-6 border border-ink/10 p-4">
            <p className="text-[9px] tracking-[0.16em] text-ink/40 uppercase">
              Need assistance?
            </p>
            <a
              href="tel:+442079460018"
              className="mt-2 block text-[12px] transition-colors hover:text-gold"
            >
              +44 20 7946 0018
            </a>
            <a
              href="mailto:concierge@studioayena.com"
              className="mt-1 block text-[11px] text-ink/55"
            >
              concierge@studioayena.com
            </a>
            <p className="mt-2 text-[9px] leading-4 text-ink/35">
              Seven days a week, 09:00–20:00 GMT.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Section({
  title,
  number,
  children,
}: {
  title: string;
  number: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="flex items-baseline gap-3 border-b border-ink/10 pb-3">
        <span className="font-display text-[12px] text-gold">{number}</span>
        <h2 className="text-[9.5px] tracking-[0.2em] uppercase">{title}</h2>
      </div>
      <div className="mt-5 space-y-4">{children}</div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
  autoComplete,
  inputMode,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: "numeric" | "text" | "email" | "tel";
}) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={Boolean(error)}
        className={cn("field", error && "border-clay")}
      />
      {error && <span className="mt-1 block text-[9.5px] text-clay">{error}</span>}
    </label>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-ink/60">
      <span>{label}</span>
      <span className="tabular-nums">{value}</span>
    </div>
  );
}
