
export interface Stat {
  label: string;
  value: string;
  description: string;
}

export interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  metrics: { label: string; value: string }[];
}

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  avatar: string;
}
