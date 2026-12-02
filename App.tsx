import {
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Circle,
  Heart,
  ListChecks,
  MessageCircle,
  Moon,
  Plus,
  Sparkles,
  Sun,
  Trash2,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState, type FormEvent, type InputHTMLAttributes } from 'react';
import { categories, dateLabel, formatMoney, taskDate, tasks, vendorCost, vendors } from './src/data/wedding';
import type { ExpenseCategory, Wedding } from './src/types';

type Tab = 'home' | 'budget' | 'sugg' | 'guests' | 'tasks';
const STORAGE_KEY = 'nuptia-wedding-v1';
const VENDOR_CATALOG_VERSION = 2;

const navigation: { id: Tab; label: string; icon: typeof Heart }[] = [
  { id: 'home', label: 'Accueil', icon: Heart },
  { id: 'budget', label: 'Budget', icon: Wallet },
  { id: 'sugg', label: 'Idées', icon: Sparkles },
  { id: 'guests', label: 'Invités', icon: Users },
  { id: 'tasks', label: 'Tâches', icon: ListChecks },
];

function localDateValue(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

function defaultWeddingDate(): string {
  const date = new Date();
  date.setMonth(date.getMonth() + 18);
  return localDateValue(date);
}

function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function isWedding(value: unknown): value is Wedding {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<Wedding>;
  return typeof candidate.partnerOne === 'string'
    && typeof candidate.partnerTwo === 'string'
    && typeof candidate.date === 'string'
    && Number.isFinite(candidate.budget)
    && Number.isFinite(candidate.guestTarget)
    && Array.isArray(candidate.expenses)
    && Array.isArray(candidate.guests)
    && Array.isArray(candidate.completedTasks)
    && !!candidate.selectedVendors
    && typeof candidate.selectedVendors === 'object';
}

function App() {
  const [wedding, setWedding] = useState<Wedding | null>(null);
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState<Tab>('home');
  const [storageMessage, setStorageMessage] = useState('');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (isWedding(parsed)) {
          setWedding({
            ...parsed,
            catalogVersion: VENDOR_CATALOG_VERSION,
            selectedVendors: parsed.catalogVersion === VENDOR_CATALOG_VERSION ? parsed.selectedVendors : {},
          });
        }
        else setStorageMessage('Les données enregistrées ne sont pas reconnues. Vous pouvez créer un nouveau mariage.');
      }
    } catch {
      setStorageMessage('Le mariage enregistré n’a pas pu être lu. Vérifiez les réglages de stockage de votre navigateur.');
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = wedding?.darkMode ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', wedding?.darkMode ? '#1A1612' : '#FAF6EE');
  }, [wedding?.darkMode]);

  useEffect(() => {
    if (!ready) return;
    try {
      if (wedding) localStorage.setItem(STORAGE_KEY, JSON.stringify(wedding));
      else localStorage.removeItem(STORAGE_KEY);
      setStorageMessage('');
    } catch {
      setStorageMessage('La sauvegarde locale est indisponible. Autorisez le stockage dans votre navigateur.');
    }
  }, [ready, wedding]);

  const updateWedding = (change: (current: Wedding) => Wedding) => {
    setWedding((current) => current ? change(current) : current);
  };

  const resetWedding = () => {
    if (!window.confirm('Effacer les informations de ce mariage ?')) return;
    setWedding(null);
    setTab('home');
  };

  if (!ready) {
    return <div className="boot-screen"><Brand /><p>Votre mariage, sereinement</p></div>;
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand-link" href="#" aria-label="Nuptia, accueil" onClick={(event) => { event.preventDefault(); setTab('home'); }}>
          <Brand compact />
        </a>
        <span className="topbar-note">Votre mariage, sereinement</span>
        {wedding ? (
          <div className="topbar-actions">
            <button
              className="icon-button"
              type="button"
              aria-label={wedding.darkMode ? 'Activer le thème clair' : 'Activer le thème sombre'}
              onClick={() => updateWedding((current) => ({ ...current, darkMode: !current.darkMode }))}
            >
              {wedding.darkMode ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            <button className="outline-button reset-button" type="button" onClick={resetWedding}>Nouveau mariage</button>
          </div>
        ) : null}
      </header>

      <div className={`app-layout ${wedding ? 'planning-layout' : 'setup-layout'}`}>
        {wedding ? <Sidebar tab={tab} setTab={setTab} /> : null}
        <main className="main-content">
          {storageMessage ? <div className="notice" role="status">{storageMessage}</div> : null}
          {wedding ? (
            <WeddingContent wedding={wedding} tab={tab} updateWedding={updateWedding} />
          ) : (
            <Onboarding onCreate={(created) => { setWedding(created); setTab('home'); }} />
          )}
        </main>
      </div>
      {wedding ? <MobileNav tab={tab} setTab={setTab} /> : null}
      <footer className="site-footer">Un jour unique, préparé avec douceur.</footer>
    </div>
  );
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`brand ${compact ? 'brand-compact' : ''}`}>
      <span className="brand-mark" aria-hidden="true">N</span>
      <span>Nuptia</span>
    </span>
  );
}

function Sidebar({ tab, setTab }: { tab: Tab; setTab: (tab: Tab) => void }) {
  return (
    <nav className="sidebar" aria-label="Navigation principale">
      <p className="nav-caption">MON MARIAGE</p>
      {navigation.map(({ id, label, icon: Icon }) => (
        <button key={id} type="button" className={`side-link ${tab === id ? 'active' : ''}`} onClick={() => setTab(id)} aria-current={tab === id ? 'page' : undefined}>
          <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}

function MobileNav({ tab, setTab }: { tab: Tab; setTab: (tab: Tab) => void }) {
  return (
    <nav className="mobile-nav" aria-label="Navigation principale">
      {navigation.map(({ id, label, icon: Icon }) => (
        <button key={id} type="button" className={`mobile-nav-link ${tab === id ? 'active' : ''}`} onClick={() => setTab(id)} aria-current={tab === id ? 'page' : undefined}>
          <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}

function Onboarding({ onCreate }: { onCreate: (wedding: Wedding) => void }) {
  const [partnerOne, setPartnerOne] = useState('');
  const [partnerTwo, setPartnerTwo] = useState('');
  const [date, setDate] = useState(defaultWeddingDate);
  const [budget, setBudget] = useState('5000000');
  const [guests, setGuests] = useState('200');
  const [error, setError] = useState('');

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsedBudget = Number(budget);
    const parsedGuests = Number(guests);
    if (!partnerOne.trim() || !partnerTwo.trim()) {
      setError('Ajoutez les prénoms des deux partenaires pour continuer.');
      return;
    }
    if (!date || date < localDateValue(new Date()) || !Number.isFinite(parsedBudget) || parsedBudget <= 0 || !Number.isFinite(parsedGuests) || parsedGuests <= 0) {
      setError('Vérifiez la date, le budget et le nombre d’invités.');
      return;
    }
    onCreate({
      catalogVersion: VENDOR_CATALOG_VERSION,
      partnerOne: partnerOne.trim(),
      partnerTwo: partnerTwo.trim(),
      date,
      budget: parsedBudget,
      guestTarget: Math.round(parsedGuests),
      expenses: [],
      selectedVendors: {},
      guests: [],
      completedTasks: [],
      darkMode: false,
    });
  };

  return (
    <section className="onboarding">
      <div className="onboarding-intro">
        <Brand />
        <Ornament />
        <p className="eyebrow">LE DÉBUT D’UNE BELLE HISTOIRE</p>
        <h1>Parlez-nous de votre mariage</h1>
        <p className="intro-copy">Quelques détails pour organiser votre grand jour sereinement.</p>
      </div>
      <form className="panel onboarding-form" onSubmit={submit}>
        <div className="form-grid">
          <Field label="Votre prénom" value={partnerOne} onChange={setPartnerOne} placeholder="Amina" autoComplete="given-name" />
          <Field label="Prénom de votre partenaire" value={partnerTwo} onChange={setPartnerTwo} placeholder="Koffi" autoComplete="off" />
        </div>
        <Field label="Date du mariage" type="date" value={date} onChange={setDate} min={localDateValue(new Date())} />
        <div className="form-grid">
          <Field label="Budget total (FCFA)" type="number" value={budget} onChange={setBudget} min="1" step="1" />
          <Field label="Nombre d’invités" type="number" value={guests} onChange={setGuests} min="1" step="1" />
        </div>
        {error ? <p className="form-error" role="alert">{error}</p> : null}
        <button className="primary-button wide-button" type="submit">Préparer mon mariage <ArrowRight size={17} /></button>
      </form>
      <p className="privacy-note">Vos informations restent enregistrées sur cet appareil.</p>
    </section>
  );
}

function WeddingContent({
  wedding,
  tab,
  updateWedding,
}: {
  wedding: Wedding;
  tab: Tab;
  updateWedding: (change: (current: Wedding) => Wedding) => void;
}) {
  if (tab === 'home') return <HomeScreen wedding={wedding} />;
  if (tab === 'budget') return <BudgetScreen wedding={wedding} updateWedding={updateWedding} />;
  if (tab === 'sugg') return <SuggestionsScreen wedding={wedding} updateWedding={updateWedding} />;
  if (tab === 'guests') return <GuestsScreen wedding={wedding} updateWedding={updateWedding} />;
  return <TasksScreen wedding={wedding} updateWedding={updateWedding} />;
}

function HomeScreen({ wedding }: { wedding: Wedding }) {
  const spent = useMemo(() => categories.reduce((total, category) => {
    const expenses = wedding.expenses.filter((item) => item.category === category.id).reduce((sum, item) => sum + item.amount, 0);
    const index = wedding.selectedVendors[category.id];
    const vendor = index === undefined ? undefined : vendors[index];
    const estimate = vendor?.price !== null && vendor
      ? vendorCost(vendor.price, vendor.priceType, wedding.guestTarget) ?? 0
      : 0;
    return total + Math.max(expenses, estimate);
  }, 0), [wedding]);
  const confirmed = wedding.guests.filter((guest) => guest.status === 'confirmed').length;
  const remaining = wedding.budget - spent;
  const percentage = Math.min(100, Math.round(spent / wedding.budget * 100));
  const days = Math.max(0, Math.ceil((new Date(`${wedding.date}T12:00:00`).getTime() - Date.now()) / 86400000));
  const upcoming = tasks.map((task, index) => ({ ...task, index, due: taskDate(wedding.date, task.monthsBefore) }))
    .filter((task) => !wedding.completedTasks.includes(task.index))
    .slice(0, 3);

  return (
    <div className="screen">
      <div className="welcome-row">
        <div>
          <p className="eyebrow">VOTRE HISTOIRE, VOTRE JOUR</p>
          <h1>Bonjour, {wedding.partnerOne}</h1>
          <p className="muted-copy">Chaque détail vous rapproche du grand jour.</p>
        </div>
        <div className="date-pill"><CalendarDays size={16} /><span>{dateLabel(wedding.date, { day: 'numeric', month: 'short', year: 'numeric' })}</span></div>
      </div>
      <section className="countdown-card">
        <div className="countdown-copy">
          <span className="eyebrow">LE COMPTE À REBOURS EST LANCÉ</span>
          <div className="countdown-number">{days}<span>jours</span></div>
          <p>avant le grand oui de {wedding.partnerOne} &amp; {wedding.partnerTwo}</p>
        </div>
        <div className="countdown-flower" aria-hidden="true"><Heart size={38} strokeWidth={1.2} /></div>
      </section>
      <div className="metric-grid">
        <section className="panel budget-overview">
          <div className="section-topline"><span className="metric-icon gold-icon"><Wallet size={18} /></span><span className="eyebrow">BUDGET ENGAGÉ</span></div>
          <p className="metric-main">{formatMoney(spent)}</p>
          <p className={`metric-foot ${remaining < 0 ? 'danger-copy' : ''}`}>{remaining < 0 ? `Dépassement de ${formatMoney(-remaining)}` : `Il reste ${formatMoney(remaining)}`}</p>
          <div className="progress-track"><span className={remaining < 0 ? 'over-budget' : ''} style={{ width: `${percentage}%` }} /></div>
          <p className="progress-caption">{percentage}% de {formatMoney(wedding.budget)}</p>
        </section>
        <section className="panel metric-card">
          <span className="metric-icon sage-icon"><Users size={18} /></span>
          <p className="eyebrow">INVITÉS CONFIRMÉS</p>
          <p className="metric-main">{confirmed}<span className="metric-total"> / {wedding.guests.length || wedding.guestTarget}</span></p>
          <p className="metric-foot">{wedding.guests.length ? 'sur votre liste d’invités' : 'invités prévus'}</p>
        </section>
        <section className="panel metric-card">
          <span className="metric-icon rose-icon"><CheckCircle2 size={18} /></span>
          <p className="eyebrow">PRÉPARATIFS</p>
          <p className="metric-main">{wedding.completedTasks.length}<span className="metric-total"> / {tasks.length}</span></p>
          <p className="metric-foot">étapes terminées</p>
        </section>
      </div>
      <div className="section-heading">
        <div><p className="eyebrow">PAS À PAS</p><h2>Les prochaines étapes</h2></div>
        <span className="heading-decoration" aria-hidden="true">✦</span>
      </div>
      <div className="upcoming-list">
        {upcoming.map((task) => (
          <div className="upcoming-item" key={task.index}>
            <span className="task-marker"><Circle size={20} strokeWidth={1.5} /></span>
            <div className="upcoming-copy"><strong>{task.label}</strong><span>À prévoir avant le {task.due.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}</span></div>
          </div>
        ))}
        {upcoming.length === 0 ? <p className="empty-copy">Toutes les étapes sont terminées. Profitez de ces beaux préparatifs.</p> : null}
      </div>
    </div>
  );
}

function BudgetScreen({
  wedding,
  updateWedding,
}: {
  wedding: Wedding;
  updateWedding: (change: (current: Wedding) => Wedding) => void;
}) {
  const [category, setCategory] = useState<ExpenseCategory>('salle');
  const [label, setLabel] = useState('');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');
  const committedAmount = (id: ExpenseCategory) => {
    const expenses = wedding.expenses.filter((item) => item.category === id).reduce((sum, item) => sum + item.amount, 0);
    const index = wedding.selectedVendors[id];
    const vendor = index === undefined ? undefined : vendors[index];
    const estimate = vendor?.price !== null && vendor
      ? vendorCost(vendor.price, vendor.priceType, wedding.guestTarget) ?? 0
      : 0;
    return Math.max(expenses, estimate);
  };
  const addExpense = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsedAmount = Number(amount);
    if (!label.trim() || !Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setError('Ajoutez un libellé et un montant supérieur à zéro.');
      return;
    }
    updateWedding((current) => ({
      ...current,
      expenses: [...current.expenses, { id: createId(), category, label: label.trim(), amount: parsedAmount }],
    }));
    setLabel('');
    setAmount('');
    setError('');
  };
  return (
    <div className="screen">
      <ScreenHeader eyebrow="GARDER LE CAP" title="Votre budget" subtitle={`Une vision claire de vos dépenses · ${formatMoney(wedding.budget)} au total`} />
      <div className="category-list">
        {categories.map((item) => {
          const allocation = wedding.budget * item.percent / 100;
          const committed = committedAmount(item.id);
          const vendorIndex = wedding.selectedVendors[item.id];
          return (
            <section className="panel category-card" key={item.id}>
              <div className="category-title-row"><div><h2>{item.label}</h2><span className="category-vendor">{vendorIndex === undefined ? `${item.percent}% de l’enveloppe` : `Choisi : ${vendors[vendorIndex]?.name}`}</span></div><span className="category-percent">{item.percent}%</span></div>
              <div className="progress-track"><span className={committed > allocation ? 'over-budget' : ''} style={{ width: `${Math.min(100, committed / allocation * 100)}%` }} /></div>
              <div className="category-amounts"><strong>{formatMoney(committed)}</strong><span>sur {formatMoney(allocation)}</span></div>
            </section>
          );
        })}
      </div>
      <section className="panel form-panel">
        <div className="section-heading compact-heading"><div><p className="eyebrow">SUIVI PERSONNEL</p><h2>Ajouter une dépense</h2></div><span className="metric-icon gold-icon"><Plus size={18} /></span></div>
        <form onSubmit={addExpense}>
          <label className="field-label" htmlFor="expense-category">Poste de dépense</label>
          <select id="expense-category" value={category} onChange={(event) => setCategory(event.target.value as ExpenseCategory)} className="input-control">
            {categories.map((item) => <option value={item.id} key={item.id}>{item.label}</option>)}
          </select>
          <div className="form-grid expense-fields">
            <Field label="Libellé" value={label} onChange={setLabel} placeholder="Acompte salle" />
            <Field label="Montant (FCFA)" value={amount} onChange={setAmount} placeholder="250000" type="number" min="1" />
          </div>
          {error ? <p className="form-error" role="alert">{error}</p> : null}
          <button type="submit" className="primary-button"><Plus size={17} /> Enregistrer</button>
        </form>
      </section>
      {wedding.expenses.length > 0 ? (
        <section className="expense-section">
          <div className="section-heading compact-heading"><div><p className="eyebrow">VOS AJOUTS</p><h2>Dépenses notées</h2></div></div>
          {wedding.expenses.map((expense) => (
            <div className="expense-row" key={expense.id}>
              <div><strong>{expense.label}</strong><span>{categories.find((item) => item.id === expense.category)?.label}</span></div>
              <strong>{formatMoney(expense.amount)}</strong>
              <button type="button" className="icon-button subtle-button" aria-label={`Supprimer ${expense.label}`} onClick={() => updateWedding((current) => ({ ...current, expenses: current.expenses.filter((item) => item.id !== expense.id) }))}><Trash2 size={17} /></button>
            </div>
          ))}
        </section>
      ) : null}
    </div>
  );
}

function SuggestionsScreen({
  wedding,
  updateWedding,
}: {
  wedding: Wedding;
  updateWedding: (change: (current: Wedding) => Wedding) => void;
}) {
  const availableCategories = [...new Set(vendors.map((vendor) => vendor.category))];
  const [category, setCategory] = useState<ExpenseCategory>('salle');
  const filteredCategory = availableCategories.includes(category) ? category : 'salle';
  const allocation = wedding.budget * (categories.find((item) => item.id === filteredCategory)?.percent ?? 0) / 100;
  const options = vendors.map((vendor, index) => ({ vendor, index })).filter(({ vendor }) => vendor.category === filteredCategory);
  return (
    <div className="screen">
      <ScreenHeader eyebrow="FAITES LE PLEIN D’INSPIRATION" title="De belles idées" subtitle="Prestataires et tarifs affichés avec leur source publique. Les tarifs non publiés sont sur devis : vérifiez disponibilité et conditions auprès de chaque professionnel." />
      <div className="category-tabs" role="tablist" aria-label="Catégories de prestataires">
        {availableCategories.map((id) => {
          const selected = id === filteredCategory;
          return <button key={id} type="button" role="tab" aria-selected={selected} className={`category-tab ${selected ? 'selected' : ''}`} onClick={() => setCategory(id)}>{categories.find((item) => item.id === id)?.label}</button>;
        })}
      </div>
      <p className="suggestion-envelope">Votre enveloppe conseillée <strong>{formatMoney(allocation)}</strong></p>
      <div className="vendor-list">
        {options.map(({ vendor, index }) => {
          const price = vendorCost(vendor.price, vendor.priceType, wedding.guestTarget);
          const withinBudget = price !== null && price <= allocation;
          const overBudget = price !== null && price > allocation;
          const selected = wedding.selectedVendors[filteredCategory] === index;
          const message = `Bonjour, je prépare un mariage le ${dateLabel(wedding.date)} pour ${wedding.guestTarget} invités. Pouvez-vous m’envoyer un devis : ${vendor.name} ?`;
          return (
            <article className={`panel vendor-card ${overBudget ? 'vendor-over' : ''}`} key={vendor.name}>
              <div className="vendor-card-top"><div><span className="vendor-city">{vendor.city}</span><h2>{vendor.name}</h2></div><span className={`budget-badge ${price === null ? 'quote-only' : withinBudget ? 'within' : 'over'}`}>{price === null ? vendor.priceLabel ? 'Tarif de départ' : 'Tarif sur devis' : withinBudget ? 'Dans le budget' : `+${formatMoney(price - allocation)}`}</span></div>
              <p className="vendor-description">{vendor.description}</p>
              <div className="vendor-card-bottom">
                <div><strong className="vendor-price">{vendor.priceLabel ?? (price === null ? 'Sur devis' : formatMoney(price))}</strong>{price !== null && vendor.price !== null && vendor.priceType === 'perGuest' ? <span className="vendor-calculation">{formatMoney(vendor.price)} × {wedding.guestTarget}</span> : null}</div>
                <div className="vendor-actions">
                  <a className="outline-button quote-button" href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer" aria-label={`Demander un devis WhatsApp à ${vendor.name}`}><MessageCircle size={16} /> Devis</a>
                  <button type="button" className={selected ? 'outline-button choose-button chosen' : 'primary-button choose-button'} onClick={() => updateWedding((current) => {
                    const selectedVendors = { ...current.selectedVendors };
                    if (selectedVendors[filteredCategory] === index) delete selectedVendors[filteredCategory];
                    else selectedVendors[filteredCategory] = index;
                    return { ...current, selectedVendors };
                  })}>{selected ? <><Check size={15} /> Retirer</> : 'Choisir'}</button>
                </div>
              </div>
              <a className="vendor-source" href={vendor.sourceUrl} target="_blank" rel="noreferrer">Voir la fiche publique <ArrowRight size={13} /></a>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function GuestsScreen({
  wedding,
  updateWedding,
}: {
  wedding: Wedding;
  updateWedding: (change: (current: Wedding) => Wedding) => void;
}) {
  const [name, setName] = useState('');
  const [group, setGroup] = useState('Famille');
  const [error, setError] = useState('');
  const groups = ['Famille', 'Amis', 'Collègues'];
  const statuses = [
    { id: 'pending', label: 'En attente' },
    { id: 'confirmed', label: 'Confirmé' },
    { id: 'declined', label: 'Décliné' },
  ] as const;
  const addGuest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim()) {
      setError('Saisissez le nom de votre invité.');
      return;
    }
    updateWedding((current) => ({ ...current, guests: [...current.guests, { id: createId(), name: name.trim(), group, status: 'pending' }] }));
    setName('');
    setError('');
  };
  return (
    <div className="screen">
      <ScreenHeader eyebrow="CEUX QUI PARTAGERONT CE JOUR" title="Vos invités" subtitle={`${wedding.guests.length} ajoutés · ${wedding.guests.filter((guest) => guest.status === 'confirmed').length} confirmés`} />
      <section className="panel form-panel">
        <form onSubmit={addGuest}>
          <Field label="Nom de l’invité" value={name} onChange={setName} placeholder="Nom et prénom" />
          <label className="field-label" htmlFor="guest-group">Groupe</label>
          <select id="guest-group" className="input-control guest-select" value={group} onChange={(event) => setGroup(event.target.value)}>{groups.map((item) => <option key={item}>{item}</option>)}</select>
          {error ? <p className="form-error" role="alert">{error}</p> : null}
          <button type="submit" className="primary-button"><Plus size={17} /> Ajouter un invité</button>
        </form>
      </section>
      <div className="guest-list">
        {wedding.guests.length === 0 ? <div className="empty-panel"><Users size={28} strokeWidth={1.5} /><p>Aucun invité pour l’instant.<br />Ajoutez le premier à votre liste.</p></div> : null}
        {wedding.guests.map((guest) => {
          const currentIndex = statuses.findIndex((status) => status.id === guest.status);
          const statusIndex = currentIndex < 0 ? 0 : currentIndex;
          const next = statuses[(statusIndex + 1) % statuses.length];
          return (
            <article className="panel guest-card" key={guest.id}>
              <span className="guest-avatar" aria-hidden="true">{guest.name.charAt(0).toUpperCase()}</span>
              <div className="guest-details"><strong>{guest.name}</strong><span>{guest.group}</span></div>
              <button type="button" className={`status-chip ${guest.status}`} aria-label={`${statuses[statusIndex].label} : ${guest.name}. Appuyer pour ${next.label.toLowerCase()}.`} onClick={() => updateWedding((current) => ({ ...current, guests: current.guests.map((item) => item.id === guest.id ? { ...item, status: next.id } : item) }))}>{statuses[statusIndex].label}</button>
              <button type="button" className="icon-button subtle-button" aria-label={`Supprimer ${guest.name}`} onClick={() => updateWedding((current) => ({ ...current, guests: current.guests.filter((item) => item.id !== guest.id) }))}><X size={17} /></button>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function TasksScreen({
  wedding,
  updateWedding,
}: {
  wedding: Wedding;
  updateWedding: (change: (current: Wedding) => Wedding) => void;
}) {
  return (
    <div className="screen">
      <ScreenHeader eyebrow="UN PETIT PAS À LA FOIS" title="Les préparatifs" subtitle="Votre calendrier se calcule automatiquement à partir de la date du mariage." />
      <div className="timeline">
        {tasks.map((task, index) => {
          const due = taskDate(wedding.date, task.monthsBefore);
          const done = wedding.completedTasks.includes(index);
          const overdue = !done && due.getTime() < Date.now();
          return (
            <button className={`timeline-item ${done ? 'completed' : ''}`} type="button" key={task.label} aria-pressed={done} onClick={() => updateWedding((current) => ({
              ...current,
              completedTasks: done ? current.completedTasks.filter((taskIndex) => taskIndex !== index) : [...current.completedTasks, index],
            }))}>
              <span className="timeline-check">{done ? <Check size={15} /> : <span />}</span>
              <span className="timeline-copy"><strong>{task.label}</strong><span className={overdue ? 'danger-copy' : ''}>{overdue ? 'En retard · ' : 'À prévoir · '}{due.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}</span></span>
              {done ? <CheckCircle2 size={17} className="timeline-done-icon" /> : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ScreenHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return <div className="screen-header"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="muted-copy">{subtitle}</p></div>;
}

function Field({
  label,
  onChange,
  ...props
}: {
  label: string;
  onChange: (value: string) => void;
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'>) {
  const id = `field-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  return (
    <div className="field">
      <label className="field-label" htmlFor={id}>{label}</label>
      <input {...props} id={id} className="input-control" onChange={(event) => onChange(event.target.value)} />
    </div>
  );
}

function Ornament() {
  return <div className="ornament" aria-hidden="true"><span /><i>✦</i><span /></div>;
}

export default App;
