export type Stat = {
  value: string;
  label: string;
  icon: "users" | "clock" | "database";
};

export type ImpactItem = {
  date: string;
  title: string;
  description: string;
  tag: string;
  tone: "green" | "purple";
};

export type VoteRow = {
  date: string;
  bill: string;
  vote: string;
  voteTone: "yes" | "no";
  alignment: string;
  alignmentTone: "green" | "purple";
};

export const navItems = [
  { label: "Explore", path: "/" },
  { label: "Compare", path: "/compare" },
  { label: "Map", path: "/map" },
  { label: "Data & Method", path: "/" },
  { label: "About", path: "/" }
];

export const stats: Stat[] = [
  { value: "542", label: "Candidates Analyzed", icon: "users" },
  { value: "12,403", label: "Votes Processed", icon: "clock" },
  { value: "8", label: "Official Data Sources", icon: "database" }
];

export const impactItems: ImpactItem[] = [
  {
    date: "Oct 24, 2023",
    title: "H.R. 4521: America COMPETES Act",
    description: "Infrastructure funding for middle-class communities",
    tag: "Pro-Regular",
    tone: "green"
  },
  {
    date: "Oct 22, 2023",
    title: "S. 1260: Corporate Tax Loophole",
    description: "Tax incentives for top 1% earners",
    tag: "Pro-Wealthy",
    tone: "purple"
  },
  {
    date: "Oct 19, 2023",
    title: "H.R. 1319: American Rescue Plan",
    description: "Direct stimulus to low-income households",
    tag: "Pro-Regular",
    tone: "green"
  }
];

export const voteRows: VoteRow[] = [
  { date: "2024-03-25", bill: "Corporate Tax Transparency Act", vote: "No", voteTone: "no", alignment: "Pro-Rich", alignmentTone: "purple" },
  { date: "2024-03-24", bill: "Clean Energy Subsidies for Families", vote: "Yes", voteTone: "yes", alignment: "Pro-Regular", alignmentTone: "green" },
  { date: "2024-03-23", bill: "Infrastructure Investment & Jobs Expansion", vote: "Yes", voteTone: "yes", alignment: "Pro-Regular", alignmentTone: "green" },
  { date: "2024-03-22", bill: "Small Business Resilience Fund", vote: "Yes", voteTone: "yes", alignment: "Pro-Rich", alignmentTone: "purple" },
  { date: "2024-03-21", bill: "Higher Education Affordability Act", vote: "No", voteTone: "no", alignment: "Pro-Regular", alignmentTone: "green" },
  { date: "2024-03-20", bill: "Prescription Drug Price Cap Amendment", vote: "Yes", voteTone: "yes", alignment: "Pro-Regular", alignmentTone: "green" },
  { date: "2024-03-19", bill: "Public Transit Modernization Bill", vote: "Yes", voteTone: "yes", alignment: "Pro-Rich", alignmentTone: "purple" },
  { date: "2024-03-18", bill: "Financial Sector Deregulation Initiative", vote: "Yes", voteTone: "yes", alignment: "Pro-Regular", alignmentTone: "green" },
  { date: "2024-03-17", bill: "National Defense Authorization (Economic Claws)", vote: "No", voteTone: "no", alignment: "Pro-Regular", alignmentTone: "green" },
  { date: "2024-03-16", bill: "Workplace Safety Standards Update", vote: "Yes", voteTone: "yes", alignment: "Pro-Rich", alignmentTone: "purple" },
  { date: "2024-03-15", bill: "Corporate Tax Transparency Act", vote: "Yes", voteTone: "yes", alignment: "Pro-Regular", alignmentTone: "green" },
  { date: "2024-03-14", bill: "Clean Energy Subsidies for Families", vote: "Yes", voteTone: "yes", alignment: "Pro-Regular", alignmentTone: "green" },
  { date: "2024-03-13", bill: "Infrastructure Investment & Jobs Expansion", vote: "No", voteTone: "no", alignment: "Pro-Rich", alignmentTone: "purple" },
  { date: "2024-03-12", bill: "Small Business Resilience Fund", vote: "Yes", voteTone: "yes", alignment: "Pro-Regular", alignmentTone: "green" },
  { date: "2024-03-11", bill: "Higher Education Affordability Act", vote: "Yes", voteTone: "yes", alignment: "Pro-Regular", alignmentTone: "green" },
  { date: "2024-03-10", bill: "Prescription Drug Price Cap Amendment", vote: "Yes", voteTone: "yes", alignment: "Pro-Rich", alignmentTone: "purple" },
  { date: "2024-03-09", bill: "Public Transit Modernization Bill", vote: "No", voteTone: "no", alignment: "Pro-Regular", alignmentTone: "green" },
  { date: "2024-03-08", bill: "Financial Sector Deregulation Initiative", vote: "Yes", voteTone: "yes", alignment: "Pro-Regular", alignmentTone: "green" },
  { date: "2024-03-07", bill: "National Defense Authorization (Economic Claws)", vote: "Yes", voteTone: "yes", alignment: "Pro-Rich", alignmentTone: "purple" },
  { date: "2024-03-06", bill: "Workplace Safety Standards Update", vote: "Yes", voteTone: "yes", alignment: "Pro-Regular", alignmentTone: "green" },
  { date: "2024-03-05", bill: "Corporate Tax Transparency Act", vote: "No", voteTone: "no", alignment: "Pro-Regular", alignmentTone: "green" },
  { date: "2024-03-04", bill: "Clean Energy Subsidies for Families", vote: "Yes", voteTone: "yes", alignment: "Pro-Rich", alignmentTone: "purple" },
  { date: "2024-03-03", bill: "Infrastructure Investment & Jobs Expansion", vote: "Yes", voteTone: "yes", alignment: "Pro-Regular", alignmentTone: "green" },
  { date: "2024-03-02", bill: "Small Business Resilience Fund", vote: "Yes", voteTone: "yes", alignment: "Pro-Regular", alignmentTone: "green" },
  { date: "2024-03-01", bill: "Higher Education Affordability Act", vote: "No", voteTone: "no", alignment: "Pro-Rich", alignmentTone: "purple" }
];
