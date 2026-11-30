import type { ExpenseCategory } from '../types';

export const categories: {
  id: ExpenseCategory;
  label: string;
  percent: number;
}[] = [
  { id: 'salle', label: 'Salle et lieu', percent: 25 },
  { id: 'traiteur', label: 'Traiteur', percent: 30 },
  { id: 'mobilier', label: 'Chaises et tables', percent: 5 },
  { id: 'sono', label: 'Sono et animation', percent: 8 },
  { id: 'deco', label: 'Décoration', percent: 8 },
  { id: 'tenues', label: 'Tenues', percent: 10 },
  { id: 'photo', label: 'Photo et vidéo', percent: 6 },
  { id: 'dot', label: 'Dot et coutumier', percent: 5 },
  { id: 'divers', label: 'Imprévus', percent: 3 },
];

export type Vendor = {
  category: ExpenseCategory;
  name: string;
  city: string;
  priceType: 'fixed' | 'perGuest';
  price: number;
  description: string;
};

export const vendors: Vendor[] = [
  { category: 'salle', name: 'Domaine des Palmiers', city: 'Abomey-Calavi', priceType: 'fixed', price: 600000, description: 'Jardin, 300 personnes' },
  { category: 'salle', name: 'Salle Atlantique', city: 'Cotonou', priceType: 'fixed', price: 950000, description: 'Climatisée, parking' },
  { category: 'salle', name: 'Villa Terrasse', city: 'Cotonou', priceType: 'fixed', price: 400000, description: 'Terrasse, 150 personnes' },
  { category: 'traiteur', name: "Saveurs d’Afrique", city: 'Cotonou', priceType: 'perGuest', price: 6500, description: 'Buffet 3 plats' },
  { category: 'traiteur', name: 'Délices Royaux', city: 'Cotonou', priceType: 'perGuest', price: 9500, description: 'Service à table' },
  { category: 'traiteur', name: 'Cuisine de Maman', city: 'Porto-Novo', priceType: 'perGuest', price: 4500, description: 'Cuisine locale' },
  { category: 'mobilier', name: "Loc'Événement", city: 'Cotonou', priceType: 'perGuest', price: 450, description: 'Chaise avec housse' },
  { category: 'mobilier', name: 'Chic Chairs', city: 'Cotonou', priceType: 'perGuest', price: 700, description: 'Chaise Chiavari et table' },
  { category: 'sono', name: 'Sono Prestige', city: 'Cotonou', priceType: 'fixed', price: 150000, description: 'Sono et DJ, 8 h' },
  { category: 'sono', name: 'Orchestre Afro Live', city: 'Cotonou', priceType: 'fixed', price: 400000, description: '5 musiciens' },
  { category: 'deco', name: 'Fleurs et Fêtes', city: 'Cotonou', priceType: 'fixed', price: 250000, description: 'Arche et centres de table' },
  { category: 'deco', name: 'Atelier Ivoire', city: 'Cotonou', priceType: 'fixed', price: 550000, description: 'Décoration complète' },
  { category: 'photo', name: 'Studio Lumière', city: 'Cotonou', priceType: 'fixed', price: 200000, description: 'Photo, 1 jour' },
  { category: 'photo', name: 'Noces Cinéma', city: 'Cotonou', priceType: 'fixed', price: 450000, description: 'Photo et film' },
];

export const tasks = [
  { monthsBefore: 12, label: 'Fixer la date et le budget' },
  { monthsBefore: 11, label: 'Visiter et réserver la salle' },
  { monthsBefore: 10, label: 'Réserver le traiteur' },
  { monthsBefore: 9, label: 'Choisir le photographe' },
  { monthsBefore: 8, label: 'Commander les tenues' },
  { monthsBefore: 6, label: 'Lancer les invitations' },
  { monthsBefore: 6, label: 'Réserver sono et animation' },
  { monthsBefore: 4, label: 'Commander décoration et fleurs' },
  { monthsBefore: 3, label: 'Préparer le plan de table' },
  { monthsBefore: 2, label: 'Dernier essayage des tenues' },
  { monthsBefore: 1, label: 'Confirmer chaque prestataire' },
  { monthsBefore: 1, label: 'Relancer les invités sans réponse' },
  { monthsBefore: 0, label: 'Désigner un coordinateur du jour J' },
];

export function formatMoney(amount: number): string {
  return `${Math.round(amount).toLocaleString('fr-FR')} FCFA`;
}

export function vendorCost(price: number, priceType: Vendor['priceType'], guests: number): number {
  return priceType === 'fixed' ? price : price * guests;
}

export function dateLabel(date: string, options?: Intl.DateTimeFormatOptions): string {
  return new Date(`${date}T12:00:00`).toLocaleDateString('fr-FR', options);
}

export function taskDate(weddingDate: string, monthsBefore: number): Date {
  const date = new Date(`${weddingDate}T12:00:00`);
  const day = date.getDate();
  date.setDate(1);
  date.setMonth(date.getMonth() - monthsBefore);
  const lastDayOfMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  date.setDate(Math.min(day, lastDayOfMonth));
  return date;
}
