export type NavLink = {
  label: string;
  href: string;
};

export type Stat = {
  value: string;
  label: string;
};

export type Feature = {
  icon: string;
  title: string;
  description: string;
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  avatar: string;
};

export type JobOpening = {
  id: number;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
};

export type FooterSection = {
  heading: string;
  links: { label: string; href: string }[];
};
