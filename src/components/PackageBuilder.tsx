"use client";

import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui";
import { track } from "@/lib/firebase-client";
import { attachPackage, getAttachedPackage } from "@/lib/package-store";
import type { SiteContent } from "@/lib/content";

const NOT_SURE = "Not sure? Talk to overseas advisers";

const COVERS = [
  "Microinsurance: hospital cash",
  "Microinsurance: accident cover",
  "Microinsurance: life and funeral cover",
  "HMO plan: check-ups and hospital care",
  NOT_SURE,
];

/** Turns an editable price such as "NZ$45" into "NZ$45.00". */
function formatPrice(price: string): string {
  const amount = Number(price.replace(/[^\d.]/g, "")) || 0;
  return `NZ$${amount.toFixed(2)}`;
}

/** The membership card. The only choice is whether to ask for a cover quote. */
export default function PackageBuilder({ content: c }: { content: SiteContent["packageBuilder"] }) {
  const [wantsQuote, setWantsQuote] = useState(false);
  const [cover, setCover] = useState(COVERS[0]);
  const tracked = useRef(false);

  const membership = formatPrice(c.member.price);
  const interest =
    cover === NOT_SURE ? "Not sure yet, would like to talk to an overseas adviser" : cover;

  /** What the coordinator sees with the registration. */
  const summary = [
    `SynergyCare membership: ${membership} a fortnight`,
    `Microinsurance or HMO: ${wantsQuote ? `Quote requested (${interest})` : "Not requested"}`,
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

  /** The link itself scrolls to the form; this hands the package over. */
  function talkToUs() {
    attachPackage(summary);
    track("package_talk_to_us");
  }

  return (
    <div className="relative grid min-w-0 gap-5 rounded-[20px] bg-teal-700 px-6 pb-8 pt-10 text-white sm:px-10">
      {c.member.badge && (
        <div className="absolute -top-3 left-6 sm:left-10">
          <Badge>{c.member.badge}</Badge>
        </div>
      )}
      <h3 className="t-h2">{c.member.name}</h3>
      <p className="t-body text-teal-100">{c.member.description}</p>

      <p className="flex flex-wrap items-baseline gap-x-2">
        <span className="t-display">{c.member.price}</span>
        <span className="t-body">{c.member.priceSuffix}</span>
      </p>

      <div className="rounded-[14px] bg-gold-400 p-4 text-ink">
        <p className="t-body font-medium">{c.member.allowanceLabel}</p>
        <p className="t-h3 mt-1">{c.member.allowance}</p>
      </div>

      <div className="border-t border-white/25 pt-5">
        <h4 className="t-body font-semibold">{c.member.includedTitle}</h4>
        <ul className="mt-3 space-y-2">
          {c.member.features.map((item, i) => (
            <li key={`${item}-${i}`} className="t-body flex gap-3">
              <span aria-hidden="true" className="mt-[9px] h-2 w-2 shrink-0 rounded-full bg-gold-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-3 border-t border-white/25 pt-5">
        <h4 className="t-body font-semibold">{c.insurance.title}</h4>
        <label className="t-body flex min-h-[48px] cursor-pointer items-center gap-3 font-medium">
          <input
            type="checkbox"
            checked={wantsQuote}
            onChange={(e) => {
              setWantsQuote(e.target.checked);
              changed();
            }}
            className="h-6 w-6 shrink-0 accent-gold-400 focus-visible:outline-gold-400!"
          />
          {c.insurance.checkboxLabel}
        </label>
        {wantsQuote && (
          <div className="grid gap-2">
            <label htmlFor="pkg-cover" className="t-body">
              {c.insurance.question}
            </label>
            <select
              id="pkg-cover"
              value={cover}
              onChange={(e) => {
                setCover(e.target.value);
                changed();
              }}
              className="min-h-[48px] w-full rounded-[12px] bg-white px-3 text-[16px] text-ink outline-none focus:ring-4 focus:ring-gold-400"
            >
              {COVERS.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>
        )}
        {c.insurance.note && <p className="t-small text-teal-100">{c.insurance.note}</p>}
      </div>

      <div className="grid gap-4 border-t border-white/25 pt-5">
        <h4 className="t-body font-semibold">Your package</h4>
        <dl className="t-body space-y-2" aria-live="polite">
          <Row label="Membership" value={membership} />
          <Row label="Microinsurance or HMO" value={wantsQuote ? "Quote to follow" : "Not included"} />
          <div className="text-[18px] font-semibold sm:text-[20px]">
            <Row label="Total per fortnight" value={membership} />
          </div>
        </dl>

        <a
          href="#eoi-form"
          onClick={talkToUs}
          className="flex min-h-[54px] w-full items-center justify-center rounded-[12px] bg-white px-6 py-3 text-[16px] font-semibold text-teal-700 transition-colors duration-200 ease-out hover:bg-teal-100 focus-visible:outline-gold-400!"
        >
          {c.member.ctaLabel}
        </a>

        <p className="t-body">
          <strong>Need a little help?</strong>{" "}
          <a
            href="#payment-calculator"
            className="font-semibold text-gold-400 underline focus-visible:outline-gold-400!"
          >
            Flexible Healthcare Payments
          </a>{" "}
          is available for members. Terms apply.
        </p>
      </div>

      {c.member.disclaimer && <p className="t-small text-teal-100">{c.member.disclaimer}</p>}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt>{label}</dt>
      <dd className="shrink-0 text-right tabular-nums">{value}</dd>
    </div>
  );
}
