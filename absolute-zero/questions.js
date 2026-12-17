// Absolute Zero: the questions, 12 per topic, in English and German. Each has every answer the
// game accepts, as one string: answers are separated by ';', the spellings of one answer by '|'.
// The first spelling is the answer's name; one marked '=' is its German name (and is accepted too);
// '*' before an answer marks a rare one (few students think of it: the likely absolute zeros).
// Case, accents, spaces and hyphens do not matter when matching (game.js). Anything not listed is
// judged by the teacher at the reveal; `note` tells them what to watch for.
(function (root) {
  'use strict';

  const TOPICS = [
    { id: 'mechanics', title: { en: 'Mechanics', de: 'Mechanik' } },
    { id: 'em', title: { en: 'Electricity and magnetism', de: 'Elektrizität und Magnetismus' } },
    { id: 'waves', title: { en: 'Waves', de: 'Wellen' } },
    { id: 'heat', title: { en: 'Thermodynamics', de: 'Wärmelehre' } },
    { id: 'modern', title: { en: 'Modern physics', de: 'Moderne Physik' } },
  ];

  const Q = (id, topic, en, de, answers, note) => ({ id, topic, q: { en, de }, answers, note });

  const QUESTIONS = [
    // ---------------------------------------------------------------- mechanics
    Q('length-units', 'mechanics', 'A unit of length', 'Eine Längeneinheit',
      'metre|m|meter|metres|meters|=Meter; kilometre|km|kilometer|kilometres|=Kilometer|Kilometre; centimetre|cm|centimeter|=Zentimeter|centimetres; ' +
      'millimetre|mm|millimeter|millimetres|=Millimeter; decimetre|dm|decimeter|=Dezimeter|decimetres; micrometre|µm|um|micrometer|micron|=Mikrometer|micrometres|microns; ' +
      'nanometre|nm|nanometer|nanometres|=Nanometer; inch|in|=Zoll|inches; foot|ft|feet|=Fuss; yard|yd|yards; mile|mi|=Meile|miles|Meilen; ' +
      'nautical mile|=Seemeile|nautical miles|nmi|Seemeilen; light year|ly|=Lichtjahr|light years|Lichtjahre; astronomical unit|AU|=Astronomische Einheit|AE|astronomical units; ' +
      '*parsec|pc|parsecs|kiloparsec|megaparsec|kpc|Mpc; *ångström|angstrom|Å|angstroms|=Angström; *fermi|femtometre|fm|femtometer; ' +
      '*Planck length|=Planck-Länge|Plancklänge|Plancksche Länge; *furlong; *fathom|=Faden|fathoms; *picometre|pm|picometer|picometres|=Pikometer; ' +
      '*megametre|Mm|megametres|megameter; *light second|=Lichtsekunde; *light minute|=Lichtminute; *Swiss hour of walking|=Wegstunde; *ell|cubit|=Elle; *span|=Spanne; *hand; ' +
      '*league|=League; *rod|perch|=Rute; *chain; *point|typographic point|=Punkt; *gigametre|Gm|gigameter; *terametre|Tm|terameter; *klafter|=Klafter'),
    Q('forces', 'mechanics', 'A force in nature or everyday life', 'Eine Kraft in der Natur oder im Alltag',
      'weight|gravity|gravitational force|=Gewichtskraft|Schwerkraft|Gravitationskraft|Gewicht|weight force|Erdanziehung|Erdanziehungskraft|Anziehungskraft|Gravitation; ' +
      'normal force|=Normalkraft|reaction force|support force|contact force|Auflagekraft|Stützkraft; ' +
      'friction|frictional force|=Reibungskraft|Reibung|Haftreibung|Gleitreibung|friction force|static friction|kinetic friction|sliding friction|Haftreibungskraft|Gleitreibungskraft; ' +
      'tension|=Seilkraft|Zugkraft|tension force|pulling force|rope force|Spannkraft; spring force|elastic force|=Federkraft|restoring force|Rückstellkraft|elastische Kraft; ' +
      'air resistance|drag|=Luftwiderstand|drag force|wind resistance|Luftwiderstandskraft|Strömungswiderstand|Windkraft; ' +
      'buoyancy|upthrust|buoyant force|=Auftrieb|Auftriebskraft|statischer Auftrieb; ' +
      'electric force|Coulomb force|electrostatic force|=elektrische Kraft|Coulombkraft|Coulomb-Kraft|elektrostatische Kraft; ' +
      'magnetic force|=magnetische Kraft|Magnetkraft|Magnetismus; Lorentz force|=Lorentzkraft|Lorentz-Kraft; ' +
      'lift|=dynamischer Auftrieb|aerodynamic lift|lift force|Flugauftrieb; *centripetal force|=Zentripetalkraft|Radialkraft; ' +
      '*strong force|strong nuclear force|=starke Kraft|starke Wechselwirkung|starke Kernkraft|Kernkraft; ' +
      '*weak force|weak nuclear force|=schwache Kraft|schwache Wechselwirkung|schwache Kernkraft; *surface tension|=Oberflächenspannung; ' +
      '*thrust|=Schubkraft|Schub|Vortrieb|Antriebskraft; *rolling resistance|=Rollreibung|Rollwiderstand|rolling friction; *muscle force|=Muskelkraft|muscle power; ' +
      '*tidal force|=Gezeitenkraft|tides|Gezeiten; *Coriolis force|=Corioliskraft; *electromagnetic force|=elektromagnetische Kraft|elektromagnetische Wechselwirkung; ' +
      '*van der Waals force|=Van-der-Waals-Kraft; *adhesion|adhesive force|=Adhäsion|Adhäsionskraft; *cohesion|cohesive force|=Kohäsion|Kohäsionskraft; ' +
      '*pressure force|=Druckkraft; *shear force|=Scherkraft; *compression force|=Stauchkraft; *magnus force|Magnus effect|=Magnuskraft|Magnus-Effekt; ' +
      '*capillary force|=Kapillarkraft; *wind force|=Windlast; *viscous force|=Viskosität|Zähigkeit',
      { en: 'Centrifugal force is an inertial force: accept it if you like.', de: 'Die Zentrifugalkraft ist eine Trägheitskraft: nach Belieben gelten lassen.' }),
    Q('conserved', 'mechanics', 'A quantity that is conserved in a closed system', 'Eine Grösse, die in einem abgeschlossenen System erhalten bleibt',
      'energy|=Energie|total energy|Gesamtenergie|Energieerhaltung; momentum|linear momentum|=Impuls|Impulserhaltung; angular momentum|=Drehimpuls|Drehimpulserhaltung; ' +
      'charge|electric charge|=Ladung|elektrische Ladung|Ladungserhaltung; mass|=Masse|Massenerhaltung; *baryon number|=Baryonenzahl; *lepton number|=Leptonenzahl; ' +
      '*colour charge|color charge|=Farbladung; *number of nucleons|nucleon number|=Nukleonenzahl; *CPT symmetry|CPT; *mass-energy|=Masse-Energie; ' +
      '*number of atoms|atoms|=Anzahl Atome|Atomzahl; *centre of mass velocity|=Schwerpunktgeschwindigkeit; *probability|=Wahrscheinlichkeit; *information|=Information',
      { en: 'Mass is conserved in chemistry, not in nuclear reactions: accept it.', de: 'Die Masse ist in der Chemie erhalten, nicht bei Kernreaktionen: gelten lassen.' }),
    Q('simple-machines', 'mechanics', 'A simple machine', 'Eine einfache Maschine',
      'lever|=Hebel|levers|einseitiger Hebel|zweiseitiger Hebel; inclined plane|ramp|slope|=schiefe Ebene|Rampe|incline; ' +
      'pulley|block and tackle|=Rolle|Flaschenzug|pulleys|feste Rolle|lose Rolle|Umlenkrolle; wheel and axle|=Wellrad|Rad und Achse; wedge|=Keil; screw|=Schraube|Gewinde; ' +
      '*gear|gears|cogwheel|=Zahnrad|gearwheel|gearbox|Zahnräder|Getriebe; *hydraulic press|hydraulic lift|=hydraulische Presse|Hebebühne|Hydraulik; ' +
      '*crowbar|=Brechstange|Brecheisen|Kuhfuss; *see-saw|seesaw|=Wippe; *scissors|=Schere; *wheelbarrow|=Schubkarre|Schubkarren; *bottle opener|=Flaschenöffner; ' +
      '*nutcracker|=Nussknacker; *pliers|=Zange; *tongs|=Pinzette; *axe|ax|=Axt|Beil; *knife|=Messer; *crane|=Kran; *winch|windlass|=Seilwinde|Winde; ' +
      '*bicycle|bike|=Fahrrad|Velo; *door handle|=Türklinke; *steering wheel|=Lenkrad; *spanner|wrench|=Schraubenschlüssel; *hammer|claw hammer|=Hammer; ' +
      '*jack|car jack|=Wagenheber; *chain hoist|=Kettenzug; *belt drive|=Riemenantrieb; *paddle|oar|=Ruder',
      { en: 'Everyday examples of levers (scissors, crowbar, see-saw) count as their own answers.', de: 'Alltagsbeispiele für Hebel (Schere, Brechstange, Wippe) zählen als eigene Antworten.' }),
    Q('energy-units', 'mechanics', 'A unit of energy', 'Eine Energieeinheit',
      'joule|J|joules|=Joule; kilojoule|kJ|kilojoules; megajoule|MJ|megajoules; kilowatt hour|kWh|=Kilowattstunde|kilowatt hours|Kilowattstunden; ' +
      'calorie|cal|=Kalorie|calories|Kalorien; kilocalorie|kcal|=Kilokalorie|kilocalories|Calorie|Kilokalorien; ' +
      'electronvolt|eV|electron volt|=Elektronvolt|electronvolts|Elektronenvolt; watt second|Ws|=Wattsekunde|watt seconds; *watt hour|Wh|=Wattstunde|watt hours; ' +
      '*newton metre|Nm|newton meter|=Newtonmeter|newton meters; *erg|ergs; *British thermal unit|BTU|Btu|btu; *therm; ' +
      '*ton of TNT|=Tonne TNT|TNT-Äquivalent|tons of TNT|TNT|kiloton|megaton|Kilotonne|Megatonne; *foot-pound|ft lb; *hartree; *rydberg; *megawatt hour|MWh|=Megawattstunde; ' +
      '*terawatt hour|TWh|=Terawattstunde; *gigajoule|GJ; *kiloelectronvolt|keV; *megaelectronvolt|MeV; *gigaelectronvolt|GeV; *teraelectronvolt|TeV; ' +
      '*gigawatt hour|GWh|=Gigawattstunde; *millijoule|mJ; *horsepower hour|hph|=PS-Stunde; *tonne of oil equivalent|toe|=Tonne Öleinheit|Öleinheit; *quad; *foe'),
    Q('planets', 'mechanics', 'A planet or dwarf planet of the solar system', 'Ein Planet oder Zwergplanet des Sonnensystems',
      'Mercury|=Merkur; Venus; Earth|=Erde|Terra; Mars; Jupiter; Saturn; Uranus|=Uranos; Neptune|=Neptun; Pluto|=Pluton; *Ceres; *Eris; *Haumea; *Makemake',
      { en: 'Moons such as Titan or the Moon are wrong.', de: 'Monde wie Titan oder der Mond sind falsch.' }),
    Q('low-friction-sports', 'mechanics', 'A sport in which friction is deliberately reduced', 'Eine Sportart, bei der die Reibung absichtlich verringert wird',
      'skiing|ski|=Skifahren|Ski|alpine skiing|downhill|Skisport|Ski alpin|Abfahrt; ' +
      'ice skating|skating|figure skating|=Eislaufen|Schlittschuhlaufen|Eiskunstlauf|Schlittschuh|Schlittschuhfahren; curling; ice hockey|=Eishockey|hockey; ' +
      'bobsleigh|bobsled|bob|bobsledding|=Bobfahren; luge|sledding|tobogganing|=Rodeln|Schlitteln|sledging|sled|sledge|Schlitten|Rodel; skeleton; snowboarding|snowboard; ' +
      'speed skating|=Eisschnelllauf; swimming|=Schwimmen; cross-country skiing|=Langlauf|Skilanglauf; *ski jumping|=Skispringen|Skisprung; *air hockey|=Airhockey; ' +
      '*bowling|=Kegeln; *dog sledding|=Hundeschlittenrennen; *waterskiing|=Wasserski|Wasserskifahren; *surfing|=Surfen|Wellenreiten; *billiards|snooker|=Billard|pool|Billiard; ' +
      '*biathlon; *ski cross; *freestyle skiing|=Freestyle; *short track|=Shorttrack; *ice stock sport|Eisstockschiessen|=Eisstock; *sailing|=Segeln; *windsurfing|=Windsurfen; ' +
      '*kitesurfing|=Kitesurfen; *rowing|=Rudern; *canoeing|kayaking|=Kanu|Kajak; *cycling|=Radfahren|Radsport; *skateboarding|=Skateboarden|Skateboard; ' +
      '*inline skating|rollerblading|=Inlineskaten|Rollschuhlaufen; *water slide|=Wasserrutsche; *shuffleboard; *diving|=Tauchen|Wasserspringen; *sliding|=Rutschen; ' +
      '*motorsport|Formula 1|=Formel 1|Motorsport',
      { en: 'Swimmers shave and wear smooth suits to cut drag: accept other sports with a good argument.', de: 'Schwimmer rasieren sich und tragen glatte Anzüge gegen den Widerstand: andere Sportarten mit gutem Argument gelten lassen.' }),
    Q('mechanics-laws', 'mechanics', 'A scientist with a law or principle of mechanics named after them', 'Eine Person mit einem Gesetz oder Prinzip der Mechanik',
      'Newton|Isaac Newton; Hooke|Robert Hooke; Kepler|Johannes Kepler; Archimedes; Pascal|Blaise Pascal; Bernoulli|Daniel Bernoulli; Galileo|Galilei|Galileo Galilei; ' +
      '*Huygens|Christiaan Huygens|Huygen; *Stokes|George Stokes; *Torricelli|Evangelista Torricelli; *Coriolis; *d’Alembert|dAlembert|Alembert; ' +
      '*Hamilton|William Rowan Hamilton; *Lagrange|Joseph-Louis Lagrange; *Euler|Leonhard Euler; *Steiner|Jakob Steiner; *Noether|Emmy Noether; *Maupertuis; *Mach|Ernst Mach; ' +
      '*Einstein|Albert Einstein; *Leibniz; *Descartes; *Hertz|Heinrich Hertz; *Poisson; *Young|Thomas Young; *Navier; *Reynolds; *Venturi; *Magnus; *Boyle; *Hagen; ' +
      '*Poiseuille; *Kármán|von Karman; *Lami; *Varignon; *Laplace'),
    Q('time-units', 'mechanics', 'A unit of time', 'Eine Zeiteinheit',
      'second|s|=Sekunde|seconds|sec|Sekunden; millisecond|ms|=Millisekunde|milliseconds|Millisekunden; microsecond|µs|=Mikrosekunde|microseconds|us|Mikrosekunden; ' +
      'nanosecond|ns|=Nanosekunde|nanoseconds|Nanosekunden; minute|min|=Minute|minutes|Minuten; hour|h|=Stunde|hours|hr|Stunden|Std; day|d|=Tag|days|Tage; ' +
      'week|=Woche|weeks|wk|Wochen; month|=Monat|months|Monate; year|a|y|=Jahr|years|yr|Jahre; decade|=Jahrzehnt|Dekade|decades|Jahrzehnte; ' +
      'century|=Jahrhundert|centuries|Jahrhunderte; millennium|=Jahrtausend|millennia|Jahrtausende; *fortnight|fortnights; *leap second|=Schaltsekunde; *sidereal day|=Sterntag; ' +
      '*jiffy; *shake; *Planck time|=Planck-Zeit|Plancksche Zeit|Planckzeit; *aeon|eon|=Äon|aeons|Aeon|Äonen; *picosecond|ps|=Pikosekunde|picoseconds; ' +
      '*femtosecond|fs|=Femtosekunde|femtoseconds; *attosecond|as|=Attosekunde; *leap year|=Schaltjahr; *quarter|=Quartal; *semester|=Semester; *lesson|period|=Lektion; ' +
      '*season|=Jahreszeit; *lunar month|synodic month|=Mondmonat; *sidereal year|=siderisches Jahr; *Julian year|=julianisches Jahr; *quarter of an hour|=Viertelstunde; ' +
      '*era|epoch|age|=Ära|Epoche|Zeitalter; *olympiad|=Olympiade; *lustrum',
      { en: 'A light year is a length: wrong.', de: 'Ein Lichtjahr ist eine Länge: falsch.' }),
    Q('vectors', 'mechanics', 'A vector quantity', 'Eine vektorielle Grösse',
      'velocity|=Geschwindigkeit|velocity vector|Geschwindigkeitsvektor; acceleration|=Beschleunigung; force|=Kraft|Kraftvektor; ' +
      'displacement|=Verschiebung|Ortsvektor|position|Position|Verschiebungsvektor|Weg; momentum|=Impuls; weight|=Gewichtskraft; ' +
      'electric field|E field|=elektrisches Feld|elektrische Feldstärke|electric field strength; ' +
      'magnetic field|B field|=Magnetfeld|magnetische Flussdichte|magnetic flux density|magnetisches Feld; *angular velocity|=Winkelgeschwindigkeit; ' +
      '*angular momentum|=Drehimpuls; *torque|=Drehmoment|moment|Moment; *impulse|=Kraftstoss; *gravitational field|=Gravitationsfeld|Gravitationsfeldstärke|Schwerefeld; ' +
      '*current density|=Stromdichte; *Poynting vector|=Poynting-Vektor; *jerk|=Ruck; *centripetal acceleration|=Zentripetalbeschleunigung; ' +
      '*angular acceleration|=Winkelbeschleunigung; *gravitational acceleration|=Fallbeschleunigung|Erdbeschleunigung; *magnetic field strength|H field|=magnetische Feldstärke; ' +
      '*dipole moment|=Dipolmoment; *magnetic moment|=magnetisches Moment; *wave vector|=Wellenvektor; *area vector|=Flächenvektor; ' +
      '*electric displacement|=elektrische Flussdichte; *wind|wind velocity|=Wind|Windgeschwindigkeit; *normal force|=Normalkraft; *friction|=Reibungskraft'),
    Q('scalars', 'mechanics', 'A scalar quantity', 'Eine skalare Grösse',
      'mass|=Masse; time|=Zeit; temperature|=Temperatur; energy|=Energie|kinetic energy|potential energy|kinetische Energie|potentielle Energie; ' +
      'speed|=Geschwindigkeitsbetrag|Tempo|Schnelligkeit; distance|=Strecke|Distanz|path length|Weglänge; volume|=Volumen; density|=Dichte; power|=Leistung; work|=Arbeit; ' +
      'pressure|=Druck; charge|electric charge|=Ladung; voltage|potential|=Spannung|Potential|potential difference|elektrische Spannung|Potenzial; resistance|=Widerstand; ' +
      'frequency|=Frequenz; length|=Länge; area|=Fläche|Flächeninhalt; *entropy|=Entropie; *amount of substance|=Stoffmenge; *luminous intensity|=Lichtstärke; ' +
      '*heat capacity|=Wärmekapazität; *current|electric current|=Stromstärke|Strom; *heat|=Wärme; *period|=Periode|Periodendauer; *wavelength|=Wellenlänge; ' +
      '*capacitance|=Kapazität; *inductance|=Induktivität; *magnetic flux|=magnetischer Fluss; *efficiency|=Wirkungsgrad; *specific heat capacity|=spezifische Wärmekapazität; ' +
      '*angle|=Winkel; *moment of inertia|=Trägheitsmoment; *spring constant|=Federkonstante; *refractive index|=Brechungsindex|Brechzahl; *half-life|=Halbwertszeit; ' +
      '*amplitude|=Amplitude; *viscosity|=Viskosität; *intensity|=Intensität; *particle number|number of particles|=Teilchenzahl',
      { en: 'Current is a scalar in school physics (current density is the vector): accept it.', de: 'Die Stromstärke ist in der Schulphysik ein Skalar (die Stromdichte ist der Vektor): gelten lassen.' }),
    Q('circular-motion', 'mechanics', 'Something that moves (nearly) uniformly in a circle', 'Etwas, das sich (fast) gleichförmig im Kreis bewegt',
      'Moon|=Mond; Earth|Earth around the Sun|=Erde|Erde um die Sonne; Ferris wheel|=Riesenrad|big wheel; merry-go-round|carousel|=Karussell|roundabout|Kinderkarussell; ' +
      'clock hand|clock hands|=Uhrzeiger|Zeiger|clock|Uhr|Sekundenzeiger|Minutenzeiger; ' +
      'washing machine drum|washing machine|=Waschmaschine|Waschtrommel|spin cycle|Schleudergang; satellite|=Satellit|satellites|Satelliten; ' +
      'record|vinyl|CD|=Schallplatte|record player|turntable|Plattenspieler; wheel|tyre|=Rad|Reifen|tire|bicycle wheel|Velorad; centrifuge|=Zentrifuge; ' +
      'planet|=Planet|planets|Planeten; fan|=Ventilator|ceiling fan|Deckenventilator; *electron in an atom|electron|=Elektron; ' +
      '*charged particle in a magnetic field|=geladenes Teilchen im Magnetfeld; *hammer throw|=Hammerwurf; *salad spinner|=Salatschleuder; *ISS|space station|=Raumstation; ' +
      '*chain carousel|=Kettenkarussell|swing ride; *drill|=Bohrmaschine|Bohrer; *wind turbine|=Windrad|Windkraftanlage; *helicopter rotor|=Helikopterrotor|Rotor; ' +
      '*propeller|=Propeller; *hard disk|=Festplatte; *roundabout traffic|traffic circle|=Kreisverkehr; *particle in an accelerator|LHC|=Teilchenbeschleuniger; ' +
      '*sun around the galaxy|Sun|=Sonne; *star|stars|=Stern|Sterne; *ball on a string|stone on a string|=Kugel an einer Schnur|Stein an einer Schnur; ' +
      '*mixer|blender|=Mixer|Rührgerät; *water wheel|=Wasserrad; *mill|=Mühle; *pottery wheel|=Töpferscheibe; *tumble dryer|=Tumbler|Wäschetrockner; ' +
      '*astronaut centrifuge|=Astronautenzentrifuge; *figure skater|=Pirouette; *gear|=Zahnrad; *flywheel|=Schwungrad; *spinning top|top|=Kreisel'),

    // ---------------------------------------------------------------- electricity and magnetism
    Q('conductors', 'em', 'A material that conducts electricity well', 'Ein Material, das Strom gut leitet',
      'copper|Cu|=Kupfer; silver|Ag|=Silber; gold|Au|=Gold; aluminium|aluminum|Al|=Aluminium; iron|Fe|=Eisen; steel|=Stahl|stainless steel|Edelstahl; ' +
      'graphite|=Graphit|carbon|pencil lead|Kohlenstoff|Bleistiftmine; salt water|=Salzwasser|brine|Kochsalzlösung; mercury|Hg|=Quecksilber; brass|=Messing; ' +
      'tungsten|W|=Wolfram; lead|Pb|=Blei; zinc|Zn|=Zink; platinum|Pt|=Platin; metal|metals|=Metall|Metalle; *graphene|=Graphen; *plasma|=Plasma; *sea water|=Meerwasser; ' +
      '*tin|Sn|=Zinn; *nickel|Ni|=Nickel; *sodium|Na|=Natrium; *titanium|Ti|=Titan; *bronze|=Bronze; *constantan|=Konstantan; *electrolyte|=Elektrolyt; *acid|=Säure; ' +
      '*human body|body|=menschlicher Körper|Körper; *chromium|Cr|=Chrom; *magnesium|Mg; *lithium|Li; *potassium|K|=Kalium; *calcium|Ca|=Kalzium|Calcium; *solder|=Lot|Lötzinn; ' +
      '*nichrome|=Nichrom|Chromnickel; *superconductor|=Supraleiter; *carbon nanotubes|=Kohlenstoffnanoröhren; *wet earth|ground|=feuchte Erde|Erde; *molten salt|=Salzschmelze; ' +
      '*silver paste|=Silberleitlack|Leitsilber; *ITO|indium tin oxide|=Indiumzinnoxid; *cobalt|Co|=Kobalt',
      { en: 'Any metal counts: add names that are not listed as correct.', de: 'Jedes Metall zählt: nicht aufgeführte als richtig werten.' }),
    Q('insulators', 'em', 'An electrical insulator', 'Ein elektrischer Isolator',
      'plastic|plastics|=Kunststoff|Plastik|Kunststoffe; rubber|=Gummi|Kautschuk; glass|=Glas; wood|=Holz|dry wood|trockenes Holz; air|=Luft; ' +
      'ceramic|porcelain|=Keramik|Porzellan|ceramics; paper|=Papier|cardboard|Karton; ' +
      'pure water|distilled water|=destilliertes Wasser|reines Wasser|deionised water|deionized water|entionisiertes Wasser; oil|=Öl; PVC|polyvinyl chloride; *diamond|=Diamant; ' +
      '*Teflon|PTFE; *mica|=Glimmer; *vacuum|=Vakuum; *silicone|=Silikon; *quartz|=Quarz; *amber|=Bernstein; *styrofoam|polystyrene|=Styropor|Polystyrol; *wool|=Wolle; ' +
      '*cotton|=Baumwolle; *leather|=Leder; *nylon|=Nylon; *polyethylene|PE|=Polyethylen; *epoxy|=Epoxidharz; *fibreglass|glass fibre|=Glasfaser; *bakelite|=Bakelit; ' +
      '*ebonite|hard rubber|=Hartgummi; *Kapton|polyimide|=Polyimid; *insulating tape|electrical tape|=Isolierband; *sulfur|sulphur|=Schwefel; ' +
      '*SF6|sulfur hexafluoride|=Schwefelhexafluorid; *wax|=Wachs; *sand|=Sand; *stone|rock|=Stein|Gestein; *dry skin|=trockene Haut; *silk|=Seide; *fabric|cloth|=Stoff; ' +
      '*hair|=Haar; *nitrogen gas|=Stickstoff; *vinyl; *acrylic|plexiglass|=Plexiglas|Acrylglas; *resin|=Harz; *asbestos|=Asbest'),
    Q('induction', 'em', 'A device that works by electromagnetic induction', 'Ein Gerät, das mit elektromagnetischer Induktion funktioniert',
      'generator|=Generator|generators; dynamo|bicycle dynamo|=Velodynamo|Fahrraddynamo|bike dynamo|Dynamo; ' +
      'transformer|=Transformator|Trafo|transformers|power adapter|charger|Netzteil|Ladegerät; ' +
      'induction hob|induction cooker|induction stove|=Induktionsherd|induction cooktop|Induktionskochfeld|Induktionsplatte; ' +
      'wireless charger|=kabelloses Ladegerät|Induktionsladegerät|wireless charging|Qi charger|induktives Laden; electric toothbrush|=elektrische Zahnbürste; ' +
      'microphone|dynamic microphone|=Mikrofon|dynamisches Mikrofon; metal detector|=Metalldetektor|Metallsuchgerät; ' +
      '*RFID|NFC|contactless card|=kontaktlose Karte|contactless payment|kontaktloses Bezahlen; *eddy current brake|=Wirbelstrombremse; ' +
      '*guitar pickup|electric guitar|=Tonabnehmer|E-Gitarre; *ignition coil|=Zündspule|spark plug|Zündkerze; *shake flashlight|=Schütteltaschenlampe; ' +
      '*induction loop|=Induktionsschleife|traffic light sensor; *residual current device|RCD|GFCI|=FI-Schalter|Fehlerstromschutzschalter|FI; *loudspeaker|=Lautsprecher; ' +
      '*electricity meter|=Stromzähler; *wind turbine|=Windkraftanlage|Windrad; *power plant|=Kraftwerk; ' +
      '*electric car braking|regenerative braking|recuperation|=Rekuperation|Nutzbremse; *induction furnace|=Induktionsofen; ' +
      '*magnetic stripe reader|card reader|=Magnetkartenleser; *tape recorder|cassette player|=Kassettenrekorder|Tonbandgerät; *hearing loop|=Hörschleife; ' +
      '*seismometer|geophone|=Seismometer; *airport security scanner|=Sicherheitsschleuse; *ski pass|=Skipass; *security tag|=Diebstahlsicherung; ' +
      '*induction motor|=Asynchronmotor|Induktionsmotor; *speedometer|=Tachometer; *magnetic levitation|maglev|=Magnetschwebebahn|Transrapid; ' +
      '*jumping ring|Thomson ring|=Thomsonscher Ringversuch; *induction welding|=Induktionsschweissen'),
    Q('si-unit-people', 'em', 'A scientist with an SI unit named after them', 'Eine Person, nach der eine SI-Einheit benannt ist',
      'Newton|Isaac Newton; Joule|James Joule|James Prescott Joule; Watt|James Watt; Volta|Volt|Alessandro Volta; Ampère|Ampere|André-Marie Ampère; ' +
      'Ohm|Georg Ohm|Georg Simon Ohm; Coulomb|Charles-Augustin de Coulomb; Pascal|Blaise Pascal; Hertz|Heinrich Hertz; Kelvin|Lord Kelvin|Thomson|William Thomson; ' +
      'Tesla|Nikola Tesla; *Weber|Wilhelm Weber; *Henry|Joseph Henry; *Siemens|Werner von Siemens; *Faraday|farad|Michael Faraday; *Becquerel|Henri Becquerel; ' +
      '*Gray|Louis Harold Gray; *Sievert|Rolf Sievert; *Celsius|Anders Celsius'),
    Q('em-units', 'em', 'A unit used in electricity and magnetism', 'Eine Einheit aus Elektrizität und Magnetismus',
      'volt|V|volts|=Volt; ampere|A|amp|amps|amperes|=Ampere; ohm|Ω|ohms|=Ohm; watt|W|watts|=Watt; coulomb|C|coulombs|=Coulomb; farad|F|farads|=Farad; tesla|T|=Tesla; ' +
      'kilowatt hour|kWh|=Kilowattstunde|kilowatt hours|Kilowattstunden; ampere hour|Ah|mAh|milliampere hour|=Amperestunde|ampere hours|milliampere hours|Milliamperestunde; ' +
      'milliampere|mA|milliamp|milliamps|=Milliampere; kilovolt|kV|kilovolts|=Kilovolt; *henry|H|=Henry; *weber|Wb|=Weber; *siemens|S|=Siemens; *gauss|G|=Gauss; ' +
      '*electronvolt|eV|=Elektronvolt|Elektronenvolt; *volt-ampere|VA; *oersted; *microfarad|µF|=Mikrofarad; *kiloohm|kΩ|kilohm|=Kiloohm; *megaohm|MΩ|megohm|=Megaohm; ' +
      '*kilowatt|kW; *megawatt|MW; *gigawatt|GW; *milliwatt|mW; *millivolt|mV; *microampere|µA; *nanofarad|nF; *picofarad|pF; *millihenry|mH; *millitesla|mT; *microtesla|µT; ' +
      '*volt per metre|V/m|=Volt pro Meter; *ampere per metre|A/m; *ampere-turn|=Amperewindung; *maxwell; *abampere|biot; *statcoulomb|esu; *var|reactive power|=Blindleistung; ' +
      '*mho'),
    Q('heating-appliances', 'em', 'A household appliance that turns electrical energy mainly into heat', 'Ein Haushaltgerät, das elektrische Energie vor allem in Wärme umwandelt',
      'kettle|=Wasserkocher|electric kettle|water boiler; toaster|=Toaster; oven|=Backofen|Ofen|Backrohr; hob|stove|cooker|=Herd|Kochherd|hotplate|Kochplatte|Kochfeld; ' +
      'hair dryer|hairdryer|=Föhn|Haartrockner|blow dryer|Fön|Haarföhn; iron|=Bügeleisen|clothes iron; ' +
      'heater|radiator|=Heizung|Heizlüfter|Heizofen|space heater|fan heater|Elektroheizung|Radiator|Heizstrahler; electric blanket|=Heizdecke|Heizkissen; ' +
      'boiler|water heater|=Boiler|Warmwasserbereiter|Durchlauferhitzer; coffee machine|coffee maker|=Kaffeemaschine|espresso machine|Kaffeevollautomat|Espressomaschine; ' +
      'dishwasher|=Geschirrspüler|Abwaschmaschine|Spülmaschine; washing machine|=Waschmaschine; tumble dryer|dryer|=Tumbler|Wäschetrockner|clothes dryer|Trockner; ' +
      '*waffle iron|=Waffeleisen; *raclette grill|raclette|=Raclette|Raclette-Ofen; *soldering iron|=Lötkolben; *hair straightener|=Glätteisen|flat iron; ' +
      '*towel warmer|=Handtuchwärmer|Handtuchheizkörper; *fondue|=Fondue-Rechaud|Rechaud; *light bulb|incandescent bulb|=Glühbirne|Glühlampe; ' +
      '*sandwich maker|=Sandwichmaker|toastie maker|Sandwichtoaster; *grill|=Grill|electric grill|Elektrogrill; *microwave|=Mikrowelle|Mikrowellenofen; ' +
      '*curling iron|=Lockenstab; *heated floor|underfloor heating|=Fussbodenheizung; *sauna|=Sauna; *slow cooker|=Schongarer; *rice cooker|=Reiskocher; ' +
      '*air fryer|=Heissluftfritteuse|Airfryer; *deep fryer|=Fritteuse; *hot glue gun|=Heissklebepistole; *bottle warmer|=Flaschenwärmer; *egg boiler|=Eierkocher; ' +
      '*heat lamp|=Wärmelampe|Rotlichtlampe; *heat gun|=Heissluftfön|Heissluftpistole; *steamer|=Dampfgarer; *heated seat|=Sitzheizung; *pizza oven|=Pizzaofen; ' +
      '*crêpe maker|=Crêpe-Maker; *popcorn machine|=Popcornmaschine; *milk frother|=Milchschäumer; *bread maker|=Brotbackautomat; *heated mirror|=Spiegelheizung; ' +
      '*aquarium heater|=Aquariumheizung; *wax warmer|=Wachswärmer',
      { en: 'A microwave heats food but makes microwaves first: your call.', de: 'Eine Mikrowelle erwärmt Essen, erzeugt aber zuerst Mikrowellen: Ihr Entscheid.' }),
    Q('permanent-magnets', 'em', 'An everyday object that contains a permanent magnet', 'Ein Alltagsgegenstand mit einem Dauermagneten',
      'fridge magnet|=Kühlschrankmagnet|fridge magnets|Kühlschrankmagnete|Magnet; loudspeaker|speaker|headphones|earphones|=Lautsprecher|Kopfhörer|speakers|earbuds|Boxen; ' +
      'compass|=Kompass; fridge door|fridge door seal|=Kühlschranktür|Kühlschrankdichtung; electric motor|motor|=Elektromotor|Motor; hard disk|hard drive|=Festplatte; ' +
      'phone case|=Handyhülle; cupboard door catch|=Schranktürverschluss|Magnetverschluss|magnetic catch; ' +
      'whiteboard magnet|=Magnet für die Wandtafel|Wandtafelmagnet|Tafelmagnet|Magnettafel; magnetic toys|=Magnetspielzeug|Magnetbausteine; *microphone|=Mikrofon; ' +
      '*guitar pickup|electric guitar|=Tonabnehmer|E-Gitarre; *bicycle dynamo|=Velodynamo|Dynamo|Fahrraddynamo; *MagSafe|magnetic charger|=Magnetladekabel; ' +
      '*bag clasp|handbag clasp|=Taschenverschluss|Magnetknopf; *wind turbine|=Windkraftanlage|Windrad; *electric car|=Elektroauto; *vibration motor|=Vibrationsmotor; ' +
      '*knife holder|=Messerleiste|magnetic knife strip|Magnetleiste; *phone|smartphone|=Handy|Smartphone; *smartwatch|watch|=Smartwatch|Uhr; *tablet cover|=Tablethülle; ' +
      '*name badge|=Namensschild; *screwdriver|magnetic screwdriver|=Schraubenzieher|Magnetschraubendreher; *pin cushion|=Magnetnadelkissen; ' +
      '*chess set|travel game|=Reiseschach|Magnetspiel; *maglev|=Magnetschwebebahn; *drone|=Drohne; *power drill|=Bohrmaschine; *cat flap|=Katzenklappe; ' +
      '*jewellery clasp|=Schmuckverschluss; *shower curtain|=Duschvorhang; *magnetic eyelashes|=Magnetwimpern; *cooling fan|=Lüfter; *e-bike|=E-Bike'),
    Q('ferromagnets', 'em', 'A ferromagnetic element', 'Ein ferromagnetisches Element',
      'iron|Fe|=Eisen; nickel|Ni|=Nickel; cobalt|Co|=Kobalt|Cobalt; *gadolinium|Gd|=Gadolinium; *dysprosium|Dy|=Dysprosium; *terbium|Tb|=Terbium; *holmium|Ho|=Holmium; ' +
      '*erbium|Er|=Erbium; *thulium|Tm|=Thulium',
      { en: 'Steel, magnetite and neodymium magnets are not elements. Neodymium itself is not ferromagnetic: wrong.', de: 'Stahl, Magnetit und Neodym-Magnete sind keine Elemente. Neodym selbst ist nicht ferromagnetisch: falsch.' }),
    Q('electricity-sources', 'em', 'A source of electrical energy', 'Eine Quelle elektrischer Energie',
      'battery|=Batterie|batteries|Batterien; power plant|power station|=Kraftwerk; ' +
      'solar cell|solar panel|photovoltaics|PV|=Solarzelle|Solarpanel|Photovoltaik|solar panels|solar|Fotovoltaik|Solaranlage|Solarmodul; generator|=Generator; dynamo|=Dynamo; ' +
      'wind turbine|=Windkraftanlage|Windrad|wind power|wind farm|Windkraft|Windenergie|Windpark; fuel cell|=Brennstoffzelle; ' +
      'socket|mains|=Steckdose|power outlet|plug socket|Stromnetz; hydroelectric power plant|hydropower|=Wasserkraftwerk|dam|hydroelectricity|Wasserkraft|Staudamm|Stausee; ' +
      'nuclear power plant|=Kernkraftwerk|Atomkraftwerk|AKW|nuclear power|Kernkraft|Atomkraft; rechargeable battery|accumulator|=Akku|Akkumulator; *thermocouple|=Thermoelement; ' +
      '*piezo crystal|piezo|=Piezokristall|Piezo; *Van de Graaff generator|=Bandgenerator; *lightning|=Blitz; *electric eel|=Zitteraal; ' +
      '*RTG|radioisotope generator|=Radionuklidbatterie; *supercapacitor|capacitor|=Kondensator|Superkondensator; ' +
      '*lemon battery|potato battery|=Zitronenbatterie|Kartoffelbatterie; *power bank|powerbank|=Powerbank; *coal power plant|=Kohlekraftwerk; *gas power plant|=Gaskraftwerk; ' +
      '*geothermal power|=Geothermie|Geothermiekraftwerk; *tidal power|=Gezeitenkraftwerk; *wave power|=Wellenkraftwerk; *biogas|=Biogasanlage; ' +
      '*pumped storage|=Pumpspeicherkraftwerk; *car battery|=Autobatterie; *emergency generator|diesel generator|=Notstromaggregat; *hand crank|=Kurbel|Kurbelgenerator; ' +
      '*Peltier element; *button cell|=Knopfzelle; *electric ray|=Zitterrochen; *nerve cell|=Nervenzelle; *static electricity|=statische Elektrizität; ' +
      '*fusion reactor|=Fusionsreaktor; *Voltaic pile|=Volta-Säule; *triboelectric generator|=Reibungselektrisiermaschine; *solar power plant|=Solarkraftwerk'),
    Q('components', 'em', 'An electronic component on a circuit board', 'Ein elektronisches Bauteil auf einer Leiterplatte',
      'resistor|=Widerstand|resistors|Widerstände; capacitor|=Kondensator|condenser; diode|=Diode; LED|light-emitting diode|=Leuchtdiode; transistor|MOSFET|=Transistor; ' +
      'coil|inductor|=Spule|Induktivität; switch|=Schalter|Taster; chip|IC|integrated circuit|microchip|=integrierter Schaltkreis|Mikrochip|Chip; fuse|=Sicherung; ' +
      'relay|=Relais; quartz crystal|oscillator|=Quarz|Schwingquarz|crystal|Oszillator; potentiometer|poti|pot|=Poti|Potentiometer|Drehwiderstand; ' +
      '*transformer|=Transformator|Trafo; *thermistor|NTC|PTC|=Heissleiter|Kaltleiter|Thermistor; *photoresistor|LDR|=Fotowiderstand|light dependent resistor|Photowiderstand; ' +
      '*Zener diode|=Zenerdiode|Z-Diode; *varistor|=Varistor; *thyristor|=Thyristor; *optocoupler|=Optokoppler; *buzzer|=Summer|piezo buzzer|Piezosummer; ' +
      '*microcontroller|processor|CPU|=Prozessor|Arduino|Mikrocontroller; *connector|=Stecker|Steckverbinder; *battery holder|battery|=Batterie; ' +
      '*voltage regulator|=Spannungsregler; *op-amp|operational amplifier|=Operationsverstärker; *memory chip|RAM|=Speicherchip; *heat sink|=Kühlkörper; ' +
      '*photodiode|=Fotodiode|Photodiode; *phototransistor|=Fototransistor; *solar cell|=Solarzelle; *triac; *display|LCD|=Bildschirm|Display; *speaker|=Lautsprecher; ' +
      '*microphone|=Mikrofon; *antenna|=Antenne; *jumper; *pin header|=Stiftleiste; *sensor|=Sensor; *bridge rectifier|rectifier|=Gleichrichter|Brückengleichrichter; ' +
      '*ferrite bead|=Ferritkern; *electrolytic capacitor|=Elektrolytkondensator|Elko; *timer 555|555|NE555; *reed switch|=Reedkontakt; *Hall sensor'),
    Q('magnetic-objects', 'em', 'Something that is attracted by a magnet', 'Etwas, das von einem Magneten angezogen wird',
      'iron nail|nail|=Eisennagel|Nagel|nails; paper clip|=Büroklammer|paper clips|Büroklammern; spoon|steel spoon|=Löffel; fridge door|=Kühlschranktür|fridge|Kühlschrank; ' +
      'tin can|can|=Konservendose|Dose|Blechdose; scissors|=Schere; screw|screws|=Schraube|Schrauben; coin|coins|euro cent|=Münze|Münzen|Eurocent|Cent; ' +
      'iron filings|=Eisenfeilspäne|Eisenspäne; iron|=Eisen; steel|=Stahl; nickel|=Nickel; cobalt|=Kobalt; another magnet|magnet|=Magnet; steel wool|=Stahlwolle; ' +
      '*hairpin|=Haarnadel|Haarklammer|bobby pin|Haarspange; *breakfast cereal|=Frühstücksflocken|cereal|Cornflakes; *magnetite|=Magnetit; *liquid oxygen|=flüssiger Sauerstoff; ' +
      '*ferrofluid|=Ferrofluid; *compass needle|=Kompassnadel; *needle|sewing needle|=Nadel|Nähnadel; *pin|safety pin|=Stecknadel|Sicherheitsnadel; *knife|=Messer; ' +
      '*fork|=Gabel; *staple|staples|=Bostitch-Klammer|Heftklammer; *bike frame|bicycle|=Velorahmen|Fahrrad; *car|car body|=Auto|Karosserie; *radiator|=Heizkörper; ' +
      '*whiteboard|=Wandtafel|Whiteboard; *locker|steel cabinet|=Spind|Stahlschrank; *pan|cast iron pan|=Pfanne|Gusseisenpfanne; *ball bearing|=Kugellager; ' +
      '*tools|screwdriver|=Werkzeug|Schraubenzieher; *rail|rails|=Schiene|Schienen; *ship|=Schiff; *wire|steel wire|=Draht; *spring|=Feder; *bottle cap|=Kronkorken; ' +
      '*magnetic tape|=Magnetband; *meteorite|=Meteorit; *gadolinium',
      { en: 'Coins: Swiss coins are hardly magnetic, euro cents (copper-plated steel) are.', de: 'Münzen: Schweizer Münzen sind kaum magnetisch, Euro-Cent (verkupferter Stahl) schon.' }),
    Q('static', 'em', 'A phenomenon caused by electric charge at rest', 'Ein Phänomen, das von ruhender elektrischer Ladung kommt',
      'static shock|electric shock|=elektrischer Schlag|shock|Stromschlag|Schlag; hair standing up|=Haare stehen zu Berge|hair standing on end|Haare stehen ab; ' +
      'balloon on a wall|balloon|=Ballon an der Wand|Ballon|rubbed balloon|Luftballon; lightning|=Blitz|Gewitter; sparks|spark|=Funken|Funke; ' +
      'dust on a screen|dust|=Staub auf dem Bildschirm|Staub; clinging clothes|=Kleider kleben|static cling|Kleidung knistert; cling film|=Frischhaltefolie; ' +
      '*photocopier|laser printer|=Kopierer|Laserdrucker|Fotokopierer; *electrostatic precipitator|=Elektrofilter; ' +
      '*electrostatic painting|powder coating|=Pulverbeschichtung|spray painting|Lackieren; *St Elmo’s fire|=Elmsfeuer; *Van de Graaff generator|=Bandgenerator; ' +
      '*electroscope|=Elektroskop; *capacitor|=Kondensator; *crackling sweater|=knisternder Pullover; *door handle shock|car door|=Türgriff|Autotür; *trampoline|=Trampolin; ' +
      '*slide|playground slide|=Rutschbahn; *rubbing amber|=geriebener Bernstein; *pen attracts paper|comb|=Kamm|Papierschnipsel; ' +
      '*water stream bending|=abgelenkter Wasserstrahl; *plasma ball|=Plasmakugel; *Wimshurst machine|=Influenzmaschine; *sticky plastic bags|=klebende Plastiksäcke; ' +
      '*Kelvin water dropper|=Kelvin-Generator; *electret|=Elektret; *spark in a petrol station|=Funke an der Tankstelle; *triboelectric effect|=Reibungselektrizität'),

    // ---------------------------------------------------------------- waves
    Q('em-spectrum', 'waves', 'A part of the electromagnetic spectrum', 'Ein Bereich des elektromagnetischen Spektrums',
      'radio waves|radio|=Radiowellen|Rundfunk; microwaves|=Mikrowellen|microwave|Mikrowelle; ' +
      'infrared|IR|=Infrarot|infrared light|heat radiation|Infrarotstrahlung|Wärmestrahlung|IR-Strahlung; visible light|light|=sichtbares Licht|Licht; ' +
      'ultraviolet|UV|=Ultraviolett|ultraviolet light|UV light|UV-Strahlung|UV-Licht; X-rays|x rays|=Röntgenstrahlung|Röntgenstrahlen|xray|X-radiation|Röntgen; ' +
      'gamma rays|gamma|=Gammastrahlung|Gammastrahlen|gamma radiation; *terahertz radiation|terahertz|=Terahertzstrahlung|THz; *long wave|=Langwelle|LW; ' +
      '*VHF|FM|=UKW|Ultrakurzwelle; *millimetre waves|=Millimeterwellen; *extreme ultraviolet|EUV; *medium wave|=Mittelwelle|MW|AM; *short wave|=Kurzwelle|SW; ' +
      '*near infrared|NIR|=nahes Infrarot; *far infrared|=fernes Infrarot; *UV-A; *UV-B; *UV-C; *UHF; *radar waves|radar|=Radarwellen; ' +
      '*cosmic microwave background|CMB|=Hintergrundstrahlung; *hard X-rays|=harte Röntgenstrahlung; *ELF|extremely low frequency'),
    Q('rainbow', 'waves', 'A colour of the rainbow', 'Eine Farbe des Regenbogens',
      'red|=rot|Rot; orange|Orange; yellow|=gelb|Gelb; green|=grün|Grün|gruen; blue|=blau|Blau; violet|purple|=violett|Violett|lila|Lila; *indigo|=Indigo|dunkelblau; ' +
      '*cyan|turquoise|=türkis|light blue|Türkis|hellblau|Cyan|Hellblau',
      { en: 'Pink, brown, white or black: wrong.', de: 'Rosa, Braun, Weiss oder Schwarz: falsch.' }),
    Q('instruments', 'waves', 'A musical instrument', 'Ein Musikinstrument',
      'guitar|=Gitarre|electric guitar|acoustic guitar|E-Gitarre; violin|fiddle|=Geige|Violine; cello|violoncello|=Cello; ' +
      'double bass|bass|=Kontrabass|bass guitar|Bass|Bassgitarre|E-Bass; harp|=Harfe; piano|=Klavier|grand piano|Flügel|Piano; flute|=Querflöte|Flöte; recorder|=Blockflöte; ' +
      'clarinet|=Klarinette; saxophone|sax|=Saxophon|Saxofon; trumpet|=Trompete; trombone|=Posaune; tuba|=Tuba; organ|=Orgel|church organ; ' +
      'drum|drums|=Schlagzeug|Trommel|drum kit; xylophone|=Xylophon|Xylofon; triangle|=Triangel; ukulele; viola|=Bratsche|Viola; oboe|=Oboe; horn|french horn|=Horn|Waldhorn; ' +
      'keyboard|synthesizer|synth|=Keyboard|Synthesizer; *didgeridoo|=Didgeridoo; *timpani|=Pauke|kettledrum|Pauken; *glockenspiel|=Glockenspiel; *bell|=Glocke|bells|Glocken; ' +
      '*tuning fork|=Stimmgabel; *theremin|=Theremin; *bagpipes|=Dudelsack; *alphorn|=Alphorn|alpenhorn; *harmonica|=Mundharmonika|mouth organ; ' +
      '*accordion|=Akkordeon|Handorgel|Schwyzerörgeli|Örgeli; *hang|handpan|=Hang; *banjo|=Banjo; *bassoon|=Fagott; *mandolin|=Mandoline; *cajón; *tambourine|=Tamburin; ' +
      '*cymbal|cymbals|=Becken; *maracas|shaker|=Rassel; *castanets|=Kastagnetten; *marimba; *vibraphone|=Vibraphon; *bongo|bongos; *djembe; *harpsichord|=Cembalo; ' +
      '*lute|=Laute; *sitar; *zither|=Zither|Hackbrett; *panpipes|pan flute|=Panflöte; *ocarina|=Okarina; *kazoo; *euphonium; *cornet|=Kornett; *flugelhorn|=Flügelhorn; ' +
      '*piccolo|=Pikkoloflöte; *cor anglais|english horn|=Englischhorn; *jew’s harp|jaw harp|=Maultrommel; *steelpan|steel drum|=Steeldrum; *balalaika; *koto; *erhu; ' +
      '*spoons|=Löffel; *washboard|=Waschbrett; *glass harp|singing glasses|=Glasharfe; *beatbox|voice|singing|=Stimme|Gesang; *melodica|=Melodika; *celesta; ' +
      '*contrabassoon|=Kontrafagott; *bass clarinet|=Bassklarinette; *electric piano|=E-Piano',
      { en: 'After the reveal, ask the zeros how their instrument makes its sound.', de: 'Nach der Auflösung die Nullen fragen, wie ihr Instrument den Ton erzeugt.' }),
    Q('echolocation', 'waves', 'An animal that uses echolocation', 'Ein Tier, das Echoortung nutzt',
      'bat|bats|=Fledermaus|Fledermäuse; dolphin|=Delfin|Delphin|dolphins|Delfine; whale|toothed whale|sperm whale|=Wal|Zahnwal|Pottwal|whales|Wale; ' +
      'orca|killer whale|=Schwertwal|Orca; porpoise|=Schweinswal|harbour porpoise; *shrew|=Spitzmaus|shrews|Spitzmäuse; *oilbird|=Fettschwalm; ' +
      '*swiftlet|=Salangane|swiftlets|cave swiftlet; *tenrec|=Tanrek|Tenrek; *beluga|white whale|=Beluga|Weisswal; *narwhal|=Narwal; ' +
      '*fruit bat|Egyptian fruit bat|=Flughund|Nilflughund; *river dolphin|=Flussdelfin; *pilot whale|=Grindwal; *rat|rats|=Ratte; *dormouse|=Siebenschläfer; ' +
      '*human|blind people|humans|=Mensch|Blinde|Menschen; *moth|=Motte|Nachtfalter; *submarine|=U-Boot; *bottlenose dolphin|=Grosser Tümmler|Tümmler; ' +
      '*horseshoe bat|=Hufeisennase; *beaked whale|=Schnabelwal',
      { en: 'Blind people who click with their tongue also echolocate: your call.', de: 'Auch blinde Menschen, die mit der Zunge schnalzen, orten mit Echo: Ihr Entscheid.' }),
    Q('wave-phenomena', 'waves', 'A wave phenomenon', 'Ein Wellenphänomen',
      'reflection|=Reflexion|Spiegelung; refraction|=Brechung|Refraktion|Lichtbrechung; diffraction|=Beugung|Diffraktion; interference|=Interferenz; ' +
      'Doppler effect|Doppler|=Dopplereffekt|Doppler shift|Doppler-Effekt; polarisation|polarization|=Polarisation; resonance|=Resonanz; ' +
      'standing wave|standing waves|=stehende Welle|stehende Wellen; dispersion|=Dispersion; absorption|=Absorption; echo|=Echo|Widerhall; *beats|=Schwebung|beat; ' +
      '*total internal reflection|=Totalreflexion; *scattering|=Streuung|Rayleigh scattering|Rayleigh-Streuung; *superposition|=Überlagerung|Superposition; ' +
      '*damping|attenuation|=Dämpfung|Abschwächung; *shock wave|sonic boom|=Überschallknall|Stosswelle|Mach-Kegel; *tunnelling|=Tunneleffekt|tunneling; *rainbow|=Regenbogen; ' +
      '*mirage|=Fata Morgana|Luftspiegelung; *redshift|=Rotverschiebung; *transmission|=Transmission; *reverberation|=Nachhall; *Huygens principle|=Huygenssches Prinzip; ' +
      '*bow wave|wake|=Bugwelle|Kielwelle; *tsunami; *rogue wave|=Monsterwelle; *Cherenkov radiation|=Tscherenkow-Strahlung; *wave breaking|breakers|=Brandung|brechende Welle; ' +
      '*thin film colours|soap bubble|=Seifenblase|Farben dünner Schichten; *Newton’s rings|=Newtonsche Ringe; *birefringence|=Doppelbrechung; *harmonics|overtones|=Obertöne; ' +
      '*noise cancelling|=Geräuschunterdrückung'),
    Q('ultrasound', 'waves', 'Something that sends out or uses ultrasound', 'Etwas, das Ultraschall aussendet oder nutzt',
      'ultrasound scan|sonography|ultrasound|=Ultraschalluntersuchung|Sonografie|ultrasound imaging|pregnancy scan|Sonographie|Ultraschall|Ultraschallbild; ' +
      'bat|=Fledermaus|bats|Fledermäuse; dolphin|=Delfin|dolphins|Delphin|Delfine; dog whistle|=Hundepfeife; ' +
      'parking sensor|=Parksensor|Einparkhilfe|parking sensors|parking assist|Parkpiepser|Parksensoren; sonar|echo sounder|=Echolot|Sonar; ' +
      'ultrasonic cleaner|=Ultraschallreiniger|Ultraschallbad; motion sensor|=Bewegungsmelder; humidifier|=Luftbefeuchter|Ultraschallvernebler; ' +
      'pest repeller|=Marderschreck|marten repeller|Mäuseschreck; *material testing|=Materialprüfung; *lithotripsy|kidney stones|=Nierensteinzertrümmerung|Lithotripsie; ' +
      '*ultrasonic welding|=Ultraschallschweissen; *dental scaler|=Zahnsteinentfernung; *fish finder|=Fischfinder; *flow meter|=Durchflussmesser; ' +
      '*robot vacuum|=Staubsaugerroboter; *ultrasonic toothbrush|=Schallzahnbürste; *distance sensor|=Abstandssensor|Ultraschallsensor; *mosquito device|=Mosquito; ' +
      '*moth|moths|=Motte|Nachtfalter; *mouse|mice|=Maus|Mäuse; *whale|=Wal; *Doppler ultrasound|=Doppler-Sonographie; *autofocus camera|=Autofokus; ' +
      '*fingerprint sensor|=Fingerabdrucksensor; *physiotherapy|=Physiotherapie; *liposuction|=Fettabsaugung; *level sensor|=Füllstandsmessung; *anemometer|=Windmesser; ' +
      '*insect|crickets|=Insekten|Grillen; *ultrasonic levitation|=akustische Levitation'),
    Q('em-communication', 'waves', 'Something that transmits information with electromagnetic waves', 'Etwas, das Information mit elektromagnetischen Wellen überträgt',
      'radio|=Radio|radio station|Rundfunk; television|TV|=Fernseher|Fernsehen; mobile phone|phone|smartphone|cell phone|=Handy|mobile|Telefon|Mobiltelefon|Natel; ' +
      'Wi-Fi|wifi|WLAN|wireless LAN|router|=Router; Bluetooth; GPS|satnav|=Navi|Navigationsgerät; remote control|=Fernbedienung; radar|=Radar; ' +
      'satellite|=Satellit|satellites|Satelliten; fibre optic cable|fiber optics|=Glasfaser|Glasfaserkabel|optical fibre; NFC|contactless payment|=kontaktloses Bezahlen; ' +
      'walkie-talkie|=Funkgerät|two-way radio|Walkie-Talkie; *RFID; *traffic light|=Ampel; *lighthouse|=Leuchtturm; *Morse lamp|signal lamp|=Morselampe; ' +
      '*baby monitor|=Babyphone; *garage door opener|=Garagentoröffner; *car key|=Autoschlüssel; *radio telescope|=Radioteleskop; ' +
      '*5G|4G|LTE|mobile network|=Mobilfunk|Handynetz; *cell tower|=Handyantenne|Mobilfunkmast; *satellite TV|satellite dish|=Satellitenschüssel; *DAB|digital radio; ' +
      '*smartwatch|=Smartwatch; *drone|=Drohne; *radio-controlled car|RC car|=ferngesteuertes Auto; *wireless headphones|=kabellose Kopfhörer; *wireless mouse|=Funkmaus; ' +
      '*radio clock|=Funkuhr; *space probe|Voyager|=Raumsonde; *police radio|=Polizeifunk; *air traffic control|=Flugsicherung; *infrared remote|=Infrarotfernbedienung; *Li-Fi; ' +
      '*signal fire|=Signalfeuer; *pager|=Pager; *ham radio|amateur radio|=Amateurfunk; *Starlink'),
    Q('wave-quantities', 'waves', 'A quantity that describes a wave', 'Eine Grösse, die eine Welle beschreibt',
      'wavelength|λ|=Wellenlänge; frequency|f|=Frequenz; amplitude|=Amplitude|Auslenkung; period|T|=Periode|Periodendauer|Schwingungsdauer|period of oscillation|time period; ' +
      'speed|wave speed|phase velocity|=Ausbreitungsgeschwindigkeit|Geschwindigkeit|Phasengeschwindigkeit|velocity|propagation speed|Wellengeschwindigkeit; ' +
      'intensity|=Intensität; phase|=Phase|phase angle|Phasenwinkel; *wave number|=Wellenzahl; *angular frequency|ω|=Kreisfrequenz; *group velocity|=Gruppengeschwindigkeit; ' +
      '*energy|=Energie; *polarisation|polarization|=Polarisation; *sound level|decibel|dB|=Schallpegel|Lautstärke|loudness|volume|Dezibel; ' +
      '*direction|=Ausbreitungsrichtung|Richtung; *pitch|=Tonhöhe; *power|=Leistung; *damping|=Dämpfung; *phase difference|phase shift|=Phasenverschiebung|Phasendifferenz; ' +
      '*displacement|elongation|=Elongation; *crest|trough|=Wellenberg|Wellental; *medium|=Medium; *refractive index|=Brechungsindex; *energy density|=Energiedichte; ' +
      '*timbre|=Klangfarbe; *colour|color|=Farbe; *coherence|=Kohärenz; *bandwidth|=Bandbreite; *harmonic|=Harmonische|Oberton; *node|antinode|=Knoten|Bauch'),
    Q('lenses', 'waves', 'An everyday device that uses a lens', 'Ein Alltagsgerät mit einer Linse',
      'glasses|spectacles|=Brille|eyeglasses|reading glasses|sunglasses|Lesebrille|Sonnenbrille; camera|=Kamera|Fotoapparat|Fotokamera; ' +
      'phone camera|=Handykamera|smartphone camera; microscope|=Mikroskop; telescope|=Teleskop|Fernrohr; binoculars|=Feldstecher|Fernglas; ' +
      'magnifying glass|=Lupe|magnifier|Vergrösserungsglas; contact lenses|=Kontaktlinsen|contact lens|contacts|Kontaktlinse; projector|beamer|=Projektor|Beamer; eye|=Auge; ' +
      '*VR headset|=VR-Brille; *door viewer|peephole|=Türspion; *headlights|=Scheinwerfer; *lighthouse|=Leuchtturm; *overhead projector|=Hellraumprojektor|Overheadprojektor; ' +
      '*CD player|DVD player|Blu-ray|=CD-Spieler|DVD-Spieler; *barcode scanner|=Barcodescanner; *laser pointer|=Laserpointer; *webcam; *video camera|camcorder|=Videokamera; ' +
      '*security camera|CCTV|=Überwachungskamera; *dashcam; *slide projector|=Diaprojektor; *rifle scope|=Zielfernrohr; *opera glasses|=Opernglas; *monocle|=Monokel; ' +
      '*loupe|jeweller’s loupe|=Uhrmacherlupe; *flashlight|torch|=Taschenlampe; *bike light|=Velolicht|Fahrradlicht; *traffic light|=Ampel; ' +
      '*spotlight|stage light|=Bühnenscheinwerfer; *Fresnel lens|=Fresnellinse; *photocopier|=Kopierer; *endoscope|=Endoskop; *periscope|=Periskop; ' +
      '*drone camera|=Drohnenkamera; *AR glasses|smart glasses|=AR-Brille'),
    Q('transverse', 'waves', 'A transverse wave', 'Eine Transversalwelle',
      'light|=Licht|light wave|light waves|Lichtwelle|Lichtwellen; electromagnetic wave|radio wave|=elektromagnetische Welle|Radiowelle|radio waves|Radiowellen|EM-Welle; ' +
      'wave on a string|guitar string|=Saitenwelle|Gitarrensaite|string|vibrating string|Saite; Mexican wave|stadium wave|=La-Ola-Welle|La Ola|Laola; ' +
      'water wave|water waves|=Wasserwelle|ocean wave|Wasserwellen|Meereswelle; rope wave|=Seilwelle|Seil; ' +
      '*S-wave|S waves|shear wave|=S-Welle|Scherwelle|secondary wave|Sekundärwelle; *gravitational wave|=Gravitationswelle; *drum skin|=Trommelfell; *X-rays|=Röntgenstrahlung; ' +
      '*microwaves|=Mikrowellen; *Love wave|=Love-Welle; *Rayleigh wave|surface wave|=Rayleigh-Welle|Oberflächenwelle; *flag waving|=Fahne im Wind; ' +
      '*slinky shaken sideways|=Slinky quer; *infrared|=Infrarot; *ultraviolet|UV|=Ultraviolett; *gamma rays|=Gammastrahlung; *wave on a whip|whip|=Peitsche; ' +
      '*bending wave|=Biegewelle; *ripple|ripples|=Kräuselwelle|Kapillarwelle; *wave machine|=Wellenmaschine; *sea snake|snake|=Schlange; *chain wave|=Kettenwelle; ' +
      '*violin string|=Geigensaite',
      { en: 'Water surface waves are partly longitudinal: accept them.', de: 'Wasserwellen sind teilweise longitudinal: gelten lassen.' }),
    Q('longitudinal', 'waves', 'A longitudinal wave', 'Eine Longitudinalwelle',
      'sound|=Schall|sound wave|sound waves|Schallwelle|Schallwellen|Ton|echo|Echo|music|Musik|voice|speech|Stimme|Sprache|thunder|Donner|loudspeaker|Lautsprecher; ' +
      'ultrasound|=Ultraschall|ultrasound scan|Ultraschallbild|sonar|Echolot; infrasound|=Infraschall; slinky|spring|=Feder|Slinky|spring wave|Federwelle; ' +
      '*P-wave|P waves|primary wave|=P-Welle|compression wave|Primärwelle|Kompressionswelle; *pressure wave|blast wave|=Druckwelle; ' +
      '*shock wave|=Stosswelle|sonic boom|Überschallknall; *Newton’s cradle|=Kugelstosspendel; *sound in water|=Schall im Wasser; ' +
      '*seismic wave|=Erdbebenwelle|earthquake wave|seismische Welle; *traffic jam wave|traffic|=Stauwelle|Stau; *sound in solids|=Körperschall; *plasma wave|=Plasmawelle; ' +
      '*train of carriages|train coupling|=Zugwaggons; *density wave|=Dichtewelle; *pressure in a pipe|water hammer|=Druckstoss|Wasserschlag'),
    Q('infrasound', 'waves', 'Something that makes infrasound', 'Etwas, das Infraschall erzeugt',
      'earthquake|=Erdbeben|earthquakes; volcano|=Vulkan|volcanic eruption|Vulkanausbruch; thunder|=Donner|Gewitter; elephant|elephants|=Elefant|Elefanten; ' +
      'whale|whales|=Wal|blue whale|Wale|Blauwal; wind turbine|=Windkraftanlage|Windrad; storm|=Sturm|wind|Wind; ocean waves|sea|surf|=Meereswellen|Brandung|Meer; ' +
      '*avalanche|=Lawine; *meteor|=Meteor|Meteorit; *organ|=Orgel|pipe organ; *explosion|explosions|bomb|=Explosion|Bombe; *machines|=Maschinen; *tornado|=Tornado; ' +
      '*alligator|crocodile|=Alligator|Krokodil; *tiger|=Tiger; *car|=Auto|cars|traffic|Verkehr; *subwoofer; *giraffe|=Giraffe; *rhinoceros|rhino|=Nashorn; ' +
      '*hippo|hippopotamus|=Nilpferd; *okapi; *cassowary|=Kasuar; *rocket launch|rocket|=Rakete|Raketenstart; *jet aircraft|aeroplane|=Flugzeug; *train|=Zug; ' +
      '*truck|lorry|=Lastwagen|LKW; *nuclear test|=Atomtest; *landslide|=Erdrutsch; *waterfall|=Wasserfall; *air conditioning|ventilation|=Klimaanlage|Lüftung; ' +
      '*heart|heartbeat|=Herz|Herzschlag; *bridge|=Brücke; *ship engine|=Schiffsmotor; *tsunami; *aurora|=Polarlicht; *quarry blast|=Sprengung; *pumps|=Pumpe'),

    // ---------------------------------------------------------------- thermodynamics
    Q('heat-transfer', 'heat', 'A way in which heat is transferred', 'Eine Art der Wärmeübertragung',
      'conduction|=Wärmeleitung|Leitung|heat conduction|thermal conduction; ' +
      'convection|=Konvektion|Wärmeströmung|Strömung|heat convection|Wärmemitführung|Wärmetransport durch Strömung; ' +
      'radiation|thermal radiation|=Wärmestrahlung|Strahlung|heat radiation|infrared radiation|Infrarotstrahlung; ' +
      '*evaporation|=Verdunstung|evaporative cooling|Verdunstungskühlung|Verdampfung; *condensation|=Kondensation; *advection|=Advektion; *sweating|=Schwitzen; ' +
      '*forced convection|=erzwungene Konvektion; *natural convection|=freie Konvektion; *heat exchanger|=Wärmetauscher; *heat pipe|=Heatpipe|Wärmerohr; ' +
      '*mixing|=Mischen|Vermischung; *diffusion|=Diffusion; *boiling|=Sieden'),
    Q('temperature-scales', 'heat', 'A temperature scale', 'Eine Temperaturskala',
      'Celsius|°C|degrees Celsius|centigrade|=Grad Celsius; Fahrenheit|°F|degrees Fahrenheit|=Grad Fahrenheit; ' +
      'Kelvin|K|kelvins|absolute temperature|thermodynamic temperature|=absolute Temperatur; *Rankine|°R|°Ra; *Réaumur|Reaumur|°Ré; *Rømer|Romer|Roemer|°Rø; *Delisle|°De; ' +
      '*Newton|°N|Newton scale|=Newton-Skala; *Planck temperature|=Planck-Temperatur; *Leiden scale|Leiden; *ITS-90; *Wedgwood; *Dalton; *Hooke'),
    Q('phase-changes', 'heat', 'A change of state', 'Eine Zustandsänderung (Phasenübergang)',
      'melting|=Schmelzen|fusion; freezing|solidification|=Erstarren|Gefrieren|Erstarrung|Frieren; ' +
      'evaporation|vaporisation|=Verdampfen|Verdunsten|vaporization|Verdampfung|Verdunstung; boiling|=Sieden|Kochen; condensation|=Kondensieren|condensing|Kondensation; ' +
      'sublimation|=Sublimieren|Sublimation; deposition|=Resublimieren|Resublimation|desublimation|Deposition; *ionisation|ionization|=Ionisation|Ionisierung; ' +
      '*recombination|=Rekombination; *Curie transition|=Curie-Übergang|Curie-Temperatur; *superconducting transition|=Supraleitung|superconductivity|supraleitender Übergang; ' +
      '*Bose-Einstein condensation|=Bose-Einstein-Kondensation; *glass transition|=Glasübergang; *liquefaction|=Verflüssigung; ' +
      '*crystallisation|crystallization|=Kristallisation; *thawing|=Tauen|Auftauen; *superfluidity|=Suprafluidität; *plasma formation|=Plasmabildung; ' +
      '*critical point|=kritischer Punkt; *allotropic transition|=allotrope Umwandlung'),
    Q('heat-engines', 'heat', 'A heat engine or heat pump in everyday life', 'Eine Wärmekraftmaschine oder Wärmepumpe im Alltag',
      'car engine|engine|petrol engine|diesel engine|=Automotor|Motor|Benzinmotor|Dieselmotor|Verbrennungsmotor|car|Auto|combustion engine|internal combustion engine|gasoline engine|Ottomotor; ' +
      'fridge|refrigerator|=Kühlschrank; freezer|=Gefrierschrank|Tiefkühler|Gefriertruhe|Tiefkühltruhe; air conditioner|air conditioning|=Klimaanlage|AC|aircon|Klimagerät; ' +
      'heat pump|=Wärmepumpe; jet engine|=Düsentriebwerk|Triebwerk|turbofan|Strahltriebwerk; steam engine|=Dampfmaschine; steam turbine|=Dampfturbine; ' +
      'motorbike|=Motorrad|motorcycle|moped|scooter|Töff|Roller|Mofa; lawnmower|=Rasenmäher; *Stirling engine|=Stirlingmotor; *gas turbine|=Gasturbine; ' +
      '*rocket engine|=Raketentriebwerk|rocket|Rakete; *heat pump dryer|=Wärmepumpentrockner; *steam locomotive|=Dampflokomotive|Dampflok; *power plant|=Kraftwerk; *bus|=Bus; ' +
      '*truck|lorry|=Lastwagen|LKW; *ship engine|=Schiffsmotor|Schiffsdiesel; *chainsaw|=Kettensäge; *leaf blower|=Laubbläser; *generator|diesel generator|=Notstromaggregat; ' +
      '*nuclear power plant|=Kernkraftwerk|AKW; *coal power plant|=Kohlekraftwerk; *geothermal plant|=Geothermiekraftwerk; *drinking bird|=Trinkvogel; ' +
      '*wine cooler|=Weinkühlschrank; *heat pump water heater|=Wärmepumpenboiler; *ice rink|=Eisbahn; *dehumidifier|=Luftentfeuchter; *aircraft|plane|=Flugzeug; ' +
      '*tractor|=Traktor; *outboard motor|boat|=Aussenbordmotor|Motorboot; *Wankel engine|=Wankelmotor; *thermoelectric cooler|=Peltier-Kühlbox|Kühlbox'),
    Q('gases', 'heat', 'A substance that is a gas at room temperature', 'Ein Stoff, der bei Zimmertemperatur gasförmig ist',
      'oxygen|O2|=Sauerstoff; nitrogen|N2|=Stickstoff; carbon dioxide|CO2|=Kohlendioxid|Kohlenstoffdioxid|Kohlensäure; hydrogen|H2|=Wasserstoff; helium|He|=Helium; ' +
      'neon|Ne|=Neon; argon|Ar|=Argon; methane|CH4|=Methan|natural gas|Erdgas; chlorine|Cl2|=Chlor; air|=Luft; krypton|Kr|=Krypton; xenon|Xe|=Xenon; radon|Rn|=Radon; ' +
      'ozone|O3|=Ozon; carbon monoxide|CO|=Kohlenmonoxid|Kohlenstoffmonoxid; ammonia|NH3|=Ammoniak; propane|=Propan|C3H8; butane|=Butan|C4H10; *fluorine|F2|=Fluor; ' +
      '*nitrous oxide|laughing gas|N2O|=Lachgas|Distickstoffmonoxid; *hydrogen sulfide|H2S|=Schwefelwasserstoff|hydrogen sulphide; *ethane|=Ethan|C2H6; ' +
      '*sulfur dioxide|SO2|=Schwefeldioxid|sulphur dioxide; *acetylene|ethyne|=Acetylen|Ethin|C2H2; *nitrogen dioxide|NO2|=Stickstoffdioxid; ' +
      '*ethylene|ethene|=Ethylen|Ethen|C2H4; *nitric oxide|nitrogen monoxide|NO|=Stickstoffmonoxid; *hydrogen chloride|HCl|=Chlorwasserstoff; ' +
      '*hydrogen cyanide|HCN|=Blausäure|Cyanwasserstoff; *sulfur hexafluoride|SF6|=Schwefelhexafluorid; *propylene|propene|=Propen; *formaldehyde|methanal|=Formaldehyd; ' +
      '*phosgene|=Phosgen; *deuterium|=Deuterium; *tritium|=Tritium; *silane|SiH4|=Silan; *CFC|freon|=FCKW|Freon; *hydrogen fluoride|HF|=Fluorwasserstoff; *arsine|AsH3|=Arsin; ' +
      '*dimethyl ether|=Dimethylether; *chloromethane|=Chlormethan; *biogas|=Biogas; *exhaust gas|exhaust|=Abgas|Abgase',
      { en: 'Water vapour: water is liquid at room temperature, but vapour exists in the air: your call.', de: 'Wasserdampf: Wasser ist bei Zimmertemperatur flüssig, aber Dampf gibt es in der Luft: Ihr Entscheid.' }),
    Q('thermal-insulators', 'heat', 'A good thermal insulator', 'Ein guter Wärmeisolator',
      'air|=Luft; wool|=Wolle|sheep wool|Schafwolle; polystyrene|styrofoam|=Styropor|EPS|Polystyrol; down|feathers|=Daunen|Federn|down jacket|Daunenjacke; fur|=Fell|Pelz; ' +
      'glass wool|fibreglass|=Glaswolle|fiberglass; cork|=Kork; wood|=Holz; vacuum|thermos flask|=Vakuum|Thermosflasche|thermos|vacuum flask|Thermoskanne; foam|=Schaumstoff; ' +
      'snow|=Schnee|igloo|Iglu; fat|blubber|=Fett|Speck; plastic|=Kunststoff|Plastik; *aerogel|=Aerogel; *mineral wool|rock wool|=Steinwolle|Mineralwolle; *straw|=Stroh; ' +
      '*polyurethane foam|PU foam|=PU-Schaum|Polyurethan; *double glazing|=Doppelverglasung|Isolierglas|Dreifachverglasung; *brick|=Backstein|Ziegel; *cotton|=Baumwolle; ' +
      '*fleece|=Fleece; *paper|newspaper|=Papier|Zeitung; *cardboard|=Karton; *rubber|=Gummi; *ceramic|=Keramik; *clothes|clothing|=Kleidung|Kleider; *blanket|=Decke|Wolldecke; ' +
      '*duvet|=Bettdecke|Duvet; *hair|=Haare; *wetsuit|neoprene|=Neopren|Neoprenanzug; *space blanket|emergency blanket|=Rettungsdecke; *hemp|=Hanf; *cellulose|=Zellulose; ' +
      '*sawdust|=Sägemehl; *leather|=Leder; *oven glove|=Topflappen; *perlite|=Perlit; *sheepskin|=Schaffell'),
    Q('freezing-water', 'heat', 'Something that happens because water expands when it freezes', 'Etwas, das geschieht, weil sich Wasser beim Gefrieren ausdehnt',
      'ice floats|=Eis schwimmt|ice cubes float|Eiswürfel schwimmen; burst pipes|=geplatzte Leitungen|Rohrbruch|frozen pipes|Rohre platzen|geplatzte Rohre; ' +
      'potholes|=Schlaglöcher|Schlagloch; frost weathering|rocks split|=Frostsprengung|Felsen spalten|Steinschlag; ' +
      'bottle bursts in the freezer|=Flasche platzt im Tiefkühler|Flasche platzt|geplatzte Flasche; lakes freeze from the top|=Seen gefrieren von oben|Eis auf dem See; ' +
      'iceberg|=Eisberg|icebergs|Eisberge; *frost heave|=Frosthebung; *splitting stone in quarries|=Steine spalten; *ice wedges|=Eiskeile; *car radiator bursts|=Kühler platzt; ' +
      '*fish survive winter|=Fische überleben den Winter; *cracked roads|=Risse in der Strasse; *frost damage|=Frostschäden; *rockfall|=Felssturz; ' +
      '*frozen water bottle bulges|=Flasche wölbt sich; *ice cube tray bulges|=Eiswürfel wölben sich; *frozen soda can|=Dose platzt; ' +
      '*cells burst|frostbite|=Zellen platzen|Erfrierung; *frozen fruit goes mushy|=Früchte werden matschig; *sea ice|pack ice|=Packeis|Meereis; ' +
      '*glacier erosion|=Gletschererosion; *frozen ground lifts|=Frostboden; *wall cracks|=Mauerrisse; *ice shelves|=Schelfeis; *antifreeze|=Frostschutzmittel; ' +
      '*watering hose bursts|=Gartenschlauch platzt'),
    Q('pressure-units', 'heat', 'A unit of pressure', 'Eine Druckeinheit',
      'pascal|Pa|pascals|=Pascal; hectopascal|hPa|hectopascals|=Hektopascal; kilopascal|kPa|=Kilopascal; bar|=Bar; millibar|mbar|millibars|=Millibar; ' +
      'atmosphere|atm|=Atmosphäre|atmospheres|standard atmosphere|physikalische Atmosphäre; psi|pounds per square inch; ' +
      'millimetre of mercury|mmHg|torr|=Millimeter Quecksilbersäule|millimeters of mercury|Torr; ' +
      '*newton per square metre|N/m2|N/m²|newtons per square metre|=Newton pro Quadratmeter; *metre of water|mWS|=Meter Wassersäule|mH2O; ' +
      '*inch of mercury|inHg|inches of mercury; *technical atmosphere|at|=technische Atmosphäre; *megapascal|MPa|=Megapascal; *gigapascal|GPa; ' +
      '*millimetre of water|mmH2O|=Millimeter Wassersäule; *centimetre of water|cmH2O; *ksi; *kilogram-force per square centimetre|kgf/cm2|=Kilopond pro Quadratzentimeter; ' +
      '*barye; *microbar|µbar; *decibar|dbar; *pieze; *joule per cubic metre|J/m3|=Joule pro Kubikmeter'),
    Q('low-expansion', 'heat', 'A material used because it hardly expands when heated', 'Ein Material, das gebraucht wird, weil es sich beim Erwärmen kaum ausdehnt',
      'Pyrex|borosilicate glass|=Borosilikatglas|borosilicate|Jenaer Glas|Duran; invar|=Invar; quartz glass|fused silica|=Quarzglas|fused quartz|Kieselglas; ' +
      'glass ceramic|ceran|=Glaskeramik|Ceranfeld|ceramic hob|Ceran; *Zerodur; *carbon fibre|carbon|=Kohlefaser|Carbon|carbon fiber|CFRP|Kohlenstofffaser; ' +
      '*cordierite|=Cordierit; *ceramic|=Keramik; *ULE glass|ULE; *Kovar; *super invar|=Super-Invar; *Elinvar; *Kevlar|aramid|=Aramid; *diamond|=Diamant; ' +
      '*silicon carbide|SiC|=Siliziumkarbid; *silicon|=Silizium; *tungsten|=Wolfram; *molybdenum|=Molybdän; *porcelain|=Porzellan; *graphite|=Graphit; ' +
      '*zirconium tungstate|=Zirkoniumwolframat; *wood along the grain|=Holz in Faserrichtung; *Macor; *beta-eucryptite|=Beta-Eukryptit'),
    Q('below-zero', 'heat', 'Something colder than 0 °C', 'Etwas, das kälter als 0 °C ist',
      'ice|=Eis|ice cube|ice cubes|Eiswürfel; freezer|=Gefrierschrank|Tiefkühler|Gefriertruhe|Tiefkühltruhe|Gefrierfach; dry ice|=Trockeneis; ' +
      'liquid nitrogen|=flüssiger Stickstoff; liquid helium|=flüssiges Helium; Antarctica|=Antarktis|Antarktika; North Pole|=Nordpol|Arctic|Arktis; South Pole|=Südpol; ' +
      'space|outer space|=Weltall|Weltraum|All; Pluto; Mars; stratosphere|=Stratosphäre; snow|=Schnee|snowman|Schneemann; ice cream|=Glace|Eiscreme|Speiseeis; ' +
      '*glacier ice|=Gletschereis|glacier|Gletscher; *comet|=Komet; *MRI magnet|=MRI-Magnet|MRT-Magnet; *cosmic background radiation|=kosmische Hintergrundstrahlung; ' +
      '*Neptune|=Neptun; *Boomerang Nebula|=Bumerangnebel; *Bose-Einstein condensate|=Bose-Einstein-Kondensat; *Moon at night|=Mond in der Nacht; *Siberia|=Sibirien; ' +
      '*frozen food|=Tiefkühlkost|Tiefkühlpizza; *ice rink|=Eisbahn|Eisfeld; *Greenland|=Grönland; *Mount Everest|Everest; *Jungfraujoch; *mountain top|=Berggipfel; ' +
      '*icicle|=Eiszapfen; *hail|=Hagel; *frost|=Frost|Raureif; *winter night|=Winternacht; *Uranus; *Jupiter; *Saturn; *Titan; *Europa; *clouds|=Wolken; ' +
      '*cold pack|=Kühlpack|Kühlakku; *liquid oxygen|=flüssiger Sauerstoff; *superconductor|=Supraleiter; *Oymyakon|Jakutsk|Yakutsk; ' +
      '*airplane outside air|cruising altitude|=Reiseflughöhe; *Antarctic Vostok station|Vostok|=Wostok; *slushie|=Slush; *frozen lake|=gefrorener See; *permafrost|=Permafrost; ' +
      '*Kuiper belt|=Kuipergürtel; *interstellar gas|=interstellares Gas; *cryogenics|=Kryotechnik'),
    Q('heat-capacity', 'heat', 'A substance with a higher specific heat capacity than iron', 'Ein Stoff mit grösserer spezifischer Wärmekapazität als Eisen',
      'water|=Wasser; ice|=Eis; air|=Luft; wood|=Holz; aluminium|aluminum|=Aluminium; oil|=Öl|olive oil|Olivenöl; ethanol|alcohol|=Alkohol|Ethanol; *glass|=Glas; ' +
      '*concrete|=Beton; *hydrogen|=Wasserstoff; *helium|=Helium; *ammonia|=Ammoniak; *lithium|=Lithium; *magnesium|=Magnesium; *sodium|=Natrium; *paraffin|wax|=Wachs|Paraffin; ' +
      '*human body|=menschlicher Körper|Mensch|Körper; *sand|=Sand; *steam|=Wasserdampf|water vapour|Dampf; *brick|=Backstein|Ziegel; *stone|granite|rock|=Stein|Granit; ' +
      '*plastic|=Kunststoff; *rubber|=Gummi; *salt water|sea water|=Salzwasser|Meerwasser; *milk|=Milch; *oxygen|=Sauerstoff; *nitrogen|=Stickstoff; *methane|=Methan; ' +
      '*carbon dioxide|=Kohlendioxid; *beryllium|=Beryllium; *carbon|graphite|=Kohlenstoff|Graphit; *silicon|=Silizium; *diamond|=Diamant; *soil|earth|=Erde; ' +
      '*petrol|gasoline|=Benzin; *glycerol|glycerine|=Glycerin; *ceramic|=Keramik; *styrofoam|=Styropor; *paper|=Papier; *cotton|=Baumwolle; *meat|=Fleisch; *potato|=Kartoffel; ' +
      '*soup|=Suppe; *vegetable oil|=Pflanzenöl; *antifreeze|=Frostschutzmittel',
      { en: 'Iron: about 450 J/(kg·K). Copper, lead, silver and gold have less: wrong.', de: 'Eisen: etwa 450 J/(kg·K). Kupfer, Blei, Silber und Gold haben weniger: falsch.' }),
    Q('heat-losses', 'heat', 'A process in which energy is “lost” as heat', 'Ein Vorgang, bei dem Energie als Wärme «verloren» geht',
      'friction|=Reibung; braking|=Bremsen|brakes|Bremse; air resistance|=Luftwiderstand|drag; ' +
      'current in a wire|=Strom in einem Draht|electric current|Joule heating|resistance|Stromwärme|Joulesche Wärme|Widerstand; ' +
      'light bulb|=Glühbirne|incandescent bulb|Glühlampe; car engine|=Automotor|engine|Motor|Verbrennungsmotor; power line losses|=Leitungsverluste|power lines|Stromleitungen; ' +
      'transformer|=Transformator|Trafo; computer|laptop|=Computer|Laptop; charging a phone|=Handy laden|phone|charger|Handy|Ladegerät; ' +
      'inelastic collision|=unelastischer Stoss|crash|Unfall; bouncing ball|=springender Ball; pendulum|=Pendel; muscles|=Muskeln|exercise|sport|Sport|Bewegung; ' +
      '*rolling tyres|=rollende Reifen; *eddy currents|=Wirbelströme; *hysteresis|=Hysterese; *absorbed sound|=Schallabsorption; *power plant|=Kraftwerk; ' +
      '*electric motor|=Elektromotor; *LED|=Leuchtdiode; *television|TV|=Fernseher; *fridge|=Kühlschrank; *rubbing hands|=Hände reiben; *drilling|=Bohren; *sawing|=Sägen; ' +
      '*cycling|=Velofahren|Radfahren; *walking|running|=Gehen|Laufen; *battery|=Batterie; *digestion|metabolism|=Verdauung|Stoffwechsel; ' +
      '*meteor entering atmosphere|re-entry|=Wiedereintritt|Sternschnuppe; *bending a wire|=Draht biegen; *hammering|=Hämmern; *skidding|=Schleudern; ' +
      '*viscosity|stirring|=Rühren; *loudspeaker|=Lautsprecher; *server|data centre|=Rechenzentrum; *CPU|processor|=Prozessor; *sliding down a slide|=Rutschen'),

    // ---------------------------------------------------------------- modern physics
    Q('particles', 'modern', 'An elementary particle of the Standard Model', 'Ein Elementarteilchen des Standardmodells',
      'electron|=Elektron|electrons|Elektronen; photon|photons|=Photon|Photonen|Lichtteilchen|Foton; up quark|up|u quark|=Up-Quark; down quark|down|d quark|=Down-Quark; ' +
      'neutrino|electron neutrino|=Elektron-Neutrino|neutrinos|Neutrino|Elektronneutrino; gluon|gluons|=Gluon|Gluonen; ' +
      'Higgs boson|Higgs|=Higgs-Boson|Higgs particle|God particle|Higgs-Teilchen; muon|=Myon|muons|Myonen|Müon; quark|quarks|=Quark|Quarks; *tau|tauon|tau lepton|=Tau|Tauon; ' +
      '*strange quark|strange|s quark|=Strange-Quark; *charm quark|charm|c quark|=Charm-Quark; *bottom quark|bottom|beauty|b quark|=Bottom-Quark; ' +
      '*top quark|top|t quark|=Top-Quark; *muon neutrino|=Myon-Neutrino|Myonneutrino; *tau neutrino|=Tau-Neutrino|Tauneutrino; *W boson|W|=W-Boson; *Z boson|Z|=Z-Boson|Z0; ' +
      '*positron|antielectron|=Positron; *antiquark|=Antiquark; *antineutrino|=Antineutrino; *lepton|leptons|=Lepton; *boson|gauge boson|=Boson|Eichboson; *fermion|=Fermion; ' +
      '*antimuon|=Antimyon; *graviton|=Graviton',
      { en: 'Protons and neutrons are made of quarks: wrong. Antiparticles (the positron): your call.', de: 'Protonen und Neutronen bestehen aus Quarks: falsch. Antiteilchen (das Positron): Ihr Entscheid.' }),
    Q('isotopes', 'modern', 'A radioactive isotope used in everyday life, medicine or science', 'Ein radioaktives Isotop aus Alltag, Medizin oder Forschung',
      'carbon-14|C-14|C14|=Kohlenstoff-14|radiocarbon|Radiokarbon|C-14-Methode; uranium-235|U-235|=Uran-235|Uran; uranium-238|U-238|=Uran-238; ' +
      'plutonium-239|Pu-239|=Plutonium|plutonium|Plutonium-239; iodine-131|I-131|=Iod-131|Jod-131|Jod|Iod; cobalt-60|Co-60|=Kobalt-60|Cobalt-60; radon-222|radon|Rn-222|=Radon; ' +
      'americium-241|Am-241|=Americium|americium; technetium-99m|Tc-99m|=Technetium|technetium|Technetium-99m; potassium-40|K-40|=Kalium-40; tritium|hydrogen-3|H-3|=Tritium; ' +
      'caesium-137|cesium-137|Cs-137|=Cäsium-137|Caesium; *fluorine-18|F-18|=Fluor-18; *strontium-90|Sr-90|=Strontium-90; *polonium-210|Po-210|=Polonium; ' +
      '*thorium-232|Th-232|=Thorium; *radium-226|Ra-226|radium|=Radium; *krypton-85|Kr-85; *lutetium-177|Lu-177; *iodine-125|I-125|=Iod-125; *iridium-192|Ir-192; ' +
      '*phosphorus-32|P-32|=Phosphor-32; *beryllium-10|Be-10; *chlorine-36|Cl-36; *xenon-133|Xe-133; *gallium-67|Ga-67; *thallium-201|Tl-201; *yttrium-90|Y-90; ' +
      '*radium-223|Ra-223; *plutonium-238|Pu-238; *californium-252|Cf-252; *nickel-63|Ni-63; *sodium-22|Na-22|=Natrium-22; *oxygen-15|O-15; *carbon-11|C-11; *uranium-233|U-233; ' +
      '*argon-40|Ar-40; *lead-210|Pb-210|=Blei-210; *radon-220|thoron|Rn-220',
      { en: 'Uranium or plutonium without a mass number: count it as the main isotope.', de: 'Uran oder Plutonium ohne Massenzahl: als wichtigstes Isotop zählen.' }),
    Q('nobel', 'modern', 'A winner of the Nobel Prize in Physics', 'Eine Person mit dem Nobelpreis für Physik',
      'Einstein|Albert Einstein; Marie Curie|Curie|Marie Skłodowska-Curie|Madame Curie; Pierre Curie; Bohr|Niels Bohr; Planck|Max Planck; ' +
      'Röntgen|Roentgen|Wilhelm Röntgen|Wilhelm Conrad Röntgen; Heisenberg|Werner Heisenberg; Schrödinger|Schroedinger|Erwin Schrödinger; Dirac|Paul Dirac; Fermi|Enrico Fermi; ' +
      'Feynman|Richard Feynman; Pauli|Wolfgang Pauli; Becquerel|Henri Becquerel; de Broglie|Broglie|Louis de Broglie; Higgs|Peter Higgs; *Englert|François Englert; ' +
      '*Michelson|Albert Michelson; *Lorentz|Hendrik Lorentz; *Zeeman|Pieter Zeeman; *J. J. Thomson|JJ Thomson|Joseph John Thomson; *Millikan|Robert Millikan; ' +
      '*Compton|Arthur Compton; *Chadwick|James Chadwick; *Born|Max Born; *Goeppert Mayer|Maria Goeppert Mayer; *Strickland|Donna Strickland; *Ghez|Andrea Ghez; ' +
      '*Penrose|Roger Penrose; *Mayor|Michel Mayor; *Queloz|Didier Queloz; *Agostini|Pierre Agostini; *L’Huillier|LHuillier|Anne L’Huillier; *Hinton|Geoffrey Hinton; ' +
      '*Hopfield|John Hopfield; *Bardeen|John Bardeen; *Shockley|William Shockley; *Hess|Victor Hess; *Laue|von Laue|Max von Laue; *Wien|Wilhelm Wien; ' +
      '*Marconi|Guglielmo Marconi; *Braun|Ferdinand Braun; *Rabi|Isidor Rabi; *Bloch|Felix Bloch; *Gell-Mann|Murray Gell-Mann; *Weinberg|Steven Weinberg; *Salam|Abdus Salam; ' +
      '*Glashow|Sheldon Glashow; *Bednorz|Georg Bednorz; *Müller|Alex Müller|Karl Alexander Müller; *Rubbia|Carlo Rubbia; *van der Meer|Simon van der Meer; ' +
      '*Kamerlingh Onnes|Heike Kamerlingh Onnes; *Lenard|Philipp Lenard; *Stark|Johannes Stark; *Raman|C. V. Raman; *Rayleigh|Lord Rayleigh; ' +
      '*Bragg|William Bragg|Lawrence Bragg; *Franck|James Franck; *Hertz|Gustav Hertz; *Wilson|C. T. R. Wilson; *Anderson|Carl Anderson; *Yukawa|Hideki Yukawa; ' +
      '*Powell|Cecil Powell; *Cherenkov|Tscherenkow; *Landau|Lev Landau; *Townes|Charles Townes; *Basov; *Prokhorov; *Bethe|Hans Bethe; *Josephson; *Esaki; *Giaever; ' +
      '*Chandrasekhar; *Fowler; *Klitzing|von Klitzing|Klaus von Klitzing; *Binnig|Gerd Binnig; *Rohrer|Heinrich Rohrer; *Ruska|Ernst Ruska; *Lederman; *Schwartz; *Steinberger; ' +
      '*Ramsey; *Dehmelt; *Paul|Wolfgang Paul; *Charpak|Georges Charpak; *de Gennes; *Hulse; *Taylor; *Perl; *Reines; *Chu|Steven Chu; *Cohen-Tannoudji; *Phillips; *Laughlin; ' +
      '*Störmer; *Tsui; *’t Hooft; *Veltman; *Alferov; *Kroemer; *Kilby; *Cornell; *Ketterle|Wolfgang Ketterle; *Wieman; *Davis; *Koshiba; *Giacconi; *Abrikosov; *Ginzburg; ' +
      '*Leggett; *Gross; *Politzer; *Wilczek; *Glauber; *Hall; *Hänsch|Theodor Hänsch; *Mather; *Smoot; *Fert; *Grünberg; *Nambu; *Kobayashi; *Maskawa; *Kao|Charles Kao; ' +
      '*Boyle; *Smith; *Geim|Andre Geim; *Novoselov; *Perlmutter|Saul Perlmutter; *Schmidt|Brian Schmidt; *Riess|Adam Riess; *Haroche; *Wineland; *Akasaki; *Amano; ' +
      '*Nakamura|Shuji Nakamura; *Kajita; *McDonald|Arthur McDonald; *Thouless; *Haldane; *Kosterlitz; *Weiss|Rainer Weiss; *Barish; *Thorne|Kip Thorne; *Ashkin; *Mourou; ' +
      '*Peebles; *Genzel|Reinhard Genzel; *Manabe; *Hasselmann; *Parisi|Giorgio Parisi; *Aspect|Alain Aspect; *Clauser; *Zeilinger|Anton Zeilinger; *Krausz|Ferenc Krausz; ' +
      '*Thomson|George Paget Thomson; *Stern|Otto Stern; *Purcell; *Lamb|Willis Lamb; *Kusch; *Brattain; *Lee|Tsung-Dao Lee; *Yang|Chen Ning Yang; *Mössbauer|Moessbauer; ' +
      '*Hofstadter; *Wigner; *Tamm; *Frank; *Segrè; *Chamberlain; *Glaser; *Alvarez; *Kastler; *Gabor|Dennis Gabor; *Néel; *Alfvén; *Ryle; *Hewish; *Aage Bohr; *Mottelson; ' +
      '*Rainwater; *Richter|Burton Richter; *Ting|Samuel Ting; *Penzias; *Robert Wilson|Robert Woodrow Wilson; *Cronin; *Fitch; *Bloembergen; *Schawlow; *Siegbahn; *Mott; ' +
      '*Van Vleck|van Vleck; *Kapitsa|Kapitza; *Cockcroft; *Walton; *Clarke|John Clarke; *Devoret|Michel Devoret; *Martinis|John Martinis; *Halzen|Francis Halzen',
      { en: 'Rutherford won the Nobel Prize in Chemistry; Hawking never won it: both wrong. Check other names against nobelprize.org.', de: 'Rutherford erhielt den Nobelpreis für Chemie, Hawking nie einen: beide falsch. Andere Namen auf nobelprize.org prüfen.' }),
    Q('photon-uses', 'modern', 'An application of the photoelectric effect or of single photons', 'Eine Anwendung des Photoeffekts oder einzelner Photonen',
      'solar cell|solar panel|=Solarzelle|solar panels|photovoltaics|Solarpanel|Photovoltaik|Fotovoltaik|Solarmodul; ' +
      'camera sensor|CCD|CMOS|=Kamerasensor|Bildsensor|image sensor|digital camera|Digitalkamera; light sensor|=Lichtsensor|Dämmerungsschalter|light barrier|Lichtschranke; ' +
      'photomultiplier|=Photomultiplier|PMT|Sekundärelektronenvervielfacher; night vision|=Nachtsichtgerät|night vision goggles|Restlichtverstärker; ' +
      'barcode scanner|=Barcodescanner; laser|=Laser; LED|=Leuchtdiode; smoke detector|=Rauchmelder; photodiode|=Photodiode|Fotodiode; ' +
      '*light meter|=Belichtungsmesser|exposure meter; *X-ray detector|=Röntgendetektor; *PET scanner|PET|=PET-Scanner; *fibre optic receiver|=Glasfaser; ' +
      '*pulse oximeter|=Pulsoximeter; *automatic door|=automatische Tür; *phototube|photocell|=Fotozelle|Photozelle; ' +
      '*quantum cryptography|quantum key distribution|=Quantenkryptographie; *single photon detector|=Einzelphotonendetektor; *phone camera|=Handykamera; *webcam; ' +
      '*photoelectron spectroscopy|XPS|=Photoelektronenspektroskopie; *photocopier|=Kopierer; *street lights|=Strassenbeleuchtung; ' +
      '*remote control receiver|=Fernbedienungsempfänger; *ambient light sensor|=Umgebungslichtsensor; *telescope camera|=Teleskopkamera; *space probe|=Raumsonde; ' +
      '*photosynthesis|=Photosynthese|Fotosynthese; *eye|retina|=Auge|Netzhaut; *film photography|photographic film|=Fotofilm|Film; *quantum computer|=Quantencomputer; ' +
      '*lidar|LIDAR; *optical mouse|=optische Maus; *spectrometer|=Spektrometer'),
    Q('ionising', 'modern', 'Something that gives off ionising radiation', 'Etwas, das ionisierende Strahlung abgibt',
      'X-ray machine|X-ray|=Röntgengerät|Röntgen|X-rays|Röntgenstrahlung; nuclear power plant|=Kernkraftwerk|AKW|nuclear reactor|Atomkraftwerk|Kernreaktor; uranium|=Uran; ' +
      'radon|=Radon; Sun|=Sonne; cosmic rays|=kosmische Strahlung|Höhenstrahlung; nuclear bomb|atomic bomb|=Atombombe; smoke detector|=Rauchmelder; ' +
      'banana|bananas|=Banane|Bananen; granite|=Granit; CT scanner|CT|=Computertomograph|CT-Scanner; radioactive waste|=radioaktiver Abfall|Atommüll|nuclear waste; ' +
      '*watch dial|radium dial|=Leuchtzifferblatt; *Brazil nuts|=Paranüsse; *uranium glass|=Uranglas; *gas mantle|=Glühstrumpf; *cigarettes|=Zigaretten|tobacco|Tabak; ' +
      '*human body|=menschlicher Körper|Mensch; *flight|aeroplane|=Flug|Flugzeug; *PET scan|PET; *Chernobyl|Fukushima|=Tschernobyl; *plutonium|=Plutonium; *radium|=Radium; ' +
      '*cobalt-60|=Kobalt-60; *caesium-137|=Cäsium-137; *tritium exit sign|tritium|=Tritium; *thorium|=Thorium; *potassium|=Kalium; ' +
      '*radiotherapy|cancer therapy|=Strahlentherapie; *particle accelerator|=Teilchenbeschleuniger; *supernova|=Supernova; *black hole|=Schwarzes Loch; ' +
      '*Geiger counter source|radioactive source|=radioaktives Präparat; *old TV|cathode ray tube|=Röhrenfernseher|Braunsche Röhre; *airport scanner|=Gepäckscanner; ' +
      '*fertiliser|fertilizer|=Dünger; *rocks|stone|=Gestein; *soil|=Erdboden; *thunderstorm|lightning|=Gewitter|Blitz; *nuclear submarine|=Atom-U-Boot'),
    Q('experiments', 'modern', 'A famous experiment of modern physics', 'Ein berühmtes Experiment der modernen Physik',
      'double-slit experiment|double slit|=Doppelspalt|Doppelspaltexperiment|Young’s experiment|Youngs double slit|Doppelspaltversuch; ' +
      'photoelectric effect|=Photoeffekt|Fotoeffekt|Hallwachs|Hallwachs-Effekt|photoelektrischer Effekt; ' +
      'Rutherford scattering|gold foil|Geiger-Marsden|=Rutherford-Versuch|Streuversuch|gold foil experiment|Rutherford experiment|Rutherfordscher Streuversuch|Goldfolienversuch; ' +
      'Millikan oil drop|oil drop|=Millikan-Versuch|Öltröpfchenversuch|Millikan; ' +
      'Michelson-Morley|Michelson|Michelson interferometer|=Michelson-Morley-Experiment|Michelson-Versuch; Stern-Gerlach|=Stern-Gerlach-Versuch; ' +
      'Franck-Hertz|=Franck-Hertz-Versuch; Compton scattering|Compton|=Compton-Effekt|Comptonstreuung; Higgs discovery|LHC|=Higgs-Entdeckung|Higgs-Nachweis; ' +
      'LIGO|gravitational waves|=Gravitationswellen|Gravitationswellennachweis; *Davisson-Germer|electron diffraction|=Elektronenbeugung; ' +
      '*Bell test|=Bell-Test|Bellsche Ungleichung; *Hafele-Keating|atomic clocks on planes|=Atomuhren im Flugzeug; *Pound-Rebka; *Wu experiment|=Wu-Experiment; ' +
      '*Cowan-Reines|neutrino detection|=Neutrino-Nachweis; *Aspect|Alain Aspect; *Cavendish|=Cavendish-Experiment|Gravitationswaage; ' +
      '*Thomson cathode ray|cathode rays|discovery of the electron|=Kathodenstrahlen|Entdeckung des Elektrons; ' +
      '*Becquerel radioactivity|discovery of radioactivity|=Entdeckung der Radioaktivität; *Röntgen X-rays|discovery of X-rays|=Entdeckung der Röntgenstrahlung; ' +
      '*Chadwick neutron|discovery of the neutron|=Entdeckung des Neutrons; *Hahn fission|nuclear fission|=Kernspaltung|Hahn-Strassmann; ' +
      '*Chicago Pile|first reactor|=erster Kernreaktor; *Event Horizon Telescope|black hole image|=Bild eines Schwarzen Lochs; ' +
      '*Eddington eclipse|solar eclipse 1919|=Sonnenfinsternis 1919; *quantum eraser|=Quantenradierer; *Schrödinger’s cat|=Schrödingers Katze; ' +
      '*Zeilinger teleportation|quantum teleportation|=Quantenteleportation; *Bose-Einstein condensate|=Bose-Einstein-Kondensat; ' +
      '*Kamiokande neutrino oscillation|neutrino oscillations|=Neutrinooszillation; *Penzias Wilson|cosmic microwave background|=Hintergrundstrahlung; ' +
      '*Lamb shift|=Lamb-Verschiebung; *Aharonov-Bohm|=Aharonov-Bohm-Effekt; *Meissner effect|=Meissner-Ochsenfeld-Effekt; *quantum Hall effect|=Quanten-Hall-Effekt; ' +
      '*Fizeau|=Fizeau-Versuch; *muon g-2|g-2|=g-2-Experiment'),
    Q('labs', 'modern', 'A particle accelerator or a large physics laboratory', 'Ein Teilchenbeschleuniger oder ein grosses Physiklabor',
      'CERN; LHC|Large Hadron Collider|=Grosser Hadronen-Speicherring; PSI|Paul Scherrer Institut|Paul Scherrer Institute; Fermilab|Fermi National Accelerator Laboratory; ' +
      'SLAC|Stanford Linear Accelerator; DESY|Deutsches Elektronen-Synchrotron; LEP|Large Electron-Positron Collider; Tevatron; ITER; LIGO; ' +
      '*Brookhaven|Brookhaven National Laboratory|BNL; *RHIC; *KEK; *SwissFEL; *ESRF; *J-PARC; *GSI|FAIR|=GSI Helmholtzzentrum; *Super-Kamiokande|Kamiokande|Super-K; *IceCube; ' +
      '*Virgo; *ESS|European Spallation Source; *JET|Joint European Torus; *Wendelstein 7-X|Wendelstein|W7-X; *Los Alamos|Los Alamos National Laboratory|LANL; ' +
      '*Lawrence Livermore|LLNL|National Ignition Facility|NIF; *Argonne; *Oak Ridge|ORNL; *Berkeley Lab|LBNL|Lawrence Berkeley; *Jefferson Lab|JLab|CEBAF; ' +
      '*SPS|Super Proton Synchrotron; *Swiss Light Source|SLS; *European XFEL|XFEL; *ILL|Institut Laue-Langevin; *Gran Sasso|LNGS; *SNOLAB|SNO|Sudbury; *Daya Bay; *BESSY; ' +
      '*Diamond Light Source|Diamond; *Max Planck Institute|MPI|=Max-Planck-Institut; *PTB|=Physikalisch-Technische Bundesanstalt; *NIST; *ALMA; *ESO|VLT|Very Large Telescope; ' +
      '*JWST|James Webb|James Webb Space Telescope; *Hubble|Hubble Space Telescope; *KAGRA; *Baikal; *KATRIN; *ISOLDE; *Belle|SuperKEKB; *BaBar; *HERA'),
    Q('relativity', 'modern', 'A prediction or effect of the theory of relativity', 'Eine Vorhersage oder ein Effekt der Relativitätstheorie',
      'time dilation|=Zeitdilatation|Zeitdehnung; length contraction|=Längenkontraktion|Lorentz contraction|Lorentzkontraktion; ' +
      'E = mc2|E=mc²|mass-energy equivalence|=Masse-Energie-Äquivalenz|emc2|Äquivalenz von Masse und Energie; ' +
      'speed of light limit|=Lichtgeschwindigkeit als Grenze|nothing faster than light|nichts ist schneller als Licht|maximale Geschwindigkeit; ' +
      'twin paradox|=Zwillingsparadoxon|Zwillingsparadox; GPS corrections|GPS|=GPS-Korrektur; black holes|black hole|=Schwarzes Loch|Schwarze Löcher; ' +
      'gravitational waves|=Gravitationswellen|gravitational wave|Gravitationswelle; gravitational lensing|=Gravitationslinse|gravitational lens|Gravitationslinseneffekt; ' +
      'light bending|=Lichtablenkung|deflection of light|Lichtablenkung an der Sonne; relativity of simultaneity|=Relativität der Gleichzeitigkeit; ' +
      '*gravitational redshift|=Gravitationsrotverschiebung; *perihelion of Mercury|=Periheldrehung des Merkur|Mercury perihelion|Periheldrehung; ' +
      '*frame dragging|=Lense-Thirring-Effekt|Lense-Thirring; *Shapiro delay|=Shapiro-Verzögerung; *muons reaching the ground|muons|=Myonen|Myonenzerfall; ' +
      '*relativistic mass|=relativistische Masse|mass increase|Massenzunahme; *expanding universe|=Expansion des Universums; ' +
      '*gravitational time dilation|=gravitative Zeitdilatation; *wormhole|wormholes|=Wurmloch; *event horizon|=Ereignishorizont; *Big Bang|=Urknall; ' +
      '*relativistic Doppler effect|=relativistischer Dopplereffekt; *spacetime curvature|curved spacetime|=Raumzeitkrümmung|gekrümmte Raumzeit; *Einstein ring; ' +
      '*atomic clocks run differently|=Atomuhren gehen unterschiedlich; *particle lifetime|=Lebensdauer von Teilchen; *binding energy|mass defect|=Massendefekt|Bindungsenergie; ' +
      '*antimatter|=Antimaterie; *magnetism from electricity|=Magnetismus als relativistischer Effekt; *gold colour|=Farbe von Gold; *light cone|=Lichtkegel; ' +
      '*spacetime|=Raumzeit; *equivalence principle|=Äquivalenzprinzip; *neutron stars|=Neutronenstern; *cosmological constant|dark energy|=dunkle Energie'),
    Q('prefixes', 'modern', 'An SI prefix', 'Ein SI-Vorsatz (Präfix)',
      'kilo|k|=Kilo; mega|M|=Mega; giga|G|=Giga; tera|T|=Tera; centi|c|=Zenti; milli|m|=Milli; micro|µ|=Mikro; nano|n|=Nano; deci|d|=Dezi; hecto|h|=Hekto; deca|deka|da|=Deka; ' +
      'peta|P|=Peta; exa|E|=Exa; pico|p|=Piko; femto|f|=Femto; *atto|a|=Atto; *zetta|Z|=Zetta; *yotta|Y|=Yotta; *zepto|z|=Zepto; *yocto|y|=Yokto|Yocto; *ronna|R|=Ronna; ' +
      '*quetta|Q|=Quetta; *ronto|r|=Ronto; *quecto|q|=Quekto|Quecto'),
    Q('constants', 'modern', 'A natural constant', 'Eine Naturkonstante',
      'speed of light|c|=Lichtgeschwindigkeit|c0|speed of light in vacuum|Vakuumlichtgeschwindigkeit; gravitational constant|G|=Gravitationskonstante|Newton’s constant|big G; ' +
      'Planck constant|h|=Plancksches Wirkungsquantum|Planck-Konstante|Planck’s constant|Plancksche Konstante|Wirkungsquantum; ' +
      'elementary charge|e|=Elementarladung|electron charge; Boltzmann constant|k|kB|=Boltzmann-Konstante|Boltzmannkonstante; ' +
      'Avogadro constant|NA|Avogadro number|=Avogadro-Konstante|Avogadrozahl|Avogadro-Zahl|Loschmidt-Zahl; ' +
      'electric constant|ε0|epsilon 0|vacuum permittivity|=elektrische Feldkonstante|permittivity of free space|Dielektrizitätskonstante|Influenzkonstante; ' +
      'magnetic constant|µ0|mu 0|vacuum permeability|=magnetische Feldkonstante|permeability of free space|Induktionskonstante; ' +
      'electron mass|me|=Elektronenmasse|Ruhemasse des Elektrons; *proton mass|mp|=Protonenmasse; *fine-structure constant|α|alpha|=Feinstrukturkonstante; ' +
      '*Rydberg constant|=Rydberg-Konstante; *Stefan-Boltzmann constant|σ|sigma|=Stefan-Boltzmann-Konstante; ' +
      '*gas constant|R|=Gaskonstante|universal gas constant|universelle Gaskonstante; *Faraday constant|F|=Faraday-Konstante; ' +
      '*reduced Planck constant|ħ|h bar|hbar|=reduziertes Plancksches Wirkungsquantum; *Bohr radius|=Bohrscher Radius|Bohr-Radius; *Wien constant|=Wiensche Konstante; ' +
      '*Hubble constant|=Hubble-Konstante; *cosmological constant|=kosmologische Konstante; *neutron mass|mn|=Neutronenmasse; *atomic mass unit|u|=atomare Masseneinheit; ' +
      '*Coulomb constant|=Coulomb-Konstante; *impedance of free space|Z0|=Wellenwiderstand des Vakuums; *Bohr magneton|=Bohrsches Magneton; ' +
      '*magnetic flux quantum|=magnetisches Flussquant; *von Klitzing constant|=Von-Klitzing-Konstante; *Josephson constant|=Josephson-Konstante; ' +
      '*Compton wavelength|=Compton-Wellenlänge; *Planck mass|=Planck-Masse; *Planck length|=Planck-Länge; *Loschmidt constant|=Loschmidt-Konstante; ' +
      '*Hartree energy|=Hartree-Energie; *classical electron radius|=klassischer Elektronenradius',
      { en: 'g = 9.81 m/s² is not a constant of nature: your call.', de: 'g = 9.81 m/s² ist keine Naturkonstante: Ihr Entscheid.' }),
    Q('lasers', 'modern', 'A use of lasers', 'Eine Anwendung von Lasern',
      'laser pointer|=Laserpointer|Laserzeiger; barcode scanner|=Barcodescanner|Kasse|supermarket checkout|Strichcodeleser; ' +
      'CD player|DVD|Blu-ray|=CD-Spieler|CD|DVD player|CD-Player|DVD-Player; eye surgery|LASIK|=Augenoperation|Augenlasern|laser eye surgery|Augenlaser; ' +
      'laser printer|=Laserdrucker; fibre optic internet|fiber optics|=Glasfaser|optical fibre|internet|Glasfaserinternet|Internet; ' +
      'laser cutting|=Laserschneiden|laser cutter|Lasercutter; welding|=Schweissen|laser welding|Laserschweissen; tattoo removal|=Tattooentfernung; ' +
      'hair removal|=Haarentfernung; laser show|=Lasershow; speed gun|rangefinder|=Laserpistole|Entfernungsmesser|laser distance meter|Lasermessgerät|Radarfalle; ' +
      'lidar|LIDAR|self-driving cars|=autonomes Fahren; *Moon distance|lunar laser ranging|=Mondentfernung; *LIGO; *laser cooling|=Laserkühlung; ' +
      '*holography|hologram|=Holographie|Hologramm|Holografie; *spectroscopy|=Spektroskopie; *optical tweezers|=optische Pinzette; *dentistry|=Zahnmedizin|Zahnarzt; ' +
      '*laser engraving|=Gravur|Lasergravur; *laser level|=Laserwasserwaage|Kreuzlinienlaser; *laser surgery|=Laserchirurgie; *skin treatment|=Hautbehandlung; ' +
      '*laser weapon|=Laserwaffe; *laser tag; *3D printing|=3D-Druck; *optical mouse|=optische Maus; *laser harp|=Laserharfe; *atomic clock|=Atomuhr; ' +
      '*nuclear fusion|NIF|=Kernfusion; *lithography|chip manufacturing|=Lithographie|Chipherstellung; *laser microphone|=Lasermikrofon; *military targeting|=Zielmarkierung; ' +
      '*planetarium|=Planetarium; *laser keyboard|=Lasertastatur; *Face ID|face recognition|=Gesichtserkennung; *speed of light measurement|=Lichtgeschwindigkeitsmessung; ' +
      '*astronomy guide star|=Leitstern; *laser acupuncture|=Laserakupunktur; *cleaning|laser cleaning|=Laserreinigung'),
    Q('radiation-units', 'modern', 'A unit for radiation or radioactivity', 'Eine Einheit für Strahlung oder Radioaktivität',
      'becquerel|Bq|becquerels|=Becquerel; sievert|Sv|mSv|millisievert|microsievert|µSv|=Sievert|Millisievert|Mikrosievert; gray|Gy|grays|=Gray; curie|Ci|curies|=Curie; ' +
      '*rem|millirem|mrem; *rad|rads; *roentgen|röntgen|R|=Röntgen; *counts per minute|cpm|=Impulse pro Minute|counts per second|cps|Impulse pro Sekunde; *UV index|=UV-Index; ' +
      '*sievert per hour|Sv/h|µSv/h|=Sievert pro Stunde|Mikrosievert pro Stunde; *becquerel per kilogram|Bq/kg|=Becquerel pro Kilogramm; ' +
      '*coulomb per kilogram|C/kg|=Coulomb pro Kilogramm; *banana equivalent dose|BED|=Bananen-Äquivalentdosis; *electronvolt|eV|=Elektronvolt; *rutherford|Rd; ' +
      '*watt per square metre|W/m2|=Watt pro Quadratmeter; *joule per kilogram|J/kg|=Joule pro Kilogramm; *Mache unit|=Mache-Einheit; ' +
      '*disintegrations per second|dps|=Zerfälle pro Sekunde'),
  ];

  root.ABSOLUTE_ZERO = { TOPICS, QUESTIONS };
  if (typeof module !== 'undefined') module.exports = { TOPICS, QUESTIONS };
})(typeof window !== 'undefined' ? window : globalThis);
