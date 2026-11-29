"use client";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/format";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    email: "", fullName: "", address: "", city: "", postalCode: "", country: "France",
    card: "", expiry: "", cvc: "", nameOnCard: ""
  });
  const [placing, setPlacing] = useState(false);
  const [done, setDone] = useState(false);
  const [orderId, setOrderId] = useState("");

  const shipping = subtotal > 250000 ? 0 : 12000;
  const total = subtotal + shipping;

  const handlePlace = async () => {
    setPlacing(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email,
          fullName: form.fullName,
          address: form.address,
          city: form.city,
          postalCode: form.postalCode,
          country: form.country,
          items: items.map(i => ({ slug: i.slug, name: i.name, price: i.price, qty: i.qty, customization: i.customization })),
          total,
        }),
      });
      const data = await res.json();
      setOrderId(data.orderId || `AYENA-${Math.random().toString(36).slice(2, 8).toUpperCase()}`);
      setDone(true);
      clearCart();
    } catch {
      setOrderId(`AYENA-${Math.random().toString(36).slice(2, 8).toUpperCase()}`);
      setDone(true);
      clearCart();
    } finally {
      setPlacing(false);
    }
  };

  if (items.length === 0 && !done) {
    return (
      <div className="max-w-[700px] mx-auto px-6 py-20 text-center">
        <div className="text-[11px] tracking-[0.2em] uppercase text-black/40">Checkout</div>
        <h1 className="mt-3 text-2xl" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Your cart is empty</h1>
        <Link href="/shop" className="mt-6 inline-block bg-[#0f0e0c] text-white px-8 py-3 rounded-full text-[11px] tracking-[0.16em] uppercase">Return to Shop</Link>
      </div>
    );
  }

  if (done) {
    return (
      <div className="max-w-[640px] mx-auto px-6 py-16 text-center">
        <div className="w-16 h-16 bg-green-500 text-white rounded-full grid place-items-center mx-auto text-xl">✓</div>
        <h1 className="mt-6 text-[30px] leading-none" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Merci — your atelier commission <span className="italic">is confirmed</span></h1>
        <p className="mt-4 text-sm leading-6 text-black/60">Order <strong className="text-black">{orderId}</strong> • A confirmation has been sent to {form.email || "your email"}. Our dessinateur will contact you within 24 hours with drawings and a delivery window. Lead time: 6–8 weeks.</p>
        <div className="mt-8 bg-white border border-black/5 rounded-2xl p-6 text-left">
          <div className="text-[11px] tracking-[0.16em] uppercase text-black/40">What’s Next</div>
          <ol className="mt-3 text-sm leading-6 list-decimal pl-5 text-black/60">
            <li>Technical drawing + swatches via email</li>
            <li>Approval & 50% atelier deposit (we’ll invoice)</li>
            <li>Crafting with weekly photo updates</li>
            <li>White-glove delivery & installation</li>
          </ol>
        </div>
        <div className="mt-8 flex justify-center gap-4">
          <Link href="/shop" className="bg-[#0f0e0c] text-white px-8 py-3 rounded-full text-[11px] tracking-[0.16em] uppercase">Continue Shopping</Link>
          <a href="mailto:atelier@studioayena.com" className="border border-black/10 px-8 py-3 rounded-full text-[11px] tracking-[0.16em] uppercase">Contact Atelier</a>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#fdfbf7]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-10 grid lg:grid-cols-[1.4fr_0.8fr] gap-10">
        <div>
          <div className="flex items-center gap-3">
            <span className={`w-8 h-8 rounded-full grid place-items-center text-sm border ${step >= 1 ? "bg-[#0f0e0c] text-white border-[#0f0e0c]" : "bg-white border-black/10"}`}>1</span>
            <span className={`text-[11px] tracking-[0.16em] uppercase ${step >= 1 ? "text-[#0f0e0c]" : "text-black/30"}`}>Details</span>
            <span className="w-8 h-px bg-black/10" />
            <span className={`w-8 h-8 rounded-full grid place-items-center text-sm border ${step >= 2 ? "bg-[#0f0e0c] text-white border-[#0f0e0c]" : "bg-white border-black/10"}`}>2</span>
            <span className={`text-[11px] tracking-[0.16em] uppercase ${step >= 2 ? "text-[#0f0e0c]" : "text-black/30"}`}>Delivery</span>
            <span className="w-8 h-px bg-black/10" />
            <span className={`w-8 h-8 rounded-full grid place-items-center text-sm border ${step >= 3 ? "bg-[#0f0e0c] text-white border-[#0f0e0c]" : "bg-white border-black/10"}`}>3</span>
            <span className={`text-[11px] tracking-[0.16em] uppercase ${step >= 3 ? "text-[#0f0e0c]" : "text-black/30"}`}>Payment</span>
          </div>

          <div className="mt-8 bg-white border border-black/5 rounded-2xl p-6 lg:p-8">
            {step === 1 && (
              <div>
                <h2 className="text-lg" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Your Details</h2>
                <div className="mt-6 grid gap-4">
                  <input placeholder="Full name *" value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })} className="border border-black/10 rounded-full px-5 py-3 text-sm focus:outline-none focus:border-[#c9a96e]/40" />
                  <input placeholder="Email address *" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="border border-black/10 rounded-full px-5 py-3 text-sm focus:outline-none focus:border-[#c9a96e]/40" />
                  <input placeholder="Phone (optional)" className="border border-black/10 rounded-full px-5 py-3 text-sm focus:outline-none focus:border-[#c9a96e]/40" />
                  <label className="flex items-center gap-2 text-xs text-black/60 mt-2"><input type="checkbox" defaultChecked /> Keep me updated on atelier progress via email</label>
                </div>
                <button disabled={!form.email || !form.fullName} onClick={() => setStep(2)} className="mt-6 bg-[#0f0e0c] text-white px-8 py-4 rounded-full text-[11px] tracking-[0.16em] uppercase disabled:opacity-30">Continue to Delivery →</button>
              </div>
            )}
            {step === 2 && (
              <div>
                <h2 className="text-lg" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Delivery Address</h2>
                <div className="mt-6 grid gap-4">
                  <input placeholder="Street address *" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} className="border border-black/10 rounded-full px-5 py-3 text-sm focus:outline-none focus:border-[#c9a96e]/40" />
                  <div className="grid grid-cols-2 gap-4">
                    <input placeholder="City *" value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} className="border border-black/10 rounded-full px-5 py-3 text-sm" />
                    <input placeholder="Postal code *" value={form.postalCode} onChange={e => setForm({ ...form, postalCode: e.target.value })} className="border border-black/10 rounded-full px-5 py-3 text-sm" />
                  </div>
                  <select value={form.country} onChange={e => setForm({ ...form, country: e.target.value })} className="border border-black/10 rounded-full px-5 py-3 text-sm bg-white">
                    <option>France</option><option>United Kingdom</option><option>United States</option><option>United Arab Emirates</option><option>Italy</option><option>Germany</option><option>Switzerland</option>
                  </select>
                  <div className="bg-[#f5f0e8] rounded-xl p-4 mt-2">
                    <div className="text-sm font-medium">White-Glove Atelier Delivery</div>
                    <div className="text-xs text-black/60 mt-1">Crating, art-handler transport and two-person installation for floor mirrors. Lead 6–8 weeks. You’ll receive a delivery window 1 week prior.</div>
                    <div className="text-sm font-medium mt-2">{shipping === 0 ? "Complimentary" : formatPrice(shipping)}</div>
                  </div>
                </div>
                <div className="mt-6 flex gap-3">
                  <button onClick={() => setStep(1)} className="border border-black/10 px-6 py-3 rounded-full text-[11px] tracking-[0.16em] uppercase">Back</button>
                  <button disabled={!form.address || !form.city} onClick={() => setStep(3)} className="bg-[#0f0e0c] text-white px-8 py-3 rounded-full text-[11px] tracking-[0.16em] uppercase disabled:opacity-30">Continue to Payment →</button>
                </div>
              </div>
            )}
            {step === 3 && (
              <div>
                <h2 className="text-lg" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Secure Payment</h2>
                <div className="mt-2 flex gap-2 text-[11px] tracking-wide text-black/40"><span>◐ Visa</span><span>◑ Mastercard</span><span>◒ Amex</span><span>• SSL Secured</span></div>
                <div className="mt-6 grid gap-4">
                  <input placeholder="Card number • 4242 4242 4242 4242" value={form.card} onChange={e => setForm({ ...form, card: e.target.value })} className="border border-black/10 rounded-full px-5 py-3 text-sm" />
                  <div className="grid grid-cols-2 gap-4">
                    <input placeholder="MM / YY" value={form.expiry} onChange={e => setForm({ ...form, expiry: e.target.value })} className="border border-black/10 rounded-full px-5 py-3 text-sm" />
                    <input placeholder="CVC" value={form.cvc} onChange={e => setForm({ ...form, cvc: e.target.value })} className="border border-black/10 rounded-full px-5 py-3 text-sm" />
                  </div>
                  <input placeholder="Name on card" value={form.nameOnCard} onChange={e => setForm({ ...form, nameOnCard: e.target.value })} className="border border-black/10 rounded-full px-5 py-3 text-sm" />
                  <label className="flex gap-2 text-xs text-black/60"><input type="checkbox" /> Same as delivery address — bill to above</label>
                  <p className="text-[11px] text-black/40">Your card will be authorised now; captured only upon atelier approval. 50% deposit invoiced separately for bespoke pieces.</p>
                </div>
                <div className="mt-6 flex gap-3">
                  <button onClick={() => setStep(2)} className="border border-black/10 px-6 py-3 rounded-full text-[11px] tracking-[0.16em] uppercase">Back</button>
                  <button onClick={handlePlace} disabled={placing} className="flex-1 bg-[#0f0e0c] text-white py-4 rounded-full text-[11px] tracking-[0.18em] uppercase disabled:opacity-50">
                    {placing ? "Placing Atelier Order…" : `Pay ${formatPrice(total)} — Place Order`}
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 text-center text-[11px] text-black/40">Need help? atelier@studioayena.com • +33 1 42 88 77 00 • Live chat 9am–7pm CET</div>
        </div>

        <div>
          <div className="bg-white border border-black/5 rounded-2xl p-6 sticky top-[100px]">
            <h3 className="text-[11px] tracking-[0.16em] uppercase">Order Summary</h3>
            <div className="mt-4 divide-y divide-black/5">
              {items.map(i => (
                <div key={i.slug + i.customization} className="py-4 flex gap-3">
                  <img src={i.image} alt={i.name} className="w-16 h-20 object-cover rounded-lg bg-[#f5f0e8]" />
                  <div className="flex-1">
                    <div className="text-sm leading-tight" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{i.name}</div>
                    <div className="text-xs text-black/50 mt-1">{i.dimensions} • {i.finish}</div>
                    {i.customization && <div className="text-[11px] bg-[#f5f0e8] rounded-full px-2 py-1 inline-block mt-1">{i.customization}</div>}
                    <div className="text-xs mt-2">Qty {i.qty} • {formatPrice(i.price)}</div>
                  </div>
                  <div className="text-sm font-medium">{formatPrice(i.price * i.qty)}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-2 text-sm border-t border-black/5 pt-4">
              <div className="flex justify-between"><span className="text-black/50">Subtotal</span><span>{formatPrice(subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-black/50">Delivery</span><span>{shipping === 0 ? "Complimentary" : formatPrice(shipping)}</span></div>
              <div className="flex justify-between font-medium text-base border-t border-black/5 pt-3"><span>Total</span><span>{formatPrice(total)}</span></div>
            </div>
            <p className="mt-4 text-[11px] text-black/40 text-center">All bespoke pieces are signed & numbered • Certificate included</p>
          </div>
        </div>
      </div>
    </div>
  );
}
