export type NavItem = {
  icon: string;
  label: string;
  active?: boolean;
};

export type DefaultCardItem = {
  title: string;
  description: string;
};

export type CustomCardItem = {
  id: number;
  name: string;
  user: string;
  avatar: string;
  icon: string;
  tags: string[];
  category: string;
  duration: string;
  creationDate: string;
  lastTime: string;
};
