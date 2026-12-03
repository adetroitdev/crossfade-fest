"use client";

import { useState } from "react";
import { Check, Minus, Plus } from "lucide-react";
import { days, dayLabel, festival, SERVICE_FEE, tickets, type Day, type TicketId } from "@/lib/festival";

type Pass = "weekend" | "day";

export function TicketPicker() {
  const [tier, setTier] = useState<TicketId>("ga");
  const [pass, setPass] = useState<Pass>("weekend");
  const [day, setDay] = useState<Day>("Sat");
  const [qty, setQty] = useState(2);
  const [step, setStep] = useState<"choose" | "details" | "done">("choose");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [order, setOrder] = useState("");

  const t = tickets.find((x) => x.id === tier)!;
  const unit = pass === "weekend" ? t.weekend : t.day;
  const subtotal = unit * qty;
  const fees = SERVICE_FEE * qty;
  const total = subtotal + fees;
  const passLabel = pass === "weekend" ? "Weekend pass" : `${dayLabel(day)} pass`;
  const passPhrase = pass === "weekend" ? "weekend pass" : `${dayLabel(day)} pass`;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = "Enter the name for the order.";
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Enter an email like name@example.com.";
    setErrors(next);
    if (next.name) return document.getElementById("t-name")?.focus();
    if (next.email) return document.getElementById("t-email")?.focus();
    setOrder(`CF27-${Math.floor(10000 + Math.random() * 90000)}`);
    setStep("done");
  }

  if (step === "done") {
    return (
      <div className="mt-10 grid lg:grid-cols-[1fr_24rem] gap-10 items-start" role="status">
        <div>
          <h2 className="display text-6xl">You&apos;re going.</h2>
          <p className="mt-4 text-lg max-w-lg">
            Order {order}: {qty} × {t.name}, {passPhrase}. In a live
            store, your tickets would arrive at {email}. This is a demo, so
            nothing was charged.
          </p>
          <button
            type="button"
            onClick={() => {
              setStep("choose");
              setName("");
              setEmail("");
            }}
            className="mt-6 font-bold underline underline-offset-4 decoration-2"
          >
            Start a new order
          </button>
        </div>
        {/* Ticket stub */}
        <div className="bg-amber relative">
          <div className="p-6 border-b-[3px] border-dashed border-black">
            <p className="display text-5xl">Crossfade</p>
            <p className="font-semibold">{festival.dates}</p>
          </div>
          <div className="p-6 grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm">Ticket</p>
              <p className="font-bold">{t.name}</p>
            </div>
            <div>
              <p className="text-sm">Admits</p>
              <p className="font-bold">{qty}</p>
            </div>
            <div className="col-span-2">
              <p className="text-sm">Valid</p>
              <p className="font-bold">{passLabel}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-10 grid lg:grid-cols-[1fr_22rem] gap-10 items-start">
      <div>
        <fieldset>
          <legend className="display-lower text-3xl">1. Pick a ticket</legend>
          <div className="mt-4 grid md:grid-cols-3 gap-4">
            {tickets.map((x) => (
              <label
                key={x.id}
                className="cursor-pointer border-[3px] border-black p-5 has-checked:bg-amber has-focus-visible:outline-3 has-focus-visible:outline-cobalt has-focus-visible:outline-offset-2"
              >
                <input
                  type="radio"
                  name="tier"
                  value={x.id}
                  checked={tier === x.id}
                  onChange={() => setTier(x.id)}
                  className="sr-only"
                />
                <span className="display text-3xl block">{x.name}</span>
                <span className="block mt-1">
                  <strong className="text-xl">${x.weekend}</strong> weekend, ${x.day} a day
                </span>
                <ul className="mt-4 space-y-1.5 text-sm">
                  {x.perks.map((p) => (
                    <li key={p} className="flex gap-2">
                      <Check className="size-4 shrink-0 mt-0.5" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-10">
          <legend className="display-lower text-3xl">2. Choose your days</legend>
          <div className="mt-4 flex flex-wrap gap-2">
            {(["weekend", "day"] as Pass[]).map((p) => (
              <button
                key={p}
                type="button"
                aria-pressed={pass === p}
                onClick={() => setPass(p)}
                className="h-12 px-5 border-[3px] border-black font-bold aria-pressed:bg-black aria-pressed:text-amber"
              >
                {p === "weekend" ? "All three days" : "One day"}
              </button>
            ))}
          </div>
          {pass === "day" && (
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Which day">
              {days.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  aria-pressed={day === d.id}
                  onClick={() => setDay(d.id)}
                  className="h-11 px-4 border-2 border-black font-semibold aria-pressed:bg-pink"
                >
                  {d.label}, {d.date}
                </button>
              ))}
            </div>
          )}
        </fieldset>

        <fieldset className="mt-10">
          <legend className="display-lower text-3xl">3. How many?</legend>
          <div className="mt-4 inline-flex items-center border-[3px] border-black h-12">
            <button type="button" aria-label="Fewer tickets" onClick={() => setQty((q) => Math.max(1, q - 1))} className="w-12 h-full grid place-items-center hover:bg-amber-soft">
              <Minus className="size-4" aria-hidden />
            </button>
            <span className="w-12 text-center font-bold text-lg" aria-live="polite">{qty}</span>
            <button type="button" aria-label="More tickets" onClick={() => setQty((q) => Math.min(8, q + 1))} className="w-12 h-full grid place-items-center hover:bg-amber-soft">
              <Plus className="size-4" aria-hidden />
            </button>
          </div>
          <p className="mt-2 text-sm text-gray">Up to 8 tickets per order.</p>
        </fieldset>
      </div>

      <aside className="lg:sticky lg:top-6 bg-black text-white p-6">
        <h2 className="display-lower text-3xl text-amber">Your order</h2>
        <dl className="mt-5 space-y-2">
          <div className="flex justify-between gap-4">
            <dt>{qty} × {t.name}, {passPhrase}</dt>
            <dd className="font-semibold">${subtotal}</dd>
          </div>
          <div className="flex justify-between gap-4 text-white/75">
            <dt>Service fee (${SERVICE_FEE} each)</dt>
            <dd>${fees}</dd>
          </div>
          <div className="flex justify-between gap-4 border-t border-white/30 pt-3 text-xl font-bold">
            <dt>Total</dt>
            <dd>${total}</dd>
          </div>
        </dl>

        {step === "choose" ? (
          <button
            type="button"
            onClick={() => setStep("details")}
            className="mt-6 w-full h-13 bg-amber text-black font-bold text-lg"
          >
            Continue to checkout
          </button>
        ) : (
          <form onSubmit={submit} noValidate className="mt-6 space-y-4">
            <div>
              <label htmlFor="t-name" className="block text-sm font-semibold">Name</label>
              <input
                id="t-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "t-name-err" : undefined}
                className="mt-1 w-full h-11 px-3 bg-white text-black aria-invalid:outline-3 aria-invalid:outline-pink"
              />
              {errors.name && <p id="t-name-err" className="mt-1 text-sm text-pink">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="t-email" className="block text-sm font-semibold">Email for your tickets</label>
              <input
                id="t-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "t-email-err" : undefined}
                className="mt-1 w-full h-11 px-3 bg-white text-black aria-invalid:outline-3 aria-invalid:outline-pink"
              />
              {errors.email && <p id="t-email-err" className="mt-1 text-sm text-pink">{errors.email}</p>}
            </div>
            <p className="text-sm text-white/70">
              Demo checkout: no payment is taken. A live site would hand off to a
              ticketing provider here.
            </p>
            <button type="submit" className="w-full h-13 bg-amber text-black font-bold text-lg">
              Place demo order, ${total}
            </button>
          </form>
        )}
      </aside>
    </div>
  );
}
