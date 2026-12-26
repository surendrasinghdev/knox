"use client";
import { Mail, MapPin, MessageSquareText, Phone, User, Wrench } from "lucide-react";
import { createContext, useContext, useEffect, useState, type FormEvent, type ReactNode } from "react";
import { EMAIL, PHONE, TEL, img, services } from "@/lib/data";
import { Arrow, Field, btn, control } from "./ui";

const blank = { name: "", phone: "", email: "", service: "", message: "" };
type Form = typeof blank;
type Key = keyof Form;
const Ctx = createContext<{ form: Form; update: (p: Partial<Form>) => void }>({ form: blank, update: () => {} });
export const useEstimate = () => useContext(Ctx);

/** Shares one set of answers between the quick form, the services panel and the full form. */
export function EstimateProvider({ children }: { children: ReactNode }) {
  const [form, setForm] = useState(blank);
  return <Ctx value={{ form, update: (p) => setForm((f) => ({ ...f, ...p })) }}>{children}</Ctx>;
}

/** Picks the service in the form when someone opens that service's page. */
export function Prefill({ service }: { service: string }) {
  const { update } = useEstimate();
  useEffect(() => update({ service }), [service]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

const Options = ({ empty }: { empty: string }) => <><option value="">{empty}</option>{services.map((s) => <option key={s[0]}>{s[1]}</option>)}</>;
const goto = (id: string) => document.getElementById(id)?.focus({ preventScroll: true });

export function QuickEstimate() {
  const { form, update } = useEstimate();
  const submit = (e: FormEvent) => {
    e.preventDefault();
    document.getElementById("estimate")?.scrollIntoView();
    goto(!form.name ? "f-name" : !form.phone ? "f-phone" : "f-message");
  };
  return (
    <section aria-label="Start an estimate" className="wrap relative z-10 mb-10 mt-6 xl:-mt-[68px] md:mb-12">
      <form onSubmit={submit} className="grid gap-3.5 rounded-2xl bg-white p-5 shadow-[0_2px_6px_rgb(42_41_43/0.06),0_24px_60px_rgb(42_41_43/0.16)] md:grid-cols-2 md:p-7 xl:grid-cols-[1.15fr_1fr_1fr_auto]">
        <Field id="q-service" icon={Wrench} label="Service" select>
          <select id="q-service" value={form.service} onChange={(e) => update({ service: e.target.value })} className={`${control} cursor-pointer pr-8`}><Options empty="Choose a service" /></select>
        </Field>
        <Field id="q-name" icon={User} label="Name"><input id="q-name" autoComplete="name" placeholder="Your name" value={form.name} onChange={(e) => update({ name: e.target.value })} className={control} /></Field>
        <Field id="q-phone" icon={Phone} label="Phone"><input id="q-phone" type="tel" autoComplete="tel" placeholder="865-000-0000" value={form.phone} onChange={(e) => update({ phone: e.target.value })} className={control} /></Field>
        <button className={btn("org", "min-h-[68px] px-8 text-xl")}>Get my estimate<Arrow /></button>
      </form>
    </section>
  );
}

const rules: Partial<Record<Key, (v: string) => string>> = {
  name: (v) => (v.trim() ? "" : "Add your name so Alex knows who to ask for."),
  phone: (v) => (v.replace(/\D/g, "").length >= 10 ? "" : "Enter a 10-digit phone number."),
  email: (v) => (!v || /^\S+@\S+\.\S+$/.test(v) ? "" : "This email looks incomplete. Check for an @ and a domain."),
};

export function EstimateForm({ className = "" }: { className?: string }) {
  const { form, update } = useEstimate();
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState(false);
  const errors = Object.fromEntries(Object.entries(rules).map(([k, r]) => [k, r(form[k as Key])])) as Partial<Form>;
  const err = (k: Key) => (tried ? errors[k] : "") || undefined;
  const bind = (k: Key) => ({ id: `f-${k}`, name: k, value: form[k], onChange: (e: { target: { value: string } }) => update({ [k]: e.target.value }), "aria-invalid": !!err(k), "aria-describedby": err(k) ? `f-${k}-error` : undefined });

  // No server on this preview: the request opens as a ready-to-send email
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    const bad = Object.keys(errors).find((k) => errors[k as Key]);
    if (bad) return goto(`f-${bad}`);
    const body = `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email || "-"}\nService: ${form.service || "Not sure yet"}\n\n${form.message}`;
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Estimate request: ${form.service || "home project"}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form noValidate onSubmit={submit} className={`grid content-start gap-4 rounded-2xl bg-white p-5 text-ink md:p-9 ${className}`}>
      <h3 className="mb-1 text-[1.7rem]">Request an estimate</h3>
      <div className="grid gap-4 xl:grid-cols-2">
        <Field id="f-name" icon={User} label="Name" error={err("name")}><input {...bind("name")} autoComplete="name" placeholder="Your name" className={control} /></Field>
        <Field id="f-phone" icon={Phone} label="Phone" error={err("phone")}><input {...bind("phone")} type="tel" autoComplete="tel" placeholder="865-000-0000" className={control} /></Field>
      </div>
      <Field id="f-email" icon={Mail} label="Email (optional)" error={err("email")}><input {...bind("email")} type="email" autoComplete="email" placeholder="you@example.com" className={control} /></Field>
      <Field id="f-service" icon={Wrench} label="Service" select><select {...bind("service")} className={`${control} cursor-pointer pr-8`}><Options empty="Not sure yet" /></select></Field>
      <Field id="f-message" icon={MessageSquareText} label="What would you like done?"><textarea {...bind("message")} rows={4} placeholder="Room size, what’s there now, when you’d like to start" className={`${control} resize-y`} /></Field>
      <button className={btn("org", "min-h-[60px] text-xl")}>Request my estimate<Arrow /></button>
      <p role="status" className="empty:hidden">{sent && `Your email app should open with the request filled in. Press send there. If nothing opened, call ${PHONE}.`}</p>
    </form>
  );
}

export function EstimateSection() {
  return (
    <section id="estimate" className="section-y bg-org text-white">
      <div className="wrap grid gap-9 md:grid-cols-[1fr_1.1fr] md:gap-[clamp(28px,5vw,80px)]">
        <div className="flex flex-col" data-rv>
          <h2>Tell us about your project</h2>
          <p className="mb-5 mt-4 text-[1.3rem]/normal font-semibold">Estimates are quick, free and very competitive. Call, or send the details here.</p>
          <a href={TEL} className="w-fit font-disp text-[clamp(2.3rem,4.2vw,3.5rem)]/none font-semibold hover:underline">{PHONE}</a>
          <a href={`mailto:${EMAIL}`} className="mt-5 flex w-fit items-center gap-3 text-[1.2rem] font-bold hover:underline"><Mail aria-hidden className="size-5" />{EMAIL}</a>
          <p className="mt-2 flex items-center gap-3 text-[1.2rem] font-bold"><MapPin aria-hidden className="size-5" />Knoxville, TN and nearby</p>
          <img src={img("van.webp")} width={1100} height={1467} loading="lazy" alt="The Knox Home Remodeling van parked under the Sunsphere in Knoxville" className="mt-7 h-[260px] w-full flex-[1_1_260px] rounded-xl object-cover object-[50%_92%]" />
        </div>
        <EstimateForm />
      </div>
    </section>
  );
}
