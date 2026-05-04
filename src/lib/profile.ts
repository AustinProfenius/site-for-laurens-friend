export type Role = {
  title: string;
  period: string;
  duration?: string;
  location?: string;
  bullets: string[];
};

export type ExperienceCompany = {
  company: string;
  totalDuration?: string;
  location?: string;
  employmentType?: string;
  roles: Role[];
};

export type Education = {
  school: string;
  degree: string;
  period: string;
  notes?: string;
};

export type SkillGroup = {
  group: "Tools & Technologies" | "Industry Knowledge" | "Interpersonal";
  items: string[];
};

export type Driver = {
  title: string;
  body: string;
};

export type Profile = {
  name: string;
  headline: string;
  shortPitch: string;
  location: string;
  about: string[];
  drivers: Driver[];
  experience: ExperienceCompany[];
  education: Education[];
  skills: SkillGroup[];
  links: {
    linkedin: string;
  };
};

export const profile: Profile = {
  name: "Jack Reilly",
  headline: "Finance Risk Associate at Wells Fargo",
  shortPitch:
    "Goal-driven finance professional building a foundation in risk, banking, and economics — and a long lens for storytelling and lifelong learning.",
  location: "Charlotte, North Carolina",
  about: [
    "I'm Jack — a goal-driven individual with a thirst for knowledge. I'm a recent graduate of the University of Missouri, where I built a foundation in finance, banking, and economics and developed the professional habits I now bring to my work.",
    "The most critical lesson I took from school was to frame both success and failure as milestones rather than endpoints. Coupled with determination, that mindset removes most of the limits on what one person can achieve — and it's why I never underestimate the learning experience tucked inside everyday opportunities.",
    "Outside of work I'm a self-proclaimed learning fanatic. I'm constantly diving into new hobbies and skills, with a long-term aspiration to publish a book of my own. I find real fulfillment in helping others, and I bring that same instinct into my professional life.",
  ],
  drivers: [
    {
      title: "Active learning",
      body: "I treat every project as a chance to deepen the craft — whether that's a new analytic technique, a partner team's domain, or a perspective I haven't considered.",
    },
    {
      title: "Storytelling",
      body: "Numbers move people when they're framed inside a clear narrative. I focus on translating complex risk concepts into pragmatic, simplified solutions stakeholders can act on.",
    },
    {
      title: "Helping others",
      body: "My most meaningful work is the kind that makes someone else's work easier. I look for ways to remove friction for partners, teammates, and the customers we ultimately serve.",
    },
  ],
  experience: [
    {
      company: "Wells Fargo",
      totalDuration: "2 yrs 11 mos",
      location: "Charlotte, North Carolina",
      employmentType: "Full-time",
      roles: [
        {
          title: "Business Execution Associate — Finance Risk Management",
          period: "Jul 2024 — Present",
          duration: "1 yr 11 mos",
          bullets: [
            "Strategy, Planning, and Governance team within Finance Risk Management.",
            "Partner with risk and front-line leaders to shape the execution of enterprise risk programs.",
          ],
        },
        {
          title: "Personal Lending Risk Associate — Credit Strategy & Acquisitions",
          period: "Jan 2024 — Jul 2024",
          duration: "7 mos",
          bullets: [
            "Rotational analyst supporting a high-priority initiative to assess the risk and control environment for personal lending acquisitions.",
            "Owned multiple analysis projects and acquisition reports for personal lending marketing campaigns.",
            "Helped ensure changes to Retail Clients' credit strategies were properly implemented end-to-end.",
          ],
        },
        {
          title: "Consumer Lending Risk Associate — Strategy, Planning, and Governance",
          period: "Jul 2023 — Jan 2024",
          duration: "7 mos",
          bullets: [
            "Rotational analyst consulting with risk and front-line business leadership to improve Wells Fargo's enterprise risk programs.",
            "Drove integration and execution work — proposing ideas and developing solutions for the Enterprise Risk Identification & Assessment and New Business Initiatives programs.",
          ],
        },
      ],
    },
    {
      company: "Wells Fargo",
      employmentType: "Internship",
      location: "Charlotte, North Carolina",
      roles: [
        {
          title: "Unsecured Lending Risk Intern — Strategy, Planning, & Governance",
          period: "Jun 2022 — Aug 2022",
          duration: "3 mos",
          bullets: [
            "Built a working understanding of Wells Fargo's unsecured lending products and the firm's risk management framework.",
            "Worked with business partners to distill complex concepts into pragmatic, simplified solutions.",
            "Built reports and presentations for senior management — including root cause, cost/benefit, and risk analyses.",
            "Reviewed governance processes to identify inefficiencies and propose improvements.",
          ],
        },
      ],
    },
    {
      company: "Wells Fargo Advisors",
      employmentType: "Internship",
      roles: [
        {
          title: "Business Development & Growth — Programs and Initiatives Intern",
          period: "Jun 2021 — Aug 2021",
          duration: "3 mos",
          bullets: [
            "Absorbed as much of the financial services industry as possible while supporting the Programs and Initiatives team.",
          ],
        },
      ],
    },
    {
      company: "Crawford IP Law",
      employmentType: "Internship",
      location: "Des Peres, Missouri",
      roles: [
        {
          title: "Accountant",
          period: "May 2020 — Jul 2020",
          duration: "3 mos",
          bullets: [
            "Organized company documents in QuickBooks and reconciled the firm's bank statements.",
          ],
        },
      ],
    },
  ],
  education: [
    {
      school: "University of Missouri-Columbia",
      degree: "Bachelor of Business Administration — Finance & Economics (dual major)",
      period: "2019 — 2022",
      notes:
        "Earned a BBA in Finance and a BBA in Economics in parallel — building a quantitative core alongside a broader read of how markets and incentives behave.",
    },
    {
      school: "Kirkwood High School",
      degree: "High School Diploma",
      period: "2015 — 2019",
    },
  ],
  skills: [
    {
      group: "Industry Knowledge",
      items: ["Analytical Skills", "Active Learning"],
    },
    {
      group: "Tools & Technologies",
      items: ["Microsoft Office"],
    },
    {
      group: "Interpersonal",
      items: ["Leadership", "Customer Service"],
    },
  ],
  links: {
    linkedin: "https://www.linkedin.com/in/jack-reilly-552b08122/",
  },
};
