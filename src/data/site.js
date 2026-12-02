export const contact = {
  email: 'info@hazelgames.nl',
  phone: '0642866430',
  phoneLabel: '06 4286 6430',
  instagram: 'https://instagram.com/ardilla.woods/',
  instagramHandle: '@ardilla.woods',
  facebook: 'https://facebook.com/profile.php?id=61557836160105',
  // Maak een gratis formulier op https://formspree.io en plak hier jouw ID
  formAction: 'https://formspree.io/f/YOUR_FORM_ID',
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
  { id: 'roadtrip-speurtocht', naam: 'Roadtrip Speurtocht', min: 20, max: 100, duur: '1,5 – 3 uur', foto: '/img/spellen/roadtrip.jpg',
    tekst: 'Een avontuurlijke speurtocht op maat, per auto, fiets of te voet. Los puzzels op, ontrafel de route en voer opdrachten uit.', score: [3, 4, 3], href: '/hazel-games/contact/' },
  { id: 'funbox-battle', naam: 'FunBox Battle', min: 30, max: 100, duur: '1,5 uur', foto: '/img/spellen/funbox-battle.jpg',
    tekst: 'Een interactieve teamcompetitie vol uitdagende spellen aan tafels. Ideaal voor (zeer) grote groepen.', score: [2, 3, 3], href: '/hazel-games/contact/' },
  { id: 'kolonisten', naam: 'Kolonisten', min: 10, max: 25, duur: '1,5 uur', foto: '/img/spellen/kolonisten.jpg',
    tekst: 'Teamspellen geïnspireerd op Catan. Verzamel, ruil en bouw samen aan jullie zege.', score: [3, 4, 4], href: '/hazel-games/activiteiten/kolonisten/' },
  { id: 'token-to-travel', naam: 'Token to Travel', min: 10, max: 25, duur: '1,5 uur', foto: '/img/spellen/token-to-travel.jpg',
    tekst: 'Een wereldreis vol teamspellen geïnspireerd op Ticket to Ride. Verover tickets en bouw routes.', score: [4, 3, 4], href: '/hazel-games/activiteiten/token-to-travel/' },
  { rain: true },
  { id: 'herres-op-de-hei', naam: 'Herres op de Hei', min: 10, max: 30, duur: '1,5 uur', foto: '/img/spellen/herres-op-de-hei.jpg',
    tekst: 'Hilarische teamspellen in boerderij-thema. Van schapen vangen tot schuren bouwen.', score: [2, 1, 2], href: '/hazel-games/activiteiten/herres-op-de-hei/' },
  { id: 'moordspel', naam: 'Moordspel', min: 10, max: 50, duur: '1,5 uur', foto: '/img/spellen/moordspel.jpg',
    tekst: 'Een spannende speurtocht in de wijk. Los de moord op door locaties te bezoeken en puzzels te kraken.', score: [2, 3, 4], href: '/hazel-games/activiteiten/moordspel/' },
  { id: 'pubgames', naam: 'Pubgames', min: 10, max: 40, duur: '2 uur', foto: '/img/spellen/pubgames.jpg',
    tekst: 'De pubquiz met spelletjes in plaats van vragen. Een gezellige en toegankelijke teamactiviteit voor elke groep.', score: [1, 2, 2], href: '/hazel-games/activiteiten/#pubgames' },
];