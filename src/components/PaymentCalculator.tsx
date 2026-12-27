"use client";

import { useRef, useState } from "react";
import { track } from "@/lib/firebase-client";
import { PAYMENT_PLAN, calculatePayments } from "@/lib/payment-plan";

const nzd = new Intl.NumberFormat("en-NZ", { style: "currency", currency: "NZD" });

export default function PaymentCalculator({
  ctaLabel,
  membership,
}: {
  ctaLabel: string;
  /** Membership price as displayed, e.g. "NZ$39.99 / fortnight". */
  membership: string;
}) {
  const [amount, setAmount] = useState(String(PAYMENT_PLAN.maxPurchase));
  const [percent, setPercent] = useState<number>(PAYMENT_PLAN.minInitialPercent);
  const tracked = useRef(false);

  const value = Number(amount);
  const empty = amount.trim() === "" || !Number.isFinite(value) || value <= 0;
  const overLimit = !empty && value > PAYMENT_PLAN.maxPurchase;
  const result = empty || overLimit ? null : calculatePayments(value, percent);

  function trackOnce() {
    if (tracked.current) return;
    tracked.current = true;
    track("calculator_used");
  }

  const rows: { label: string; value?: number; strong?: boolean }[] = [
    { label: `Initial payment (${percent}%)`, value: result?.initial, strong: true },
    { label: "Remaining balance", value: result?.remaining },
    { label: `Transaction fee (${PAYMENT_PLAN.feePercent}% of balance)`, value: result?.fee },
    ...(percent < 100
      ? Array.from({ length: PAYMENT_PLAN.instalments }, (_, i) => ({
          label: `Fortnightly payment ${i + 1}`,
          value: result?.instalments[i],
          strong: true,
        }))
      : []),
  ];

  return (
    <div className="grid overflow-hidden rounded-[16px] border border-gray-300 bg-white md:grid-cols-2">
      <div className="p-6 md:p-8">
        <label htmlFor="calc-amount" className="t-body block font-medium text-ink">
          Cost of the medication, lab tests or healthcare services
        </label>
        <div
          className={`mt-2 flex min-h-[56px] items-center rounded-[12px] border-[1.5px] px-4 focus-within:ring-4 focus-within:ring-teal-100 ${
            overLimit ? "border-error" : "border-gray-300 focus-within:border-teal-600"
          }`}
        >
          <span className="t-body-lg text-gray-600">NZ$</span>
          <input
            id="calc-amount"
            type="number"
            inputMode="decimal"
            min={1}
            max={PAYMENT_PLAN.maxPurchase}
            step="0.01"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              trackOnce();
            }}
            aria-invalid={overLimit}
            aria-describedby={overLimit ? "calc-error calc-help" : "calc-help"}
            className="t-body-lg w-full bg-transparent px-2 py-3 text-ink"
            // The wrapper draws the focus ring; this beats the global outline.
            style={{ outline: "none" }}
          />
        </div>

        {overLimit && (
          <p id="calc-error" className="t-small mt-2 font-medium text-error" role="alert">
            That&apos;s over the NZ${PAYMENT_PLAN.maxPurchase} limit. Enter a lower amount.
          </p>
        )}

        <p
          id="calc-help"
          className="t-body-lg mt-4 rounded-[12px] bg-gold-400 px-4 py-3 font-bold text-ink"
        >
          Up to NZ${PAYMENT_PLAN.maxPurchase} in total, shared by {PAYMENT_PLAN.membersCovered}{" "}
          enrolled members, such as both parents.
        </p>

        <div className="mt-8 flex items-baseline justify-between gap-4">
          <label htmlFor="calc-percent" className="t-body font-medium text-ink">
            How much to pay first
          </label>
          <output htmlFor="calc-percent" className="t-h3 text-teal-700">
            {percent}%
          </output>
        </div>
        <input
          id="calc-percent"
          type="range"
          min={PAYMENT_PLAN.minInitialPercent}
          max={100}
          step={5}
          value={percent}
          onChange={(e) => {
            setPercent(Number(e.target.value));
            trackOnce();
          }}
          className="mt-3 h-8 w-full cursor-pointer accent-teal-700"
        />
        <div className="t-small flex justify-between text-gray-600" aria-hidden="true">
          <span>{PAYMENT_PLAN.minInitialPercent}% minimum</span>
          <span>100%</span>
        </div>
      </div>

      <div className="flex flex-col bg-teal-700 p-6 text-white md:p-8">
        <dl aria-live="polite">
          {rows.map((row) => (
            <div
              key={row.label}
              className={`t-body flex items-baseline justify-between gap-4 border-b border-white/20 py-3 ${
                row.strong ? "font-semibold text-white" : "text-teal-100"
              }`}
            >
              <dt>{row.label}</dt>
              <dd className="shrink-0 tabular-nums">
                {row.value === undefined ? "–" : nzd.format(row.value)}
              </dd>
            </div>
          ))}
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 pt-6">
            <dt className="t-h3">Total payable</dt>
            <dd className="t-h2 tabular-nums text-gold-400">
              {result ? nzd.format(result.total) : "–"}
            </dd>
          </div>
        </dl>

        <p className="t-small mt-4 text-teal-100">
          Plus your membership{membership ? `: ${membership}` : ""}.
        </p>
        <p className="t-body mt-2 font-bold text-white">
          Your membership already covers our service fee. The {PAYMENT_PLAN.feePercent}% transaction
          fee only applies when you pay in stages.
        </p>

        <a
          href="#eoi-form"
          className="mt-8 inline-flex min-h-[48px] w-full items-center justify-center rounded-[12px] bg-white px-6 py-3 text-[16px] font-semibold text-teal-700 transition-colors duration-200 ease-out hover:bg-teal-100"
        >
          {ctaLabel}
        </a>
      </div>
    </div>
  );
}
