import { Injectable, computed, signal } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

export type AppLang = 'en' | 'fr';

const LANG_KEY = 'percento_lang_v1';

const DICTIONARY = {
  en: {
    // Tabs & Headers
    tabCalculate: 'Calculate',
    tabHistory: 'History',
    tabSettings: 'Settings',
    modeLabel: 'Mode',
    modeFavorLocal: 'Favor Local Church',
    modeFavorRemit: 'Favor Remittance',

    // Ministries & Inputs
    childrenMinistry: 'Children Ministry',
    mainChurch: 'Main Church',
    localChurch: 'Local Church',
    monthlySummary: 'Monthly Summary',
    reset: 'Reset',
    total: 'Total',
    remit: 'Remit',
    local: 'Local',
    balance: 'Balance',
    tithes: 'Tithes',
    offerings: 'Offerings',
    sunday: 'Sunday',
    sunShort: 'Sun',
    enterSundayOfferings: 'Enter Sunday Offerings',
    enterSundayCollections: 'Enter Sunday Collections',
    calculatePercentages: 'Calculate Percentages',
    readyToCalculate: 'Ready to Calculate Percentages',
    recipient: 'Recipient',
    exact: 'Exact',
    cash: 'Cash',
    cash25: 'Cash',
    netCash25: 'Net Cash',

    // History
    all: 'All',
    noSavedYet: 'No saved calculations yet',
    noSavedSub: 'Calculated offerings you save will appear here.',
    share: 'Share',
    delete: 'Delete',
    deleteRecord: 'Delete Record',
    savedToast: 'saved to History',
    duplicateToast: 'This calculation is already saved in History',

    // Settings
    languageTitle: 'Language / Langue',
    languageSub: 'Choose your preferred language',
    monthTitle: 'Calculation Month & Year',
    monthSub: 'Defaults to current month; pick a past month if needed',
    roundingTitle: 'Calculation & Rounding Approach',
    roundingSub: 'Choose which side absorbs the 25 Frs coin rounding remainder',
    recommended: 'Recommended',
    favorLocalTitle: 'Favor Local Church',
    favorLocalDesc:
      'Rounds awkward remittance shares down to the nearest 25 Frs and subtracts from the total. All remaining coins stay with Local Church.',
    favorRemitTitle: 'Favor Remittance',
    favorRemitDesc:
      'Rounds awkward remittance shares up to the next 25 Frs and subtracts from the total so decimal remainders go to remittance.',

    // Help Modal
    helpTitle: 'How Percento Works',
    helpSec1Title: '1. Standard Split Ratios',
    helpSec1Intro: 'Every total offering is divided into its respective shares:',
    helpSec2Title: '2. Physical 25 Frs Cash Rounding',
    helpSec2P1:
      'Because the smallest FCFA coin in circulation is <strong>25 Frs</strong>, an exact figure like <code>2,065 Frs</code> cannot be paid out physically since there is no 15 Frs coin—you can only hand over <code>2,050 Frs</code> or <code>2,075 Frs</code>.',
    helpSec2P2:
      'Amounts already ending in <code>00</code>, <code>25</code>, <code>50</code>, or <code>75</code> (like <code>1,375 Frs</code>) are never changed. Awkward remainders follow your active setting:',
    helpSec2Li1:
      '<strong>Favor Local Church (Recommended):</strong> Rounds awkward remittance shares <em>down</em> to the nearest 25 Frs (<code>2,065 &rarr; 2,050 Frs</code>) so the leftover coins stay with Local Church.',
    helpSec2Li2:
      '<strong>Favor Remittance:</strong> Rounds awkward remittance shares <em>up</em> to the next 25 Frs (<code>2,065 &rarr; 2,075 Frs</code>) and subtracts the difference from Local Church\'s balance.',
    helpSec3Title: '3. Saving, Sharing & Past Months',
    helpSec3P1:
      'Tapping <strong>Calculate Percentages</strong> automatically saves a record to the <strong>History</strong> tab, where you can tap <strong>Share</strong> to send it via <strong>WhatsApp</strong>. To calculate an earlier month, select it in <strong>Settings</strong>—the app resets back to the current month whenever you reopen it.',
 
 // developer info
contactDeveloper: 'Questions or feedback? Contact via WhatsApp',

    },
  fr: {
    // Tabs & Headers
    tabCalculate: 'Calculer',
    tabHistory: 'Historique',
    tabSettings: 'Paramètres',
    modeLabel: 'Mode',
    modeFavorLocal: 'Favoriser l’Église Locale',
    modeFavorRemit: 'Favoriser le Versement',

    // Ministries & Inputs
    childrenMinistry: 'Ministère des Enfants',
    mainChurch: 'Église Principale',
    localChurch: 'Église Locale',
    monthlySummary: 'Bilan Mensuel',
    reset: 'Réinitialiser',
    total: 'Total',
    remit: 'Reverser',
    local: 'Locale',
    balance: 'Solde',
    tithes: 'Dîmes',
    offerings: 'Offrandes',
    sunday: 'Dimanche',
    sunShort: 'Dim',
    enterSundayOfferings: 'Saisir les Offrandes du Dimanche',
    enterSundayCollections: 'Saisir les Collectes du Dimanche',
    calculatePercentages: 'Calculer les Pourcentages',
    readyToCalculate: 'Prêt à calculer les pourcentages',
    recipient: 'Bénéficiaire',
    exact: 'Exact',
    cash: 'Espèces',
    cash25: 'Espèces',
    netCash25: 'Net Espèces',

    // History
    all: 'Tout',
    noSavedYet: 'Aucun calcul enregistré',
    noSavedSub: 'Les calculs enregistrés apparaîtront ici.',
    share: 'Partager',
    delete: 'Supprimer',
    deleteRecord: 'Supprimer',
    savedToast: 'enregistré dans l’historique',
    duplicateToast: 'Ce calcul est déjà enregistré dans l’historique',

    // Settings
    languageTitle: 'Langue / Language',
    languageSub: 'Choisissez votre langue préférée',
    monthTitle: 'Mois et Année de Calcul',
    monthSub: 'Par défaut le mois en cours ; choisissez un mois antérieur si besoin',
    roundingTitle: 'Mode d’Arrondi (25 Frs)',
    roundingSub: 'Choisissez qui conserve le reliquat des pièces de 25 Frs',
    recommended: 'Recommandé',
    favorLocalTitle: 'Favoriser l’Église Locale',
    favorLocalDesc:
      'Arrondit les parts à reverser à l’inférieur (multiple de 25 Frs) et les déduit du total. Le reliquat des pièces reste dans la caisse de l’Église Locale.',
    favorRemitTitle: 'Favoriser le Versement',
    favorRemitDesc:
      'Arrondit les parts à reverser au supérieur (multiple de 25 Frs) afin que les reliquats reviennent au versement.',

    // Help Modal
    helpTitle: 'Comment fonctionne Percento',
    helpSec1Title: '1. Clés de Répartition Standard',
    helpSec1Intro: 'Le montant total des collectes est réparti selon les parts suivantes :',
    helpSec2Title: '2. Arrondi Physique aux Pièces de 25 Frs',
    helpSec2P1:
      'La plus petite pièce de FCFA en circulation étant de <strong>25 Frs</strong>, un montant exact comme <code>2 065 Frs</code> ne peut pas être remis physiquement puisqu’il n’existe pas de pièce de 15 Frs — on ne peut remettre en espèces que <code>2 050 Frs</code> ou <code>2 075 Frs</code>.',
    helpSec2P2:
      'Les montants se terminant déjà par <code>00</code>, <code>25</code>, <code>50</code> ou <code>75</code> (comme <code>1 375 Frs</code>) restent inchangés. Les reliquats suivent le mode choisi :',
    helpSec2Li1:
      '<strong>Favoriser l’Église Locale (Recommandé) :</strong> Arrondit les parts à reverser à l’<em>inférieur</em> (25 Frs) (<code>2 065 &rarr; 2 050 Frs</code>) afin que le reliquat des pièces reste à l’Église Locale.',
    helpSec2Li2:
      '<strong>Favoriser le Versement :</strong> Arrondit les parts à reverser au <em>supérieur</em> (25 Frs) (<code>2 065 &rarr; 2 075 Frs</code>) et déduit la différence de la part de l’Église Locale.',
    helpSec3Title: '3. Enregistrement, Partage & Mois Antérieurs',
    helpSec3P1:
      'Appuyer sur <strong>Calculer les Pourcentages</strong> enregistre automatiquement le bilan dans l’onglet <strong>Historique</strong>, où vous pouvez appuyer sur <strong>Partager</strong> pour l’envoyer sur <strong>WhatsApp</strong>. Pour calculer un mois antérieur, sélectionnez-le dans <strong>Paramètres</strong> — l’application revient automatiquement au mois en cours à chaque ouverture.',
  
  // developer info
contactDeveloper: 'Questions ou suggestions ? Contacter sur WhatsApp',
    },
} as const;

@Injectable({ providedIn: 'root' })
export class LanguageService {
  lang = signal<AppLang>('en');

  t = computed(() => DICTIONARY[this.lang()]);
  dateLocale = computed(() => (this.lang() === 'fr' ? 'fr-FR' : 'en-US'));

  private readonly recipientMap: Record<string, { en: string; fr: string }> = {
    // Children Ministry
    'National (N)':  { en: 'National (N)',  fr: 'Nationale (N)' },
    'Area (A)':      { en: 'Area (A)',      fr: 'Région (R)' },
    'District (D)':  { en: 'District (D)',  fr: 'District (D)' },
    'Local Church':  { en: 'Local Church',  fr: 'Église Locale' },

    // Main Church
    'Central Fund': { en: 'Central Fund', fr: 'Fonds Central' },
    'Area Fund':    { en: 'Area Fund',    fr: 'Fonds Régional' },
    'Missions':      { en: 'Missions',      fr: 'Missions' },
    'Bible School':  { en: 'Bible School',  fr: 'École Biblique' },
    'Media':         { en: 'Media',         fr: 'Médias' },
  };

  async init() {
    try {
      const { value } = await Preferences.get({ key: LANG_KEY });
      if (value === 'fr' || value === 'en') {
        this.lang.set(value);
      }
    } catch {
      // Keep default 'en'
    }
  }

  recipientName(rawName: string): string {
    const entry = this.recipientMap[rawName];
    return entry ? entry[this.lang()] : rawName;
  }

  async setLang(lang: AppLang) {
    this.lang.set(lang);
    await Preferences.set({ key: LANG_KEY, value: lang });
  }
}
