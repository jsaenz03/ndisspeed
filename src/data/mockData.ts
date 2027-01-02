// Speed Care Services - Site Content
// Real company details from speedcareservices.com.au.

export const siteConfig = {
  name: "Speed Care Services",
  tagline: "Caring with purpose. Supporting with heart.",
  description:
    "We are an NDIS provider that is committed to deliver holistic care to people with disability and empower them to be more independent in achieving their life goals. Together we collaborate to work as one for better outcomes.",
  contact: {
    phone: "0450 780 215",
    phoneHref: "tel:0450780215",
    email: "comms@speedcareservices.com.au",
    emailHref: "mailto:comms@speedcareservices.com.au",
    facebook: "https://www.facebook.com/profile.php?id=100088193144078",
    coverage: "Melbourne & Sydney",
    address: "Melbourne & Sydney",
    addressLines: ["Melbourne & Sydney", "24/7"],
    phones: [
      { state: "NSW", city: "Sydney", display: "0450 780 215", href: "tel:0450780215" },
      { state: "VIC", city: "Melbourne", display: "0450 780 215", href: "tel:0450780215" }
    ],
    melbourne: {
      address: "Melbourne VIC",
      phone: "0450 780 215"
    },
    sydney: {
      address: "Sydney NSW",
      phone: "0450 780 215"
    },
    hours: "24/7"
  },
  registration: {
    abn: "47 663 316 283",
    acn: "663 316 283"
  }
} as const;

export const navigation = {
  footer: {
    quickLinks: [
      { label: "Intake Form", href: "/intake-form" },
      { label: "About Us", href: "/about" },
      { label: "Our Services", href: "/services#services-grid" },
      { label: "Contact Us", href: "/contact" },
      { label: "FAQ", href: "/contact#faq" }
    ],
    legal: ["Policies", "Terms and Condition"]
  }
} as const;

export const homePage = {
  hero: {
    badge: "Registered NDIS Provider",
    headline: "Welcome To Speed Care Services",
    subheadline:
      "Caring with purpose. Supporting with heart. We are an NDIS provider that is committed to deliver holistic care to people with disability and empower them to be more independent in achieving their life goals. Together we collaborate to work as one for better outcomes.",
    ctaPrimary: "Start Intake Form",
    ctaSecondary: "Explore Services",
    image: {
      src: "/images/about-care-2.jpg",
      alt: "People supported by Speed Care Services together at home"
    }
  },
  values: {
    title: "Our SPEED Values",
    subtitle: "Core Principles",
    items: [
      {
        letter: "S",
        title: "Systematic",
        description: "Structured and reliable care plans designed for consistency and individual success.",
        icon: "settings"
      },
      {
        letter: "P",
        title: "Passionate",
        description: "Heartfelt dedication from a team that truly cares about your well-being.",
        icon: "favorite"
      },
      {
        letter: "E",
        title: "Empower",
        description: "Building your confidence and independence to achieve your goals.",
        icon: "bolt"
      },
      {
        letter: "E",
        title: "Efficient",
        description: "Timely and responsive support delivery that respects your schedule.",
        icon: "timer"
      },
      {
        letter: "D",
        title: "Deliver High Standards",
        description: "Committed to clinical excellence and the highest quality standards.",
        icon: "verified"
      }
    ]
  },
  services: {
    title: "Professional NDIS Services",
    subtitle: "Our Expertise",
    cta: "View All Services"
  },
  mission: {
    title: "Our Mission",
    content:
      "Our mission is to deliver an outstanding care to individuals with disabilities, special care needs and their families 24/7, helping every individual in achieving their personalised goals.",
    points: [
      "Deliver outstanding care to individuals with disabilities, special care needs and their families 24/7.",
      "Help every individual achieve their personalised goals."
    ]
  },
  vision: {
    title: "Our Vision",
    content:
      "Our commitment is to provide every individual with disability the utmost care and personalised support services to successfully achieve their life goals.",
    quote: "Caring with purpose. Supporting with heart."
  },
  cta: {
    headline: "Share Your Cares. Inspire Others.",
    subheadline: "Join our movement to make the world a better place.",
    primary: "Get Started Now",
    secondary: "Call 0450 780 215"
  }
} as const;

export const aboutPage = {
  hero: {
    title: "About Speed Care Services",
    subtitle:
      "We are an NDIS provider that is committed to deliver holistic care to people with disability and empower them to be more independent in achieving their life goals. Together we collaborate to work as one for better outcomes.",
    ctaLabel: "Meet Our Team",
    ctaHref: "#team",
    breadcrumb: { home: "Home", current: "About Us" },
    image: {
      src: "/images/about-bg.jpg",
      alt: "A smiling child in a wheelchair walking outdoors with two support workers"
    }
  },
  story: {
    tag: "Our Story",
    title: "Caring with purpose. Supporting with heart.",
    paragraphs: [
      "We are an NDIS provider that is committed to deliver holistic care to people with disability and empower them to be more independent in achieving their life goals. Together we collaborate to work as one for better outcomes.",
      "We are an NDIS provider that specialised in providing personalised Holistic In-Home care across Sydney and Melbourne."
    ],
    quote: "Together we collaborate to work as one for better outcomes.",
    image: {
      src: "/images/about-care-1.jpg",
      alt: "A Speed Care support worker sharing a moment with a participant"
    }
  },
  missionVision: {
    mission: {
      title: "Our Mission",
      content:
        "Our mission is to deliver an outstanding care to individuals with disabilities, special care needs and their families 24/7, helping every individual in achieving their personalised goals."
    },
    vision: {
      title: "Our Vision",
      content:
        "Our commitment is to provide every individual with disability the utmost care and personalised support services to successfully achieve their life goals."
    }
  },
  values: {
    title: "Our SPEED Values",
    subtitle: "These core principles guide every interaction and decision we make as a provider.",
    items: [
      { letter: "S", title: "Systematic", description: "Structured and reliable care plans designed for consistency and individual success.", icon: "settings" },
      { letter: "P", title: "Passionate", description: "Heartfelt dedication from a team that truly cares about your well-being.", icon: "favorite" },
      { letter: "E", title: "Empower", description: "Building your confidence and independence to achieve your goals.", icon: "bolt" },
      { letter: "E", title: "Efficient", description: "Timely and responsive support delivery that respects your schedule.", icon: "timer" },
      { letter: "D", title: "Deliver High Standards", description: "Committed to clinical excellence and the highest quality standards.", icon: "verified" }
    ]
  },
  team: {
    title: "The Heart of Speed Care Services",
    subtitle: "Dedicated support committed to your well-being and independence.",
    members: [
      {
        name: "Holistic Care",
        role: "Person-centred support",
        bio: "We are committed to deliver holistic care to people with disability and empower them to be more independent in achieving their life goals.",
        image: {
          src: "/images/about-care-2.jpg",
          alt: "People supported by Speed Care Services together at home"
        }
      },
      {
        name: "Personalised Support",
        role: "Melbourne & Sydney",
        bio: "We provide personalised Holistic In-Home care across Sydney and Melbourne for individuals and their families.",
        image: {
          src: "/images/about-care-1.jpg",
          alt: "A Speed Care support worker sharing a moment with a participant"
        }
      },
      {
        name: "24/7 Availability",
        role: "Caring with purpose. Supporting with heart.",
        bio: "Our support is available 24/7, and together we collaborate to work as one for better outcomes.",
        image: {
          src: "/images/photo-muslim2.jpg",
          alt: "A family sharing time together at home"
        }
      }
    ]
  },
  cta: {
    title: "Ready to begin your journey with us?",
    primary: "Enquire Today",
    secondary: "View Services"
  }
} as const;

export const servicesPage = {
  hero: {
    badge: "Empowering Your Independence",
    title: "Compassionate NDIS Support Tailored to You",
    description:
      "At Speed Care Services, we believe everyone deserves to live a full and independent life. We provide personalised in-home care and community support across Melbourne and Sydney.",
    ctaPrimary: "Start Intake Form",
    ctaSecondary: "View Our Programs",
    image: {
      src: "/images/about-care-1.jpg",
      alt: "A Speed Care support worker sharing a moment with a participant"
    }
  },
  servicesGrid: {
    title: "Comprehensive Support Programs",
    subtitle: "We offer a wide range of NDIS supports designed to assist participants in every stage of their life journey.",
    services: [
      {
        title: "High Intensity Daily Personal Activities",
        description: "Personalised support with daily care for people with complex health and disability needs, delivered by trained support workers who follow your individual care plan.",
        icon: "monitor_heart",
        features: [
          "Assisting with PEG tube feeding and related care",
          "Supporting complex bowel care and catheter care",
          "Assisting with oral suctioning and respiratory care",
          "Supporting safe transfers, repositioning and mobility",
          "Assisting with showering, dressing, grooming and continence care"
        ],
        color: "primary"
      },
      {
        title: "Supported Independent Living (SIL)",
        description: "Helps everyday tasks at home. Support is tailored to your needs, preferences and goals, so you can build your independence and have more choice in how you live.",
        icon: "home_work",
        features: [
          "Assisting with showering, dressing and other personal care",
          "Helping with meal planning, cooking and grocery shopping",
          "Supporting household tasks such as cleaning and laundry",
          "Helping you build daily living skills and manage your routines",
          "Providing overnight support based on your individual needs and support arrangements"
        ],
        color: "accent"
      },
      {
        title: "Assist Life Stage Transition",
        description: "Support to coordinate services, plan daily life and build decision-making skills through life changes.",
        icon: "trending_up",
        features: [
          "Coordination of supports",
          "Daily planning and budgeting",
          "Mentoring and assistance with decision making",
          "Assistance with accommodation and tenancy obligations."
        ],
        color: "primary"
      },
      {
        title: "Assist Personal Activities",
        description: "Dignified help with daily personal activities and attending medical and personal appointments.",
        icon: "volunteer_activism",
        features: ["Assistance in feeding", "Assisting in medical and personal appointments"],
        color: "accent"
      },
      {
        title: "Community Nursing",
        description: "In-home nursing support for hospital discharge, care plans, medication and health assessments.",
        icon: "medical_information",
        features: [
          "Hospital discharge supports",
          "Care plan management",
          "Medication management",
          "Continence assessment",
          "Heart and lung assessment",
          "Head to toe assessment (eg: pressure injuries, skin tears and vital signs)."
        ],
        color: "primary"
      },
      {
        title: "Daily Living Life Skills",
        description: "Building everyday independence at home and in the community.",
        icon: "self_improvement",
        features: [
          "Personal hygiene",
          "Health teaching",
          "Household management",
          "Accessing public transport",
          "Communicating with support network"
        ],
        color: "accent"
      },
      {
        title: "Group Centre Base Activities",
        description: "Group-based support for employment, education, healthy living and community events.",
        icon: "groups",
        features: [
          "Assisting in participation in employment and education",
          "Assisting in healthy lifestyle (eg: Gym).",
          "Assisting in familiarising your community",
          "Assisting in attending community event",
          "Assisting on a holiday trip",
          "Assisting in joining social group and personal development"
        ],
        color: "primary"
      },
      {
        title: "Travel Transport Support",
        description: "Assistance accessing taxis, public transport and getting to work, education and appointments.",
        icon: "commute",
        features: [
          "Assisting in accessing taxi and other form of transport",
          "Assisting in going to work, education and other appointments"
        ],
        color: "accent"
      },
      {
        title: "Innovative Community Participation",
        description: "Developing new skills, networks and support groups based on your preferences.",
        icon: "explore",
        features: [
          "Assisting in developing new skills and capabilities.",
          "Assisting in organising new network and support group as per client preference.",
          "Assists in finding Suitable job"
        ],
        color: "primary"
      },
      {
        title: "Daily Tasks Shared Living",
        description: "Assistance and supervision of daily life in shared living environments, including respite care.",
        icon: "home",
        features: [
          "Assisting and supervising of daily life in shared living environment",
          "Respite care assistance"
        ],
        color: "accent"
      },
      {
        title: "Household Task",
        description: "Help with domestic services including laundry, dishwashing, dusting, vacuuming and cleaning.",
        icon: "cleaning_services",
        features: [
          "Assisting in Domestic Services:",
          "Laundry",
          "Dishwashing",
          "Dusting and vacuuming",
          "Toilet and kitchen cleaning"
        ],
        color: "primary"
      },
      {
        title: "Participate Community",
        description: "Support to pursue interests, join social groups, enjoy outings and build community skills.",
        icon: "diversity_3",
        features: [
          "Attending a course or a class to pursue an interest",
          "Joining a club or social group",
          "Going on holidays, or just for a day out",
          "Attending a show or concert, or even just a trip to the movies",
          "Attending a camp",
          "Develop skills to get out and about – like using public transport",
          "Learning how to use social media"
        ],
        color: "accent"
      }
    ]
  },
  process: {
    title: "Our NDIS Partnership Process",
    description: "Starting your NDIS journey can be overwhelming. We've simplified our partnership process into four clear steps to ensure you feel supported and informed at every stage.",
    steps: [
      {
        number: 1,
        title: "Initial Consultation",
        description: "A free, no-obligation chat to understand your NDIS plan, your goals, and your unique support needs."
      },
      {
        number: 2,
        title: "Service Agreement & Goal Setting",
        description: "We outline exactly how we will support you, set measurable goals, and establish a transparent service plan."
      },
      {
        number: 3,
        title: "Support Coordination",
        description: "Our dedicated coordinators manage your care schedules and ensure all your supports are working together seamlessly."
      },
      {
        number: 4,
        title: "Ongoing Review",
        description: "We regularly review your progress and adjust supports as your goals evolve and your life changes."
      }
    ],
    image: {
      src: "/images/photo-muslim2.jpg",
      alt: "A family sharing a happy moment together at home"
    }
  },
  categories: {
    title: "NDIS Support Categories",
    subtitle: "Speed Care Services provides personalised in-home care and community support across Melbourne and Sydney:",
    items: [
      {
        title: "Core Supports",
        description: "Helping you with everyday tasks and community participation."
      },
      {
        title: "Capacity Building",
        description: "Developing skills that help you move towards your long-term goals."
      },
      {
        title: "Capital Supports",
        description: "Assistive technology or home modifications to improve access."
      }
    ],
    footerNote: "Need help understanding your plan? Our team is ready to guide you."
  },
  cta: {
    title: "Ready to get started?",
    description: "Take the first step towards a more independent and fulfilling life. Our team is here to help you navigate your NDIS plan.",
    primary: "Start Intake Form",
    secondary: "Find a Local Office",
    phone: "0450 780 215",
    email: "comms@speedcareservices.com.au"
  }
} as const;

export const contactPage = {
  hero: {
    title: "Contact Speed Care Services",
    description:
      "We are an NDIS provider that is committed to deliver holistic care to people with disability and empower them to be more independent in achieving their life goals. Together we collaborate to work as one for better outcomes."
  },
  form: {
    title: "Send us a message",
    fields: {
      name: { label: "Full Name", placeholder: "John Doe", required: true },
      email: { label: "Email Address", placeholder: "john@example.com", required: true },
      phone: { label: "Phone Number", placeholder: "0400 000 000", required: true },
      subject: { label: "Enquiry Subject", options: ["NDIS Support Coordination", "In-Home Support", "Community Nursing", "Daily Life Tasks", "General Enquiry"] },
      message: { label: "Your Message", placeholder: "How can we help you today?", required: true, rows: 5 }
    },
    privacyNote: "Your information is handled securely according to our Privacy Policy.",
    submitButton: "Submit Enquiry"
  },
  errors: {
    fallback:
      "We could not send your message right now. Please try again or call us on 0450 780 215."
  },
  locations: [
    {
      city: "Melbourne",
      label: "VIC · Melbourne",
      address: "Melbourne, Victoria",
      phone: "0450 780 215"
    },
    {
      city: "Sydney",
      label: "NSW · Sydney",
      address: "Sydney, New South Wales",
      phone: "0450 780 215"
    }
  ],
  intakeCta: {
    title: "Ready to start your NDIS journey?",
    description: "Complete our participant intake form and our team will be in touch within one business day.",
    primary: "Start Intake Form"
  },
  faq: {
    title: "Common Questions",
    subtitle: "Find quick answers to typical NDIS service queries.",
    items: [
      {
        question: "What is the NDIS?",
        answer:
          "The National Disability Insurance Scheme (NDIS) is the new way of providing support to Australians with disability, and their families and carers. NDIS will provide Australians under the age of 65 who have a permanent and significant disability with the support they need, including access to mainstream and community services, informal supports, and reasonable and necessary funded supports related to their disability."
      },
      {
        question: "What is the NDIA?",
        answer:
          "The National Disability Insurance Agency (NDIA) is an independent statutory agency responsible for implementing the NDIS in every state and territory. The NDIA works closely with relevant Commonwealth and Victorian government departments to facilitate the transition to the NDIS."
      },
      {
        question: "Who is Speed Care Services?",
        answer:
          "We are an NDIS provider that specialised in providing personalised Holistic In-Home care across Sydney and Melbourne."
      }
    ]
  }
} as const;

export const intakePage = {
  hero: {
    badge: "Participant Intake",
    title: "Participant Intake Form",
    description:
      "Share a few details about the participant and the support you're looking for. Once submitted, our team will review your information and contact you to discuss the next steps."
  },
  form: {
    title: "Tell us about the participant",
    requiredNote: "Fields marked with an asterisk are required.",
    sections: {
      participant: {
        title: "Participant Details",
        fields: {
          ndisNumber: { label: "NDIS Number" },
          language: { label: "Language Spoken" },
          firstName: { label: "First Name" },
          surname: { label: "Surname" },
          dob: { label: "Date of Birth" },
          phone: { label: "Contact Number" },
          email: { label: "Email Address" },
          address: { label: "Home Address" }
        }
      },
      about: {
        title: "About Participants",
        fields: {
          diagnosis: { label: "Diagnosis / Disability" },
          behaviourSupport: { label: "Behaviour Support Plan", options: ["Yes", "No"] },
          personalNeeds: { label: "Personal Needs & Mobility" }
        }
      },
      plan: {
        title: "Plan Details",
        fields: {
          planManagement: {
            label: "Plan Management",
            options: ["Self Manage", "Plan Manage", "NDIA Manage"]
          }
        }
      },
      support: {
        title: "Support Person",
        fields: {
          participantRelationship: {
            label: "Participant's Relationship",
            placeholder: "Select an option",
            options: ["Parent", "Guardian", "Advocate", "Other"]
          },
          supportName: { label: "Support Person Name" },
          supportRelation: { label: "Relation to Participant" },
          supportPhone: { label: "Support Person Phone" },
          supportEmail: { label: "Support Person Email" }
        }
      },
      start: {
        title: "Preferred Start Date",
        fields: {
          startDate: { label: "Preferred Shift / Start Date" }
        }
      }
    },
    privacyNote: "Your information is handled securely and used only to coordinate care and support.",
    submitButton: "Submit Intake Form",
    submittingLabel: "Sending…"
  },
  sidebar: {
    nextTitle: "What happens next?",
    nextSteps: [
      "We review your intake details within one business day.",
      "A support coordinator contacts you to discuss your goals and NDIS plan.",
      "We confirm your supports, schedule and service agreement."
    ],
    helpTitle: "Need help with your intake?",
    helpText: "Our team can walk you through the form or take your details over the phone.",
    privacyTitle: "Your privacy matters",
    privacyText:
      "Your details are sent securely to our intake team and handled in line with our Privacy Policy. We never share your information without your consent."
  },
  success: {
    title: "Thank you for your intake submission",
    description: "We've received your details and our team will be in touch within one business day.",
    resetLabel: "Submit another intake"
  },
  errors: {
    summaryTitle: "There is a problem with the form",
    fallback: "We could not send your intake form right now. Please try again or call us on 0450 780 215."
  }
} as const;

export type SiteConfig = typeof siteConfig;
export type Navigation = typeof navigation;
export type HomePage = typeof homePage;
export type AboutPage = typeof aboutPage;
export type ServicesPage = typeof servicesPage;
export type ContactPage = typeof contactPage;
export type IntakePage = typeof intakePage;
