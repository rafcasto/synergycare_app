/**
 * The full editable shape of the landing page, plus the defaults it ships with.
 *
 * Anything in here can be overridden from the CMS at /admin/content. The
 * defaults stay in code so the page always renders — if Firestore is
 * unreachable, or a field has never been edited, the original launch copy
 * from SynergyCare_Landing_Page_Instructions.md is what visitors see.
 */

export type Pair = { title: string; body: string };
export type Faq = { q: string; a: string };
export type Service = { name: string; price: string };

export type SiteContent = {
  hero: {
    headlineA: string;
    headlineB: string;
    subheadline: string;
    ctaLabel: string;
    trustLine: string;
    imageAlt: string;
  };
  problem: { title: string; cards: Pair[]; thesis: string };
  how: { title: string; steps: Pair[]; note: string };
  pricing: {
    title: string;
    intro: string;
    member: {
      badge: string;
      eyebrow: string;
      name: string;
      description: string;
      pricePrefix: string;
      price: string;
      priceSuffix: string;
      includedTitle: string;
      features: string[];
      ctaLabel: string;
    };
    payg: {
      eyebrow: string;
      name: string;
      description: string;
      price: string;
      priceSuffix: string;
      servicesTitle: string;
      services: Service[];
      note: string;
      ctaLabel: string;
    };
    footnote: string;
  };
  calculator: {
    badge: string;
    eyebrow: string;
    title: string;
    lead: string;
    intro: string;
    benefits: string[];
    ctaLabel: string;
    terms: string;
  };
  services: { title: string; items: Pair[] };
  trust: {
    title: string;
    founderStory: string[];
    founderName: string;
    founderRole: string;
    howWeWorkTitle: string;
    howWeWork: string[];
    legal: string;
  };
  card: { title: string; tagline: string; imageAlt: string };
  form: {
    badge: string;
    title: string;
    subtitle: string;
    privacyNote: string;
    submitLabel: string;
    confirmationTitle: string;
    confirmationBody: string;
    sharePromptTitle: string;
    sharePromptBody: string;
  };
  faq: { title: string; items: Faq[] };
  footer: { mission: string; flourish: string };
  seo: { title: string; description: string };
};

export type HeadlineVariant = "A" | "B";

export const DEFAULT_CONTENT: SiteContent = {
  hero: {
    headlineA:
      "Real care for your parents in the Philippines. Arranged by you, from New Zealand.",
    headlineB:
      "Stop waiting for the emergency call. Start caring before it happens.",
    subheadline:
      "SynergyCare gives your family a dedicated care coordinator in the Philippines — doctor visits, check-ups, medicines, and honest updates back to you. So you always know they're truly okay.",
    ctaLabel: "Register your interest",
    trustLine:
      "Free to register · Founding families get priority access and founding pricing",
    imageAlt:
      "A daughter in New Zealand on a video call with her mother in the Philippines, both smiling.",
  },
  problem: {
    title: "Sounds familiar?",
    cards: [
      {
        title: "“Okay lang kami.”",
        body: "You ask how they are. They say they're fine. The check-up they skipped doesn't come up.",
      },
      {
        title: "The 2 a.m. message.",
        body: "A hospital bill, a rushed transfer, and no way to help from 11,000 km away except send money and wait.",
      },
      {
        title: "Money sent, story unknown.",
        body: "You paid for medicines and consultations — but you never see a receipt, a result, or a plan.",
      },
    ],
    thesis: "Most of us can't be there. All of us can make sure someone is.",
  },
  how: {
    title: "How it works",
    steps: [
      {
        title: "Tell us about your parents.",
        body: "Where they live, their health, what worries you.",
      },
      {
        title: "We build their care routine.",
        body: "A dedicated coordinator arranges doctor consultations, home check-ups, labs, and medicine delivery with trusted local providers.",
      },
      {
        title: "You see everything.",
        body: "After every visit: a plain-English summary, photos, results, and what's next — straight to your phone.",
      },
    ],
    note: "Works anywhere in the Philippines we can verify quality providers — we'll confirm coverage for your family's location when you register.",
  },
  pricing: {
    title: "Two ways to care for your parents",
    intro:
      "Become a member for ongoing, coordinated care, or pay as you go and book one service at a time.",
    member: {
      badge: "Best for ongoing care",
      eyebrow: "Option 1",
      name: "Become a member",
      description:
        "A dedicated coordinator and a care routine for both parents, for one fortnightly fee.",
      pricePrefix: "From",
      price: "$39.99",
      priceSuffix: "/ fortnight",
      includedTitle: "Included in your membership",
      features: [
        "Dedicated Family Care Coordinator",
        "Doctor and specialist visits, online or in person",
        "Medication and pharmacy support",
        "Laboratory tests, imaging and follow-ups",
        "Appointment companions and transport",
        "Digital Care Record, with care and progress notes",
        "Care Package, Care Wallet and Overseas Care Card for your parents",
      ],
      ctaLabel: "Book a call with us",
    },
    payg: {
      eyebrow: "Option 2",
      name: "Pay as you go",
      description:
        "No membership fee. Book one service when your parents need it and pay only for that service.",
      price: "$0",
      priceSuffix: "membership fee",
      servicesTitle: "Price per service, in NZD",
      services: [
        { name: "Online consultation, general doctor", price: "$30 each" },
        { name: "Specialist consultation", price: "$55 each" },
        { name: "Appointment companion", price: "$80 per visit" },
        { name: "Laboratory tests", price: "Test cost + $20" },
        { name: "Imaging and ultrasound", price: "Scan cost + $30" },
        { name: "Medication and pharmacy", price: "Medicine cost + $10" },
      ],
      note: "A dedicated coordinator, Care Package, Care Wallet and Overseas Care Card are for members only.",
      ctaLabel: "Book a single service",
    },
    footnote: "Free to register. Founding families get priority access and founding pricing.",
  },
  calculator: {
    badge: "For members",
    eyebrow: "Need a little help with your loved ones' care?",
    title: "Flexible Healthcare Payments",
    lead: "Cut down on sending money overseas again and again, and spread the cost instead of finding it all from one paycheck.",
    intro:
      "Members can pay for medication, laboratory tests and healthcare services in stages: at least 60% first, then the rest in 2 fortnightly payments. Enter the cost to see your payments.",
    benefits: [
      "Save on repeated remittance and bank fees",
      "Save your parents trips to the local bank",
      "Continuous health care for both your loved ones",
    ],
    ctaLabel: "Become a member",
    terms:
      "This is an estimate, not a quote. Healthcare costs above your membership's yearly Care Allowance, and transaction fees, are separate from membership fees. Full payment is required before purchases are processed. Eligibility, availability, cancellation and refund terms apply.",
  },
  services: {
    title: "Other Services",
    items: [
      {
        title: "Transport",
        body: "We can arrange reliable transport for your parents to and from healthcare appointments, with the cost conveniently billed to you in NZD.",
      },
      {
        title: "Private Nurse / Caregiver",
        body: "When your family needs additional help at home, we can arrange private nursing or caregiver support, including respite care.",
      },
      {
        title: "Mobility Aids",
        body: "When mobility becomes a challenge, we can help arrange essential equipment such as walking frames, wheelchairs, shower chairs and other mobility aids.",
      },
      {
        title: "Monitoring Kit",
        body: "Help your parents monitor their health at home with essential equipment such as blood pressure monitors, blood glucose monitoring devices, and nebulisation kits, with support on how to use the equipment appropriately and safely.",
      },
    ],
  },
  trust: {
    title: "Why trust us",
    founderStory: [
      "I built SynergyCare because I know what it's like to get that call — the one that comes at 2 a.m., when you're 11,000 km away and all you can do is send money and wait. My parents are in the Philippines. I'm here in New Zealand.",
      "For years I sent money for “gamot” and never really knew what happened next. So I started arranging it properly — a person on the ground, real appointments, real updates. That's what this is, and I'm building it for families like mine.",
    ],
    founderName: "Rafael",
    founderRole: "Founder, SynergyCare · Auckland, NZ",
    howWeWorkTitle: "How we work",
    howWeWork: [
      "Verified licensed PH providers only",
      "You approve every expense",
      "Reports after every interaction",
      "Cancel anytime",
    ],
    legal:
      "SynergyCare is operated by a New Zealand registered company. We collect only what we need to contact you about SynergyCare, we never sell your data, and you can ask us to delete it at any time.",
  },
  card: {
    title: "Get your cross-border healthcare for your parents back home!",
    tagline:
      "Say goodbye to multiple remittances, bank fees, and your parents' trips to the bank!",
    imageAlt:
      "A dark green SynergyCare membership card with the tagline “Love beyond borders”, showing two member names and a member ID.",
  },
  form: {
    badge: "Founding families",
    title: "Register your interest",
    subtitle:
      "Takes about 90 seconds. Founding families get priority access, founding pricing, and a direct line to the founder.",
    privacyNote:
      "We'll only use this to contact you about SynergyCare. No spam, ever.",
    submitLabel: "Register my interest",
    confirmationTitle: "Salamat, {name}!",
    confirmationBody:
      "You're on the founding list. I'll personally be in touch within a week. Check your inbox — there's a short note from me with one question I'd love you to answer.",
    sharePromptTitle: "Know someone else supporting parents back home?",
    sharePromptBody: "Send them this page.",
  },
  faq: {
    title: "Questions",
    items: [
      {
        q: "Is this available now?",
        a: "We're onboarding a small group of founding families first. Registering puts you in the queue — we'll contact you personally.",
      },
      {
        q: "Where in the Philippines do you operate?",
        a: "Anywhere we can verify quality providers. Metro areas are easiest; we're building provincial coverage first because that's where most of our parents live. We'll confirm for your family's barangay or city when we talk.",
      },
      {
        q: "Is this insurance?",
        a: "No. It's hands-on care coordination — real appointments, real visits, real updates. It works alongside PhilHealth and any HMO.",
      },
      {
        q: "My parents are private / don't like fuss.",
        a: "Ours too. Care is arranged around their routine, with their consent, framed as what it is: their child making sure they're looked after.",
      },
      {
        q: "How much will it cost?",
        a: "Founding families will help set pricing. Comparable services overseas run US$85–180/month; we're committed to fair NZ pricing for what's included.",
      },
    ],
  },
  footer: {
    mission:
      "Real care for your parents in the Philippines, arranged from wherever you are.",
    flourish: "Made with aroha in Aotearoa, for families in the Philippines.",
  },
  seo: {
    title: "SynergyCare — Care for your parents in the Philippines, from NZ",
    description:
      "SynergyCare gives your family a dedicated care coordinator in the Philippines — doctor visits, check-ups, medicines, and honest updates back to you. So you always know they're truly okay.",
  },
};
