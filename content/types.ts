export type NavItem = {
  label: string;
  href: string;
  highlight?: boolean;
};

export type ContactLink = {
  type: "instagram" | "whatsapp";
  label: string;
  href: string;
};

export type SiteInfo = {
  name: string;
  description: string;
  tagline: { title: string; titleLight: string };
  address: string;
  contacts: ContactLink[];
};

export type AppLink = {
  name: string;
  description: string;
  url: string;
};

export type ImageAsset = {
  src: string;
  alt: string;
};

export type HistoryMilestone = {
  period: string;
  title: string;
  paragraphs: string[];
};

export type PastChairman = {
  name: string;
  period: string;
  photo: ImageAsset;
};

export type BoardGroup = {
  title: string;
  chair: string;
  chairPhoto: ImageAsset;
  secretary: string;
  secretaryPhoto: ImageAsset;
  members: string[];
};

export type DivisionUnit = {
  name: string;
  chair?: string;
  viceChairs?: string[];
  secretary?: string;
  note?: string;
  members?: string[];
};

export type Division = {
  name: string;
  chair: string;
  chairPhoto: ImageAsset;
  units: DivisionUnit[];
};

export type AutonomousBody = {
  name: string;
  shortName?: string;
  description?: string;
  logo?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

