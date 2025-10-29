// types.ts
export enum ContactTag {
  FAMILY = "FAMILY",
  FRIEND = "FRIEND",
  COLLEAGUE = "COLLEAGUE",
  OTHER = "OTHER",
}

export interface Contact {
  id: number;
  name: string;
  phone: string;
  tag: ContactTag;
  isBlocked: boolean;
}

// Dùng cho Form
export interface ContactFormData {
  name: string;
  phone: string;
  tag: ContactTag;
}

// Dùng cho SectionList
export interface ContactSection {
  title: string;
  data: Contact[];
}
