import type { Copy } from "./types";

export const en: Copy = {
  meta: {
    title: "Sara Torres-Esquius · Genetic counsellor",
    description:
      "Genetic counselling in Barcelona: we draw your family tree, assess your risk and explain every step calmly.",
  },
  site: {
    brand: "Sara Torres-Esquius",
    mainNav: "Main",
    nav: { about: "About me", blog: "Blog", contact: "Contact" },
    jobTitle: "Genetic counsellor",
    book: "Book an appointment",
    languages: "Language",
    openMenu: "Open the menu",
    closeMenu: "Close the menu",
    toDark: "Switch to dark mode",
    toLight: "Switch to light mode",
  },
  hero: {
    title: "We draw your family tree and understand it together.",
    text: "Your family's history says a lot about your health. In the first visit we put it in order, see what makes sense to do and explain every step calmly. No rush and no jargon.",
    role: "Genetic counsellor in Barcelona",
    confidential: "Everything you tell us is confidential.",
  },
  tree: {
    generation: "Generation",
    ariaLabel: "Example family tree with three generations",
    caption: "Tap a symbol and we'll show you how to read a family tree.",
    man: {
      label: "Unaffected man",
      text: "Empty square: an unaffected man.",
    },
    woman: {
      label: "Unaffected woman",
      text: "Empty circle: an unaffected woman.",
    },
    manDeceased: {
      label: "Deceased man",
      text: "Square crossed by a diagonal line: a deceased man.",
    },
    manCarrier: {
      label: "Male carrier",
      text: "Square with a dot in the centre: a male carrier, with no symptoms of the condition.",
    },
    womanCarrier: {
      label: "Female carrier",
      text: "Circle with a dot in the centre: a female carrier, with no symptoms of the condition.",
    },
    manAffected: {
      label: "Man with the condition",
      text: "Filled square: a man with the condition being studied. Each condition always has the same colour.",
    },
    womanAffected: {
      label: "Woman with the condition",
      text: "Filled circle: a woman with the condition being studied. Each condition always has the same colour.",
    },
    manOther: {
      label: "Man with another condition",
      text: "Square in another colour: a man with a different condition, for example colon cancer.",
    },
    womanOther: {
      label: "Woman with another condition",
      text: "Circle in another colour: a woman with a different condition, for example colon cancer.",
    },
    proband: {
      label: "Person consulting",
      text: "The arrow points to the person consulting, the starting point of the tree.",
    },
  },
  situations: {
    title: "Does any of this sound like you?",
    lead: "We see adults who want to understand their family history and make decisions with clear information.",
    items: [
      {
        title: "I have a family history",
        text: "Cancer, heart disease or other conditions that keep appearing in your family.",
      },
      {
        title: "I've been offered genetic testing",
        text: "We explain what it is for, what it can and can't tell you, and whether it suits you.",
      },
      {
        title: "I already have a result and want to understand it",
        text: "We go through what a genetic variant means and what steps may come next.",
      },
      {
        title: "I want to know my risk",
        text: "We assess your personal and family history to estimate your risk calmly.",
      },
    ],
  },
  process: {
    title: "What the first visit is like",
    lead: "An unhurried conversation, with time for your questions. This is what happens, from start to finish.",
    steps: [
      {
        when: "Before",
        title: "You tell us the basics",
        text: "When you book, you can tell us why you are coming. At the visit we will go over your history without rushing.",
        key: "What you need",
        value: "Your medical reports to hand, if you have them",
      },
      {
        when: "During",
        title: "We talk",
        text: "Together we draw your family tree and go over which conditions run in your family and at what age they appeared.",
        key: "Length",
        value: "About 60 minutes",
      },
      {
        when: "Assessment",
        title: "We assess",
        text: "We explain your risk and whether genetic testing makes sense in your case. The decision is always yours.",
        key: "No commitment",
        value: "You don't have to take any test",
      },
      {
        when: "Afterwards",
        title: "We stay with you",
        text: "You get a written report with what we covered and our assessment. If you decide to have genetic testing, the laboratory explains it and has you sign the informed consent, and you will receive its result together with our assessment.",
        key: "Follow-up",
        value: "A follow-up visit if you need one",
      },
    ],
  },
  about: {
    imageAlt: "Sara Torres-Esquius",
    text: [
      "Sara Torres-Esquius is a genetic counsellor in Barcelona. Her career includes Vall d'Hebron Hospital and Clínica Corachan-IDOC.",
      "She supports adults and their families in understanding genetic risk and making decisions calmly.",
    ],
    link: "Meet Sara",
  },
  closing: {
    title: "Start with your first visit.",
    lead: "Booking takes a few steps and you choose the day that suits you best. Everything you tell us is confidential.",
  },
  booking: {
    meta: {
      title: "Book a visit · Sara Torres-Esquius",
      description:
        "Book your first genetic counselling visit by video call: prices up front and only the reason for your visit needed to book.",
    },
    title: "Book your first visit",
    lead: "Choose the day and time that suit you best. Visits are always by video call, so you can have them from home.",
    visitsTitle: "Choose your visit",
    first: {
      name: "First visit",
      description:
        "Together we draw your family tree, answer your questions and agree on a plan.",
    },
    followup: {
      name: "Follow-up",
      description:
        "To pick the plan back up and answer any questions that come up after the first visit.",
    },
    terms: {
      text: "Prices include VAT. Free cancellation up to 48 h before.",
      link: "See the terms",
    },
    choose: "See available times",
    loading: "Loading the calendar…",
    error: "We couldn't load the calendar. Try opening it in a new page.",
    soon: "Bookings will open very soon. In the meantime, write to us at",
    embedTitle: "Choose a day and time",
    embedHint:
      "Choose one of the visits above and the available times will appear here.",
    fallback: "Can't see the calendar? Open it in a new page.",
    privacy:
      "When you book we only ask for the reason for your visit (you can put it in your own words, for example what worries you). Please don't include medical reports or results: we will go over them together at the visit.",
    thirdParty:
      "When you press “See available times” the Cal.com calendar loads; it is a service hosted in the US. Nothing of theirs loads before that.",
  },
  contact: {
    meta: {
      title: "Contact · Sara Torres-Esquius",
      description:
        "Write to Sara Torres-Esquius, genetic counsellor in Barcelona, or book your first visit by video call.",
    },
    title: "Contact",
    lead: "Write to us to ask a question before booking or if you need to change an appointment.",
    emailLabel: "Email",
    instructions:
      "Send an email with your full name and the reason for your enquiry.",
    response: "We reply within a maximum of 3 working days.",
    health:
      "By email, please don't send reports or health data: we will go over them together at the visit.",
    bookText: "Prefer to book straight away?",
  },
  blog: {
    meta: {
      title: "Blog · Sara Torres-Esquius",
      description:
        "Sara Torres-Esquius's blog on genetics and genetic counselling, under construction.",
    },
    title: "Blog",
    lead: "Articles to understand genetics and genetic counselling, without jargon.",
    status:
      "We are getting the blog ready. The first articles will be here very soon.",
    back: "Back to home",
  },
  aboutPage: {
    meta: {
      title: "About · Sara Torres-Esquius",
      description:
        "Career, press and scientific publications of Sara Torres-Esquius, genetic counsellor in Barcelona.",
    },
    lead: "Genetic counsellor in Barcelona. She supports adults and their families in understanding genetic risk and making decisions calmly.",
    careerTitle: "Career",
    career: [
      {
        title: "Scientific career",
        items: [
          {
            when: "Since 2025",
            role: "Genetic counsellor",
            place: "Clínica Corachan-IDOC",
          },
          {
            when: "Since 2021",
            role: "Genetic counsellor",
            place: "Hospital Vall d'Hebron",
            detail:
              "Part of the team at the Adult Telomere Unit, the first in Spain, which started in December 2024.",
          },
          {
            when: "Since 2015",
            role: "Translational researcher in hereditary cancer",
          },
        ],
      },
      {
        title: "Teaching",
        items: [
          {
            when: "Since 2025",
            role: "Associate lecturer",
            place: "Universitat Autònoma de Barcelona (UAB)",
          },
        ],
      },
      {
        title: "Scientific societies",
        items: [
          {
            when: "Currently",
            role: "Board member",
            place: "SEAGen, the Spanish Society of Genetic Counselling",
          },
          {
            when: "Currently",
            role: "Panel member",
            place: "ClinGen Myeloid Malignancy Variant Curation Expert Panel",
          },
        ],
      },
    ],
    educationTitle: "Education",
    education: [
      "Degree in Genetics (UAB)",
      "Master's in Clinical Genetics (UAB)",
      "Master's in Science Communication (UPF)",
    ],
    facts: [
      "More than 10 years of experience in genetics.",
      "Sees patients in Spanish, Catalan and English.",
    ],
    pressTitle: "Press and outreach",
    pressGroups: {
      telomeres: {
        title: "Adult Telomere Unit, Vall d'Hebron",
        text: "In September 2025 Vall d'Hebron Hospital presented Spain's first unit devoted to adult telomere biology disorders. Sara is the genetic counsellor on the team.",
      },
      other: { title: "Other appearances" },
    },
    pressKinds: { interview: "Interview", hospital: "Hospital press release" },
    publicationsTitle: "Scientific publications",
    publicationsLead: "Articles in scientific journals, taken from PubMed.",
    total: "{count} publications on PubMed.",
    more: "See the remaining {count}",
    newTab: "opens in a new tab",
  },
  footer: {
    tagline: "Genetic counselling for adults and their families, in Barcelona.",
    pages: "Pages",
    home: "Home",
    legal: "Legal",
    legalLinks: [
      "Legal notice",
      "Privacy policy",
      "Cookie policy",
      "Booking terms",
    ],
    contact: "Contact",
    copyright: "© 2026 Sara Torres-Esquius",
  },
  legal: {
    updated: "Last reviewed",
    onlySpanish:
      "This legal text is only available in Spanish. The Spanish version is the one that prevails.",
    descriptions: [
      "Details of the site owner, terms of use and liability.",
      "What personal data is processed when you book and during the consultation, why, and what rights you have.",
      "What this site stores in your browser and which third-party services are involved.",
      "Prices, payment, cancellations, refunds and the right of withdrawal for visits.",
    ],
  },
};
