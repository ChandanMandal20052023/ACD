import type {
  NavLink,
  StatItem,
  EdgeFeatureItem,
  DomainExpertiseItem,
  CourseSegmentationItem,
  SkillAudienceItem,
  CATFrameworkItem,
  HowWeDeliverStep,
  FAQCategory,
  FAQItem,
  TestimonialItem,
} from "@/types";

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Stats", href: "#stats" },
  { label: "Clients", href: "#clients" },
  { label: "Accredian Edge", href: "#edge" },
  { label: "CAT", href: "#cat" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "FAQs", href: "#faqs" },
  { label: "Testimonials", href: "#testimonials" },
];

export const stats: StatItem[] = [
  { value: "10K+", label: "Professionals Trained For Exceptional Career Success" },
  { value: "200+", label: "Sessions Delivered With Unmatched Learning Excellence" },
  { value: "5K+", label: "Active Learners Engaged In Dynamic Courses" },
];

export const clients: string[] = [
  "Reliance",
  "HCL",
  "IBM",
  "CRIF",
  "ADP",
  "Bayer",
];

export const edgeFeatures: EdgeFeatureItem[] = [
  {
    title: "Tailored Solutions",
    description: "Programs customized to your organization's goals and challenges.",
    icon: "lightbulb",
  },
  {
    title: "Expert Guidance",
    description: "Learn from industry leaders with real-world success.",
    icon: "users",
  },
  {
    title: "Innovative Framework",
    description: "Proprietary methods for impactful, application-driven results.",
    icon: "target",
  },
  {
    title: "Advanced Technology",
    description: "State-of-the-art LMS for seamless learning experiences.",
    icon: "cpu",
  },
  {
    title: "Diverse Offerings",
    description: "Courses across industries, skill levels, and emerging fields.",
    icon: "arrow-up-right",
  },
  {
    title: "Proven Impact",
    description: "Trusted by leading organizations for measurable ROI.",
    icon: "check-circle",
  },
  {
    title: "Flexible Delivery",
    description: "Online and offline options tailored to your needs.",
    icon: "box",
  },
];

export const domainExpertise: DomainExpertiseItem[] = [
  { title: "Product & Innovation Hub", icon: "lightbulb" },
  { title: "Gen-AI Mastery", icon: "brain" },
  { title: "Leadership Elevation", icon: "users" },
  { title: "Tech & Data Insights", icon: "bar-chart" },
  { title: "Operations Excellence", icon: "settings" },
  { title: "Digital Enterprise", icon: "globe" },
  { title: "Fintech Innovation Lab", icon: "landmark" },
];

export const courseSegmentation: CourseSegmentationItem[] = [
  {
    title: "Program Specific",
    description: "Certificate, Executive, Post Graduate Certificate",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Industry Specific",
    description: "IT, Healthcare, Retail, Finance, Education, Manufacturing",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Topic Specific",
    description: "Machine Learning, Design, Analytics, Cybersecurity, Cloud",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Level Specific",
    description: "Senior Leadership, Mid-Career Professionals, Freshers",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80",
  },
];

export const skillEnhancementAudience: SkillAudienceItem[] = [
  {
    title: "Tech Professionals",
    description: "Enhance expertise, embrace tech, drive innovation.",
    icon: "check-square",
  },
  {
    title: "Non-Tech Professionals",
    description: "Adapt digitally, collaborate in tech environments.",
    icon: "x-square",
  },
  {
    title: "Emerging Professionals",
    description: "Develop powerful skills for rapid career growth.",
    icon: "graduation-cap",
  },
  {
    title: "Senior Professionals",
    description: "Strengthen leadership, enhance strategic decisions.",
    icon: "briefcase",
  },
];

export const catFramework: CATFrameworkItem[] = [
  {
    title: "Concept",
    description: "Foundational knowledge for deep subject understanding.",
  },
  {
    title: "Application",
    description: "Practical implementation through real-world scenarios.",
  },
  {
    title: "Tools",
    description: "Resources and techniques for effective skill mastery.",
  },
];

export const howWeDeliver: HowWeDeliverStep[] = [
  {
    step: 1,
    title: "Skill Gap Analysis",
    description: "Assess team skill gaps and developmental needs.",
    icon: "bar-chart-2",
  },
  {
    step: 2,
    title: "Customized Training Plan",
    description: "Create a tailored roadmap addressing organizational goals.",
    icon: "monitor",
  },
  {
    step: 3,
    title: "Flexible Program Delivery",
    description: "Deliver adaptable programs aligned with industry and organizational needs.",
    icon: "presentation",
  },
];

export const faqCategories: FAQCategory[] = [
  "About the Course",
  "About the Delivery",
  "Miscellaneous",
];

export const faqs: Record<FAQCategory, FAQItem[]> = {
  "About the Course": [
    {
      question: "What types of corporate training programs does Accredian offer?",
      answer:
        "Accredian offers certificate, executive, and post graduate certificate programs across domains like Gen-AI, Product Management, Leadership, Data & Tech, Operations, and Fintech - tailored to your organization's goals.",
    },
    {
      question: "What domain specializations are available?",
      answer:
        "Specializations span Product & Innovation, Gen-AI Mastery, Leadership Elevation, Tech & Data Insights, Operations Excellence, Digital Enterprise, and Fintech Innovation.",
    },
  ],
  "About the Delivery": [
    {
      question: "How are the programs delivered?",
      answer:
        "Programs are delivered through flexible online and offline formats, combining live sessions, self-paced modules, and hands-on projects to fit your team's schedule.",
    },
  ],
  Miscellaneous: [
    {
      question: "Can programs be customized for our organization?",
      answer:
        "Yes. Every engagement starts with a skill gap analysis so the curriculum, pacing, and delivery model are tailored to your organization's specific objectives.",
    },
  ],
};

export const testimonials: TestimonialItem[] = [
  {
    company: "ADP",
    quote:
      "We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication, service, and expertise throughout the entire process.",
  },
  {
    company: "Bayer",
    quote:
      "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded, providing reliable support and high quality service every step of the way.",
  },
];
