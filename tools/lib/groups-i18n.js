// Texts of the home groups and sub-groups, one line each: en | fr | de | es | pt-br | nl | pl | tr | it | cs | sv | da | ro | hu
// (machine-assisted translations like tools/i18n.js; corrections welcome). The key is "<category>.<sub-group id>" or "group.<id>".
const ORDER = ['en', 'fr', 'de', 'es', 'pt-br', 'nl', 'pl', 'tr', 'it', 'cs', 'sv', 'da', 'ro', 'hu'];

const LINES = {
  'group.everyday': 'Everyday | Au quotidien | Alltag | Día a día | Dia a dia | Dagelijks | Codzienność | Günlük | Quotidiano | Každodenní | Vardag | Hverdag | Cotidian | Mindennapok',
  'group.jobs': 'Jobs and tools | Métiers et outils | Jobs und Werkzeug | Trabajos y herramientas | Trabalhos e ferramentas | Banen en gereedschap | Prace i narzędzia | Meslekler ve aletler | Lavori e attrezzi | Práce a nářadí | Jobb och verktyg | Job og værktøj | Meserii și unelte | Munkák és szerszámok',
  'group.crime': 'Crime and police | Crime et police | Verbrechen und Polizei | Crimen y policía | Crime e polícia | Misdaad en politie | Przestępczość i policja | Suç ve polis | Crimine e polizia | Zločin a policie | Brott och polis | Kriminalitet og politi | Crimă și poliție | Bűnözés és rendőrség',
  other: 'Other | Autre | Sonstiges | Otros | Outros | Overig | Inne | Diğer | Altro | Ostatní | Övrigt | Andet | Altele | Egyéb',

  'vehicle-parts.engine': 'Engine and fluids | Moteur et fluides | Motor und Flüssigkeiten | Motor y fluidos | Motor e fluidos | Motor en vloeistoffen | Silnik i płyny | Motor ve sıvılar | Motore e fluidi | Motor a kapaliny | Motor och vätskor | Motor og væsker | Motor și fluide | Motor és folyadékok',
  'vehicle-parts.wheels': 'Wheels and brakes | Roues et freins | Räder und Bremsen | Ruedas y frenos | Rodas e freios | Wielen en remmen | Koła i hamulce | Tekerlekler ve frenler | Ruote e freni | Kola a brzdy | Hjul och bromsar | Hjul og bremser | Roți și frâne | Kerekek és fékek',
  'vehicle-parts.body': 'Body and lights | Carrosserie et éclairage | Karosserie und Licht | Carrocería y luces | Carroceria e luzes | Carrosserie en verlichting | Karoseria i oświetlenie | Kaporta ve aydınlatma | Carrozzeria e luci | Karoserie a světla | Kaross och ljus | Karosseri og lys | Caroserie și iluminare | Karosszéria és világítás',
  'vehicle-parts.repair': 'Repair and recovery | Réparation et dépannage | Reparatur und Pannenhilfe | Reparación y asistencia | Reparo e assistência | Reparatie en berging | Naprawa i holowanie | Onarım ve kurtarma | Riparazione e soccorso | Oprava a odtah | Reparation och bärgning | Reparation og bjærgning | Reparații și depanare | Javítás és mentés',
  'construction.hand': 'Hand tools | Outils à main | Handwerkzeug | Herramientas manuales | Ferramentas manuais | Handgereedschap | Narzędzia ręczne | El aletleri | Utensili manuali | Ruční nářadí | Handverktyg | Håndværktøj | Unelte de mână | Kéziszerszámok',
  'construction.power': 'Power tools and welding | Outils électriques et soudure | Elektrowerkzeug und Schweißen | Herramientas eléctricas y soldadura | Ferramentas elétricas e solda | Elektrisch gereedschap en lassen | Elektronarzędzia i spawanie | Elektrikli aletler ve kaynak | Elettroutensili e saldatura | Elektrické nářadí a svařování | Elverktyg och svetsning | Elværktøj og svejsning | Scule electrice și sudură | Elektromos szerszámok és hegesztés',
  'construction.site': 'Paint and site work | Peinture et chantier | Farbe und Baustelle | Pintura y obra | Tinta e obra | Verf en bouwplaats | Farby i budowa | Boya ve şantiye | Vernici e cantiere | Barvy a stavba | Färg och bygge | Maling og byggeplads | Vopsea și șantier | Festés és építkezés',

  'clothing.wear': 'Clothes and accessories | Vêtements et accessoires | Kleidung und Accessoires | Ropa y accesorios | Roupas e acessórios | Kleding en accessoires | Odzież i dodatki | Giysi ve aksesuarlar | Abbigliamento e accessori | Oblečení a doplňky | Kläder och accessoarer | Tøj og tilbehør | Haine și accesorii | Ruházat és kiegészítők',
  'clothing.protection': 'Protective gear | Équipement de protection | Schutzausrüstung | Equipo de protección | Equipamento de proteção | Beschermende uitrusting | Sprzęt ochronny | Koruyucu ekipman | Dispositivi di protezione | Ochranné vybavení | Skyddsutrustning | Beskyttelsesudstyr | Echipament de protecție | Védőfelszerelés',
  'clothing.sport': 'Diving, parachute and climbing | Plongée, parachute et escalade | Tauchen, Fallschirm und Klettern | Buceo, paracaídas y escalada | Mergulho, paraquedas e escalada | Duiken, parachute en klimmen | Nurkowanie, spadochron i wspinaczka | Dalış, paraşüt ve tırmanış | Immersione, paracadute e arrampicata | Potápění, padák a lezení | Dykning, fallskärm och klättring | Dykning, faldskærm og klatring | Scufundări, parașută și escaladă | Búvárkodás, ejtőernyő és mászás',

  'electronics.phones': 'Phones, tablets and laptop | Téléphones, tablettes et ordinateur | Telefone, Tablets und Laptop | Teléfonos, tabletas y portátil | Celulares, tablets e notebook | Telefoons, tablets en laptop | Telefony, tablety i laptop | Telefonlar, tabletler ve dizüstü | Telefoni, tablet e portatile | Telefony, tablety a notebook | Telefoner, surfplattor och laptop | Telefoner, tablets og bærbar | Telefoane, tablete și laptop | Telefonok, tabletek és laptop',
  'electronics.audio': 'Radio and audio | Radio et audio | Funk und Audio | Radio y audio | Rádio e áudio | Radio en audio | Radio i audio | Telsiz ve ses | Radio e audio | Rádio a zvuk | Radio och ljud | Radio og lyd | Radio și audio | Rádió és hang',
  'electronics.hacking': 'Hacking and access | Piratage et accès | Hacking und Zugang | Hackeo y acceso | Hacking e acesso | Hacken en toegang | Hakowanie i dostęp | Hackleme ve erişim | Hacking e accesso | Hacking a přístup | Hackning och åtkomst | Hacking og adgang | Hacking și acces | Hackelés és hozzáférés',
  'electronics.optics': 'Cameras and navigation | Caméras et navigation | Kameras und Navigation | Cámaras y navegación | Câmeras e navegação | Camera\'s en navigatie | Kamery i nawigacja | Kameralar ve navigasyon | Fotocamere e navigazione | Kamery a navigace | Kameror och navigering | Kameraer og navigation | Camere și navigație | Kamerák és navigáció',

  'valuables.cash': 'Cash and cards | Argent et cartes | Bargeld und Karten | Efectivo y tarjetas | Dinheiro e cartões | Contant geld en kaarten | Gotówka i karty | Nakit ve kartlar | Contanti e carte | Hotovost a karty | Kontanter och kort | Kontanter og kort | Numerar și carduri | Készpénz és kártyák',
  'valuables.gems': 'Gems and gold | Gemmes et or | Edelsteine und Gold | Gemas y oro | Gemas e ouro | Edelstenen en goud | Klejnoty i złoto | Değerli taşlar ve altın | Gemme e oro | Drahokamy a zlato | Ädelstenar och guld | Ædelsten og guld | Pietre prețioase și aur | Drágakövek és arany',
  'valuables.jewelry': 'Jewelry and watches | Bijoux et montres | Schmuck und Uhren | Joyas y relojes | Joias e relógios | Sieraden en horloges | Biżuteria i zegarki | Takı ve saatler | Gioielli e orologi | Šperky a hodinky | Smycken och klockor | Smykker og ure | Bijuterii și ceasuri | Ékszerek és órák',

  'food.meals': 'Meals and fast food | Repas et fast-food | Gerichte und Fast Food | Comidas y comida rápida | Refeições e fast food | Maaltijden en fastfood | Posiłki i fast food | Yemekler ve fast food | Pasti e fast food | Jídla a rychlé občerstvení | Måltider och snabbmat | Måltider og fastfood | Mese și fast-food | Ételek és gyorsétterem',
  'food.snacks': 'Snacks and sweets | Snacks et sucreries | Snacks und Süßigkeiten | Aperitivos y dulces | Lanches e doces | Snacks en snoep | Przekąski i słodycze | Atıştırmalıklar ve tatlılar | Snack e dolci | Svačiny a sladkosti | Snacks och godis | Snacks og slik | Gustări și dulciuri | Snackek és édességek',
  'food.fresh': 'Fresh food | Produits frais | Frische Lebensmittel | Productos frescos | Alimentos frescos | Vers voedsel | Świeża żywność | Taze yiyecekler | Cibo fresco | Čerstvé potraviny | Färsk mat | Friske fødevarer | Alimente proaspete | Friss élelmiszerek',
  'food.bakery': 'Bakery and dairy | Boulangerie et produits laitiers | Backwaren und Milchprodukte | Panadería y lácteos | Padaria e laticínios | Bakkerij en zuivel | Pieczywo i nabiał | Fırın ve süt ürünleri | Panetteria e latticini | Pečivo a mléčné výrobky | Bröd och mejeri | Bageri og mejeri | Panificație și lactate | Pékáru és tejtermékek',

  'drink.soft': 'Water and soft drinks | Eau et sodas | Wasser und Softdrinks | Agua y refrescos | Água e refrigerantes | Water en frisdrank | Woda i napoje | Su ve gazlı içecekler | Acqua e bibite | Voda a limonády | Vatten och läsk | Vand og sodavand | Apă și băuturi răcoritoare | Víz és üdítők',
  'drink.juice': 'Juice and milk | Jus et lait | Saft und Milch | Zumos y leche | Sucos e leite | Sap en melk | Soki i mleko | Meyve suyu ve süt | Succhi e latte | Džusy a mléko | Juice och mjölk | Juice og mælk | Sucuri și lapte | Gyümölcslevek és tej',
  'drink.hot': 'Hot drinks | Boissons chaudes | Heißgetränke | Bebidas calientes | Bebidas quentes | Warme dranken | Gorące napoje | Sıcak içecekler | Bevande calde | Teplé nápoje | Varma drycker | Varme drikke | Băuturi calde | Meleg italok',
  'drink.alcohol': 'Alcohol | Alcools | Alkohol | Alcohol | Álcool | Alcohol | Alkohol | Alkol | Alcolici | Alkohol | Alkohol | Alkohol | Alcool | Alkohol',

  'medical.firstaid': 'First aid | Premiers secours | Erste Hilfe | Primeros auxilios | Primeiros socorros | Eerste hulp | Pierwsza pomoc | İlk yardım | Primo soccorso | První pomoc | Första hjälpen | Førstehjælp | Prim ajutor | Elsősegély',
  'medical.medicine': 'Medicine | Médicaments | Medikamente | Medicamentos | Medicamentos | Medicijnen | Leki | İlaçlar | Medicinali | Léky | Läkemedel | Medicin | Medicamente | Gyógyszerek',
  'medical.equipment': 'Equipment and mobility | Matériel et mobilité | Ausrüstung und Mobilität | Equipo y movilidad | Equipamento e mobilidade | Apparatuur en mobiliteit | Sprzęt i mobilność | Ekipman ve hareketlilik | Attrezzatura e mobilità | Vybavení a mobilita | Utrustning och rörlighet | Udstyr og mobilitet | Echipament și mobilitate | Felszerelés és mozgássegítés',

  'documents.identity': 'Identity and licenses | Identité et permis | Ausweise und Lizenzen | Identidad y licencias | Identidade e licenças | Identiteit en vergunningen | Tożsamość i licencje | Kimlik ve ruhsatlar | Identità e licenze | Doklady a licence | Legitimation och licenser | Identitet og licenser | Identitate și licențe | Igazolványok és engedélyek',
  'documents.paper': 'Paper and notes | Papiers et notes | Papier und Notizen | Papeles y notas | Papéis e notas | Papier en notities | Papiery i notatki | Kâğıtlar ve notlar | Carte e appunti | Papíry a poznámky | Papper och anteckningar | Papirer og noter | Hârtii și notițe | Papírok és jegyzetek',

  'fishing.gear': 'Fishing gear | Matériel de pêche | Angelausrüstung | Equipo de pesca | Equipamento de pesca | Visuitrusting | Sprzęt wędkarski | Balıkçılık ekipmanı | Attrezzatura da pesca | Rybářské vybavení | Fiskeutrustning | Fiskeudstyr | Echipament de pescuit | Horgászfelszerelés',
  'fishing.catch': 'Catch | Prises | Fang | Capturas | Capturas | Vangst | Połów | Av | Pescato | Úlovek | Fångst | Fangst | Captură | Fogás',
  'fishing.hunting': 'Hunting | Chasse | Jagd | Caza | Caça | Jacht | Polowanie | Avcılık | Caccia | Lov | Jakt | Jagt | Vânătoare | Vadászat',

  'mining.ores': 'Ores and stones | Minerais et pierres | Erze und Steine | Minerales y piedras | Minérios e pedras | Ertsen en stenen | Rudy i kamienie | Cevherler ve taşlar | Minerali e pietre | Rudy a kameny | Malmer och stenar | Malm og sten | Minereuri și pietre | Ércek és kövek',
  'mining.bars': 'Metal bars and scrap | Lingots et ferraille | Metallbarren und Schrott | Barras de metal y chatarra | Barras de metal e sucata | Metaalstaven en schroot | Sztabki metalu i złom | Metal çubuklar ve hurda | Barre di metallo e rottami | Kovové pruty a šrot | Metallbarrar och skrot | Metalbarrer og skrot | Bare de metal și fier vechi | Fémrudak és hulladék',
  'mining.wood': 'Wood | Bois | Holz | Madera | Madeira | Hout | Drewno | Odun | Legno | Dřevo | Trä | Træ | Lemn | Fa',
  'mining.materials': 'Crafting materials | Matériaux de fabrication | Werkstoffe | Materiales de fabricación | Materiais de fabricação | Grondstoffen | Materiały do wytwarzania | Üretim malzemeleri | Materiali di fabbricazione | Výrobní materiály | Tillverkningsmaterial | Fremstillingsmaterialer | Materiale de fabricație | Alapanyagok',
  'mining.tools': 'Mining tools | Outils de mine | Bergbauwerkzeug | Herramientas de minería | Ferramentas de mineração | Mijngereedschap | Narzędzia górnicze | Madencilik aletleri | Attrezzi da miniera | Důlní nástroje | Gruvverktyg | Minedrift og værktøj | Unelte de minerit | Bányászeszközök',

  'packaging.boxes': 'Boxes and crates | Cartons et caisses | Kisten und Kartons | Cajas y cajones | Caixas e engradados | Dozen en kratten | Pudełka i skrzynie | Kutular ve sandıklar | Scatole e casse | Krabice a bedny | Lådor och kistor | Æsker og kasser | Cutii și lăzi | Dobozok és ládák',
  'packaging.bags': 'Bags and cases | Sacs et mallettes | Taschen und Koffer | Bolsas y maletines | Bolsas e maletas | Tassen en koffers | Torby i walizki | Çantalar ve valizler | Borse e valigette | Tašky a kufry | Väskor och portföljer | Tasker og kufferter | Genți și serviete | Táskák és bőröndök',
  'packaging.wrap': 'Wrapping materials | Matériaux d\'emballage | Verpackungsmaterial | Materiales de embalaje | Materiais de embalagem | Verpakkingsmateriaal | Materiały opakowaniowe | Ambalaj malzemeleri | Materiali da imballaggio | Obalové materiály | Förpackningsmaterial | Emballagemateriale | Materiale de ambalare | Csomagolóanyagok',

  'ammo-forensics.ammo': 'Ammunition | Munitions | Munition | Munición | Munição | Munitie | Amunicja | Mühimmat | Munizioni | Munice | Ammunition | Ammunition | Muniție | Lőszer',
  'ammo-forensics.casings': 'Casings | Douilles | Hülsen | Casquillos | Estojos | Hulzen | Łuski | Kovanlar | Bossoli | Nábojnice | Hylsor | Hylstre | Tuburi | Hüvelyek',
  'ammo-forensics.evidence': 'Evidence | Preuves | Beweismittel | Pruebas | Provas | Bewijsmateriaal | Dowody | Deliller | Prove | Důkazy | Bevismaterial | Beviser | Probe | Bizonyítékok',
};

/** Label of a sub-group or home group in one language ("tools.hand", "group.jobs", "other"). */
function label(lang, key) {
  const i = ORDER.indexOf(lang);
  const parts = LINES[key].split(' | ');
  if (parts.length !== ORDER.length) throw new Error(`groups-i18n: "${key}" has ${parts.length} languages, expected ${ORDER.length}`);
  return parts[i];
}

module.exports = { label, LINES, ORDER };
