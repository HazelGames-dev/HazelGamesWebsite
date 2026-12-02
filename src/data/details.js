const praktisch = (extra = '') =>
  `Deze activiteit kan met 10 tot 25 personen gespeeld worden. Bij meer deelnemers splitsen we de groep in tweeën.${extra} Reiskostenvergoeding: €0,25 per km (gerekend vanaf Buren, Gelderland). De prijs per persoon vind je op de pagina met alle activiteiten.`;

const stappenTeams = [
  'We maken teams door middel van een spelletje (of jullie maken van tevoren zelf teams).',
  'We spelen een paar minigames. Zo kunnen de teams even inkomen in het thema en wennen aan elkaar en aan ons. Geen zorgen, we bijten niet ;)',
];
const stapNoot =
  'Welke minigames we spelen, hangt af van de groep. Laat ons vooral even weten wat voor groep jullie zijn (sportief, druk, slim, rustig, etc.), dan zorgen wij voor passende spelletjes!';
const parkLocatie = (m2) =>
  `Zo vermaken we ons ongeveer anderhalf uur in een park van jullie keuze. Jullie kiezen zelf een park uit van minimaal zo’n ${m2}m2 en in overleg kijken we dan of het een geschikte plek is. Het park moet wel met de auto bereikbaar zijn, zodat onze instructeur de nodige materialen mee kan nemen.`;

export const details = [
  {
    slug: 'moordspel',
    naam: 'Moordspel',
    intro: [
      'Een van onze rechercheurs heeft jullie hulp nodig bij het oplossen van een moord! Jullie gaan in teams op pad om de moord op te lossen, met behulp van een plattegrond, puzzels en een portofoon.',
      'Dit spel is gebaseerd op een bekend bordspel en de vragen WIE heeft de moord gepleegd? WAAR is de moord gepleegd? En met welk WAPEN is de moord gepleegd? staan dan ook centraal.',
    ],
    foto1: '/img/ardillawoods/wilgje-6.jpg',
    foto2: '/img/ardillawoods/dsc-0461.jpg',
    teamwork: [
      'Al met al is dit een uitdagende activiteit, waarin iedereen zijn eigen rol op kan pakken. Wie wordt de baas over de portofoon? Wie kan er kaartlezen en leidt de weg? Wie weet de puzzels te kraken? En niet te vergeten… wie bewaart het overzicht en houdt het team bij elkaar? Kortom, we zetten iedereen aan het werk!',
    ],
    stappen: [
      'We maken teams door middel van een spelletje (of jullie maken van tevoren zelf teams).',
      'De instructeur deelt de dossiers uit en legt het spel uit.',
      "De teams gaan zelfstandig op pad in de wijk. Ze krijgen zo'n anderhalf uur de tijd om een rondje van zo'n 45 - 60 minuten te lopen. Ondertussen zullen ze ook moeten puzzelen en met de andere teams communiceren via de portofoon.",
      'De teams verzamelen weer bij het startpunt. De instructeur maakt de juiste antwoorden en het winnende team bekend.',
    ],
    locatie:
      'Zo vermaken we ons ongeveer 2 uur in een stad of dorp van jullie keuze. Jullie kiezen zelf een start/eindplek uit en in overleg kijken we dan of de locatie geschikt is.',
    praktisch: praktisch(' Bij meer deelnemers kunnen jullie nog een andere activiteit uitkiezen voor de tweede groep.'),
  },
  {
    slug: 'kolonisten',
    naam: 'Kolonisten',
    intro: [
      'In deze activiteit gaan we op expeditie! De teams gaan elkaars grondstoffen veroveren om dorpen en steden mee te bouwen.',
      'Weet jij al over welk bordspel dit gaat?',
      'Deze activiteit is geschikt voor sportieve groepen. Snelheid, wendbaarheid en een goede conditie zullen goed van pas komen ;)',
    ],
    foto1: '/img/ardillawoods/20210718-152334.jpg',
    foto2: '/img/ardillawoods/668a6520.jpg',
    teamwork: [
      'De activiteit wordt in teams gespeeld. We beginnen met wat eenvoudige spelletjes, zodat de teams even aan elkaar en aan ons kunnen wennen.',
      'Daarna is een heldere communicatie en goede rolverdeling noodzakelijk om het hoofdspel te kunnen winnen. Ook een goede tactiek is van belang.',
    ],
    stappen: [
      ...stappenTeams,
      'Het hoofdspel. Na de uitleg krijgen de teams de tijd om te overleggen en hun strategie te bepalen. Daarna is het tijd voor de eerste ronde!',
      'Samen resetten we het spel. Dit is een moment van ontspanning, waarop de teams rustig kunnen overleggen over wat goed ging en wat ze de volgende ronde anders willen doen.',
      'Het hoofdspel 2.0: we spelen nog 1 rondje met wat extra regels om de activiteit af te sluiten.',
    ],
    stapNoot,
    locatie: parkLocatie(400),
    praktisch: praktisch(),
  },
  {
    slug: 'token-to-travel',
    naam: 'Token to Travel',
    intro: [
      'In deze activiteit gaan we op wereldreis! Elk team probeert zo snel mogelijk een route van A naar B te maken in de kaart van Europa. Weet jij al over welk bordspel dit gaat? ;)',
      'Deze activiteit is geschikt voor gemixte groepen. Elk team heeft een paar sportieve spelers nodig, maar ook mensen die het overzicht bewaren.',
    ],
    foto1: '/img/ardillawoods/img-20210427-wa0012.jpg',
    foto2: '/img/ardillawoods/20210903-112511.jpg',
    teamwork: [
      'De activiteit wordt in teams gespeeld. We beginnen met wat eenvoudige spelletjes, zodat de teams even aan elkaar en aan ons kunnen wennen.',
      'Daarna is een heldere communicatie en goede rolverdeling noodzakelijk om het hoofdspel te kunnen winnen. Ook een goede tactiek is van belang - misschien lukt het je zelfs de andere teams ondertussen te saboteren!',
    ],
    stappen: [
      ...stappenTeams,
      'Het hoofdspel. Na de uitleg krijgen de teams de tijd om te overleggen en hun strategie te bepalen. Daarna is het tijd voor de eerste ronde!',
      'Samen resetten we het spel. Dit is een moment van ontspanning, waarop de teams rustig kunnen overleggen over wat goed ging en wat ze de volgende ronde anders willen doen.',
      'Het hoofdspel 2.0: we spelen nog 1 rondje om de activiteit af te sluiten.',
    ],
    stapNoot,
    locatie: parkLocatie(400),
    praktisch: praktisch(' Jullie kunnen voor de andere groep dan een andere activiteit uitkiezen.'),
  },
  {
    slug: 'herres-op-de-hei',
    naam: 'Herres op de Hei',
    intro: [
      'Deze activiteit is bedoeld voor groepen die ervoor open staan om lekker gek te doen samen. Het is een toegankelijke activiteit met grappige en originele teamspellen in een boerderij thema. We proberen de spellen zo gevarieerd mogelijk te houden, zodat er voor iedereen iets bij zit!',
    ],
    foto1: '/img/ardillawoods/dsc-0267.jpg',
    foto2: '/img/ardillawoods/dsc-0439.jpg',
    teamwork: [
      'De activiteit wordt in 3 of 4 teams gespeeld. Plezier staat centraal, maar teambuilding is onvermijdelijk.',
      'Herres op de Hei leent zich ook goed voor kennismakingsdagen. In dat geval kunnen we halverwege de teams wisselen, zodat iedereen meer mensen leert kennen.',
    ],
    spelletjesIntro: "De activiteit duurt zo'n anderhalf uur en bestaat uit 6 spellen. Welke dat zijn, kiezen we uit op basis van de groep. De gebruikelijke opties zijn:",
    spelletjes: ['Schapen vangen', 'Puzzels Overall', 'Kippen voeren', 'Who let the dogs out', 'Schuren bouwen', 'Boerderij dans', 'Paardenrace', 'Slootjes met bootjes'],
    stapNoot: 'Laat ons vooral weten wat voor groep jullie zijn! (sportief, slim, druk, rustig, etc.) Dan zorgen wij dat de spelletjes bij jullie passen :)',
    locatie: parkLocatie(200) + ' Dit spel kan ook binnen gespeeld worden, bijvoorbeeld in een gymzaal.',
    praktisch: praktisch(),
  },
  {
    slug: 'small-cities',
    naam: 'Small Cities',
    intro: [
      'Het thema van deze activiteit is het bouwen van een stad. Er zijn gebouwen in verschillende kleuren en vormen en de teams gaan proberen die gebouwen zo tactisch mogelijk neer te zetten. Oftewel, dit is een activiteit voor slimmeriken! Of in elk geval... mensen die van puzzelen houden :)',
    ],
    foto1: '/img/ardillawoods/img-20220522-wa0000.jpg',
    foto2: '/img/ardillawoods/img-20220415-wa0212.jpg',
    teamwork: [
      'De activiteit wordt in teams gespeeld. We beginnen met wat eenvoudige spelletjes, zodat de teams even aan elkaar en aan ons kunnen wennen.',
      'Daarna is een heldere communicatie en goede samenwerking noodzakelijk om het hoofdspel te kunnen winnen. Iedereen loopt dwars door elkaar heen, dus zie dan maar eens op een lijn te blijven!',
    ],
    stappen: [
      ...stappenTeams,
      'Het hoofdspel. Na de uitleg krijgen de teams de tijd om te overleggen en hun strategie te bepalen. Daarna is het tijd voor de eerste ronde!',
      'Voordat de tweede ronde begint, krijgen alle teams een extra power. Om te bepalen wie welke power krijgt, spelen we een springtouw minigame. Geen zorgen, niet iedereen hoeft te springtouwen ;)',
      'Het hoofdspel 2.0: met extra powers spelen we nog 1 rondje om de activiteit af te sluiten.',
    ],
    stapNoot,
    locatie: parkLocatie(200) + ' Deze activiteit kan ook binnen gespeeld worden, bijvoorbeeld in een gymzaal.',
    praktisch: praktisch(),
  },
  {
    slug: 'betoverd-labyrint',
    naam: 'Betoverd Labyrint',
    intro: [
      'In deze activiteit nemen we je mee in het betoverende gevoel dat doolhoven je kunnen geven. Deze activiteit is afwisselend erg ontspannen (rustig een doolhof bouwen) en adrenalinevol (onder tijdsdruk door een doolhof rennen).',
      'Als jullie graag actief bezig zijn in de natuur, dan is deze activiteit misschien wel perfect voor jullie familiedag, teamuitje of vriendengroep!',
    ],
    foto1: '/img/ardillawoods/20210705-161523.jpg',
    foto2: '/img/ardillawoods/2fc3c8de-9e7e-4e77-a2cf-429cb9319aad.jpg',
    teamwork: [
      'De activiteit wordt in 4 teams gespeeld. De teams bouwen eerst zelf een doolhof en gaan daarna verschillende spellen spelen in de doolhoven van de andere teams. Samenwerking is daarbij belangrijk, want als je individueel een onbekend doolhof in gaat, dan is wat coaching van je teamgenoten wel wenselijk.',
    ],
    stappen: [
      'We maken teams door middel van een spelletje (of jullie maken van tevoren zelf teams).',
      'Elk team gaat zijn eigen doolhof bouwen met touwen van hun teamkleur.',
      'Warming upje: de teams proberen zo snel mogelijk van start naar eind te komen in het doolhof van een ander team.',
      'Spel 1: elk team hangt in hun doolhof puntenbordjes op voor de andere teams. De teams gaan vervolgens elkaars doolhof in op zoek naar punten. Na een aantal rondes gaan we punten tellen.',
      'Spel 2: deze keer spelen we met plaatjes. De teams gaan elkaars doolhof weer in, op zoek naar de juiste plaatjes. Na een aantal rondes kijken we welk team wint.',
      'Gezamenlijk opruimen van de doolhoven: een ontspannen manier om het spel samen af te sluiten ;)',
    ],
    locatie:
      'Zo vermaken we ons ongeveer 2 uur in een bos van jullie keuze. Jullie kiezen zelf een bos uit van minimaal zo’n 50x50m en in overleg kijken we dan of het een geschikte plek is. Het bos moet wel met de auto bereikbaar zijn, zodat onze instructeur de nodige materialen mee kan nemen.',
    praktisch: praktisch(' Bij meer deelnemers kunnen jullie nog een andere activiteit uitkiezen voor de tweede groep.'),
  },
];

export const squizzel = {
  intro: [
    "Squizzel is een combinatie van Squirrel en Quiz. Als je de 'over ons' pagina al had gelezen, dan weet je inmiddels dat de squirrel (eekhoorn) symbool staat voor speelsheid en vindingrijkheid. Squizzel is dan ook een speelse vorm van een pubquiz: een spelletjes pubquiz.",
    'Squizzel is een alternatieve activiteit bij slecht weer. Twee dagen voor de activiteit kunnen we in overleg ervoor kiezen om Squizzel te spelen in plaats van de door jullie gekozen activiteit.',
    'In dat geval gaan we niet naar buiten, maar blijven we lekker binnen. Squizzel kan gespeeld worden in een woonkamer, in een klaslokaal of op kantoor. Squizzel duurt ongeveer anderhalf uur en kan met maximaal 25 personen gespeeld worden. De kosten komen overeen met de kosten van de activiteit die jullie eerder geboekt hadden.',
  ],
  uitleg: [
    "Net als bij een normale pubquiz bevat Squizzel een muziekronde! Anders dan bij een normale pubquiz, bestaat Squizzel voor de rest uit spelletjes in plaats van kennisvragen. Zo houden we het lekker afwisselend en (inter)actief.",
    'Voor de spelletjes is geen of weinig ruimte nodig.',
  ],
  liever: [
    'Probeer in dat geval een gymzaal te huren. In een kleine hal kunnen Small Cities en Herres op de Hei gespeeld worden.',
    'In een dubbele hal kan ook Kolonisten gespeeld worden.',
  ],
};
