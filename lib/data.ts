// ─── Site-wide data ───────────────────────────────────────────────────────────

export const SITE = {
  name: "Akshar Visa Immigration",
  tagline: "Your Gateway to Global Opportunities",
  description:
    "India's trusted immigration consultants since 2007, helping students and professionals realise their dreams of studying, working, and living abroad.",
  phone1: "+91 8799 142 717",
  phone2: "+91 9327 372 171",
  email: "info@aksharvisaimmigration.com",
  founded: "2007",
  offices: [
    {
      city: "Vadodara",
      address:
        "GF18, Windsor Plaza, RC Dutt Road, Alkapuri, Vadodara 390007, Gujarat",
      phone: "+91 8799 142 717 | +91 9327 372 171",
      mapUrl: "https://maps.app.goo.gl/LDjY97gmRRtZbDaR8",
    },
    {
      city: "Anand",
      address:
        "302-303, V Square Complex, Bhaikaka Statue Chokedi, Vallabh Vidhyanagar, Anand 388120, Gujarat",
      phone: "+91 9913 661 630",
      mapUrl: "https://maps.app.goo.gl/GjJbC285zZfdC4Jz9",
    },
    {
      city: "Ahmedabad",
      address:
        "302, 3rd Floor, Town Plaza, Bhakti Circle Road, Nr Raspan Arcade, Nikol, Ahmedabad 382350, Gujarat",
      phone: "+91 6351 101 550",
      mapUrl: "https://maps.app.goo.gl/2ZVChZHAEwmZPvd16",
    },
  ],
  hours: {
    weekdays: "Mon – Fri: 10:00 AM – 7:00 PM",
    saturday: "Saturday: 10:00 AM – 5:00 PM",
  },
  social: {
    facebook: "https://www.facebook.com/",
    linkedin: "https://www.linkedin.com/",
    twitter: "https://www.twitter.com/",
    youtube: "https://www.youtube.com/",
  },
};

// ─── Navigation ───────────────────────────────────────────────────────────────

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Student Visa", href: "/services/student-visa" },
      { label: "Work Visa", href: "/services/work-visa" },
      { label: "Tourist Visa", href: "/services/tourist-visa" },
      { label: "Residence Visa", href: "/services/residence-visa" },
      { label: "Family Reunion Visa", href: "/services/family-reunion-visa" },
      { label: "Student Internship Visa", href: "/services/internship-visa" },
    ],
  },
  {
    label: "Study Abroad",
    href: "/study-abroad",
    children: [
      { label: "Study in Germany", href: "/study-in-germany" },
      { label: "Study in Canada", href: "/study-in-canada" },
      { label: "Study in UK", href: "/study-in-uk" },
      { label: "Ausbildung in Germany", href: "/ausbildung" },
      { label: "Medical PG in Germany", href: "/medical-pg-germany" },
    ],
  },
  {
    label: "Coaching",
    href: "/coaching",
    children: [
      { label: "IELTS Coaching", href: "/coaching/ielts" },
      { label: "PTE Coaching", href: "/coaching/pte" },
      { label: "TOEFL Coaching", href: "/coaching/toefl" },
      { label: "German Language", href: "/coaching/german-language" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// ─── Services ─────────────────────────────────────────────────────────────────

export const VISA_SERVICES = [
  {
    id: "student",
    icon: "GraduationCap",
    title: "Student Visa",
    description:
      "14+ years of expertise guiding students through bachelor's, master's, PhD, exchange, and language course applications worldwide.",
    features: [
      "Course & university selection",
      "Visa preparation & submission",
      "Accommodation guidance",
    ],
    href: "/services/student-visa",
    accent: "#3b82f6",
  },
  {
    id: "work",
    icon: "Briefcase",
    title: "Work Visa",
    description:
      "Secure your career abroad with expert work visa support. We handle investment, business expansion, and project visas seamlessly.",
    features: ["Investment Visa", "Business Expansion Visa", "Project Visa"],
    href: "/services/work-visa",
    accent: "#10b981",
  },
  {
    id: "residence",
    icon: "Home",
    title: "Residence Visa",
    description:
      "Obtain the right residential permit for a stable, fulfilling new life in your chosen country.",
    features: ["Permanent Visa", "Humanitarian Residence", "Temporary Visa"],
    href: "/services/residence-visa",
    accent: "#8b5cf6",
  },
  {
    id: "tourist",
    icon: "Plane",
    title: "Tourist / Visitor Visa",
    description:
      "Explore the world confidently with our end-to-end tourist visa services for short and long stays.",
    features: ["C Type Visa", "D Type Visa", "Short-stay Schengen Visa"],
    href: "/services/tourist-visa",
    accent: "#f59e0b",
  },
  {
    id: "internship",
    icon: "ClipboardList",
    title: "Student Internship Visa",
    description:
      "Gain international work experience with the right internship visa, opening doors to a global career.",
    features: ["J-1 Exchange Visitor Visa", "Schengen Visa", "Working Holiday"],
    href: "/services/internship-visa",
    accent: "#ec4899",
  },
  {
    id: "family",
    icon: "Users",
    title: "Family Reunion Visa",
    description:
      "Reunite with your loved ones through our family reunion visa services — compassionate guidance at every step.",
    features: [
      "Consultation Services",
      "Document Assistance",
      "Application Processing Support",
    ],
    href: "/services/family-reunion-visa",
    accent: "#ef4444",
  },
];

// ─── Countries ────────────────────────────────────────────────────────────────

export const COUNTRIES = [
  {
    name: "Germany",
    flag: "🇩🇪",
    description:
      "Innovation hub with world-class universities, strong job market, and a clear pathway to permanent residence.",
    visas: ["Visitor Visa", "Work Visa", "Student Visa", "Ausbildung"],
    featured: true,
  },
  {
    name: "Canada",
    flag: "🇨🇦",
    description:
      "Welcoming multicultural nation with top universities and abundant immigration pathways.",
    visas: ["Visitor Visa", "Student Visa & Admission", "Work Visa – FSTP"],
    featured: true,
  },
  {
    name: "United Kingdom",
    flag: "🇬🇧",
    description:
      "Home to some of the world's most prestigious universities with rich cultural heritage.",
    visas: ["Student Visa", "Work Visa", "Visitor Visa"],
    featured: true,
  },
  {
    name: "Australia",
    flag: "🇦🇺",
    description:
      "Unique landscapes, vibrant cities, and a thriving economy welcoming skilled professionals.",
    visas: ["Working Visa", "Sponsor Visa", "Student Visa"],
    featured: true,
  },
  {
    name: "United States",
    flag: "🇺🇸",
    description:
      "Global economic powerhouse with world-renowned universities and diverse opportunities.",
    visas: ["Visit Visa", "Student Visa", "Work Visa"],
    featured: false,
  },
  {
    name: "Netherlands",
    flag: "🇳🇱",
    description:
      "Picturesque canals, international business hub with English-taught degree programmes.",
    visas: ["Student Visa", "Tourist Visa", "Internship Visa", "Family Visa"],
    featured: false,
  },
  {
    name: "France",
    flag: "🇫🇷",
    description:
      "Timeless elegance, world-class cuisine, and leading graduate schools.",
    visas: ["Student Visa", "Tourist Visa", "Internship Visa", "Family Visa"],
    featured: false,
  },
  {
    name: "Finland",
    flag: "🇫🇮",
    description:
      "Top-ranked education system, serene nature, and strong quality of life.",
    visas: ["Student Visa", "Work Visa", "Tourist Visa"],
    featured: false,
  },
  {
    name: "Sweden",
    flag: "🇸🇪",
    description:
      "Innovative society, breathtaking nature, and excellent higher education.",
    visas: ["Tourist Visa", "Family Reunion Visa"],
    featured: false,
  },
  {
    name: "Spain",
    flag: "🇪🇸",
    description:
      "Vibrant culture, sunny beaches, and growing opportunities for international students.",
    visas: ["Tourist Visa", "Family Reunion Visa"],
    featured: false,
  },
  {
    name: "Malta",
    flag: "🇲🇹",
    description:
      "Mediterranean gem with English-speaking environment and growing business sector.",
    visas: ["Work Visa", "Tourist Visa", "Family Reunion Visa"],
    featured: false,
  },
];

// ─── Germany-specific programmes ─────────────────────────────────────────────

export const GERMANY_PROGRAMMES = [
  {
    id: "bachelors",
    title: "Bachelor's in Germany",
    description:
      "World-class undergraduate programmes across technology, engineering, medicine, natural sciences, business, and more.",
    fields: [
      "Technology & Engineering",
      "Medicine & Pharmacy",
      "Natural Sciences",
      "Business & Finance",
      "Biotechnology",
      "Digital Media",
      "Sustainability & Agriculture",
    ],
  },
  {
    id: "masters",
    title: "Master's in Germany",
    description:
      "Specialise and advance your career with Germany's prestigious postgraduate programmes.",
    fields: [
      "MBBS / Medicine",
      "Engineering & Technology",
      "International Business",
      "Arts & Music",
      "Pharmacy",
      "Neurology & Physics",
      "Global Logistics",
    ],
  },
  {
    id: "ausbildung",
    title: "Ausbildung (Vocational Training)",
    description:
      "Earn while you learn. Germany's renowned dual-study system combines classroom learning with hands-on workplace training and a monthly salary.",
    fields: [
      "Practical hands-on training",
      "Monthly salary support",
      "Recognised certification",
      "Networking opportunities",
      "Clear career pathway",
    ],
  },
  {
    id: "medical-pg",
    title: "Medical PG in Germany",
    description:
      "Post-graduate medical training in Germany's state-of-the-art hospitals, with high chances of PR and globally recognised qualifications.",
    fields: [
      "State-of-the-art facilities",
      "Financial support available",
      "Low unemployment rate",
      "Globally recognised degree",
      "High PR likelihood",
    ],
  },
];

// ─── Coaching Services ────────────────────────────────────────────────────────

export const COACHING_SERVICES = [
  {
    id: "ielts",
    title: "IELTS Coaching",
    description:
      "The most widely used English language test for business, study, and immigration. Our expert coaching maximises your band score.",
    icon: "BookOpen",
  },
  {
    id: "pte",
    title: "PTE Coaching",
    description:
      "PTE offers secure English language assessment for study, work, and immigration to Australia, UK, New Zealand, and Canada.",
    icon: "Monitor",
  },
  {
    id: "toefl",
    title: "TOEFL Coaching",
    description:
      "The TOEFL iBT test demonstrates your ability to communicate effectively in English-language academic settings.",
    icon: "PenTool",
  },
  {
    id: "german",
    title: "German Language",
    description:
      "Structured A1–C2 level courses for professionals, students, and everyday communication needs.",
    icon: "Languages",
  },
  {
    id: "gre",
    title: "GRE Coaching",
    description:
      "Comprehensive GRE preparation to help you gain admission to top graduate programmes worldwide.",
    icon: "Calculator",
  },
  {
    id: "gmat",
    title: "GMAT Coaching",
    description:
      "Expert GMAT coaching for business school aspirants targeting the world's top MBA programmes.",
    icon: "BarChart2",
  },
];

// ─── Testimonials ─────────────────────────────────────────────────────────────

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Komal Shah",
    location: "India → Germany",
    rating: 5,
    text: "Akshar Visa Consultancy is the best we came across while doing our research on migrating to Germany. All information conveyed was correct, genuine, and incredibly helpful. Highly recommend!",
    date: "February 2022",
  },
  {
    id: 2,
    name: "Ronak Mishra",
    location: "India → Germany",
    rating: 5,
    text: "Akshar Visa Consultancy is definitely a highly recommended immigration agency. A big applause and heartfelt gratitude to Akshar Sir for his efforts, dedication, and unwavering assistance.",
    date: "February 2022",
  },
  {
    id: 3,
    name: "Rohan Patek",
    location: "India → Europe",
    rating: 5,
    text: "Awesome service — they know exactly what they are doing. Straight to the point, helpful with all forms and documentation. Amazing results every single time. We 100% recommend Akshar to everyone.",
    date: "February 2022",
  },
  {
    id: 4,
    name: "Priya Sharma",
    location: "India → Canada",
    rating: 5,
    text: "The team at Akshar made our Canada student visa process completely stress-free. Their step-by-step guidance and prompt responses gave us complete confidence throughout.",
    date: "March 2023",
  },
  {
    id: 5,
    name: "Arjun Patel",
    location: "India → UK",
    rating: 5,
    text: "Professional, knowledgeable, and genuinely caring about your success. My UK student visa was approved on the first attempt, thanks to Akshar's meticulous preparation.",
    date: "June 2023",
  },
];

// ─── Stats ────────────────────────────────────────────────────────────────────

export const STATS = [
  { label: "Offices Across India", value: 3, suffix: "" },
  { label: "Years of Experience", value: 14, suffix: "+" },
  { label: "Visas Processed", value: 5, suffix: "K+" },
  { label: "Satisfied Clients", value: 98, suffix: "%" },
];

// ─── Process Steps ────────────────────────────────────────────────────────────

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Free Consultation",
    description:
      "Book a free consultation with our expert advisors. We assess your profile, understand your goals, and map out the best immigration pathway for you.",
    icon: "MessageCircle",
  },
  {
    step: "02",
    title: "Profile Assessment",
    description:
      "We evaluate your academic background, work experience, financial standing, and eligibility to recommend the most suitable visa category.",
    icon: "ClipboardCheck",
  },
  {
    step: "03",
    title: "Document Preparation",
    description:
      "Our team guides you through every document required, ensuring accuracy, completeness, and compliance with embassy requirements.",
    icon: "FileText",
  },
  {
    step: "04",
    title: "Visa Application",
    description:
      "We prepare and submit your visa application with precision, handling all follow-ups with embassies and consulates on your behalf.",
    icon: "Send",
  },
  {
    step: "05",
    title: "Pre-Departure Support",
    description:
      "Once approved, we brief you on travel, accommodation, cultural adaptation, and everything you need for a confident start abroad.",
    icon: "CheckCircle",
  },
];

// ─── FAQ ──────────────────────────────────────────────────────────────────────

export const FAQS = [
  {
    question: "How long does the visa application process take?",
    answer:
      "Processing times vary by country and visa type. Student visas for Germany typically take 6–10 weeks, while Canada and UK can take 4–8 weeks. We always recommend starting at least 3–4 months before your intended travel date.",
  },
  {
    question: "What documents are typically required for a student visa?",
    answer:
      "Standard documents include a valid passport, university admission letter, proof of financial means, academic transcripts, language test scores (IELTS/PTE/TOEFL or German), and a Statement of Purpose. Additional requirements vary by country.",
  },
  {
    question: "Do you provide coaching for language tests?",
    answer:
      "Yes! We offer comprehensive coaching for IELTS, PTE, TOEFL, GRE, GMAT, and German language (A1–C2 levels). Our experienced instructors use proven techniques to help you achieve your target scores.",
  },
  {
    question: "What is Ausbildung, and am I eligible?",
    answer:
      "Ausbildung is Germany's prestigious vocational training system where you earn a monthly salary while completing a recognised qualification. You need to be at least 18, have completed 10+2 or equivalent, and typically show German language proficiency at B1 level.",
  },
  {
    question: "Can I bring my family if I get a work visa?",
    answer:
      "In most cases, yes. Countries like Germany, Canada, and the UK allow spouses and dependent children to join work visa holders. Our team can advise on the specific requirements and process for family reunion visas.",
  },
  {
    question:
      "How much does your immigration consulting service cost?",
    answer:
      "Our fees vary based on the service required and destination country. We offer transparent, competitive pricing with no hidden charges. Contact us for a personalised quote after your free initial consultation.",
  },
  {
    question: "Do you help with accommodation and post-arrival support?",
    answer:
      "Yes. Our services extend beyond visa approval. We advise on student housing, temporary accommodation options, and help you prepare for your new life abroad with detailed pre-departure briefings.",
  },
  {
    question: "Which countries do you provide immigration services for?",
    answer:
      "We specialise in Germany, Canada, UK, Australia, USA, Netherlands, France, Finland, Sweden, Spain, and Malta. Germany is our core expertise, with a particular focus on study, Ausbildung, work visas, and Medical PG programmes.",
  },
];

// ─── Why Choose Us ────────────────────────────────────────────────────────────

export const WHY_CHOOSE_US = [
  {
    icon: "Award",
    title: "14+ Years of Expertise",
    description:
      "Since 2007, we have guided thousands of students and professionals through successful visa applications.",
  },
  {
    icon: "UserCheck",
    title: "Personalised Guidance",
    description:
      "Every client receives a customised roadmap — no generic advice, just solutions tailored to your unique profile.",
  },
  {
    icon: "Zap",
    title: "Faster Processing",
    description:
      "Our deep knowledge of embassy procedures and documentation ensures applications are complete and processed promptly.",
  },
  {
    icon: "Shield",
    title: "Transparent & Honest",
    description:
      "We provide honest assessments of your chances and never make promises we can't keep.",
  },
  {
    icon: "HeadphonesIcon",
    title: "End-to-End Support",
    description:
      "From your first consultation to post-arrival settling in, we are with you every step of the way.",
  },
  {
    icon: "IndianRupee",
    title: "Cost-Effective",
    description:
      "Premium immigration consulting without the premium price tag. Transparent fees with no hidden costs.",
  },
];

// ─── Blog Posts ───────────────────────────────────────────────────────────────

export const BLOG_POSTS = [
  {
    id: 1,
    title: "Six Tips for Studying Successfully in Germany",
    excerpt:
      "German universities are among the most academically demanding in the world. Here's how to prepare yourself for success from day one.",
    category: "Study Abroad",
    readTime: "5 min read",
    href: "/blog/study-tips-germany",
  },
  {
    id: 2,
    title: "10 Things to Know Before Moving to Germany",
    excerpt:
      "Germany is an easy country to settle into — but knowing these ten facts before you arrive will make your transition significantly smoother.",
    category: "Germany",
    readTime: "7 min read",
    href: "/blog/moving-to-germany",
  },
  {
    id: 3,
    title: "Dos and Don'ts of German Etiquette",
    excerpt:
      "German culture has clear unwritten rules that are important to understand. Avoid common social mistakes with this concise etiquette guide.",
    category: "Culture",
    readTime: "4 min read",
    href: "/blog/german-etiquette",
  },
];
