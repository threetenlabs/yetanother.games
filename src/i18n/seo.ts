import {
  LOCALE_META,
  SUPPORTED_LOCALES,
  localizedPath,
  stripLocalePrefix,
  type SupportedLocale,
} from '../games/platform/i18n.ts';

export { localizedPath, stripLocalePrefix };

export const NON_DEFAULT_LOCALES = ['de', 'es', 'fr', 'ja', 'pt'] as const;
export type NonDefaultLocale = (typeof NON_DEFAULT_LOCALES)[number];

export const SITE_ORIGIN = 'https://yetanother.games';

export const OG_LOCALE_MAP: Record<SupportedLocale, string> = {
  en: 'en_US',
  de: 'de_DE',
  es: 'es_ES',
  fr: 'fr_FR',
  ja: 'ja_JP',
  pt: 'pt_BR',
};

export function getHreflangEntries(basePath: string): Array<{ hreflang: string; href: string }> {
  const entries = SUPPORTED_LOCALES.map((loc) => ({
    hreflang: loc,
    href: new URL(localizedPath(loc, basePath), SITE_ORIGIN).href,
  }));
  entries.push({
    hreflang: 'x-default',
    href: new URL(localizedPath('en', basePath), SITE_ORIGIN).href,
  });
  return entries;
}

export interface SeoFaqItem {
  q: string;
  a: string;
}

export interface GameSeoCopy {
  title: string;
  description: string;
  ogAlt: string;
  kicker: string;
  heading: string;
  summary: string;
  rules: string[];
  tips: string[];
  faqs: SeoFaqItem[];
  jsonLdDesc: string;
}

export interface HomeCardCopy {
  code: string;
  metaNote?: string;
  rating?: string;
  subtitle: string;
  description: string;
  playLabel: string;
  footLabel: string;
}

export interface LocaleSeoBundle {
  locale: SupportedLocale;
  nativeName: string;
  ui: {
    rulesHeading: string;
    tipsHeading: string;
    faqKicker: string;
    faqHeading: string;
    moreHeading: string;
    moreDescs: Record<'yapp' | 'yads' | 'yarp' | 'yass', string>;
    madeBy: string;
    loadingYapp: string;
  };
  home: {
    title: string;
    description: string;
    ogAlt: string;
    heroBadge: string;
    heroIntro: string;
    cards: Record<'yapp' | 'yads' | 'yarp' | 'yass', HomeCardCopy>;
    overviewKicker: string;
    overviewHeading: string;
    overviewBody: string;
    tableHeaders: [string, string, string];
    tableRows: Array<{ id: 'yapp' | 'yads' | 'yarp' | 'yass'; style: string; format: string }>;
    faqs: SeoFaqItem[];
  };
  stats: {
    title: string;
    description: string;
    ogAlt: string;
  };
  games: Record<'yarp' | 'yads' | 'yapp', GameSeoCopy>;
}

export const SEO_CONTENT: Record<SupportedLocale, LocaleSeoBundle> = {
  en: {
    locale: 'en',
    nativeName: LOCALE_META.en.nativeName,
    ui: {
      rulesHeading: 'Rules at a glance',
      tipsHeading: 'Tips for higher Daily scores',
      faqKicker: 'Frequently Asked Questions',
      faqHeading: 'Quick Answers',
      moreHeading: 'More on Yet Another Games',
      moreDescs: {
        yapp: 'Daily continuous path & grid puzzle',
        yads: 'Guaranteed-winnable dragon solitaire',
        yarp: 'Ricochet sliding puzzle with exact Optimal',
        yass: '1, 2 & 4-suit Spider Solitaire',
      },
      madeBy: 'Made by Three Ten Labs →',
      loadingYapp: 'Loading Y.A.P.P. puzzle board…',
    },
    home: {
      title: 'Yet Another Games — Free Daily Puzzle & Solitaire Games Online',
      description:
        'Play four free daily logic and solitaire games in your browser: Path Puzzle (Y.A.P.P.), Dragon Solitaire (Y.A.D.S.), Ricochet Puzzle (Y.A.R.P.), and Spider Solitaire (Y.A.S.S.). Available in 6 languages with light & dark mode.',
      ogAlt: 'Yet Another Games — Y.A.P.P., Y.A.D.S., Y.A.R.P., and Y.A.S.S. free daily browser puzzles',
      heroBadge: 'Daily Puzzle Arcade · By Three Ten Labs',
      heroIntro:
        'Four small daily logic & card puzzles built for a five-minute coffee break. Same deal for everyone at midnight Eastern, one shared leaderboard account, zero downloads.',
      cards: {
        yapp: {
          code: '04 / Path Puzzle',
          metaNote: 'Daily 5×5 · 6×6 · 7×7',
          subtitle: 'Yet Another Path Puzzle · Web',
          description:
            'Trace one continuous copper path through numbered waypoints, navigate around barrier walls, and fill every square on guaranteed-solvable daily grids.',
          playLabel: 'Play Y.A.P.P. free',
          footLabel: 'Desktop & Mobile Web',
        },
        yads: {
          code: '03 / Dragon Solitaire',
          metaNote: 'Daily Deals · Free Play',
          subtitle: 'Yet Another Dragon Solitaire · Web',
          description:
            'Tactical 100% face-up dragon solitaire. Stack descending different colors, lock matching Dragon sets into Free Cells, and clear guaranteed-winnable daily tables.',
          playLabel: 'Play Y.A.D.S. free',
          footLabel: 'Desktop & Mobile Web',
        },
        yarp: {
          code: '02 / Ricochet Puzzle',
          metaNote: 'Exact Optimal Par · Daily',
          subtitle: 'Yet Another Ricochet Puzzle · Web',
          description:
            'Slide pucks off walls and bumpers to land the red star on the goal in exact optimal moves. Easy, Medium & Hard dailies + unlimited Free Play.',
          playLabel: 'Play Y.A.R.P. free',
          footLabel: 'Desktop & Mobile Web',
        },
        yass: {
          code: '01 / Spider Solitaire',
          rating: '5.0 App Store',
          subtitle: 'Yet Another Spider Solitaire · iOS, Android & Web',
          description:
            'Free spider solitaire with 1, 2 & 4 suits, a daily winnable Deal of the Day, and slide-back undo — sharing your exact player handle and avatar across every game here.',
          playLabel: 'Play in browser',
          footLabel: 'Guides & FAQ →',
        },
      },
      overviewKicker: 'About Yet Another Games',
      overviewHeading: 'Four daily logic & solitaire puzzles, one shared arcade',
      overviewBody:
        'Yet Another Games is a free browser-first daily puzzle collection by Three Ten Labs. Every day at midnight Eastern Time, all players receive the exact same guaranteed-solvable daily boards across four games—no downloads, light and dark mode, six languages, and one shared leaderboard account.',
      tableHeaders: ['Game', 'Style', 'Daily Format'],
      tableRows: [
        { id: 'yapp', style: 'Continuous Hamiltonian path puzzle (like Zip)', format: '5×5, 6×6 & 7×7 grids' },
        { id: 'yads', style: 'Open-face dragon solitaire (like Shenzhen Solitaire)', format: 'Easy, Medium & Hard winnable deals' },
        { id: 'yarp', style: 'Sliding puck logic puzzle (like Ricochet Robots)', format: 'Exact BFS Optimal par (3–11 moves)' },
        { id: 'yass', style: 'Classic Spider Solitaire', format: '1, 2 & 4-suit Deal of the Day' },
      ],
      faqs: [
        {
          q: 'Are the games on yetanother.games free to play?',
          a: 'Yes. All four games—Y.A.P.P., Y.A.D.S., Y.A.R.P., and Y.A.S.S.—are free to play directly in any desktop or mobile web browser with no download required.',
        },
        {
          q: 'Do I need an account to play?',
          a: 'No account is needed for unlimited Free Play. Free Sign in with Apple or Google unlocks the ranked Official Daily boards, combined standings, completion calendar, shared streaks, and cross-game trophies.',
        },
        {
          q: 'When do new daily puzzles unlock?',
          a: 'New daily puzzles unlock simultaneously for all players at midnight Eastern Time (America/New_York). Every daily board is deterministically seeded and solver-verified winnable.',
        },
        {
          q: 'What languages does yetanother.games support?',
          a: 'All four games support six languages: English, German (Deutsch), Spanish (Español), French (Français), Japanese (日本語), and Portuguese (Português), plus universal light and dark mode.',
        },
        {
          q: 'Does my account carry across all four games?',
          a: 'Yes. Signing in once on yetanother.games automatically keeps you signed in across Y.A.P.P., Y.A.D.S., Y.A.R.P., Y.A.S.S., and the Stats hub—and syncs your handle and avatar with the Y.A.S.S. iOS and Android apps.',
        },
      ],
    },
    stats: {
      title: 'Stats — Standings, Calendar & Trophies | Yet Another Games',
      description:
        'Track your combined 4-game Daily standings, completion calendar, shared streaks, and vintage-engraved trophies across Y.A.S.S., Y.A.R.P., Y.A.D.S., and Y.A.P.P.',
      ogAlt: 'Yet Another Games Stats — Standings, Calendar & Trophies',
    },
    games: {
      yarp: {
        title: 'Y.A.R.P. — Free Daily Ricochet Sliding Puzzle Game | Yet Another Games',
        description:
          'Play Y.A.R.P. (Yet Another Ricochet Puzzle) free in your browser. Slide pucks off walls and bumpers like Ricochet Robots to hit exact Optimal moves on daily Easy, Medium, and Hard boards.',
        ogAlt: 'Y.A.R.P. — Free Daily Ricochet Sliding Puzzle Game on yetanother.games',
        kicker: '02 / Daily Ricochet Puzzle',
        heading: 'About Y.A.R.P. (Yet Another Ricochet Puzzle)',
        summary:
          'Y.A.R.P. is a free browser ricochet sliding puzzle inspired by Ricochet Robots. Four colored pucks share an 8×8 walled grid: every puck slides straight until it hits a barrier or another puck. Every day at midnight Eastern, all players get the same Easy (3–5 moves), Medium (6–7 moves), and Hard (8–11 moves) boards with an exact Optimal target.',
        rules: [
          'Land the red star puck directly on the red star target square.',
          'Swipe any puck, tap a highlighted destination dot, or use keys 1–4 + Arrow/WASD keys.',
          'Pucks never stop mid-lane—move the blue, green, or amber pucks first to create stoppers.',
          'Official Daily scores are verified server-side and lock on your first solve per difficulty.',
        ],
        tips: [
          'Work backward from the red star target: ask which lane can enter the goal and which wall or bumper stops the red puck there.',
          'A single helper puck parked one square past the target often cuts 3–4 moves off a Hard route.',
          'Matching Optimal with zero undos and a quick time earns the highest Daily leaderboard score.',
        ],
        faqs: [
          {
            q: 'What kind of puzzle is Y.A.R.P.?',
            a: 'Y.A.R.P. (Yet Another Ricochet Puzzle) is a free browser sliding-puck logic puzzle inspired by Ricochet Robots. Each puck glides in a straight line until it hits a wall or another puck, and your goal is to land the red star puck on the red star target in the fewest moves.',
          },
          {
            q: 'How is the Optimal move count calculated?',
            a: 'Every board is solved mathematically with an exact breadth-first search (BFS) solver before you see it, so the Optimal target shown on screen is the true shortest possible route.',
          },
          {
            q: 'Do I need an account to play Y.A.R.P.?',
            a: 'No. Free Play offers unlimited boards across Easy, Medium, and Hard with no sign-in required. Signing in with Apple or Google unlocks the three ranked Daily boards and global leaderboard.',
          },
          {
            q: 'Can I see how to solve a tricky Daily board?',
            a: 'Yes. Once the daily rollover hits midnight Eastern Time, Yesterday’s Optimal replay unlocks on the Daily tab so you can step through the shortest line without spoiling today’s leaderboard.',
          },
        ],
        jsonLdDesc:
          'A free daily sliding-puck ricochet logic puzzle in the browser with Easy, Medium, and Hard daily boards, exact BFS-computed Optimal move par, and unlimited Free Play.',
      },
      yads: {
        title: 'Y.A.D.S. — Free Daily Dragon Solitaire Card Game Online | Yet Another Games',
        description:
          'Play Y.A.D.S. (Yet Another Dragon Solitaire) free online. Open-face tactical solitaire inspired by Shenzhen Solitaire with guaranteed-winnable Easy, Medium, and Hard daily deals and Free Play.',
        ogAlt: 'Y.A.D.S. — Free Daily Dragon Solitaire Card Game on yetanother.games',
        kicker: '03 / Daily Dragon Solitaire',
        heading: 'About Y.A.D.S. (Yet Another Dragon Solitaire)',
        summary:
          'Y.A.D.S. is a free, 100% face-up dragon solitaire card puzzle inspired by Shenzhen Solitaire. Because every card is visible from the first move, there is no luck—only planning. Clear numbered tiles (1–9) across three accessible high-contrast suits, seal matching sets of 4 Dragons into Free Cells, and beat the daily Par across Easy, Medium, and Hard tables.',
        rules: [
          'Stack numbered tiles in descending order using different suit colors (for example, Blue 6 onto Red 7). Valid alternating runs move together.',
          'Use open Free Cells to park one temporary card each, or open an empty column to stage longer runs.',
          'Uncover all 4 Dragons of the same color with an open Free Cell (or one already holding that Dragon) and tap LOCK to seal all 4 permanently.',
          'Double-tap any tile for a quick move, press Z to undo, or press H to preview productive moves.',
        ],
        tips: [
          'Target the Dragon set closest to 4/4 exposed early—locking 4 Dragons clears 4 dead cards off the board in one move.',
          'Keep at least one Free Cell or empty column open; filling all three Free Cells with buried cards is the fastest way to lock yourself out.',
          'Clearing the table with a final path at or under Par—and minimal undos—maximizes your Daily leaderboard score.',
        ],
        faqs: [
          {
            q: 'Is Y.A.D.S. similar to Shenzhen Solitaire?',
            a: 'Yes. Y.A.D.S. (Yet Another Dragon Solitaire) is a free browser card puzzle inspired by Shenzhen Solitaire and FreeCell. Every tile starts face-up, numbered suits stack descending in alternating colors, and uncovering all 4 matching Dragons lets you seal them permanently into a Free Cell.',
          },
          {
            q: 'Is every Y.A.D.S. deal guaranteed winnable?',
            a: 'Yes. Every Easy, Medium, and Hard deal—in both Official Daily and Free Play—is verified solvable by our bounded solver before it is dealt, and comes with a Par move target.',
          },
          {
            q: 'How do Dragon Locks work?',
            a: 'Dragons cannot stack on numbered tiles. Once all 4 Dragons of the same color are uncovered and at least one Free Cell is empty or already holds a matching Dragon, press the glowing LOCK button to seal all 4 into that Free Cell.',
          },
          {
            q: 'Why do the Lotus and low cards move up automatically?',
            a: 'The Lotus flower and any 1–9 card that is safe to collect glide automatically to the top Foundations so you can stay focused on strategy.',
          },
        ],
        jsonLdDesc:
          'A free daily open-face dragon solitaire card game inspired by Shenzhen Solitaire. Stack descending different colors, lock sets of 4 matching Dragons, and clear guaranteed-winnable daily tables.',
      },
      yapp: {
        title: 'Y.A.P.P. — Free Daily Path & Grid Line Puzzle Game Online | Yet Another Games',
        description:
          'Play Y.A.P.P. (Yet Another Path Puzzle) free online. Connect numbered waypoints in order around barrier walls and fill every square on 5×5, 6×6, and 7×7 daily Hamiltonian path grids.',
        ogAlt: 'Y.A.P.P. — Free Daily Continuous Path Puzzle Game on yetanother.games',
        kicker: '04 / Daily Path Puzzle',
        heading: 'About Y.A.P.P. (Yet Another Path Puzzle)',
        summary:
          'Y.A.P.P. is a free daily Hamiltonian path grid puzzle built for desktop and mobile browsers. Starting at circle 1, trace one continuous line horizontally or vertically through every numbered waypoint in order around barrier walls until every single square on the grid is filled.',
        rules: [
          'Press on circle 1 and drag continuously across adjacent squares (up, down, left, right—no diagonals).',
          'Pass through every numbered waypoint in exact ascending order, finishing on the highest number.',
          'Do not cross dark barrier walls or revisit already-traced squares, and make sure zero empty squares remain.',
          'Drag backward along your ribbon—or tap any earlier square—to trim and re-route anytime.',
        ],
        tips: [
          'Spot corners and dead-end pockets bounded by walls first—any square with only two open exits must be passed straight through.',
          'If you reach the final number with empty squares left over, look for a wall detour you skipped on an earlier segment.',
          'Plan the tightest bottleneck before dragging so you can finish in one clean stroke (0 trims) for the top Daily score.',
        ],
        faqs: [
          {
            q: 'Is Y.A.P.P. like LinkedIn Zip or Hamiltonian path puzzles?',
            a: 'Yes. Y.A.P.P. (Yet Another Path Puzzle) is a free daily continuous-path logic puzzle where you connect numbered circles in ascending order (1 → 2 → 3 → …) around barrier walls while filling every single square on the grid.',
          },
          {
            q: 'What grid sizes are available each day?',
            a: 'Every day at midnight Eastern Time unlocks three seeded grids: Easy (5×5 with 6 waypoints), Medium (6×6 with 8 waypoints), and Hard (7×7 with 10 waypoints), plus unlimited Free Play.',
          },
          {
            q: 'Can the path cross itself or move diagonally?',
            a: 'No. Your path moves only horizontally or vertically through adjacent open squares, cannot cross dark barrier walls, and cannot revisit a square unless you drag backward to erase.',
          },
          {
            q: 'How does scoring work in Y.A.P.P.?',
            a: 'Daily scores reward solving cleanly in a single stroke (0 trims/backtracks) and brisk completion time, scaled by difficulty tier. Every Daily completion is verified server-side before posting to the global board.',
          },
        ],
        jsonLdDesc:
          'A free daily continuous path and Hamiltonian grid puzzle in your browser. Trace one unbroken line through numbered waypoints around barrier walls and fill every square on 5×5, 6×6, and 7×7 daily grids.',
      },
    },
  },

  de: {
    locale: 'de',
    nativeName: LOCALE_META.de.nativeName,
    ui: {
      rulesHeading: 'Regeln auf einen Blick',
      tipsHeading: 'Tipps für höhere Tagespunkte',
      faqKicker: 'Häufige Fragen',
      faqHeading: 'Kurze Antworten',
      moreHeading: 'Mehr auf Yet Another Games',
      moreDescs: {
        yapp: 'Tägliches Pfad- & Gitterrätsel',
        yads: 'Garantiert lösbares Drachen-Solitaire',
        yarp: 'Ricochet-Schieberätsel mit exaktem Optimum',
        yass: '1-, 2- & 4-Farben Spider Solitaire',
      },
      madeBy: 'Von Three Ten Labs →',
      loadingYapp: 'Y.A.P.P.-Spielfeld wird geladen…',
    },
    home: {
      title: 'Yet Another Games — Kostenlose tägliche Rätsel & Solitaire online',
      description:
        'Spiele vier kostenlose tägliche Logik- und Kartenspiele im Browser: Pfad-Rätsel (Y.A.P.P.), Drachen-Solitaire (Y.A.D.S.), Ricochet-Rätsel (Y.A.R.P.) und Spider Solitaire (Y.A.S.S.). Auf Deutsch & 5 weiteren Sprachen.',
      ogAlt: 'Yet Another Games — Y.A.P.P., Y.A.D.S., Y.A.R.P. und Y.A.S.S. kostenlose tägliche Browser-Rätsel',
      heroBadge: 'Tägliche Rätsel · Von Three Ten Labs',
      heroIntro:
        'Vier tägliche Logik- und Kartenspiele für die Kaffeepause. Jeden Tag ab Mitternacht (ET) für alle gleich, ein Konto, ohne Download.',
      cards: {
        yapp: {
          code: '04 / Pfad-Rätsel',
          metaNote: 'Täglich 5×5 · 6×6 · 7×7',
          subtitle: 'Yet Another Path Puzzle · Web',
          description:
            'Ziehe eine durchgehende Linie durch alle nummerierten Kreise, umgehe Wände und fülle jedes Feld auf garantiert lösbaren Tagesgittern.',
          playLabel: 'Y.A.P.P. kostenlos spielen',
          footLabel: 'Desktop & Mobil-Web',
        },
        yads: {
          code: '03 / Drachen-Solitaire',
          metaNote: 'Tagesdeals · Freies Spiel',
          subtitle: 'Yet Another Dragon Solitaire · Web',
          description:
            'Taktisches, komplett offenes Drachen-Solitaire. Staple absteigend in verschiedenen Farben, sperre 4 gleiche Drachen und löse garantiert gewinnbare Tische.',
          playLabel: 'Y.A.D.S. kostenlos spielen',
          footLabel: 'Desktop & Mobil-Web',
        },
        yarp: {
          code: '02 / Ricochet-Rätsel',
          metaNote: 'Exaktes Optimum · Täglich',
          subtitle: 'Yet Another Ricochet Puzzle · Web',
          description:
            'Lasse Spielsteine von Wänden abprallen, um den roten Stern in der kürzesten Zugzahl ins Ziel zu bringen. Leicht, Mittel & Schwer + Freies Spiel.',
          playLabel: 'Y.A.R.P. kostenlos spielen',
          footLabel: 'Desktop & Mobil-Web',
        },
        yass: {
          code: '01 / Spider Solitaire',
          rating: '5,0 App Store',
          subtitle: 'Yet Another Spider Solitaire · iOS, Android & Web',
          description:
            'Kostenloses Spider Solitaire mit 1, 2 & 4 Farben, täglich gewinnbarem Deal des Tages und unbegrenztem Zurückziehen — mit gemeinsamem Profil für alle Spiele.',
          playLabel: 'Im Browser spielen',
          footLabel: 'Anleitungen & FAQ →',
        },
      },
      overviewKicker: 'Über Yet Another Games',
      overviewHeading: 'Vier tägliche Logik- & Solitaire-Spiele an einem Ort',
      overviewBody:
        'Yet Another Games ist eine kostenlose Browser-Sammlung von Three Ten Labs. Jeden Tag um Mitternacht (ET) erhalten alle Spieler exakt dieselben, garantiert lösbaren Tagesrätsel in vier Spielen — ohne Download, im Hell- und Dunkelmodus, in sechs Sprachen und mit einem gemeinsamen Konto.',
      tableHeaders: ['Spiel', 'Stil', 'Tagesformat'],
      tableRows: [
        { id: 'yapp', style: 'Durchgehendes Hamilton-Pfadrätsel (wie Zip)', format: '5×5-, 6×6- & 7×7-Gitter' },
        { id: 'yads', style: 'Offenes Drachen-Solitaire (wie Shenzhen Solitaire)', format: 'Leicht, Mittel & Schwer, garantiert lösbar' },
        { id: 'yarp', style: 'Schiebe-Logikrätsel (wie Rasende Roboter)', format: 'Exaktes BFS-Optimum (3–11 Züge)' },
        { id: 'yass', style: 'Klassisches Spider Solitaire', format: '1-, 2- & 4-Farben Deal des Tages' },
      ],
      faqs: [
        {
          q: 'Sind die Spiele auf yetanother.games kostenlos?',
          a: 'Ja. Alle vier Spiele — Y.A.P.P., Y.A.D.S., Y.A.R.P. und Y.A.S.S. — sind direkt im Desktop- und Mobilbrowser ohne Download kostenlos spielbar.',
        },
        {
          q: 'Brauche ich ein Konto zum Spielen?',
          a: 'Für unbegrenztes Freies Spiel ist kein Konto nötig. Die kostenlose Anmeldung mit Apple oder Google schaltet Tagesranglisten, Kalender, gemeinsame Serien und Trophäen frei.',
        },
        {
          q: 'Wann erscheinen neue Tagesrätsel?',
          a: 'Neue Tagesrätsel erscheinen täglich um Mitternacht Eastern Time (America/New_York) gleichzeitig für alle Spieler und sind vorab auf Lösbarkeit geprüft.',
        },
        {
          q: 'Welche Sprachen unterstützt yetanother.games?',
          a: 'Alle vier Spiele unterstützen sechs Sprachen: Deutsch, Englisch, Spanisch, Französisch, Japanisch und Portugiesisch — inklusive Hell- und Dunkelmodus.',
        },
        {
          q: 'Gilt mein Konto für alle vier Spiele?',
          a: 'Ja. Einmal anmelden genügt für Y.A.P.P., Y.A.D.S., Y.A.R.P., Y.A.S.S. und deine Statistik — inklusive Synchronisierung mit der Y.A.S.S.-App auf iOS und Android.',
        },
      ],
    },
    stats: {
      title: 'Statistik — Ranglisten, Kalender & Trophäen | Yet Another Games',
      description:
        'Verfolge deine kombinierte 4-Spiele-Tagesrangliste, deinen Kalender, gemeinsame Serien und Trophäen für Y.A.S.S., Y.A.R.P., Y.A.D.S. und Y.A.P.P.',
      ogAlt: 'Yet Another Games Statistik — Ranglisten, Kalender & Trophäen',
    },
    games: {
      yarp: {
        title: 'Y.A.R.P. — Kostenloses tägliches Ricochet-Rätsel online | Yet Another Games',
        description:
          'Spiele Y.A.R.P. kostenlos im Browser. Lasse Spielsteine wie bei Rasende Roboter an Wänden abprallen und finde das exakte Zug-Optimum.',
        ogAlt: 'Y.A.R.P. — Kostenloses tägliches Ricochet-Rätsel auf yetanother.games',
        kicker: '02 / Tägliches Ricochet-Rätsel',
        heading: 'Über Y.A.R.P. (Yet Another Ricochet Puzzle)',
        summary:
          'Y.A.R.P. ist ein kostenloses Browser-Schieberätsel im Stil von Rasende Roboter. Vier farbige Steine teilen sich ein 8×8-Gitter mit Wänden: Jeder Stein gleitet geradeaus, bis er auf eine Wand oder einen anderen Stein trifft. Jeden Tag gibt es neue Bretter für Leicht, Mittel und Schwer mit exaktem Optimum.',
        rules: [
          'Bringe den roten ★-Stein genau auf dem roten ★-Zielfeld zum Stehen.',
          'Wische einen Stein, tippe ein Ziel an oder nutze Tasten 1–4 + Pfeiltasten/WASD.',
          'Steine stoppen nie auf freier Fläche — nutze blaue, grüne und gelbe Steine als Stopper.',
          'Tagespunkte werden serverseitig geprüft und beim ersten Lösen je Stufe fixiert.',
        ],
        tips: [
          'Denke vom roten ★-Ziel rückwärts: Über welche Bahn gelangt der rote Stein hinein und welcher Stein bremst ihn dort ab?',
          'Ein einzelner Hilfsstein ein Feld hinter dem Ziel spart auf Schwer oft 3–4 Züge.',
          'Das exakte Optimum ohne Rückgängig und mit schneller Zeit bringt die meisten Punkte.',
        ],
        faqs: [
          {
            q: 'Was für ein Rätsel ist Y.A.R.P.?',
            a: 'Y.A.R.P. ist ein kostenloses Logik-Schieberätsel im Stil von Rasende Roboter. Jeder Stein gleitet bis zum nächsten Hindernis, und der rote Stern muss mit möglichst wenigen Zügen ins Ziel.',
          },
          {
            q: 'Wie wird die optimale Zugzahl berechnet?',
            a: 'Jedes Brett wird vorab mathematisch per Breitensuche (BFS) exakt gelöst, sodass das angezeigte Optimum garantiert der kürzeste Weg ist.',
          },
          {
            q: 'Brauche ich ein Konto für Y.A.R.P.?',
            a: 'Nein. Freies Spiel ist unbegrenzt ohne Anmeldung möglich. Mit Apple oder Google schaltest du die täglichen Ranglisten frei.',
          },
          {
            q: 'Kann ich die Lösung eines schweren Tagesbretts ansehen?',
            a: 'Ja. Nach Mitternacht (ET) wird die optimale Lösung von gestern zum Nachspielen freigeschaltet.',
          },
        ],
        jsonLdDesc:
          'Kostenloses tägliches Ricochet-Logikrätsel im Browser mit Leicht-, Mittel- und Schwer-Brettern, exaktem BFS-Optimum und unbegrenztem Freiem Spiel.',
      },
      yads: {
        title: 'Y.A.D.S. — Kostenloses tägliches Drachen-Solitaire online | Yet Another Games',
        description:
          'Spiele Y.A.D.S. (Yet Another Dragon Solitaire) kostenlos online. Taktisches offenes Solitaire im Stil von Shenzhen Solitaire mit garantiert lösbaren Tagesdeals.',
        ogAlt: 'Y.A.D.S. — Kostenloses tägliches Drachen-Solitaire auf yetanother.games',
        kicker: '03 / Tägliches Drachen-Solitaire',
        heading: 'Über Y.A.D.S. (Yet Another Dragon Solitaire)',
        summary:
          'Y.A.D.S. ist ein kostenloses, komplett offenes Drachen-Solitaire im Stil von Shenzhen Solitaire. Da alle Karten von Anfang an sichtbar sind, entscheidet reine Taktik statt Glück. Räume alle Zahlen (1–9) ab, sperre 4 gleiche Drachen und unterbiete das tägliche Par.',
        rules: [
          'Staple Zahlenkarten (1–9) absteigend in verschiedenen Farben. Gültige Reihen lassen sich gemeinsam bewegen.',
          'Nutze freie Felder als Zwischenablage für einzelne Karten oder leere Spalten für längere Folgen.',
          'Decke alle 4 gleichen Drachen bei freiem Feld auf und tippe auf LOCK, um alle 4 dauerhaft zu versiegeln.',
          'Doppeltippe eine Karte für den Schnellzug, drücke Z für Zurück oder H für produktive Tipps.',
        ],
        tips: [
          'Visiere früh die Drachenfarbe an, die bereits am weitesten aufgedeckt ist — ein Lock entfernt 4 Blockaden auf einmal.',
          'Halte mindestens ein freies Feld oder eine leere Spalte offen, um manövrierfähig zu bleiben.',
          'Weniger Züge als Par und möglichst wenige Rücknahmen maximieren deine Tagespunkte.',
        ],
        faqs: [
          {
            q: 'Ähnelt Y.A.D.S. Shenzhen Solitaire?',
            a: 'Ja. Y.A.D.S. ist ein kostenloses Browser-Kartenspiel im Stil von Shenzhen Solitaire und FreeCell mit offenen Karten, absteigenden Farbfolgen und Drachen-Locks.',
          },
          {
            q: 'Ist jedes Y.A.D.S.-Spiel garantiert gewinnbar?',
            a: 'Ja. Jeder Deal auf Leicht, Mittel und Schwer — im Tages- wie im Freien Spiel — wird vorab durch unseren Solver als lösbar bestätigt.',
          },
          {
            q: 'Wie funktionieren Drachen-Locks?',
            a: 'Drachen lassen sich nicht stapeln. Sobald alle 4 derselben Farbe frei liegen und ein freies Feld verfügbar ist, versiegelt ein Klick auf LOCK alle 4 Karten.',
          },
          {
            q: 'Warum räumen sich Lotus und niedrige Karten automatisch ab?',
            a: 'Lotus und sichere Karten von 1 bis 9 fliegen automatisch in die Ablage, damit du dich voll auf die Strategie konzentrieren kannst.',
          },
        ],
        jsonLdDesc:
          'Kostenloses tägliches Drachen-Solitaire im Stil von Shenzhen Solitaire mit garantiert lösbaren Deals für Leicht, Mittel und Schwer.',
      },
      yapp: {
        title: 'Y.A.P.P. — Kostenloses tägliches Pfad- & Linienrätsel online | Yet Another Games',
        description:
          'Spiele Y.A.P.P. (Yet Another Path Puzzle) kostenlos online. Verbinde Zahlen der Reihe nach um Wände herum und fülle jedes Feld auf 5×5-, 6×6- und 7×7-Gittern.',
        ogAlt: 'Y.A.P.P. — Kostenloses tägliches Pfadrätsel auf yetanother.games',
        kicker: '04 / Tägliches Pfad-Rätsel',
        heading: 'Über Y.A.P.P. (Yet Another Path Puzzle)',
        summary:
          'Y.A.P.P. ist ein kostenloses tägliches Hamilton-Pfadrätsel für Desktop und Smartphone. Starte bei Kreis 1 und ziehe eine einzige waagerechte oder senkrechte Linie der Reihe nach durch alle Zahlen, ohne Wände zu kreuzen, bis kein einziges Feld mehr frei ist.',
        rules: [
          'Starte bei Kreis 1 und ziehe durchgehend über benachbarte Felder (oben, unten, links, rechts — nicht diagonal).',
          'Verbinde alle Zahlen in exakter Reihenfolge und ende auf der höchsten Zahl.',
          'Kreuze keine Wände, betrete kein Feld doppelt und lasse kein Feld leer.',
          'Ziehe rückwärts oder tippe ein früheres Feld an, um den Pfad jederzeit anzupassen.',
        ],
        tips: [
          'Achte zuerst auf Ecken und Sackgassen neben Wänden — Felder mit nur zwei Ausgängen müssen zwingend durchlaufen werden.',
          'Erreichst du das Ziel mit freien Feldern, prüfe frühere Abschnitte auf verpasste Umwege entlang einer Wand.',
          'Ein einziger Zug ohne Korrekturen (0 Rückschritte) bringt den Fehlerlos-Bonus.',
        ],
        faqs: [
          {
            q: 'Ist Y.A.P.P. wie LinkedIn Zip oder Hamilton-Pfadrätsel?',
            a: 'Ja. Bei Y.A.P.P. verbindest du nummerierte Kreise in aufsteigender Reihenfolge um Wände herum und füllst dabei jedes einzelne Feld des Gitters.',
          },
          {
            q: 'Welche Gittergrößen gibt es täglich?',
            a: 'Jeden Tag um Mitternacht (ET) erscheinen drei Gitter: Leicht (5×5), Mittel (6×6) und Schwer (7×7) sowie unbegrenztes Freies Spiel.',
          },
          {
            q: 'Darf sich der Pfad kreuzen oder diagonal verlaufen?',
            a: 'Nein. Der Pfad verläuft nur horizontal und vertikal über freie Nachbarfelder und darf keine Wände überqueren.',
          },
          {
            q: 'Wie werden die Punkte in Y.A.P.P. berechnet?',
            a: 'Schnelle Zeiten und fehlerfreie Lösungen ohne Rückschritte (0 Korrekturen) bringen die höchsten Tagespunkte.',
          },
        ],
        jsonLdDesc:
          'Kostenloses tägliches Pfad- und Hamilton-Gitterrätsel im Browser auf 5×5-, 6×6- und 7×7-Spielfeldern.',
      },
    },
  },

  es: {
    locale: 'es',
    nativeName: LOCALE_META.es.nativeName,
    ui: {
      rulesHeading: 'Reglas rápidas',
      tipsHeading: 'Consejos para puntuar más',
      faqKicker: 'Preguntas frecuentes',
      faqHeading: 'Respuestas rápidas',
      moreHeading: 'Más en Yet Another Games',
      moreDescs: {
        yapp: 'Puzle diario de ruta continua',
        yads: 'Solitario dragón siempre resoluble',
        yarp: 'Puzle de rebote con Óptimo exacto',
        yass: 'Solitario Spider de 1, 2 y 4 palos',
      },
      madeBy: 'Creado por Three Ten Labs →',
      loadingYapp: 'Cargando tablero de Y.A.P.P.…',
    },
    home: {
      title: 'Yet Another Games — Puzles Diarios y Solitario Gratis Online',
      description:
        'Juega gratis en tu navegador a cuatro puzles diarios de lógica y cartas: Ruta (Y.A.P.P.), Solitario Dragón (Y.A.D.S.), Rebote (Y.A.R.P.) y Solitario Spider (Y.A.S.S.). En español y 5 idiomas más.',
      ogAlt: 'Yet Another Games — Y.A.P.P., Y.A.D.S., Y.A.R.P. y Y.A.S.S. puzles diarios gratis',
      heroBadge: 'Puzles Diarios · Por Three Ten Labs',
      heroIntro:
        'Cuatro pequeños puzles diarios de lógica y cartas para un descanso de cinco minutos. Misma partida para todos a medianoche (ET), una cuenta y sin descargas.',
      cards: {
        yapp: {
          code: '04 / Puzle de Ruta',
          metaNote: 'Diario 5×5 · 6×6 · 7×7',
          subtitle: 'Yet Another Path Puzzle · Web',
          description:
            'Traza una única línea continua por los números en orden, esquiva muros y rellena todas las casillas en cuadrículas diarias garantizadas.',
          playLabel: 'Jugar Y.A.P.P. gratis',
          footLabel: 'Web de escritorio y móvil',
        },
        yads: {
          code: '03 / Solitario Dragón',
          metaNote: 'Manos diarias · Libre',
          subtitle: 'Yet Another Dragon Solitaire · Web',
          description:
            'Solitario táctico 100 % boca arriba. Apila en orden descendente alternando colores, sella 4 Dragones iguales y despeja mesas siempre ganables.',
          playLabel: 'Jugar Y.A.D.S. gratis',
          footLabel: 'Web de escritorio y móvil',
        },
        yarp: {
          code: '02 / Puzle de Rebote',
          metaNote: 'Óptimo exacto · Diario',
          subtitle: 'Yet Another Ricochet Puzzle · Web',
          description:
            'Desliza fichas contra muros y topes para frenar la estrella roja en la meta en movimientos óptimos. Fácil, Medio, Difícil y Juego libre.',
          playLabel: 'Jugar Y.A.R.P. gratis',
          footLabel: 'Web de escritorio y móvil',
        },
        yass: {
          code: '01 / Solitario Spider',
          rating: '5,0 App Store',
          subtitle: 'Yet Another Spider Solitaire · iOS, Android y Web',
          description:
            'Solitario Spider gratis de 1, 2 y 4 palos, partida diaria ganable y deshacer fluido — compartiendo tu perfil y avatar en todos los juegos.',
          playLabel: 'Jugar en el navegador',
          footLabel: 'Guías y FAQ →',
        },
      },
      overviewKicker: 'Sobre Yet Another Games',
      overviewHeading: 'Cuatro puzles diarios de lógica y solitario en un solo lugar',
      overviewBody:
        'Yet Another Games es una colección gratuita de puzles diarios para navegador creada por Three Ten Labs. Cada día a medianoche (hora del Este), todos los jugadores reciben exactamente los mismos tableros garantizados en cuatro juegos, con modo claro y oscuro, seis idiomas y una sola cuenta.',
      tableHeaders: ['Juego', 'Estilo', 'Formato diario'],
      tableRows: [
        { id: 'yapp', style: 'Puzle de camino hamiltoniano continuo (tipo Zip)', format: 'Cuadrículas 5×5, 6×6 y 7×7' },
        { id: 'yads', style: 'Solitario dragón boca arriba (tipo Shenzhen Solitaire)', format: 'Fácil, Medio y Difícil siempre ganables' },
        { id: 'yarp', style: 'Puzle de fichas deslizantes (tipo Ricochet Robots)', format: 'Óptimo BFS exacto (3–11 movs.)' },
        { id: 'yass', style: 'Solitario Spider clásico', format: 'Partida diaria de 1, 2 y 4 palos' },
      ],
      faqs: [
        {
          q: '¿Son gratis los juegos de yetanother.games?',
          a: 'Sí. Los cuatro juegos —Y.A.P.P., Y.A.D.S., Y.A.R.P. y Y.A.S.S.— son gratis directamente desde cualquier navegador de ordenador o móvil sin descargar nada.',
        },
        {
          q: '¿Necesito cuenta para jugar?',
          a: 'No hace falta cuenta para el Modo Libre ilimitado. Iniciar sesión gratis con Apple o Google desbloquea los tableros diarios, la clasificación combinada, el calendario, rachas y trofeos.',
        },
        {
          q: '¿Cuándo se desbloquean los nuevos puzles diarios?',
          a: 'Cada día a medianoche hora del Este (America/New_York) simultáneamente para todos los jugadores, siempre verificados como resolubles.',
        },
        {
          q: '¿Qué idiomas admite yetanother.games?',
          a: 'Los cuatro juegos están disponibles en seis idiomas: español, inglés, alemán, francés, japonés y portugués, además de modo claro y oscuro.',
        },
        {
          q: '¿Mi cuenta funciona en los cuatro juegos?',
          a: 'Sí. Al iniciar sesión una vez quedas conectado en Y.A.P.P., Y.A.D.S., Y.A.R.P., Y.A.S.S. y Estadísticas, sincronizando tu nombre y avatar con las apps de Y.A.S.S.',
        },
      ],
    },
    stats: {
      title: 'Estadísticas — Clasificación, Calendario y Trofeos | Yet Another Games',
      description:
        'Consulta tu clasificación diaria combinada en los 4 juegos, calendario de progreso, rachas compartidas y trofeos en Y.A.S.S., Y.A.R.P., Y.A.D.S. y Y.A.P.P.',
      ogAlt: 'Yet Another Games Estadísticas — Clasificación, Calendario y Trofeos',
    },
    games: {
      yarp: {
        title: 'Y.A.R.P. — Puzle Diario de Rebote Gratis Online | Yet Another Games',
        description:
          'Juega gratis a Y.A.R.P. en tu navegador. Desliza fichas contra muros y topes al estilo Ricochet Robots para igualar el Óptimo diario.',
        ogAlt: 'Y.A.R.P. — Puzle diario de rebote gratis en yetanother.games',
        kicker: '02 / Puzle Diario de Rebote',
        heading: 'Sobre Y.A.R.P. (Yet Another Ricochet Puzzle)',
        summary:
          'Y.A.R.P. es un puzle lógico gratuito de fichas deslizantes inspirado en Ricochet Robots. Cuatro fichas comparten un tablero de 8×8 con muros: cada ficha se desliza en línea recta hasta chocar. Cada día hay retos Fácil, Medio y Difícil con Óptimo matemático exacto.',
        rules: [
          'Detén la ficha roja ★ exactamente sobre la casilla objetivo roja ★.',
          'Desliza cualquier ficha, toca un punto resaltado o usa teclas 1–4 + flechas/WASD.',
          'Las fichas nunca frenan solas: coloca primero las fichas azul, verde o ámbar como tope.',
          'Las puntuaciones diarias se verifican en el servidor y se fijan al primer acierto por nivel.',
        ],
        tips: [
          'Piensa hacia atrás desde la meta ★: decide desde qué fila o columna entrar y qué ficha servirá de tope.',
          'Aparcar una ficha auxiliar una casilla después de la meta suele ahorrar 3 o 4 movimientos en Difícil.',
          'Igualar el Óptimo sin deshacer y con buen tiempo consigue la máxima puntuación diaria.',
        ],
        faqs: [
          {
            q: '¿Qué tipo de puzle es Y.A.R.P.?',
            a: 'Y.A.R.P. es un puzle lógico gratuito inspirado en Ricochet Robots donde cada ficha desliza hasta chocar con un muro u otra ficha hasta llevar la estrella roja a la meta.',
          },
          {
            q: '¿Cómo se calcula el número Óptimo de movimientos?',
            a: 'Cada tablero se resuelve matemáticamente mediante búsqueda en anchura exacta (BFS), garantizando la ruta más corta posible.',
          },
          {
            q: '¿Necesito cuenta para jugar a Y.A.R.P.?',
            a: 'No. El Modo Libre ofrece tableros ilimitados sin registro. Iniciar sesión desbloquea los tableros diarios y la clasificación global.',
          },
          {
            q: '¿Puedo ver la solución de un tablero diario difícil?',
            a: 'Sí. Al cambiar el día a medianoche (ET) se desbloquea la repetición del Óptimo de ayer.',
          },
        ],
        jsonLdDesc:
          'Puzle lógico diario gratuito de fichas deslizantes en navegador con niveles Fácil, Medio y Difícil, Óptimo BFS exacto y Modo Libre ilimitado.',
      },
      yads: {
        title: 'Y.A.D.S. — Solitario Dragón Diario Gratis Online | Yet Another Games',
        description:
          'Juega gratis online a Y.A.D.S. (Yet Another Dragon Solitaire). Solitario táctico boca arriba inspirado en Shenzhen Solitaire con manos diarias siempre ganables.',
        ogAlt: 'Y.A.D.S. — Solitario Dragón diario gratis en yetanother.games',
        kicker: '03 / Solitario Dragón Diario',
        heading: 'Sobre Y.A.D.S. (Yet Another Dragon Solitaire)',
        summary:
          'Y.A.D.S. es un solitario táctico gratuito 100 % boca arriba inspirado en Shenzhen Solitaire. Al ver todas las fichas desde el principio, todo depende de la estrategia: despeja los palos del 1 al 9, sella juegos de 4 Dragones y mejora el Par diario.',
        rules: [
          'Apila fichas numeradas (1–9) en orden descendente y colores distintos. Las secuencias válidas se mueven juntas.',
          'Usa las celdas libres para aparcar una ficha temporal o abre columnas vacías para maniobrar.',
          'Destapa los 4 Dragones iguales con una celda libre abierta y pulsa LOCK para sellarlos.',
          'Haz doble toque para mover rápido, pulsa Z para deshacer o H para ver pistas útiles.',
        ],
        tips: [
          'Prioriza el grupo de Dragones más cercano a 4/4 visibles: sellarlos libera 4 cartas bloqueadas de golpe.',
          'Mantén siempre al menos una celda libre o columna vacía disponible.',
          'Completar la mesa en o por debajo del Par con pocos retrocesos maximiza tu puntuación.',
        ],
        faqs: [
          {
            q: '¿Y.A.D.S. se parece a Shenzhen Solitaire?',
            a: 'Sí. Y.A.D.S. es un puzle de cartas gratuito para navegador inspirado en Shenzhen Solitaire y FreeCell, con todas las fichas visibles y sellos de Dragón.',
          },
          {
            q: '¿Todas las partidas de Y.A.D.S. tienen solución?',
            a: 'Sí. Cada mano Fácil, Medio y Difícil —tanto Diaria como Libre— se verifica con nuestro solucionador antes de repartirse.',
          },
          {
            q: '¿Cómo funcionan los sellos de Dragón?',
            a: 'Los Dragones no se apilan sobre números. Al destapar los 4 del mismo color con una celda libre disponible, pulsa LOCK para sellarlos permanentemente.',
          },
          {
            q: '¿Por qué suben solos el Loto y las cartas bajas?',
            a: 'El Loto y las cartas seguras del 1 al 9 se recogen automáticamente para mantener el foco en la estrategia.',
          },
        ],
        jsonLdDesc:
          'Solitario dragón táctico diario gratuito inspirado en Shenzhen Solitaire con partidas siempre resolubles.',
      },
      yapp: {
        title: 'Y.A.P.P. — Puzle Diario de Ruta y Línea Continua Gratis | Yet Another Games',
        description:
          'Juega gratis online a Y.A.P.P. (Yet Another Path Puzzle). Conecta números en orden rodeando muros y rellena todas las casillas en cuadrículas diarias 5×5, 6×6 y 7×7.',
        ogAlt: 'Y.A.P.P. — Puzle diario de ruta continua gratis en yetanother.games',
        kicker: '04 / Puzle Diario de Ruta',
        heading: 'Sobre Y.A.P.P. (Yet Another Path Puzzle)',
        summary:
          'Y.A.P.P. es un puzle diario gratuito de camino hamiltoniano para ordenador y móvil. Empezando en el círculo 1, traza una sola línea continua horizontal o vertical pasando por cada número en orden alrededor de muros hasta llenar cada casilla.',
        rules: [
          'Pulsa en el círculo 1 y arrastra de forma continua por casillas adyacentes (sin diagonales).',
          'Pasa por todos los círculos numerados en orden ascendente exacto hasta el número final.',
          'No cruces muros ni repitas casillas, y asegúrate de no dejar ninguna casilla vacía.',
          'Arrastra hacia atrás o toca una casilla anterior para recortar y cambiar de ruta cuando quieras.',
        ],
        tips: [
          'Identifica primero esquinas y pasillos cerrados por muros: cualquier casilla con solo dos salidas obliga el paso.',
          'Si llegas al número final con huecos vacíos, busca un rodeo que saltaste en un tramo anterior.',
          'Planifica los cuellos de botella antes de trazar para lograr 0 ajustes y el bono Impecable.',
        ],
        faqs: [
          {
            q: '¿Y.A.P.P. es parecido a LinkedIn Zip?',
            a: 'Sí. Y.A.P.P. es un puzle diario gratuito donde conectas números en orden alrededor de muros rellenando todas las casillas con un solo trazo.',
          },
          {
            q: '¿Qué tamaños de cuadrícula hay cada día?',
            a: 'Cada día a medianoche (ET) se abren tres tamaños: Fácil (5×5), Medio (6×6) y Difícil (7×7), además de Juego libre ilimitado.',
          },
          {
            q: '¿Puede el camino cruzarse o ir en diagonal?',
            a: 'No. Solo avanza en horizontal o vertical por casillas libres sin cruzar muros ni pisar casillas ya usadas.',
          },
          {
            q: '¿Cómo funciona la puntuación en Y.A.P.P.?',
            a: 'Premia resolver de un solo trazo limpio (0 ajustes) y en buen tiempo, verificado en servidor para la tabla diaria.',
          },
        ],
        jsonLdDesc:
          'Puzle diario gratuito de camino continuo y cuadrícula hamiltoniana en navegador en tableros 5×5, 6×6 y 7×7.',
      },
    },
  },

  fr: {
    locale: 'fr',
    nativeName: LOCALE_META.fr.nativeName,
    ui: {
      rulesHeading: 'Règles en bref',
      tipsHeading: 'Astuces pour scorer plus haut',
      faqKicker: 'Questions fréquentes',
      faqHeading: 'Réponses rapides',
      moreHeading: 'Plus sur Yet Another Games',
      moreDescs: {
        yapp: 'Puzzle quotidien de tracé continu',
        yads: 'Solitaire dragon toujours gagnable',
        yarp: 'Puzzle ricochet à coups optimaux exacts',
        yass: 'Spider Solitaire 1, 2 et 4 couleurs',
      },
      madeBy: 'Par Three Ten Labs →',
      loadingYapp: 'Chargement du plateau Y.A.P.P.…',
    },
    home: {
      title: 'Yet Another Games — Puzzles Quotidiens & Solitaire Gratuits en Ligne',
      description:
        'Jouez gratuitement dans votre navigateur à quatre puzzles quotidiens : Tracé (Y.A.P.P.), Solitaire Dragon (Y.A.D.S.), Ricochet (Y.A.R.P.) et Spider Solitaire (Y.A.S.S.). Disponible en français et 5 autres langues.',
      ogAlt: 'Yet Another Games — Y.A.P.P., Y.A.D.S., Y.A.R.P. et Y.A.S.S. puzzles quotidiens gratuits',
      heroBadge: 'Puzzles Quotidiens · Par Three Ten Labs',
      heroIntro:
        'Quatre petits puzzles quotidiens de logique et de cartes pour une pause de cinq minutes. Même donne à minuit (ET), un compte, sans téléchargement.',
      cards: {
        yapp: {
          code: '04 / Puzzle de Tracé',
          metaNote: 'Quotidien 5×5 · 6×6 · 7×7',
          subtitle: 'Yet Another Path Puzzle · Web',
          description:
            'Tracez une ligne continue à travers chaque numéro dans l’ordre, contournez les murs et remplissez toutes les cases sur des grilles quotidiennes garanties.',
          playLabel: 'Jouer à Y.A.P.P.',
          footLabel: 'Web bureau & mobile',
        },
        yads: {
          code: '03 / Solitaire Dragon',
          metaNote: 'Donnes du jour · Libre',
          subtitle: 'Yet Another Dragon Solitaire · Web',
          description:
            'Solitaire tactique 100 % face visible. Empilez en couleurs alternées, verrouillez 4 Dragons identiques et videz des tables garanties gagnables.',
          playLabel: 'Jouer à Y.A.D.S.',
          footLabel: 'Web bureau & mobile',
        },
        yarp: {
          code: '02 / Puzzle Ricochet',
          metaNote: 'Optimal exact · Quotidien',
          subtitle: 'Yet Another Ricochet Puzzle · Web',
          description:
            'Faites glisser les palets contre murs et butoirs pour arrêter l’étoile rouge sur la cible en nombre minimal de coups. Facile, Moyen, Difficile + Jeu libre.',
          playLabel: 'Jouer à Y.A.R.P.',
          footLabel: 'Web bureau & mobile',
        },
        yass: {
          code: '01 / Spider Solitaire',
          rating: '5,0 App Store',
          subtitle: 'Yet Another Spider Solitaire · iOS, Android & Web',
          description:
            'Spider Solitaire gratuit à 1, 2 et 4 couleurs, donne quotidienne gagnable et annulation fluide — avec votre pseudo et avatar partagés sur tout le site.',
          playLabel: 'Jouer dans le navigateur',
          footLabel: 'Guides & FAQ →',
        },
      },
      overviewKicker: 'À propos de Yet Another Games',
      overviewHeading: 'Quatre puzzles quotidiens de logique et solitaire réunis',
      overviewBody:
        'Yet Another Games est une collection gratuite de puzzles quotidiens pour navigateur créée par Three Ten Labs. Chaque jour à minuit (heure de l’Est), tous les joueurs reçoivent exactement les mêmes plateaux garantis résolubles, en mode clair ou sombre, en six langues et avec un compte unique.',
      tableHeaders: ['Jeu', 'Style', 'Format quotidien'],
      tableRows: [
        { id: 'yapp', style: 'Puzzle de chemin hamiltonien continu (type Zip)', format: 'Grilles 5×5, 6×6 & 7×7' },
        { id: 'yads', style: 'Solitaire dragon face visible (type Shenzhen Solitaire)', format: 'Donnes Facile, Moyen & Difficile gagnables' },
        { id: 'yarp', style: 'Puzzle de palets glissants (type Ricochet Robots)', format: 'Optimal BFS exact (3–11 coups)' },
        { id: 'yass', style: 'Spider Solitaire classique', format: 'Donne du jour 1, 2 & 4 couleurs' },
      ],
      faqs: [
        {
          q: 'Les jeux sur yetanother.games sont-ils gratuits ?',
          a: 'Oui. Les quatre jeux — Y.A.P.P., Y.A.D.S., Y.A.R.P. et Y.A.S.S. — sont gratuits directement dans tout navigateur bureau ou mobile, sans téléchargement.',
        },
        {
          q: 'Faut-il un compte pour jouer ?',
          a: 'Aucun compte n’est requis pour le Jeu libre illimité. La connexion gratuite Apple ou Google débloque les classements quotidiens, le calendrier, les séries et les trophées.',
        },
        {
          q: 'Quand les nouveaux puzzles quotidiens arrivent-ils ?',
          a: 'Tous les jours à minuit heure de l’Est (America/New_York) en même temps pour tous les joueurs, avec solution vérifiée.',
        },
        {
          q: 'Quelles langues sont prises en charge ?',
          a: 'Les quatre jeux sont disponibles en six langues : français, anglais, allemand, espagnol, japonais et portugais, avec mode clair et sombre.',
        },
        {
          q: 'Mon compte est-il partagé entre les quatre jeux ?',
          a: 'Oui. Une seule connexion vous suit sur Y.A.P.P., Y.A.D.S., Y.A.R.P., Y.A.S.S. et Stats, ainsi que sur les apps iOS et Android de Y.A.S.S.',
        },
      ],
    },
    stats: {
      title: 'Stats — Classements, Calendrier & Trophées | Yet Another Games',
      description:
        'Suivez votre classement combiné des 4 jeux, votre calendrier quotidien, vos séries partagées et vos trophées sur Y.A.S.S., Y.A.R.P., Y.A.D.S. et Y.A.P.P.',
      ogAlt: 'Yet Another Games Stats — Classements, Calendrier & Trophées',
    },
    games: {
      yarp: {
        title: 'Y.A.R.P. — Puzzle Ricochet Quotidien Gratuit en Ligne | Yet Another Games',
        description:
          'Jouez gratuitement à Y.A.R.P. dans votre navigateur. Faites rebondir les palets façon Ricochet Robots pour égaler le nombre optimal de coups.',
        ogAlt: 'Y.A.R.P. — Puzzle ricochet quotidien gratuit sur yetanother.games',
        kicker: '02 / Puzzle Ricochet Quotidien',
        heading: 'À propos de Y.A.R.P. (Yet Another Ricochet Puzzle)',
        summary:
          'Y.A.R.P. est un puzzle logique gratuit inspiré de Ricochet Robots. Quatre palets partagent une grille 8×8 munie de murs : chaque palet glisse tout droit jusqu’au prochain obstacle. Chaque jour propose trois niveaux (Facile, Moyen, Difficile) avec un objectif Optimal exact.',
        rules: [
          'Arrêtez le palet étoile rouge ★ exactement sur la cible ★ rouge.',
          'Glissez un palet, touchez un point surligné ou utilisez les touches 1–4 + flèches/WASD.',
          'Un palet ne s’arrête jamais seul : placez d’abord les autres palets comme butoirs.',
          'Les scores quotidiens sont vérifiés côté serveur et verrouillés dès la première réussite.',
        ],
        tips: [
          'Raisonnez à rebours depuis la cible ★ pour repérer le couloir d’arrivée et le butoir nécessaire.',
          'Garer un palet juste derrière la cible économise souvent 3 à 4 coups en Difficile.',
          'Égaler l’Optimal sans annulation et rapidement rapporte le score maximal.',
        ],
        faqs: [
          {
            q: 'Quel type de jeu est Y.A.R.P. ?',
            a: 'Y.A.R.P. est un puzzle logique gratuit inspiré de Ricochet Robots où chaque palet glisse jusqu’à un mur ou un autre palet afin d’amener l’étoile rouge sur la cible.',
          },
          {
            q: 'Comment est calculé le nombre optimal de coups ?',
            a: 'Chaque plateau est résolu mathématiquement par recherche en largeur exacte (BFS) pour garantir le chemin le plus court.',
          },
          {
            q: 'Faut-il un compte pour jouer à Y.A.R.P. ?',
            a: 'Non. Le Jeu libre est illimité sans compte. La connexion Apple ou Google active les défis quotidiens classés.',
          },
          {
            q: 'Puis-je voir la solution d’un plateau quotidien difficile ?',
            a: 'Oui. Dès minuit (ET), la solution optimale de la veille devient rejouable dans l’onglet Quotidien.',
          },
        ],
        jsonLdDesc:
          'Puzzle logique quotidien gratuit de palets glissants dans le navigateur avec Optimal BFS exact et Jeu libre illimité.',
      },
      yads: {
        title: 'Y.A.D.S. — Solitaire Dragon Quotidien Gratuit en Ligne | Yet Another Games',
        description:
          'Jouez gratuitement à Y.A.D.S. (Yet Another Dragon Solitaire). Solitaire tactique face visible inspiré de Shenzhen Solitaire avec donnes garanties gagnables.',
        ogAlt: 'Y.A.D.S. — Solitaire Dragon quotidien gratuit sur yetanother.games',
        kicker: '03 / Solitaire Dragon Quotidien',
        heading: 'À propos de Y.A.D.S. (Yet Another Dragon Solitaire)',
        summary:
          'Y.A.D.S. est un solitaire dragon gratuit 100 % face visible inspiré de Shenzhen Solitaire. Aucune part de hasard : empilez les tuiles 1–9 en couleurs alternées, scellez les séries de 4 Dragons et battez le Par quotidien.',
        rules: [
          'Empilez les tuiles numérotées (1–9) en ordre décroissant et couleurs différentes. Les suites valides bougent ensemble.',
          'Utilisez les cases libres pour stocker une tuile ou libérez une colonne vide pour manœuvrer.',
          'Découvrez les 4 Dragons identiques avec une case libre disponible puis touchez LOCK pour les sceller.',
          'Double-touchez une tuile pour un déplacement rapide, appuyez sur Z pour annuler ou H pour un indice.',
        ],
        tips: [
          'Visez tôt le groupe de Dragons le plus avancé : le verrouiller libère 4 tuiles bloquantes d’un coup.',
          'Gardez toujours au moins une case libre ou une colonne vide ouverte.',
          'Finir au Par ou en dessous avec peu d’annulations maximise votre score quotidien.',
        ],
        faqs: [
          {
            q: 'Y.A.D.S. ressemble-t-il à Shenzhen Solitaire ?',
            a: 'Oui. Y.A.D.S. s’inspire directement de Shenzhen Solitaire et FreeCell, avec toutes les tuiles visibles et le verrouillage des 4 Dragons.',
          },
          {
            q: 'Chaque donne de Y.A.D.S. est-elle gagnable ?',
            a: 'Oui. Toutes les donnes Facile, Moyen et Difficile sont vérifiées résolubles par notre solveur avant d’être distribuées.',
          },
          {
            q: 'Comment fonctionne le verrouillage des Dragons ?',
            a: 'Les Dragons ne s’empilent pas. Une fois les 4 d’une même couleur exposés avec une case libre, touchez LOCK pour les sceller.',
          },
          {
            q: 'Pourquoi le Lotus et les petites cartes montent-ils automatiquement ?',
            a: 'Le Lotus et les cartes sûres de 1 à 9 rejoignent automatiquement les fondations pour fluidifier la partie.',
          },
        ],
        jsonLdDesc:
          'Solitaire dragon tactique quotidien gratuit inspiré de Shenzhen Solitaire avec donnes vérifiées gagnables.',
      },
      yapp: {
        title: 'Y.A.P.P. — Puzzle de Tracé Quotidien Gratuit en Ligne | Yet Another Games',
        description:
          'Jouez gratuitement à Y.A.P.P. (Yet Another Path Puzzle). Reliez les numéros dans l’ordre autour des murs et remplissez chaque case sur des grilles 5×5, 6×6 et 7×7.',
        ogAlt: 'Y.A.P.P. — Puzzle quotidien de tracé continu gratuit sur yetanother.games',
        kicker: '04 / Puzzle de Tracé Quotidien',
        heading: 'À propos de Y.A.P.P. (Yet Another Path Puzzle)',
        summary:
          'Y.A.P.P. est un puzzle quotidien gratuit de chemin hamiltonien pour bureau et mobile. Partez du cercle 1 et tracez une seule ligne continue horizontale ou verticale par chaque numéro dans l’ordre jusqu’à remplir toute la grille.',
        rules: [
          'Appuyez sur le cercle 1 et glissez sur les cases adjacentes (haut, bas, gauche, droite — pas de diagonale).',
          'Passez par chaque numéro dans l’ordre croissant exact et terminez sur le dernier.',
          'Ne traversez aucun mur, ne repassez jamais sur une case déjà tracée et ne laissez aucune case vide.',
          'Glissez en arrière ou touchez une case précédente pour raccourcir votre tracé à tout moment.',
        ],
        tips: [
          'Repérez d’abord les coins et culs-de-sac bordés de murs : une case à deux issues impose le passage.',
          'Si vous atteignez le dernier numéro avec des cases vides, vérifiez un détour manqué plus tôt.',
          'Planifiez les passages étroits avant de tracer pour viser 0 retour et le bonus Sans-faute.',
        ],
        faqs: [
          {
            q: 'Y.A.P.P. est-il proche de LinkedIn Zip ?',
            a: 'Oui. Y.A.P.P. est un puzzle quotidien gratuit où vous reliez des cercles numérotés dans l’ordre en remplissant chaque case d’un seul trait.',
          },
          {
            q: 'Quelles tailles de grille sont proposées chaque jour ?',
            a: 'Chaque jour à minuit (ET) débloque trois grilles : Facile (5×5), Moyen (6×6) et Difficile (7×7), plus le Jeu libre illimité.',
          },
          {
            q: 'La ligne peut-elle se croiser ou aller en diagonale ?',
            a: 'Non. Le tracé avance uniquement horizontalement ou verticalement sans jamais croiser un mur ni se recouper.',
          },
          {
            q: 'Comment fonctionne le score dans Y.A.P.P. ?',
            a: 'Le score récompense un tracé propre sans retour (0 ajustement) et un temps rapide, vérifié côté serveur.',
          },
        ],
        jsonLdDesc:
          'Puzzle quotidien gratuit de chemin continu et grille hamiltonienne sur des plateaux 5×5, 6×6 et 7×7.',
      },
    },
  },

  ja: {
    locale: 'ja',
    nativeName: LOCALE_META.ja.nativeName,
    ui: {
      rulesHeading: '基本ルール',
      tipsHeading: 'ハイスコアのコツ',
      faqKicker: 'よくある質問',
      faqHeading: 'Q&A',
      moreHeading: 'Yet Another Games の他のゲーム',
      moreDescs: {
        yapp: '毎日遊べる一筆書きパスパズル',
        yads: '必ず解けるドラゴンソリティア',
        yarp: '最短手数がわかるリコシェパズル',
        yass: '1・2・4スートのスパイダーソリティア',
      },
      madeBy: 'Three Ten Labs 制作 →',
      loadingYapp: 'Y.A.P.P. 盤面を読み込み中…',
    },
    home: {
      title: 'Yet Another Games — 無料で遊べるデイリーパズル＆ソリティア',
      description:
        'ブラウザで無料プレイできる4つのデイリー論理・カードパズル：一筆パス（Y.A.P.P.）、ドラゴンソリティア（Y.A.D.S.）、リコシェパズル（Y.A.R.P.）、スパイダーソリティア（Y.A.S.S.）。日本語対応・ダークモード対応。',
      ogAlt: 'Yet Another Games — Y.A.P.P.・Y.A.D.S.・Y.A.R.P.・Y.A.S.S. 無料デイリーブラウザパズル',
      heroBadge: 'デイリーパズル · Three Ten Labs',
      heroIntro:
        '休憩時間に遊べる4つのデイリー論理・カードパズル。毎日米国東部0時に全員共通の盤面を更新。ダウンロード不要。',
      cards: {
        yapp: {
          code: '04 / 一筆パスパズル',
          metaNote: '毎日 5×5 · 6×6 · 7×7',
          subtitle: 'Yet Another Path Puzzle · Web',
          description:
            '壁をよけながら番号順に一本の線でつなぎ、すべてのマスを埋めるデイリー一筆書きパズル。全盤面が解答保証付き。',
          playLabel: 'Y.A.P.P. を無料で遊ぶ',
          footLabel: 'PC・スマホブラウザ対応',
        },
        yads: {
          code: '03 / ドラゴンソリティア',
          metaNote: 'デイリー · フリープレイ',
          subtitle: 'Yet Another Dragon Solitaire · Web',
          description:
            'すべての牌が表向きのタクティカル・ドラゴンソリティア。異なる色で降順に重ね、同じドラゴン4枚を封印して盤面をクリア。',
          playLabel: 'Y.A.D.S. を無料で遊ぶ',
          footLabel: 'PC・スマホブラウザ対応',
        },
        yarp: {
          code: '02 / リコシェパズル',
          metaNote: '最短手数表示 · デイリー',
          subtitle: 'Yet Another Ricochet Puzzle · Web',
          description:
            '壁や他の駒をストッパーにして、赤い★の駒を最短手数でゴールに止める論理パズル。初級・中級・上級とフリープレイ。',
          playLabel: 'Y.A.R.P. を無料で遊ぶ',
          footLabel: 'PC・スマホブラウザ対応',
        },
        yass: {
          code: '01 / スパイダーソリティア',
          rating: 'App Store 5.0',
          subtitle: 'Yet Another Spider Solitaire · iOS / Android / Web',
          description:
            '1・2・4スートの無料スパイダーソリティア。毎日解けるデイリーディールと無制限アンドゥ。全ゲーム共通アカウント対応。',
          playLabel: 'ブラウザで遊ぶ',
          footLabel: 'ガイド＆FAQ →',
        },
      },
      overviewKicker: 'Yet Another Games について',
      overviewHeading: '4つのデイリー論理＆ソリティアを1つのアーケードで',
      overviewBody:
        'Yet Another Games は Three Ten Labs による無料のブラウザ向けデイリーパズル集です。毎日米国東部0時に、全員共通の解答保証付きデイリー盤面が更新されます。ライト／ダークモード、6言語対応、共通アカウントでランキングと連続記録を共有できます。',
      tableHeaders: ['ゲーム', 'ジャンル', 'デイリー形式'],
      tableRows: [
        { id: 'yapp', style: '一筆ハミルトンパスパズル（Zip系）', format: '5×5・6×6・7×7 盤面' },
        { id: 'yads', style: '全公開ドラゴンソリティア（Shenzhen Solitaire系）', format: '初級・中級・上級（解答保証）' },
        { id: 'yarp', style: 'スライド論理パズル（ハイパーロボット系）', format: 'BFS厳密最短手数（3〜11手）' },
        { id: 'yass', style: '定番スパイダーソリティア', format: '1・2・4スート デイリーディール' },
      ],
      faqs: [
        {
          q: 'yetanother.games のゲームは無料ですか？',
          a: 'はい。Y.A.P.P.、Y.A.D.S.、Y.A.R.P.、Y.A.S.S. の全4ゲームをPC・スマホのブラウザでダウンロード不要・無料で遊べます。',
        },
        {
          q: 'プレイにアカウントは必要ですか？',
          a: 'フリープレイはアカウント不要で無制限に遊べます。Apple または Google で無料ログインすると、デイリーランキング、カレンダー、連続記録、トロフィーが利用できます。',
        },
        {
          q: '新しいデイリーパズルはいつ更新されますか？',
          a: '毎日米国東部時間0時（America/New_York）に全世界同時に更新されます。すべての盤面はソルバーでクリア可能と検証済みです。',
        },
        {
          q: '対応している言語は？',
          a: '全4ゲームが日本語、英語、ドイツ語、スペイン語、フランス語、ポルトガル語の6言語に対応し、ライト／ダークモードも切り替え可能です。',
        },
        {
          q: '1つのアカウントで4ゲームすべて連携されますか？',
          a: 'はい。一度ログインすると Y.A.P.P.・Y.A.D.S.・Y.A.R.P.・Y.A.S.S. および成績ページで同じ名前・アバターが自動連携されます。',
        },
      ],
    },
    stats: {
      title: '成績 — ランキング・カレンダー・トロフィー | Yet Another Games',
      description:
        'Y.A.S.S.・Y.A.R.P.・Y.A.D.S.・Y.A.P.P. の4ゲーム総合ランキング、クリアカレンダー、連続記録、トロフィーを一覧確認できます。',
      ogAlt: 'Yet Another Games 成績 — ランキング・カレンダー・トロフィー',
    },
    games: {
      yarp: {
        title: 'Y.A.R.P. — 無料デイリー・リコシェパズル | Yet Another Games',
        description:
          'ブラウザで無料プレイできるリコシェ論理パズル Y.A.R.P.。壁と駒を使って赤い星を最短手数でゴールに導こう。',
        ogAlt: 'Y.A.R.P. — 無料デイリー・リコシェパズル',
        kicker: '02 / デイリー・リコシェパズル',
        heading: 'Y.A.R.P.（Yet Another Ricochet Puzzle）について',
        summary:
          'Y.A.R.P. はハイパーロボットに着想を得た無料のブラウザ論理パズルです。8×8の壁付き盤面で4色の駒が壁や他の駒に当たるまで真っすぐ滑ります。毎日初級・中級・上級の共通盤面が登場します。',
        rules: [
          '赤い★の駒を赤い★のゴールマスにぴったり停止させます。',
          '駒をスワイプ、移動先ドットをタップ、またはキー1〜4＋矢印/WASDで操作します。',
          '駒は途中で止まれないため、青・緑・黄の駒を壁代わりに配置します。',
          '公式デイリーのスコアはサーバー検証され、難易度ごとの初回クリアで確定します。',
        ],
        tips: [
          '赤い★のゴールから逆算して、どの方向から入りどの駒で止めるかを考えましょう。',
          'ゴールの1マス先に補助駒を置くと、上級でも3〜4手短縮できることがあります。',
          '最短手数・戻しなし・速いタイムでデイリー最高得点を狙えます。',
        ],
        faqs: [
          {
            q: 'Y.A.R.P. はどんなパズルですか？',
            a: 'ハイパーロボットに着想を得た無料のスライド論理パズルです。壁や他の駒にぶつかるまで滑る性質を使い、最小手数で赤い星をゴールへ導きます。',
          },
          {
            q: '最短手数（Optimal）はどう計算されていますか？',
            a: 'すべての盤面を幅優先探索（BFS）ソルバーで厳密に解析しており、表示される手数が真の最短解です。',
          },
          {
            q: 'ログインなしで遊べますか？',
            a: 'はい。フリープレイは登録不要で無制限に遊べます。ログインするとデイリーランキングに参加できます。',
          },
          {
            q: '難しかったデイリーの正解を見られますか？',
            a: 'はい。米国東部0時の日付更新後、昨日の最短解リプレイが閲覧できます。',
          },
        ],
        jsonLdDesc:
          'BFS厳密最短手数付きの無料デイリー・リコシェスライドパズル。初級・中級・上級とフリープレイ対応。',
      },
      yads: {
        title: 'Y.A.D.S. — 無料デイリー・ドラゴンソリティア | Yet Another Games',
        description:
          'ブラウザで無料プレイできるドラゴンソリティア Y.A.D.S.。Shenzhen Solitaire 風の全公開カードパズルで毎日クリア保証ディールに挑戦。',
        ogAlt: 'Y.A.D.S. — 無料デイリー・ドラゴンソリティア',
        kicker: '03 / デイリー・ドラゴンソリティア',
        heading: 'Y.A.D.S.（Yet Another Dragon Solitaire）について',
        summary:
          'Y.A.D.S. は Shenzhen Solitaire に着想を得た、すべての牌が最初から表向きの無料ソリティアパズルです。運ではなく純粋な戦略で1〜9を回収し、同じドラゴン4枚を封印してパー以内のクリアを目指します。',
        rules: [
          '1〜9の数字牌を異なる色の大きい数字へ降順に重ねます。正しい連番はまとめて移動できます。',
          'フリーセルに一時退避したり、空列を作って長い連番を組み替えましょう。',
          '同じ色のドラゴン4枚がすべて露出し空きセルがあるとき、LOCKボタンで封印できます。',
          'ダブルタップで素早く移動、Zキーで1手戻す、Hキーで有効手のヒントを表示できます。',
        ],
        tips: [
          '4枚中もっとも露出が多いドラゴンを先に封印すると、一気に4枚の障害を消せます。',
          'フリーセルや空列を最低1つは空けておくと手詰まりを防げます。',
          'パー以内の手数と少ないアンドゥで高得点を獲得できます。',
        ],
        faqs: [
          {
            q: 'Y.A.D.S. は Shenzhen Solitaire に似ていますか？',
            a: 'はい。全牌公開のルール、色違い降順スタック、ドラゴン4枚同時ロックを備えた無料のブラウザ版タクティカル・ソリティアです。',
          },
          {
            q: 'すべてのディールは本当にクリア可能ですか？',
            a: 'はい。初級・中級・上級ともデイリー・フリープレイすべてソルバーでクリア可能と検証済みです。',
          },
          {
            q: 'ドラゴンロックの条件は？',
            a: '同じ色のドラゴン4枚がすべて表に出た状態で、空きセル（または同色ドラゴン1枚のセル）があるとLOCKで一括封印できます。',
          },
          {
            q: '蓮や小さい数字が自動で回収されるのはなぜ？',
            a: '他のスートの妨げにならない安全な牌は自動で回収され、戦略に集中できるようになっています。',
          },
        ],
        jsonLdDesc:
          'Shenzhen Solitaire に着想を得た無料デイリー・ドラゴンソリティア。全ディール解答保証付き。',
      },
      yapp: {
        title: 'Y.A.P.P. — 無料デイリー・一筆パスパズル | Yet Another Games',
        description:
          'ブラウザで無料プレイできる一筆書きパスパズル Y.A.P.P.。壁を避けて番号順に線をつなぎ、5×5・6×6・7×7の全マスを埋めよう。',
        ogAlt: 'Y.A.P.P. — 無料デイリー・一筆パスパズル',
        kicker: '04 / デイリー・一筆パスパズル',
        heading: 'Y.A.P.P.（Yet Another Path Puzzle）について',
        summary:
          'Y.A.P.P. はPC・スマホで遊べる無料のデイリー一筆書き（ハミルトンパス）パズルです。1からスタートし、壁を越えずに番号順にすべてのマスを一本の線でつなげます。',
        rules: [
          '1の丸から上下左右の隣接マスを連続でなぞります（斜め移動は不可）。',
          'すべての番号を昇順に通過し、最後の番号でゴールします。',
          '壁を越えたり同じマスを再通過せず、空きマスが0になるように埋めます。',
          '逆になぞるか途中のマスをタップすると、いつでもそこから引き直せます。',
        ],
        tips: [
          '壁に囲まれた角や行き止まりを先に確認しましょう。出口が2つしかないマスは必ず通過します。',
          '空きマスを残して最終番号に着いたら、手前の壁沿いで迂回できる箇所を探しましょう。',
          '修正0回（パーフェクト）かつ短時間でクリアすると最高スコアになります。',
        ],
        faqs: [
          {
            q: 'Y.A.P.P. は LinkedIn Zip のようなパズルですか？',
            a: 'はい。番号付きの丸を順番につなぎながら盤面の全マスを一本の線で埋める無料のデイリーパズルです。',
          },
          {
            q: '毎日どのサイズの盤面が遊べますか？',
            a: '毎日米国東部0時に初級（5×5）、中級（6×6）、上級（7×7）の3盤面が更新され、フリープレイも無制限です。',
          },
          {
            q: '線を交差させたり斜めに進めますか？',
            a: 'いいえ。上下左右の空きマスのみ進み、壁を越えたり自分の線と交差したりはできません。',
          },
          {
            q: 'スコアはどう決まりますか？',
            a: '修正0回の一筆クリアとクリアタイム、難易度に応じて採点され、サーバー検証後にランキングへ登録されます。',
          },
        ],
        jsonLdDesc:
          '5×5・6×6・7×7のデイリー盤面で遊べる無料の一筆書きハミルトンパスパズル。',
      },
    },
  },

  pt: {
    locale: 'pt',
    nativeName: LOCALE_META.pt.nativeName,
    ui: {
      rulesHeading: 'Regras rápidas',
      tipsHeading: 'Dicas para pontuar mais',
      faqKicker: 'Perguntas frequentes',
      faqHeading: 'Respostas rápidas',
      moreHeading: 'Mais em Yet Another Games',
      moreDescs: {
        yapp: 'Puzzle diário de caminho contínuo',
        yads: 'Paciência dragão sempre solucionável',
        yarp: 'Puzzle de ricochete com Ótimo exato',
        yass: 'Paciência Spider de 1, 2 e 4 naipes',
      },
      madeBy: 'Feito por Three Ten Labs →',
      loadingYapp: 'Carregando tabuleiro Y.A.P.P.…',
    },
    home: {
      title: 'Yet Another Games — Puzzles Diários e Paciência Grátis Online',
      description:
        'Jogue grátis no navegador quatro jogos diários de lógica e cartas: Caminho (Y.A.P.P.), Paciência Dragão (Y.A.D.S.), Ricochete (Y.A.R.P.) e Paciência Spider (Y.A.S.S.). Em português e mais 5 idiomas.',
      ogAlt: 'Yet Another Games — Y.A.P.P., Y.A.D.S., Y.A.R.P. e Y.A.S.S. puzzles diários grátis',
      heroBadge: 'Puzzles Diários · Por Three Ten Labs',
      heroIntro:
        'Quatro pequenos jogos diários de lógica e cartas para uma pausa de cinco minutos. Mesmo tabuleiro para todos à meia-noite (ET), uma conta e sem downloads.',
      cards: {
        yapp: {
          code: '04 / Puzzle de Caminho',
          metaNote: 'Diário 5×5 · 6×6 · 7×7',
          subtitle: 'Yet Another Path Puzzle · Web',
          description:
            'Trace uma linha contínua passando pelos números em ordem, desvie das paredes e preencha todas as casas em grades diárias garantidas.',
          playLabel: 'Jogar Y.A.P.P. grátis',
          footLabel: 'Web desktop e mobile',
        },
        yads: {
          code: '03 / Paciência Dragão',
          metaNote: 'Partidas diárias · Livre',
          subtitle: 'Yet Another Dragon Solitaire · Web',
          description:
            'Paciência tática 100% aberta. Empilhe em ordem decrescente alternando cores, sele 4 Dragões iguais e limpe mesas sempre vencíveis.',
          playLabel: 'Jogar Y.A.D.S. grátis',
          footLabel: 'Web desktop e mobile',
        },
        yarp: {
          code: '02 / Puzzle de Ricochete',
          metaNote: 'Ótimo exato · Diário',
          subtitle: 'Yet Another Ricochet Puzzle · Web',
          description:
            'Deslize peças contra paredes e apoios para parar a estrela vermelha no alvo em jogadas ótimas. Fácil, Médio, Difícil e Jogo livre.',
          playLabel: 'Jogar Y.A.R.P. grátis',
          footLabel: 'Web desktop e mobile',
        },
        yass: {
          code: '01 / Paciência Spider',
          rating: '5,0 App Store',
          subtitle: 'Yet Another Spider Solitaire · iOS, Android e Web',
          description:
            'Paciência Spider grátis de 1, 2 e 4 naipes, partida diária vencível e desfazer fluido — compartilhando seu perfil e avatar em todos os jogos.',
          playLabel: 'Jogar no navegador',
          footLabel: 'Guias e FAQ →',
        },
      },
      overviewKicker: 'Sobre o Yet Another Games',
      overviewHeading: 'Quatro jogos diários de lógica e paciência em um só lugar',
      overviewBody:
        'Yet Another Games é uma coleção gratuita de puzzles diários no navegador criada pela Three Ten Labs. Todos os dias à meia-noite (horário do Leste), todos recebem os mesmos tabuleiros verificados em quatro jogos — sem downloads, com modo claro e escuro, seis idiomas e uma única conta.',
      tableHeaders: ['Jogo', 'Estilo', 'Formato diário'],
      tableRows: [
        { id: 'yapp', style: 'Puzzle de caminho hamiltoniano contínuo (tipo Zip)', format: 'Grades 5×5, 6×6 e 7×7' },
        { id: 'yads', style: 'Paciência dragão aberta (tipo Shenzhen Solitaire)', format: 'Fácil, Médio e Difícil vencíveis' },
        { id: 'yarp', style: 'Puzzle de peças deslizantes (tipo Ricochet Robots)', format: 'Ótimo BFS exato (3–11 jogadas)' },
        { id: 'yass', style: 'Paciência Spider clássica', format: 'Partida diária de 1, 2 e 4 naipes' },
      ],
      faqs: [
        {
          q: 'Os jogos no yetanother.games são gratuitos?',
          a: 'Sim. Todos os quatro jogos — Y.A.P.P., Y.A.D.S., Y.A.R.P. e Y.A.S.S. — são gratuitos diretamente no navegador desktop ou celular, sem baixar nada.',
        },
        {
          q: 'Preciso de conta para jogar?',
          a: 'Não é preciso conta para o Jogo livre ilimitado. Entrar grátis com Apple ou Google libera os rankings diários, classificação combinada, calendário, sequências e troféus.',
        },
        {
          q: 'Quando saem novos puzzles diários?',
          a: 'Todos os dias à meia-noite no horário do Leste (America/New_York) simultaneamente para todos os jogadores, sempre com solução verificada.',
        },
        {
          q: 'Quais idiomas o yetanother.games suporta?',
          a: 'Todos os quatro jogos suportam seis idiomas: português, inglês, alemão, espanhol, francês e japonês, além de modo claro e escuro.',
        },
        {
          q: 'Minha conta funciona nos quatro jogos?',
          a: 'Sim. Entrando uma vez você fica conectado em Y.A.P.P., Y.A.D.S., Y.A.R.P., Y.A.S.S. e Estatísticas, sincronizando nome e avatar com os apps de Y.A.S.S.',
        },
      ],
    },
    stats: {
      title: 'Estatísticas — Ranking, Calendário e Troféus | Yet Another Games',
      description:
        'Acompanhe seu ranking diário combinado nos 4 jogos, calendário de conclusão, sequências compartilhadas e troféus em Y.A.S.S., Y.A.R.P., Y.A.D.S. e Y.A.P.P.',
      ogAlt: 'Yet Another Games Estatísticas — Ranking, Calendário e Troféus',
    },
    games: {
      yarp: {
        title: 'Y.A.R.P. — Puzzle Diário de Ricochete Grátis Online | Yet Another Games',
        description:
          'Jogue Y.A.R.P. grátis no navegador. Deslize peças contra paredes e apoios como em Ricochet Robots para atingir o número Ótimo diário.',
        ogAlt: 'Y.A.R.P. — Puzzle diário de ricochete grátis em yetanother.games',
        kicker: '02 / Puzzle Diário de Ricochete',
        heading: 'Sobre o Y.A.R.P. (Yet Another Ricochet Puzzle)',
        summary:
          'Y.A.R.P. é um puzzle lógico gratuito de peças deslizantes inspirado em Ricochet Robots. Quatro peças compartilham uma grade 8×8 com paredes: cada peça desliza em linha reta até bater. Todo dia traz tabuleiros Fácil, Médio e Difícil com Ótimo exato.',
        rules: [
          'Pare a peça estrela vermelha ★ exatamente na casa alvo vermelha ★.',
          'Arraste qualquer peça, toque em um destino destacado ou use teclas 1–4 + setas/WASD.',
          'As peças nunca param no meio: posicione as peças azul, verde ou âmbar como batentes.',
          'Pontuações diárias são verificadas no servidor e travadas na primeira vitória por nível.',
        ],
        tips: [
          'Trabalhe de trás para frente a partir do alvo ★ para descobrir qual peça precisa servir de batente.',
          'Estacionar uma peça auxiliar logo após o alvo costuma economizar 3 a 4 jogadas no Difícil.',
          'Igualar o Ótimo sem desfazer e com tempo rápido garante a maior pontuação.',
        ],
        faqs: [
          {
            q: 'Que tipo de puzzle é o Y.A.R.P.?',
            a: 'Y.A.R.P. é um puzzle lógico gratuito inspirado em Ricochet Robots onde cada peça desliza até bater em uma parede ou outra peça até levar a estrela vermelha ao alvo.',
          },
          {
            q: 'Como é calculado o número Ótimo de jogadas?',
            a: 'Cada tabuleiro é resolvido matematicamente por busca em largura exata (BFS), garantindo a menor rota possível.',
          },
          {
            q: 'Preciso de conta para jogar Y.A.R.P.?',
            a: 'Não. O Jogo livre é ilimitado sem cadastro. Entrar com Apple ou Google libera os desafios diários e o ranking global.',
          },
          {
            q: 'Posso ver a solução de um tabuleiro diário difícil?',
            a: 'Sim. Após a virada à meia-noite (ET), o replay do Ótimo de ontem é desbloqueado na aba Diário.',
          },
        ],
        jsonLdDesc:
          'Puzzle lógico diário gratuito de peças deslizantes no navegador com Ótimo BFS exato e Jogo livre ilimitado.',
      },
      yads: {
        title: 'Y.A.D.S. — Paciência Dragão Diária Grátis Online | Yet Another Games',
        description:
          'Jogue Y.A.D.S. (Yet Another Dragon Solitaire) grátis online. Paciência tática aberta inspirada em Shenzhen Solitaire com partidas diárias sempre vencíveis.',
        ogAlt: 'Y.A.D.S. — Paciência Dragão diária grátis em yetanother.games',
        kicker: '03 / Paciência Dragão Diária',
        heading: 'Sobre o Y.A.D.S. (Yet Another Dragon Solitaire)',
        summary:
          'Y.A.D.S. é uma paciência tática gratuita 100% aberta inspirada em Shenzhen Solitaire. Com todas as peças visíveis desde o início, vale pura estratégia: limpe os naipes de 1 a 9, sele conjuntos de 4 Dragões e vença o Par diário.',
        rules: [
          'Empilhe peças numeradas (1–9) em ordem decrescente com cores diferentes. Sequências válidas movem juntas.',
          'Use células livres para estacionar uma peça temporária ou abra colunas vazias para manobrar.',
          'Revele os 4 Dragões iguais com uma célula livre aberta e toque em LOCK para selá-los.',
          'Dê toque duplo para movimento rápido, pressione Z para desfazer ou H para ver dicas produtivas.',
        ],
        tips: [
          'Priorize o grupo de Dragões mais perto de 4/4 visíveis: selá-los remove 4 cartas presas de uma vez.',
          'Mantenha sempre ao menos uma célula livre ou coluna vazia disponível.',
          'Fechar a mesa no Par ou abaixo, com poucos desfeitos, maximiza seus pontos diários.',
        ],
        faqs: [
          {
            q: 'O Y.A.D.S. é parecido com Shenzhen Solitaire?',
            a: 'Sim. Y.A.D.S. é um jogo de cartas gratuito no navegador inspirado em Shenzhen Solitaire e FreeCell, com todas as peças abertas e travas de Dragão.',
          },
          {
            q: 'Toda partida do Y.A.D.S. tem solução?',
            a: 'Sim. Todas as partidas Fácil, Médio e Difícil — Diárias e Livres — são verificadas pelo nosso solucionador antes de começar.',
          },
          {
            q: 'Como funcionam as travas de Dragão?',
            a: 'Dragões não empilham sobre números. Quando os 4 da mesma cor estão descobertos com uma célula livre, toque em LOCK para selá-los.',
          },
          {
            q: 'Por que o Lótus e as cartas baixas sobem sozinhos?',
            a: 'O Lótus e cartas seguras de 1 a 9 sobem automaticamente às bases para manter o foco na estratégia.',
          },
        ],
        jsonLdDesc:
          'Paciência dragão tática diária gratuita inspirada em Shenzhen Solitaire com mesas garantidamente vencíveis.',
      },
      yapp: {
        title: 'Y.A.P.P. — Puzzle Diário de Caminho Contínuo Grátis | Yet Another Games',
        description:
          'Jogue Y.A.P.P. (Yet Another Path Puzzle) grátis online. Conecte números em ordem desviando de paredes e preencha todas as casas em grades 5×5, 6×6 e 7×7.',
        ogAlt: 'Y.A.P.P. — Puzzle diário de caminho contínuo grátis em yetanother.games',
        kicker: '04 / Puzzle Diário de Caminho',
        heading: 'Sobre o Y.A.P.P. (Yet Another Path Puzzle)',
        summary:
          'Y.A.P.P. é um puzzle diário gratuito de caminho hamiltoniano para computador e celular. Começando no círculo 1, trace uma única linha horizontal ou vertical passando por cada número em ordem até preencher todas as casas da grade.',
        rules: [
          'Pressione no círculo 1 e arraste continuamente por casas adjacentes (sem diagonais).',
          'Passe por todos os números em ordem crescente exata, terminando no maior número.',
          'Não cruze paredes nem repita casas, e garanta que nenhuma casa fique vazia.',
          'Arraste para trás ou toque em uma casa anterior para recortar e refazer o caminho quando quiser.',
        ],
        tips: [
          'Observe primeiro cantos e becos cercados por paredes: qualquer casa com apenas duas saídas define passagem obrigatória.',
          'Se chegar ao último número com casas sobrando, procure um desvio junto às paredes em um trecho anterior.',
          'Planeje gargalos antes de arrastar para fechar em um traço único (0 ajustes) e ganhar o bônus Impecável.',
        ],
        faqs: [
          {
            q: 'O Y.A.P.P. é parecido com LinkedIn Zip?',
            a: 'Sim. Y.A.P.P. é um puzzle diário gratuito onde você conecta círculos numerados em ordem desviando de paredes e preenchendo todas as casas.',
          },
          {
            q: 'Quais tamanhos de grade existem por dia?',
            a: 'Todo dia à meia-noite (ET) libera três grades: Fácil (5×5), Médio (6×6) e Difícil (7×7), além de Jogo livre ilimitado.',
          },
          {
            q: 'O caminho pode se cruzar ou ir na diagonal?',
            a: 'Não. O traço avança apenas na horizontal ou vertical por casas abertas sem cruzar paredes nem repetir casas.',
          },
          {
            q: 'Como funciona a pontuação no Y.A.P.P.?',
            a: 'Recompensa concluir em um único traço limpo (0 ajustes) e com bom tempo, verificado no servidor para o ranking diário.',
          },
        ],
        jsonLdDesc:
          'Puzzle diário gratuito de caminho contínuo e grade hamiltoniana em tabuleiros 5×5, 6×6 e 7×7.',
      },
    },
  },
};

export interface LocaleScoringGuide {
  heading: string;
  yarp: string[];
  yads: string[];
  yapp: string[];
}

export const SCORING_GUIDE: Record<SupportedLocale, LocaleScoringGuide> = {
  en: {
    heading: 'How scoring works',
    yarp: [
      'Difficulty base: higher points for Easy, Medium, and Hard boards.',
      'Optimal bonus: matching the exact shortest move count earns the largest bonus; extra moves reduce it.',
      'Clean & speed bonuses: fewer undos/resets and a faster solve time add extra points.',
    ],
    yads: [
      'Difficulty base: higher points for Easy, Medium, and Hard tables.',
      'Par efficiency: finishing at or under Par earns the biggest bonus (with extra points for beating Par).',
      'What counts as a move: only manual card moves, Dragon Locks, and Undos count. Auto-collected Lotus and 1–9 tiles are always free.',
      'Clean & speed bonuses: fewer undos/restarts and a faster clock add extra points.',
    ],
    yapp: [
      'Difficulty base: higher points for 5×5 Easy, 6×6 Medium, and 7×7 Hard grids.',
      'Flawless bonus: completing the entire grid in one continuous stroke with 0 trims/backtracks earns the top bonus.',
      'Speed bonus: faster completion times add extra points.',
    ],
  },
  de: {
    heading: 'Wie Punkte berechnet werden',
    yarp: [
      'Schwierigkeitsbasis: höhere Grundpunkte für Einfach, Mittel und Schwer.',
      'Optimal-Bonus: das exakte Zug-Optimum bringt den größten Bonus; zusätzliche Züge verringern ihn.',
      'Sauberkeit & Tempo: weniger Undos/Neustarts und schnellere Zeiten geben Extrapunkte.',
    ],
    yads: [
      'Schwierigkeitsbasis: höhere Grundpunkte für Einfach, Mittel und Schwer.',
      'Par-Effizienz: ein Abschluss auf oder unter Par bringt den größten Bonus.',
      'Was als Zug zählt: nur manuelle Züge, Drachen-Locks und Undos. Automatisch abgeräumte Lotus- und 1–9-Karten sind immer gratis.',
      'Sauberkeit & Tempo: weniger Undos/Neustarts und eine schnellere Zeit geben Extrapunkte.',
    ],
    yapp: [
      'Schwierigkeitsbasis: höhere Grundpunkte für 5×5 Einfach, 6×6 Mittel und 7×7 Schwer.',
      'Fehlerlos-Bonus: ein einziger durchgehender Zug ohne Zurückziehen (0 Korrekturen) bringt den Höchstbonus.',
      'Zeitbonus: schnellere Lösungen bringen zusätzliche Punkte.',
    ],
  },
  es: {
    heading: 'Cómo funciona la puntuación',
    yarp: [
      'Base por dificultad: más puntos en Fácil, Medio y Difícil.',
      'Bono Óptimo: igualar el número mínimo exacto de movimientos da la mayor bonificación; cada movimiento extra la reduce.',
      'Limpieza y velocidad: menos deshacer/reinicios y un tiempo más rápido suman puntos extra.',
    ],
    yads: [
      'Base por dificultad: más puntos en Fácil, Medio y Difícil.',
      'Eficiencia respecto al Par: despejar la mesa en el Par o menos da la mayor bonificación.',
      'Qué cuenta como movimiento: solo movimientos manuales, sellos de Dragón y deshacer. El Loto y las fichas 1–9 recogidas automáticamente nunca suman movimientos.',
      'Limpieza y velocidad: menos deshacer/reinicios y un cronómetro rápido suman puntos extra.',
    ],
    yapp: [
      'Base por dificultad: más puntos en tableros 5×5 Fácil, 6×6 Medio y 7×7 Difícil.',
      'Bono Impecable: completar toda la cuadrícula de un solo trazo con 0 recortes otorga la máxima bonificación.',
      'Bono de velocidad: completar el tablero más rápido añade puntos extra.',
    ],
  },
  fr: {
    heading: 'Comment fonctionne le score',
    yarp: [
      'Base par difficulté : plus de points en Facile, Moyen et Difficile.',
      'Bonus Optimal : égaler le nombre minimal exact de coups rapporte le plus gros bonus ; chaque coup supplémentaire le réduit.',
      'Propreté et vitesse : moins d’annulations/réinitialisations et un chrono rapide ajoutent des points.',
    ],
    yads: [
      'Base par difficulté : plus de points en Facile, Moyen et Difficile.',
      'Efficacité sous le Par : terminer au Par ou en dessous rapporte le plus gros bonus.',
      'Ce qui compte comme un coup : seuls les déplacements manuels, verrous de Dragons et annulations comptent. Les tuiles Lotus et 1–9 montées automatiquement sont toujours gratuites.',
      'Propreté et vitesse : moins d’annulations/redémarrages et un chrono rapide ajoutent des points.',
    ],
    yapp: [
      'Base par difficulté : plus de points sur les grilles 5×5 Facile, 6×6 Moyen et 7×7 Difficile.',
      'Bonus Sans-faute : remplir toute la grille en un seul tracé continu avec 0 retour rapporte le bonus maximal.',
      'Bonus de vitesse : un temps plus rapide ajoute des points supplémentaires.',
    ],
  },
  ja: {
    heading: 'スコアの計算方法',
    yarp: [
      '難易度ベース：かんたん・ふつう・むずかしいの順に基本点が上がります。',
      '最短手ボーナス：厳密な最短手数でクリアすると最大ボーナスを獲得。超過手数に応じて減算されます。',
      'クリーン＆スピード：やり直し・リセットが少ないほど、またクリアタイムが速いほど加点されます。',
    ],
    yads: [
      '難易度ベース：かんたん・ふつう・むずかしいの順に基本点が上がります。',
      'パー効率ボーナス：パー以内の手数でクリアすると最大ボーナス（パー未満でさらに加点）。',
      '手数に数えられる操作：手動の移動・ドラゴンロック・戻すのみカウント。蓮や1〜9の自動回収は常に無料（0手）です。',
      'クリーン＆スピード：戻す・やり直しが少なく、タイムが速いほど高得点になります。',
    ],
    yapp: [
      '難易度ベース：5×5（かんたん）・6×6（ふつう）・7×7（むずかしい）の順に基本点が上がります。',
      'パーフェクトボーナス：一度も引き返さず一筆書き（修正0回）でクリアすると最大ボーナスを獲得。',
      'スピードボーナス：クリアタイムが速いほど追加ポイントが付きます。',
    ],
  },
  pt: {
    heading: 'Como funciona a pontuação',
    yarp: [
      'Base por dificuldade: mais pontos em Fácil, Médio e Difícil.',
      'Bônus Ótimo: igualar o número mínimo exato de jogadas garante o maior bônus; jogadas extras reduzem o valor.',
      'Limpeza e velocidade: menos desfazer/reinícios e um tempo mais rápido somam pontos extras.',
    ],
    yads: [
      'Base por dificuldade: mais pontos em Fácil, Médio e Difícil.',
      'Eficiência no Par: concluir no Par ou abaixo rende o maior bônus.',
      'O que conta como jogada: apenas movimentos manuais, travas de Dragão e desfazer. O Lótus e as peças 1–9 recolhidas automaticamente são sempre gratuitas.',
      'Limpeza e velocidade: menos desfazer/reinícios e um tempo mais rápido somam pontos extras.',
    ],
    yapp: [
      'Base por dificuldade: mais pontos nas grades 5×5 Fácil, 6×6 Médio e 7×7 Difícil.',
      'Bônus Impecável: completar toda a grade em um único traço contínuo com 0 ajustes garante o maior bônus.',
      'Bônus de velocidade: concluir mais rápido rende pontos extras.',
    ],
  },
};
