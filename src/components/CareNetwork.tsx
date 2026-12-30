import {
  ArrowDown,
  Heart,
  Pill,
  Shield,
  ShieldCheck,
  Stethoscope,
  TestTubes,
  type LucideIcon,
} from "lucide-react";
import type { SiteContent } from "@/lib/content";

type Content = SiteContent["packageBuilder"];

const NETWORK: { label: string; Icon: LucideIcon }[] = [
  { label: "Doctors", Icon: Stethoscope },
  { label: "Pharmacies", Icon: Pill },
  { label: "Laboratories", Icon: TestTubes },
  { label: "Caregivers", Icon: Heart },
  { label: "PhilHealth", Icon: ShieldCheck },
  { label: "Insurers and HMOs", Icon: Shield },
];

/** SynergyCare → the providers it works with → the parents. */
export function CareNetwork({ content: c }: { content: Content["network"] }) {
  return (
    <div className="grid gap-4 text-center">
      <h3 className="t-h2 text-ink">{c.title}</h3>

      <div className="rounded-[18px] border-2 border-teal-700 bg-white px-4 py-5">
        <p className="t-h3 text-teal-700">{c.name}</p>
        <p className="t-body mt-1 text-gray-600">{c.description}</p>
        {c.jobs.length > 0 && (
          <ul className="mt-4 grid grid-cols-2 gap-3 border-t border-gray-300 pt-4">
            {c.jobs.map((job, i) => (
              <li
                key={`${job}-${i}`}
                className="t-body grid min-w-0 place-items-center rounded-[12px] bg-teal-100 px-2 py-3 font-medium text-ink"
              >
                {job}
              </li>
            ))}
          </ul>
        )}
      </div>

      <Arrow />

      <ul className="grid grid-cols-3 gap-x-2 gap-y-6">
        {NETWORK.map(({ label, Icon }) => (
          <li key={label} className="t-body flex min-w-0 flex-col items-center gap-2 text-ink">
            <Icon aria-hidden="true" size={32} strokeWidth={1.8} className="text-teal-700" />
            {label}
          </li>
        ))}
      </ul>

      <Arrow />

      <div className="rounded-[18px] bg-gold-400 p-5 text-ink">
        <p className="t-h3">{c.familyTitle}</p>
        <p className="t-body mt-1">{c.familyBody}</p>
      </div>
    </div>
  );
}

function Arrow() {
  return <ArrowDown aria-hidden="true" size={26} className="mx-auto text-warning" />;
}

/** The named care partners, then the schemes we only help with payments for. */
export function CarePartners({ content: c }: { content: Content["partners"] }) {
  return (
    <div className="grid gap-4">
      <h3 className="t-h2 text-center text-ink">{c.title}</h3>

      <h4 className="t-body font-semibold text-gray-600">{c.partnersTitle}</h4>
      <div className="grid gap-3 sm:grid-cols-2">
        {c.partners.map((partner, i) => (
          <Tile key={`${partner.title}-${i}`} {...partner} />
        ))}
      </div>

      <h4 className="t-body mt-2 font-semibold text-gray-600">{c.paymentsTitle}</h4>
      <div className="grid gap-3 sm:grid-cols-2">
        {c.payments.map((item, i) => (
          <Tile key={`${item.title}-${i}`} {...item} />
        ))}
      </div>
    </div>
  );
}

function Tile({ title, body, logo }: { title: string; body: string; logo?: string }) {
  return (
    <div className="min-w-0 rounded-[16px] border border-gray-300 bg-white p-5">
      {logo && (
        <div className="mb-3 flex h-[72px] items-center">
          {/* Plain <img>: logos are small static files whose path is editable in the CMS. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} alt={`${title} logo`} loading="lazy" className="max-h-full max-w-full" />
        </div>
      )}
      <p className="text-[20px] font-semibold leading-[25px] text-teal-700">{title}</p>
      <p className="t-body mt-2 text-gray-600">{body}</p>
    </div>
  );
}
