export interface ChampsContact {
  nom: string;
  telephone: string;
  email: string;
  message: string;
}

export type ErreursContact = Partial<Record<keyof ChampsContact, string>>;
