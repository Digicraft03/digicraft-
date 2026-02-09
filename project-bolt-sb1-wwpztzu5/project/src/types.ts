export interface Pack {
  name: string;
  description: string;
  price: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  packs: Pack[];
}

export interface OrderFormData {
  nom: string;
  telephone: string;
  email: string;
  marque: string;
  slogan: string;
  description: string;
  styleModerne: boolean;
  styleMinimaliste: boolean;
  styleLuxe: boolean;
  styleFeminin: boolean;
  styleClassique: boolean;
  styleAutre: string;
  couleursPreferees: string;
  couleursEviter: string;
  formatPNG: boolean;
  formatJPG: boolean;
  formatPDF: boolean;
  formatMP4: boolean;
  formatCanva: boolean;
  formatAutre: string;
  remarques: string;
  confirmation: boolean;
  selectedPack: string;
}
