export interface Event {
  id: string;
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  dressCode?: string;
  description: string;
  imageUrl?: string;
  guests: Guest[];
  remindersEnabled: boolean;
  reminderMessage?: string;
}

export interface Guest {
  id: string;
  name: string;
  email: string;
  status: 'confirmed' | 'pending' | 'declined';
}

export interface FAQItem {
  category: string;
  question: { pt: string; en: string };
  answer: { pt: string; en: string };
}
