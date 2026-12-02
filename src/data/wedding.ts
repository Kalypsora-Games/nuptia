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
  price: number | null;
  priceLabel?: string;
  description: string;
  sourceUrl: string;
};

export const vendors: Vendor[] = [
  { category: 'salle', name: 'Benin Royal Hotel — Tente complète', city: 'Cotonou', priceType: 'fixed', price: 1500000, description: 'Tente royale, jusqu’à 500 personnes · 1 500 000 FCFA HT/jour', sourceUrl: 'https://www.beninroyalhotel.com/en/event-venues' },
  { category: 'salle', name: 'Benin Royal Hotel — Tente 1', city: 'Cotonou', priceType: 'fixed', price: 800000, description: 'Configuration de tente pour réception · 800 000 FCFA HT/jour', sourceUrl: 'https://www.beninroyalhotel.com/en/event-venues' },
  { category: 'salle', name: 'Benin Royal Hotel — Tente 2', city: 'Cotonou', priceType: 'fixed', price: 700000, description: 'Configuration de tente pour réception · 700 000 FCFA HT/jour', sourceUrl: 'https://www.beninroyalhotel.com/en/event-venues' },
  { category: 'salle', name: 'Benin Royal Hotel — Salle Toffa', city: 'Cotonou', priceType: 'fixed', price: 650000, description: 'Salle Toffa, jusqu’à 300 personnes en configuration théâtre · 650 000 FCFA HT/jour', sourceUrl: 'https://www.beninroyalhotel.com/en/event-venues' },
  { category: 'traiteur', name: 'Benin Royal Hotel — Restauration événementielle', city: 'Cotonou', priceType: 'fixed', price: null, description: 'Formules de restauration pour événements, sur devis.', sourceUrl: 'https://www.beninroyalhotel.com/en/event-venues' },
  { category: 'traiteur', name: 'Miss R Events — Traiteur & buffet', city: 'Cotonou', priceType: 'fixed', price: null, description: 'Cuisine locale ou internationale, buffet ou repas assis · devis personnalisé.', sourceUrl: 'https://www.missrevents.com/' },
  { category: 'traiteur', name: 'Main Divine Décor — Service traiteur', city: 'Cotonou', priceType: 'fixed', price: null, description: 'Service traiteur pour mariages et événements · tarif à confirmer.', sourceUrl: 'https://www.facebook.com/maindivinedecor' },
  { category: 'mobilier', name: 'Pel-Location', city: 'Cotonou', priceType: 'fixed', price: null, description: 'Location de bâches, chaises, tables et matériel pour événements · sur devis.', sourceUrl: 'https://www.facebook.com/locationpel' },
  { category: 'sono', name: 'Miss R Events — Animation & DJ', city: 'Cotonou', priceType: 'fixed', price: null, description: 'Animation, DJ et artistes locaux · devis personnalisé.', sourceUrl: 'https://www.missrevents.com/' },
  { category: 'deco', name: 'KAEvents — Organisation & décoration', city: 'Cotonou', priceType: 'fixed', price: null, description: 'Planification, conceptualisation et décoration de mariages et événements · sur devis.', sourceUrl: 'https://kaevents.net/a-propos' },
  { category: 'deco', name: 'Ola Event Company', city: 'Cotonou', priceType: 'fixed', price: null, description: 'Décoration de mariage, fleurs naturelles et aménagement des espaces · sur devis.', sourceUrl: 'https://mariage.bj/prestataire/ola-event-company/' },
  { category: 'deco', name: 'Miss R Events — Décoration florale', city: 'Cotonou', priceType: 'fixed', price: null, description: 'Compositions florales et décoration sur mesure · devis personnalisé.', sourceUrl: 'https://www.missrevents.com/' },
  { category: 'deco', name: 'Main Divine Décor', city: 'Cotonou', priceType: 'fixed', price: null, description: 'Décoration et organisation festive pour mariages et événements · tarif à confirmer.', sourceUrl: 'https://www.facebook.com/maindivinedecor' },
  { category: 'photo', name: 'MESA STUDIO', city: 'Cotonou', priceType: 'fixed', price: null, priceLabel: 'À partir de 200 000 FCFA', description: 'Photographie et vidéo de mariage · tarif de départ publié sur la fiche.', sourceUrl: 'https://mariage.bj/prestataire/mesa-studio/' },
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

export function vendorCost(price: number | null, priceType: Vendor['priceType'], guests: number): number | null {
  if (price === null) return null;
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
