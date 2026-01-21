
import React from 'react';
import { 
  FileSpreadsheet, 
  Eraser, 
  BarChart3, 
  Database, 
  Award, 
  Linkedin, 
  Mail, 
  ExternalLink,
  ChevronRight,
  Sun,
  Moon,
  MapPin,
  Menu,
  X,
  Megaphone,
  TrendingUp
} from 'lucide-react';

export const ICONS = {
  DataEntry: <FileSpreadsheet className="w-8 h-8" />,
  Cleaning: <Eraser className="w-8 h-8" />,
  Automation: <BarChart3 className="w-8 h-8" />,
  Analysis: <Database className="w-8 h-8" />,
  Marketing: <Megaphone className="w-8 h-8" />,
  Award: <Award className="w-8 h-8" />,
  Linkedin: <Linkedin className="w-6 h-6" />,
  Mail: <Mail className="w-6 h-6" />,
  ExternalLink: <ExternalLink className="w-4 h-4" />,
  ChevronRight: <ChevronRight className="w-5 h-5" />,
  Sun: <Sun className="w-5 h-5" />,
  Moon: <Moon className="w-5 h-5" />,
  MapPin: <MapPin className="w-4 h-4" />,
  Menu: <Menu className="w-6 h-6" />,
  X: <X className="w-6 h-6" />,
  Trending: <TrendingUp className="w-8 h-8" />,
  Fiverr: (
    <svg 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      className="w-6 h-6"
    >
      <path d="M23 10.457h-3.428V7.029h-3.429v3.428H12.71c-1.114 0-2.028.914-2.028 2.029v2.23H7.257V7.029H3.829v7.686c0 1.114.914 2.028 2.028 2.028h4.829V21h3.428v-4.257h3.429V21h3.428V10.457H23zM3.829 16.743H0v3.428h3.829v-3.428z" />
    </svg>
  )
};

export const SERVICES = [
  {
    title: "Advanced MS Excel Expert",
    description: "Specialized in complex functions (XLOOKUP, VLOOKUP, INDEX/MATCH), nested formulas, and dynamic Pivot Tables for professional reporting.",
    icon: ICONS.Automation,
    accent: "teal"
  },
  {
    title: "Digital Marketing Specialist",
    description: "Deeply interested in marketing trends, currently implementing digital growth strategies on real-life and demo projects.",
    icon: ICONS.Trending,
    accent: "navy"
  },
  {
    title: "Data Visualization & Dashboards",
    description: "Representing complex datasets through clean, actionable Excel dashboards and visual summaries for business clarity.",
    icon: ICONS.Analysis,
    accent: "green"
  },
  {
    title: "Data Cleaning & Formatting",
    description: "Transforming messy raw data into professional, error-free structures with perfect formatting and accuracy.",
    icon: ICONS.Cleaning,
    accent: "teal"
  }
];

export const CERTIFICATIONS = [
  {
    org: "Bennett University",
    title: "Money Multiplier 3.0 Participation",
    issued: "Sep 18, 2025",
    id: "M25BBAU0390"
  },
  {
    org: "Infosys",
    title: "Python for Data Science",
    issued: "Jan 12, 2026",
    id: "INF-PDS-001"
  },
  {
    org: "Infosys",
    title: "Excel Advanced",
    issued: "Jan 13, 2026",
    id: "INF-EXA-002"
  },
  {
    org: "J.P. Morgan",
    title: "Investment Banking Simulation",
    issued: "Jan 16, 2026",
    id: "JPM-IBS-003"
  },
  {
    org: "Wadhwani Foundation",
    title: "Digital Marketing (Basic)",
    issued: "Jan 10, 2026",
    id: "WFD-DMB-004"
  }
];
