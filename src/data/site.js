export const contact = {
  email: 'info@hazelgames.nl',
  phone: '0642866430',
  phoneLabel: '06 4286 6430',
  instagram: 'https://instagram.com/ardilla.woods/',
  instagramHandle: '@ardilla.woods',
  facebook: 'https://facebook.com/profile.php?id=61557836160105',
  // Maak een gratis formulier op https://formspree.io en plak hier jouw ID
  formAction: 'https://formspree.io/f/xrpkgoqr',
};

const img = '/img/ardillawoods/';

export const activiteiten = [
  {
    slug: 'moordspel',
    naam: 'Moordspel',
    tekst:
      'In deze activiteit gaan jullie een uurtje lopen door de stad om een moord op te lossen. We werken in teams en elk team krijgt een portofoon en een moorddossier met puzzels en een plattegrond. Onderweg zullen jullie moeten multitasken om drie vragen te beantwoorden: waar is de moord gepleegd? Met welk wapen is de moord gepleegd? Wie heeft de moord gepleegd? Het team dat de meeste vragen goed weet te beantwoorden, wint het spel!',
    duur: '1,5 uur',
    prijs: '€24,50 pp',
    ruimte: 'Stad/dorp',
    foto: img + 'moordspel.png',
    sterren: img + 'moordspel-score.png',
  },
  {
    slug: 'kolonisten',
    naam: 'Kolonisten',
    tekst:
      'Kolonisten is gebaseerd op het bordspel Catan. De activiteit bestaat uit verschillende teamspelletjes in het thema van Catan. Bij elk spel kunnen er punten verdiend worden en het team met de meeste punten wint! We eindigen met een sportief eindspel waarin alle elementen samenkomen - het échte Kolonisten.',
    duur: '1,5 uur',
    prijs: '€24,50 pp',
    ruimte: '>400m2',
    foto: img + 'kolonisten-teamuitjes.png',
    sterren: img + 'kolonisten-sterren.png',
  },
  {
    slug: 'token-to-travel',
    naam: 'Token to Travel',
    tekst:
      'Token to Travel is gebaseerd op het bordspel Ticket to Ride. De activiteit wordt in teams gespeeld en is opgebouwd uit een paar minigames en een hoofdspel. De minigames passen in het wereldreisthema en maken de activiteit lekker afwisselend. Het hoofdspel is een sportief spel, waarbij de teams een route door Europa gaan maken met touwen. Om de juiste touwtjes te verdienen, moeten er wel eerst tickets gestolen worden...',
    duur: '1,5 uur',
    prijs: '€24,50 pp',
    ruimte: '>400m2',
    foto: img + 'ticket-to-ride.png',
    sterren: img + 'ticket-to-ride-sterren.png',
    noot: 'We kunnen altijd switchen naar binnenactiviteit Pubgames',
  },
  {
    slug: 'herres-op-de-hei',
    naam: 'Herres op de Hei',
    tekst:
      'Herres op de Hei is een gezellige en chaotische activiteit in boerderijthema. De activiteit is opgebouwd uit lachwekkende en originele teamspellen, zoals Schapen vangen, Kippen voeren en Puzzels Overall. Herres op de Hei is een toegankelijke activiteit waar iedereen makkelijk aan mee kan doen.',
    duur: '1,5 uur',
    prijs: '€24,50 pp',
    ruimte: '>200m2',
    foto: img + 'herres-op-de-hei.png',
    sterren: img + 'herres-op-de-hei-score.png',
    noot: 'Geschikt voor niet te serieuze groepen!',
  },
  {
    naam: 'Pubgames',
    label: 'Slecht weer?',
    tekst:
      'Pubgames is een indoor activiteit die het beste van alle andere activiteiten combineert. We spelen in teams uiteenlopende minigames, gewoon bij iemand thuis, op kantoor of op het terras. Puzzels, communicatie, creativiteit, bouwkundig vermogen, alles komt aan bod. Bij elke minigame kunnen er punten verdiend worden. Het team dat uiteindelijk de meeste punten scoort, wint!',
    duur: '1,5 uur',
    prijs: '€24,50 pp',
    ruimte: '0 m2',
    foto: img + 'pubgames.png',
    sterren: img + 'pubgames-sterren.png',
  },
];

export const roadtrip = {
  naam: 'Roadtrip Speurtocht',
  tekst:
    'De Roadtrip Speurtocht is een soort escape room in de auto. Alle auto\'s krijgen een pakketje mee met verschillende puzzels. De puzzels leiden je langs de juiste route. Het team dat de juiste route het snelste aflegt, met behulp van zo min mogelijk hulpenveloppen, wint. Je kunt zelf aangeven waar je wilt starten, waar je wilt eindigen en hoe lang je onderweg wilt zijn.',
  duur: '?',
  prijs: '€16,00 pp',
  ruimte: '?',
  foto: '/img/ardillawoods/roadtrip-speurtocht.png',
  sterren: '/img/ardillawoods/pubgames-sterren.png',
};

export const byNaam = (n) => (n === 'Roadtrip Speurtocht' ? roadtrip : activiteiten.find((a) => a.naam === n));

export const spellen = [
  { id: 'pubgames', naam: 'Pubgames', min: 10, max: 30, duur: '2 uur', prijs: '€24,50 p.p.', foto: '/img/spellen/pubgames.jpg',
    tekst: 'De setting van een Pubgquiz met de gezelligheid van een spelletje. In teams strijden jullie om de punten in verrassende en interactieve spellen.', score: [1, 2, 3], href: '/hazel-games/activiteiten/#pubgames' },
  { id: 'kolonisten', naam: 'Kolonisten', min: 10, max: 25, duur: '1,5 uur', prijs: '€24,50 p.p.', foto: '/img/spellen/kolonisten.jpg',
    tekst: 'Welkom in de wereld van Catan. Op een grasveld in de buurt spelen we diverse originele spellen in thema. Kennis van het bordspel is niet nodig.', score: [3, 3, 5], href: '/docs/brochure-kolonisten.pdf' },
  { id: 'herres-op-de-hei', naam: 'Herres op de Hei', min: 10, max: 30, duur: '1,5 uur', prijs: '€24,50 p.p.', foto: '/img/spellen/herres-op-de-hei.jpg',
    tekst: 'Een unieke boerderij ervaring met een flinke dosis humor. In teams gaan we schapen vangen, kippen voeren, schuren bouwen en nog veel meer!', score: [2, 1, 4], href: '/hazel-games/activiteiten/herres-op-de-hei/' },
  { rain: true },
  { id: 'moordspel', naam: 'Moordspel', min: 10, max: 50, duur: '1,5 uur', prijs: '€24,50 p.p.', foto: '/img/spellen/moordspel.jpg',
    tekst: 'Er is een moord gepleegd! Elk team krijgt een plattegrond, puzzels en een portofoon. Welk team lost de moord het beste op? Speelbaar in een stad of dorp naar keuze.', score: [2, 3, 4], href: '/hazel-games/activiteiten/moordspel/' },
  { id: 'token-to-travel', naam: 'Token to Travel', min: 10, max: 25, duur: '1,5 uur', prijs: '€24,50 p.p.', foto: '/img/spellen/token-to-travel.jpg',
    tekst: 'Een wereldreis vol teamspellen geïnspireerd op het bordspel Ticket to Ride. Te spelen op een grasveld in de buurt. Kennis van het bordspel is niet nodig.', score: [4, 4, 5], href: '/docs/brochure-token-to-travel.pdf' },
  { id: 'funbox-battle', naam: 'FunBox Battle', min: 30, max: 100, duur: '1,5 uur', prijs: '€21,50 p.p.', foto: '/img/spellen/funbox-battle.jpg',
    tekst: 'Elk team heeft een eigen tafel en een eigen FunBox. De FunBox zit vol met spelspinsels: creatieve puzzels, spelletjes en opdrachten. Welk team scoort de meeste punten?', score: [1, 3, 4], href: '/hazel-games/contact/' },
  { id: 'roadtrip-speurtocht', naam: 'Roadtrip Speurtocht', min: 10, max: 100, personLabel: '10–100+', duur: '1,5 – 3 uur', prijs: '€16,00 p.p.', foto: '/img/spellen/roadtrip.jpg',
    tekst: 'Los puzzels op om de route te achterhalen. Voer onderweg grappige opdrachten uit om zoveel mogelijk punten te scoren. Start- en eindlocatie kunnen jullie zelf bepalen. Wij maken een route op maat.', score: [1, 3, 3], href: '/docs/roadtrip-speurtocht-ardilla-woods.pdf' },
];