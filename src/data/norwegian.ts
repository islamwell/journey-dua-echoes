/** Norwegian Bokmål translations of the meanings, keyed by recitation file. */
const journey =
  "Å Allah, på denne reisen ber vi Deg om rettskaffenhet og gudsfrykt, og om handlinger som Du er tilfreds med. Å Allah, gjør denne reisen lett for oss og forkort avstanden for oss. Å Allah, Du er vår ledsager på reisen og vår families beskytter. Å Allah, jeg søker tilflukt hos Deg fra reisens vanskeligheter, fra et sørgelig syn og fra en ulykkelig hjemkomst når det gjelder eiendom og familie.";
const sovereignty =
  "Ingen har rett til å bli tilbedt unntatt Allah alene, uten noen partner. All makt og all lovprisning tilhører Ham, og Han har makt over alle ting.";
const kingdom = (time: string, period: string) =>
  `Vi har gått inn i ${time}, og all makt tilhører Allah. All lovprisning tilhører Allah. ${sovereignty} Min Herre, jeg ber Deg om det gode i denne ${period} og det som følger etter. Jeg søker tilflukt hos Deg fra det onde i denne ${period} og det som følger etter. Min Herre, jeg søker tilflukt hos Deg fra latskap og alderdommens onder. Min Herre, jeg søker tilflukt hos Deg fra straffen i Ilden og straffen i graven.`;
const witness = (time: string) =>
  `Å Allah, jeg har gått inn i ${time}, og jeg kaller Deg, bærerne av Din trone, Dine engler og hele Ditt skaperverk til vitne på at Du er Allah. Ingen har rett til å bli tilbedt unntatt Deg alene, uten noen partner, og Muhammad er Din tjener og sendebud.`;
const gratitude = (time: string) =>
  `Å Allah, enhver velsignelse som jeg eller noen av Dine skapninger har mottatt denne ${time}, kommer fra Deg alene, uten noen partner. All lovprisning og all takk tilhører Deg.`;
const goodness = (time: string, period: string) =>
  `Vi har gått inn i ${time}, og all makt tilhører Allah, verdens Herre. Å Allah, jeg ber Deg om det gode i denne ${period}: dens fremgang, seier, lys, velsignelse og veiledning. Jeg søker tilflukt hos Deg fra det onde i den og det onde som følger etter.`;
const faith = (time: string) =>
  `Vi har gått inn i ${time} på islams naturlige vei, med erklæringen om oppriktig tro, i vår profet Muhammads religion (må Allahs fred og velsignelser være over ham), og i vår stamfar Ibrahims tro. Han var rettskaffen, en muslim, og ikke blant dem som setter partnere ved Allahs side.`;

export const NORWEGIAN: Readonly<Record<string, string>> = {
  "leaving-home":
    "I Allahs navn setter jeg min lit til Allah. Det finnes ingen kraft eller styrke uten ved Allah.",
  "leaving-home-refuge":
    "Å Allah, jeg søker tilflukt hos Deg fra å gå meg vill eller bli villedet, fra å snuble eller bli brakt til å snuble, fra å begå urett eller bli utsatt for urett, og fra å handle uvitende eller bli behandlet med uvitenhet.",
  boarding:
    "Ære være Ham som har stilt dette til vår tjeneste, for vi kunne ikke ha mestret det selv. Og til vår Herre skal vi sannelig vende tilbake.",
  "boarding-full":
    "I Allahs navn, og all lovprisning tilhører Allah. Ære være Ham som har stilt dette til vår tjeneste, for vi kunne ikke ha mestret det selv. Og til vår Herre skal vi sannelig vende tilbake. All lovprisning tilhører Allah, all lovprisning tilhører Allah, all lovprisning tilhører Allah. Allah er størst, Allah er størst, Allah er størst. Ære være Deg, å Allah. Jeg har gjort urett mot meg selv, så tilgi meg, for ingen tilgir synder unntatt Deg.",
  "setting-out": journey,
  "at-dawn":
    "La den som hører, vitne om vår lovprisning av Allah og Hans godhet mot oss. Vår Herre, vær vår ledsager og vis oss Din nåde. Jeg søker tilflukt hos Allah fra Ilden.",
  stopping: "Jeg søker tilflukt i Allahs fullkomne ord fra det onde i det Han har skapt.",
  "entering-town":
    "Å Allah, Herre over de sju himlene og alt de dekker, Herre over de sju jordene og alt de bærer, Herre over djevlene og alle de villeder, Herre over vindene og alt de sprer: Jeg ber Deg om det gode i denne byen, det gode i dens innbyggere og det gode i alt som finnes i den. Jeg søker tilflukt hos Deg fra dens ondskap, innbyggernes ondskap og ondskapen i alt som finnes i den.",
  returning: `${journey} Vi vender tilbake i anger, tilber og lovpriser vår Herre.`,
  "homeward-heights": `${sovereignty} Vi vender tilbake i anger, tilber og lovpriser vår Herre. Allah oppfylte Sitt løfte, hjalp Sin tjener og beseiret alene de allierte styrkene.`,
  farewell:
    "Jeg overlater din religion, det du er betrodd, og avslutningen på dine handlinger til Allah.",
  "farewell-provision":
    "Må Allah gi deg gudsfrykt som reiseforsyning, tilgi din synd og gjøre det gode lett for deg hvor du enn er.",
  "travellers-farewell": "Jeg overlater dere til Allah, som aldri lar det Han er betrodd, gå tapt.",
  "entering-market":
    "Det finnes ingen gud unntatt Allah alene, uten partner. All makt tilhører Ham, og all lovprisning tilhører Ham. Han gir liv og gir død, og Han lever og dør ikke. I Sin hånd ligger alt godt, og Han har makt over alle ting.",
  "mount-stumble": "I Allahs navn.",
  "travelling-glorification":
    "Når vi stiger opp, forherliger vi Allah, og når vi går ned, lover og ærer vi Ham.",
  "throne-verse":
    "Jeg søker tilflukt hos Allah fra Satan, den utstøtte. Allah, det finnes ingen gud unntatt Ham, Den evig levende, Den som opprettholder alt. Verken døsighet eller søvn overmanner Ham. Alt i himlene og på jorden tilhører Ham. Hvem kan gå i forbønn hos Ham uten Hans tillatelse? Han vet hva som ligger foran dem og hva som ligger bak dem. De fatter ikke noe av Hans kunnskap unntatt det Han vil. Hans tronstol omfatter himlene og jorden, og det å bevare dem tretter Ham ikke. Han er Den opphøyde, Den veldige.",
  "three-surahs":
    "I Allahs navn, Den mest barmhjertige, Den nåderike. Si: Han er Allah, Den ene. Allah, Den som alle er avhengige av. Han har ikke avlet og er ikke født. Ingen er Hans like. I Allahs navn, Den mest barmhjertige, Den nåderike. Si: Jeg søker tilflukt hos daggryets Herre, fra det onde i det Han har skapt, fra mørkets ondskap når det senker seg, fra ondskapen hos dem som blåser på knuter, og fra en misunners ondskap når han misunner. I Allahs navn, Den mest barmhjertige, Den nåderike. Si: Jeg søker tilflukt hos menneskenes Herre, menneskenes Konge, menneskenes Gud, fra ondskapen til hviskeren som trekker seg tilbake, som hvisker i menneskenes hjerter, enten han er blant djinnene eller menneskene.",
  "morning-kingdom": kingdom("morgenen", "dagen"),
  "morning-by-you":
    "Å Allah, ved Deg går vi inn i morgenen, og ved Deg går vi inn i kvelden. Ved Deg lever vi, og ved Deg dør vi, og til Deg skal vi gjenoppstå.",
  "best-forgiveness":
    "Å Allah, Du er min Herre. Ingen har rett til å bli tilbedt unntatt Deg. Du skapte meg, og jeg er Din tjener. Jeg holder fast ved Din pakt og Ditt løfte så godt jeg kan. Jeg søker tilflukt hos Deg fra det onde jeg har gjort. Jeg erkjenner Din nåde over meg, og jeg erkjenner min synd. Tilgi meg, for ingen tilgir synder unntatt Deg.",
  "morning-witness": witness("morgenen"),
  "morning-gratitude": gratitude("morgenen"),
  health:
    "Å Allah, gi kroppen min helse. Å Allah, gi hørselen min helse. Å Allah, gi synet mitt helse. Ingen har rett til å bli tilbedt unntatt Deg. Å Allah, jeg søker tilflukt hos Deg fra vantro og fattigdom, og jeg søker tilflukt hos Deg fra straffen i graven. Ingen har rett til å bli tilbedt unntatt Deg.",
  "allah-suffices":
    "Allah er nok for meg. Ingen har rett til å bli tilbedt unntatt Ham. Jeg setter min lit til Ham, og Han er Herren over den veldige tronen.",
  "pardon-and-protection":
    "Å Allah, jeg ber Deg om tilgivelse og velvære i dette livet og i det neste. Å Allah, jeg ber Deg om tilgivelse og velvære i min religion, mine verdslige anliggender, min familie og min eiendom. Å Allah, skjul mine feil og still min frykt. Å Allah, beskytt meg forfra og bakfra, fra høyre og venstre og ovenfra. Jeg søker tilflukt i Din storhet fra å bli rammet nedenfra.",
  "evil-of-the-self":
    "Å Allah, Du som kjenner det skjulte og det synlige, Skaper av himlene og jorden, Herre og Hersker over alle ting: Jeg vitner om at ingen har rett til å bli tilbedt unntatt Deg. Jeg søker tilflukt hos Deg fra min sjels ondskap, fra Satans ondskap og hans oppfordring til å sette partnere ved Din side, og fra å påføre meg selv eller en annen muslim skade.",
  "nothing-harms":
    "I Allahs navn, med hvis navn ingenting på jorden eller i himlene kan gjøre skade. Han er Den allhørende, Den allvitende.",
  "pleased-with-allah":
    "Jeg er tilfreds med Allah som Herre, med islam som religion og med Muhammad som profet.",
  "ever-living":
    "Å Du evig levende, Du som opprettholder alt, ved Din barmhjertighet søker jeg hjelp. Sett alle mine anliggender i orden, og overlat meg ikke til meg selv, ikke engang et øyeblikk.",
  "morning-good-of-the-day": goodness("morgenen", "dagen"),
  "morning-way-of-islam": faith("morgenen"),
  "glory-and-praise": "Ære være Allah, og all lovprisning tilhører Ham.",
  "none-but-allah": sovereignty,
  "glory-beyond-count":
    "Ære være Allah, og all lovprisning tilhører Ham, like mange ganger som antallet av Hans skapninger, så mye som behager Ham, så tungt som Hans trone, og så mye som blekket til Hans ord.",
  "beneficial-knowledge":
    "Å Allah, jeg ber Deg om nyttig kunnskap, gode livsoppholdsmidler og handlinger som blir godtatt.",
  "seeking-forgiveness": "Jeg ber Allah om tilgivelse og vender meg til Ham i anger.",
  "blessings-on-the-prophet":
    "Å Allah, send Dine velsignelser og Din fred over vår profet Muhammad.",
  "evening-kingdom": kingdom("kvelden", "natten"),
  "evening-by-you":
    "Å Allah, ved Deg går vi inn i kvelden, og ved Deg går vi inn i morgenen. Ved Deg lever vi, og ved Deg dør vi, og til Deg vender vi tilbake.",
  "evening-witness": witness("kvelden"),
  "evening-gratitude": gratitude("kvelden"),
  "evening-good-of-the-day": goodness("kvelden", "natten"),
  "evening-way-of-islam": faith("kvelden"),
  "perfect-words": "Jeg søker tilflukt i Allahs fullkomne ord fra det onde i det Han har skapt.",
  talbiyah:
    "Her er jeg, å Allah, her er jeg. Her er jeg, Du har ingen partner, her er jeg. Sannelig, all lovprisning, all nåde og all makt tilhører Deg. Du har ingen partner.",
  "black-stone": "Allah er størst.",
  "yemeni-corner":
    "Vår Herre, gi oss det gode i denne verden og det gode i det hinsidige, og beskytt oss fra straffen i Ilden.",
  "maqam-ibrahim": "Og ta Ibrahims ståsted som et sted for bønn.",
  "approaching-safa":
    "Sannelig, Safa og Marwah er blant Allahs symboler. Jeg begynner med det Allah begynte med.",
  "on-safa-marwah": `Ingen har rett til å bli tilbedt unntatt Allah. Allah er størst. ${sovereignty} Ingen har rett til å bli tilbedt unntatt Allah alene. Han oppfylte Sitt løfte, hjalp Sin tjener og beseiret alene de allierte styrkene.`,
};
