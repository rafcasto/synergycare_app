"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Badge } from "@/components/ui";
import { track } from "@/lib/firebase-client";
import { attachPackage, getAttachedPackage } from "@/lib/package-store";
import type { SiteContent } from "@/lib/content";
import {
  PACKAGE_RULES,
  monthlyContribution,
  parsePrice,
  philHealthPerFortnight,
  type ParentChoice,
  type PhilHealthStatus,
} from "@/lib/package-builder";

const php = (n: number) => `₱${Math.round(n).toLocaleString("en-NZ")}`;
const nzd = (n: number) => `NZ$${n.toFixed(2)}`;

const STATUSES: { value: PhilHealthStatus; label: string }[] = [
  { value: "covered", label: "Aged 60+, already covered" },
  { value: "dependent", label: "Dependent of their spouse" },
  { value: "pays", label: "Pays own contributions" },
  { value: "none", label: "Do not add" },
];

const COVERS = [
  "Hospital cash",
  "Accident cover",
  "Life and funeral cover",
  "Not sure, please advise",
];

const METHODS = {
  nzd: ["Debit or credit card", "Bank payment"],
  php: ["GCash", "Maya", "QR Ph"],
} as const;

type Currency = keyof typeof METHODS;

const CONTROL =
  "min-h-[48px] rounded-[12px] border-[1.5px] border-gray-300 bg-white px-3 text-[16px] text-ink outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-100";

export default function PackageBuilder({ content: c }: { content: SiteContent["packageBuilder"] }) {
  const [parents, setParents] = useState<ParentChoice[]>([
    { status: "pays", income: "10000" },
    { status: "covered", income: "10000" },
  ]);
  const [wantsQuote, setWantsQuote] = useState(false);
  const [cover, setCover] = useState(COVERS[0]);
  const [currency, setCurrency] = useState<Currency>("nzd");
  const [methods, setMethods] = useState<Record<Currency, string>>({
    nzd: METHODS.nzd[0],
    php: METHODS.php[0],
  });
  const tracked = useRef(false);

  const membership = parsePrice(c.member.price);
  const philHealth = philHealthPerFortnight(parents);
  const total = membership + philHealth;
  const show = (n: number) => (currency === "php" ? php(n * PACKAGE_RULES.phpPerNzd) : nzd(n));
  const quote = wantsQuote ? "Quote to follow" : "Not included";

  /** What the coordinator sees with the registration. Income is left out on purpose. */
  const summary = [
    `Estimated total: ${show(total)} a fortnight`,
    `Membership: ${show(membership)}`,
    `PhilHealth contributions: ${philHealth ? show(philHealth) : "Included"}`,
    ...parents.map((p, i) => `Parent ${i + 1}: ${STATUSES.find((s) => s.value === p.status)?.label}`),
    `Microinsurance: ${wantsQuote ? `Quote requested (${cover})` : "Not requested"}`,
    `Who is paying: ${currency === "php" ? "Parents in the Philippines" : "Family overseas"}`,
    `Payment method: ${methods[currency]}`,
  ].join("\n");

  // Once a package is attached to the form, later changes here follow it.
  useEffect(() => {
    if (getAttachedPackage() !== null) attachPackage(summary);
  }, [summary]);

  function changed() {
    if (tracked.current) return;
    tracked.current = true;
    track("package_builder_used");
  }

  function updateParent(index: number, value: Partial<ParentChoice>) {
    setParents((prev) => prev.map((p, i) => (i === index ? { ...p, ...value } : p)));
    changed();
  }

  /** The link itself scrolls to the form; this hands the package over. */
  function talkToUs() {
    attachPackage(summary);
    track("package_talk_to_us");
  }

  return (
    <div className="mt-12 grid items-start gap-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      {/* --- Membership card, stays in view while the choices change ------- */}
      <div className="relative grid min-w-0 gap-5 rounded-[16px] bg-teal-700 px-6 pb-7 pt-9 text-white lg:sticky lg:top-6">
        {c.member.badge && (
          <div className="absolute -top-3 left-6">
            <Badge>{c.member.badge}</Badge>
          </div>
        )}
        <h3 className="t-h2">{c.member.name}</h3>
        <p className="t-body text-teal-100">{c.member.description}</p>

        <p className="flex flex-wrap items-baseline gap-x-2">
          <span className="t-display">{c.member.price}</span>
          <span className="t-body text-teal-100">{c.member.priceSuffix}</span>
        </p>

        <div className="rounded-[12px] bg-gold-400 p-4 text-ink">
          <p className="t-body font-medium">{c.member.allowanceLabel}</p>
          <p className="t-h3 mt-1">{c.member.allowance}</p>
        </div>

        <div className="border-t border-white/25 pt-5">
          <h4 className="t-body font-semibold">{c.member.includedTitle}</h4>
          <ul className="mt-3 space-y-2">
            {c.member.features.map((item, i) => (
              <li key={`${item}-${i}`} className="t-body flex gap-3">
                <span aria-hidden="true" className="font-semibold text-gold-400">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-white/25 pt-5" aria-live="polite">
          <h4 className="t-body font-semibold">Your add-ons, per fortnight</h4>
          <dl className="mt-3 space-y-2">
            <Row label="PhilHealth contributions" value={philHealth ? nzd(philHealth) : "Included"} />
            <Row label="Microinsurance (optional)" value={quote} />
            <div className="border-t border-white/25 pt-3 text-[18px] font-semibold">
              <Row label="Estimated total" value={nzd(total)} />
            </div>
          </dl>
        </div>

        <a
          href="#eoi-form"
          onClick={talkToUs}
          className="flex min-h-[52px] w-full items-center justify-center rounded-[12px] bg-white px-6 py-3 text-[16px] font-semibold text-teal-700 transition-colors duration-200 ease-out hover:bg-teal-100"
        >
          {c.member.ctaLabel}
        </a>
        {c.member.disclaimer && <p className="t-small text-teal-100">{c.member.disclaimer}</p>}
      </div>

      <div className="grid min-w-0 gap-5">
        {/* --- PhilHealth -------------------------------------------------- */}
        <Box title="PhilHealth" intro={c.philHealth.intro}>
          {parents.map((parent, i) => {
            const id = `pkg-parent-${i + 1}`;
            return (
              <div
                key={id}
                className="grid gap-3 border-t border-gray-300 pt-4 sm:grid-cols-2 sm:items-center"
              >
                <label htmlFor={id} className="t-body font-medium text-ink">
                  Parent {i + 1}
                  <span className="t-small block font-normal text-gray-600">
                    {contributionNote(parent)}
                  </span>
                </label>
                <div className="grid gap-2">
                  <select
                    id={id}
                    value={parent.status}
                    onChange={(e) =>
                      updateParent(i, { status: e.target.value as PhilHealthStatus })
                    }
                    className={`${CONTROL} w-full`}
                  >
                    {STATUSES.map((s) => (
                      <option key={s.value} value={s.value}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                  {parent.status === "pays" && (
                    <div className="flex items-center justify-between gap-2">
                      <label htmlFor={`${id}-income`} className="t-small text-ink">
                        Monthly income ₱
                      </label>
                      <input
                        id={`${id}-income`}
                        type="number"
                        inputMode="numeric"
                        min={0}
                        step={1000}
                        value={parent.income}
                        onChange={(e) => updateParent(i, { income: e.target.value })}
                        className={`${CONTROL} w-[130px]`}
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
          <Note>{c.philHealth.note}</Note>
        </Box>

        {/* --- Microinsurance ---------------------------------------------- */}
        <Box title="Microinsurance" intro={c.insurance.intro}>
          <label className="t-body flex min-h-[48px] cursor-pointer items-center gap-3 font-medium text-ink">
            <input
              type="checkbox"
              checked={wantsQuote}
              onChange={(e) => {
                setWantsQuote(e.target.checked);
                changed();
              }}
              className="h-6 w-6 shrink-0 accent-teal-700"
            />
            Request an optional quote
          </label>
          {wantsQuote && (
            <div className="grid gap-3 border-t border-gray-300 pt-4 sm:grid-cols-2 sm:items-center">
              <label htmlFor="pkg-cover" className="t-body font-medium text-ink">
                What should it help with?
              </label>
              <select
                id="pkg-cover"
                value={cover}
                onChange={(e) => {
                  setCover(e.target.value);
                  changed();
                }}
                className={`${CONTROL} w-full`}
              >
                {COVERS.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </div>
          )}
          <Note>{c.insurance.note}</Note>
        </Box>

        {/* --- Summary ----------------------------------------------------- */}
        <Box title="Your package">
          <Choices legend="Who is paying?">
            <Choice
              name="pkg-payer"
              label="Family overseas"
              hint="Pay in NZ dollars"
              checked={currency === "nzd"}
              onSelect={() => {
                setCurrency("nzd");
                changed();
              }}
            />
            <Choice
              name="pkg-payer"
              label="Parents in the Philippines"
              hint="Pay in pesos"
              checked={currency === "php"}
              onSelect={() => {
                setCurrency("php");
                changed();
              }}
            />
          </Choices>

          <Choices legend="How would you like to pay?">
            {METHODS[currency].map((method) => (
              <Choice
                key={method}
                name="pkg-method"
                label={method}
                checked={methods[currency] === method}
                onSelect={() => {
                  setMethods((prev) => ({ ...prev, [currency]: method }));
                  changed();
                }}
              />
            ))}
          </Choices>

          <div className="t-body rounded-[12px] bg-sampaguita p-4 text-ink">
            <h4 className="font-semibold">Where your money goes, each fortnight</h4>
            <dl className="mt-3 space-y-2">
              <Row label="SynergyCare membership" value={show(membership)} />
              <Row
                label="PhilHealth contributions"
                value={philHealth ? show(philHealth) : "Included"}
              />
              <Row label="Licensed insurer" value={quote} />
              <div className="font-semibold">
                <Row label="Estimated total" value={show(total)} />
              </div>
            </dl>
          </div>

          <a
            href="#eoi-form"
            onClick={talkToUs}
            className="flex min-h-[52px] w-full items-center justify-center rounded-[12px] bg-teal-700 px-6 py-3 text-[16px] font-semibold text-white transition-colors duration-200 ease-out hover:bg-teal-600"
          >
            {c.member.ctaLabel}
          </a>

          <p className="t-body rounded-[12px] bg-teal-100 p-4 text-ink">
            <strong>Need a little help?</strong>{" "}
            <a href="#payment-calculator" className="font-semibold text-teal-700 underline">
              Flexible Healthcare Payments
            </a>{" "}
            is available for members. Terms apply.
          </p>
          <Note>{c.footnote}</Note>
        </Box>
      </div>
    </div>
  );
}

function contributionNote(parent: ParentChoice): string {
  switch (parent.status) {
    case "pays":
      return `${php(monthlyContribution(parent))} a month`;
    case "none":
      return "Not added";
    case "dependent":
      return "No separate contribution";
    case "covered":
      return "No contribution to pay";
  }
}

function Box({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <div className="grid min-w-0 gap-4 rounded-[16px] border border-gray-300 bg-white p-6">
      <h3 className="t-h3 text-ink">{title}</h3>
      {intro && <Note>{intro}</Note>}
      {children}
    </div>
  );
}

function Note({ children }: { children: string }) {
  return children ? <p className="t-small text-gray-600">{children}</p> : null;
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt>{label}</dt>
      <dd className="shrink-0 text-right tabular-nums">{value}</dd>
    </div>
  );
}

function Choices({ legend, children }: { legend: string; children: ReactNode }) {
  return (
    <fieldset className="min-w-0">
      <legend className="t-body pb-2 font-semibold text-ink">{legend}</legend>
      <div className="grid gap-3 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

function Choice({
  name,
  label,
  hint,
  checked,
  onSelect,
}: {
  name: string;
  label: string;
  hint?: string;
  checked: boolean;
  onSelect: () => void;
}) {
  return (
    <label
      className={`t-body flex min-h-[48px] cursor-pointer items-center gap-3 rounded-[12px] border px-4 py-3 text-ink ${
        checked ? "border-teal-700 bg-teal-100" : "border-gray-300"
      }`}
    >
      <input
        type="radio"
        name={name}
        checked={checked}
        onChange={onSelect}
        className="h-5 w-5 shrink-0 accent-teal-700"
      />
      <span>
        {label}
        {hint && <span className="t-small block text-gray-600">{hint}</span>}
      </span>
    </label>
  );
}
