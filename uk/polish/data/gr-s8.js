/* Етап 8 – C1: który у відмінках, словотвір, типові помилки україномовних; хибні друзі 3–4, синоніми, антоніми. */
(function () {
ADD("s8", [
{ id: "m8-ff3", t: "Хибні друзі 3", d: "Pozór, powieść, zaliczka, kawaler, stanowisko…", k: "m", i: `
pozór|видимість|позор,ганьба|Позор польською – hańba. Na pozór = на перший погляд.
pociecha|розрада (або дитина)|потіха,забава|Потіха польською – uciecha, zabawa.
uciecha|радість, забава|втеча,утиск|Втеча польською – ucieczka.
powieść|роман (книжка)|повість,повістка|Повість польською – opowiadanie, nowela; повістка – wezwanie.
zaliczka|аванс|залік,залишок|Залік польською – zaliczenie.
kawaler|неодружений чоловік|кавалер (залицяльник),вершник|Залицяльник польською – adorator.
stanowisko|посада|становище,станція|Становище польською – położenie, sytuacja.
ćma|нічний метелик, міль|темрява,тьма|Темрява польською – ciemność.
wolno|повільно (або можна)|вільно,на волі|Вільно (без обмежень) польською – swobodnie.
dokładnie|точно|докладно,детально|Докладно польською – szczegółowo.
przyjaciel|близький друг|приятель (знайомий),приймач|Приятель польською – kolega, znajomy.
okazja|нагода (або вигідна покупка)|оказія,казус|Оказія (дивний випадок) польською – dziwna historia.
pozwolić|дозволити|зателефонувати,звільнити|Зателефонувати польською – zadzwonić.
targ|ринок, базар|торг,торгівля|Торг (торгування ціною) польською – targowanie się.
bajka|казка (або мультфільм)|байка (вигадка),балачка|Байка (неправда) польською – bujda.
żądać|вимагати|жадати,бажати|Жадати (прагнути) польською – pragnąć.
mylić|плутати|мити,милити|Мити польською – myć.
mowa|мовлення, промова|мова (напр. українська),молитва|Мова як система польською – język.
ser|твердий сир|кисломолочний сир,сироватка|Кисломолочний сир польською – twaróg.
wonny|запашний|вонючий,смердючий|Вонючий польською – śmierdzący.
`}
], "x8-relations");

ADD("s8", [
{ id: "g8-ktory2", t: "Który у всіх відмінках", d: "O którym mówiłem, bez którego, dzięki której, z którymi…", k: "f", i: `
To jest film, o {którym} ci mówiłem.|Це фільм, про який я тобі казав.|który,którego|o + місцевий: o którym (чол., сер.), o której (жін.), o których (мн.).
To jest książka, o {której} ci mówiłem.|Це книжка, про яку я тобі казав.|którą,która
Ludzie, o {których} mówisz, wyjechali.|Люди, про яких ти говориш, виїхали.|którzy,które
To narzędzie, bez {którego} nie da się pracować.|Це інструмент, без якого неможливо працювати.|który,którym|bez + родовий: bez którego, bez której.
To osoba, dzięki {której} tu jestem.|Це людина, завдяки якій я тут.|którą,która|dzięki + давальний.
Kraj, do {którego} jedziemy, jest piękny.|Країна, до якої ми їдемо, гарна.|który,którym|Kraj – чоловічий рід.
Koledzy, z {którymi} pracuję, są młodzi.|Колеги, з якими я працюю, молоді.|którzy,których|z + орудний множини: z którymi.
To problem, {którego} nie rozumiem.|Це проблема, якої я не розумію.|który,którym|Заперечення → родовий: nie rozumiem problemu → którego.
Pani, {której} dałem klucze, już wyszła.|Пані, якій я дав ключі, вже пішла.|którą,która
Pan, {którego} szukasz, jest na urlopie.|Пан, якого ти шукаєш, у відпустці.|który,któremu|szukać + родовий → którego.
Sprawy, {którymi} się zajmuję, są pilne.|Справи, якими я займаюся, термінові.|które,których|zajmować się + орудний → którymi.
To miasto, {którego} nazwy nie pamiętam.|Це місто, назви якого я не пам'ятаю.|które,którym
To kobieta, {której} syn jest lekarzem.|Це жінка, син якої – лікар.|którą,która|«Чий?» – родовий: której syn, którego córka.
To mężczyzna, {którego} córka śpiewa w operze.|Це чоловік, донька якого співає в опері.|który,któremu
Firma, dla {której} pracuję, jest polska.|Фірма, на яку я працюю, польська.|którą,która|pracować dla firmy = працювати на фірму.
To pytanie, na {które} nie znam odpowiedzi.|Це питання, на яке я не знаю відповіді.|którym,którego
To dom, przed {którym} stoi samochód.|Це будинок, перед яким стоїть машина.|który,którego
Sytuacja, w {jakiej} się znaleźliśmy, jest trudna.|Ситуація, в якій ми опинилися, складна.|jaka,jaką|jaki теж буває відносним: w jakiej = w której.
Zrobię wszystko, {czego} potrzebujesz.|Я зроблю все, чого тобі треба.|co,czym|potrzebować + родовий → czego.
Nie ma nikogo, {komu} mógłbym zaufać.|Немає нікого, кому я міг би довіритися.|kto,kogo|zaufać + давальний → komu.
`},
{ id: "g8-wordform", t: "Словотвір", d: "Lekarz → lekarka, szybki → szybkość, dom → domek, czytać → czytanie.", k: "f", i: `
Moja siostra jest {lekarką}.|Моя сестра – лікарка.|lekarzem,lekarzową|Жіночі назви професій: -ka (lekarka, nauczycielka, kelnerka).
Jej {szybkość} jest imponująca.|Її швидкість вражає.|szybki,szybko|-ość: абстрактні іменники (szybkość, radość, młodość).
Czuję wielką {radość}.|Я відчуваю велику радість.|radosny,radośnie
Mieszkamy w małym {domku}.|Ми живемо в маленькому будиночку.|domie,domowym|Зменшувальні: dom → domek, kot → kotek, ręka → rączka.
Kupiłem córce małego {kotka}.|Я купив доньці кошеня.|kota,kotem
On jest znanym {pisarzem}.|Він відомий письменник.|pisakiem,pisanym|-arz: виконавець (pisarz, malarz, lekarz).
{Czytanie} to moje hobby.|Читання – моє хобі.|Czytać,Czytający|-anie / -enie: віддієслівні іменники (czytanie, gotowanie, spotkanie).
{Pływanie} jest zdrowe.|Плавання корисне для здоров'я.|Pływać,Pływający
Ten film jest {nudny}.|Цей фільм нудний.|nuda,nudzić|nuda (нудьга) → nudny.
To był {niezapomniany} wieczór.|Це був незабутній вечір.|zapomniany,niezapominający|nie- + прикметник = заперечення.
Ona jest bardzo {pracowita}.|Вона дуже працьовита.|pracująca,pracownica|pracować → pracowity (працьовитий), uczyć się → uczony (вчений).
To jest {niemożliwe}.|Це неможливо.|niemożność,niemożliwość
{Przyjaźń} jest ważna.|Дружба важлива.|Przyjaciel,Przyjacielski|przyjaciel → przyjaźń (дружба).
Mam {przyjaciółkę} z Ukrainy.|У мене є подруга з України.|przyjaciela,przyjaźń|przyjaciel → przyjaciółka.
{Kierowca} autobusu był miły.|Водій автобуса був привітний.|Kierownik,Kierunek|-ca: виконавець (kierowca, sprzedawca, obrońca).
{Sprzedawczyni} poleciła mi tę sukienkę.|Продавчиня порадила мені цю сукню.|Sprzedawca,Sprzedaż
Nastąpił {wzrost} cen.|Відбулося зростання цін.|rosnąć,rośnięcie|rosnąć → wzrost (зростання).
{Spotkanie} zaczyna się o dziesiątej.|Зустріч починається о десятій.|Spotkać,Spotykający
To {mieszkanie} jest jasne.|Ця квартира світла.|mieszkać,mieszkaniec
Tu jest {niebezpiecznie}.|Тут небезпечно.|niebezpieczeństwo,niebezpieczny
`}
], "x8-letters");

ADD("s8", [
{ id: "m8-syn", t: "Синоніми", d: "Szybko = prędko, wielki = duży, zamożny = bogaty.", qp: "Вибери синонім:", k: "m", i: `
szybko|prędko|powoli,cicho|швидко
zaczynać|rozpoczynać|kończyć,przerywać|починати
mądry|inteligentny|głupi,leniwy|розумний
ładny|piękny|brzydki,stary|гарний
duży|wielki|mały,niski|великий
smutny|przygnębiony|wesoły,szczęśliwy|сумний
powoli|wolno|szybko,głośno|повільно
pomagać|wspierać|przeszkadzać,utrudniać|допомагати
praca|zajęcie|odpoczynek,urlop|робота, заняття
lekarz|doktor|pacjent,sprzedawca|лікар
samochód|auto|rower,pociąg|автомобіль
zawsze|stale|nigdy,rzadko|завжди
w końcu|ostatecznie|na początku,najpierw|зрештою
bać się|obawiać się|cieszyć się,śmiać się|боятися
dziwny|osobliwy|zwyczajny,typowy|дивний
bogaty|zamożny|biedny,ubogi|багатий, заможний
zmęczony|wyczerpany|wypoczęty,rześki|утомлений
odważny|dzielny|tchórzliwy,lękliwy|сміливий
spokojny|opanowany|nerwowy,niespokojny|спокійний
pomysł|idea|problem,błąd|ідея
`},
{ id: "m8-ant", t: "Антоніми", d: "Gorący ↔ zimny, kupować ↔ sprzedawać, pamiętać ↔ zapominać.", qp: "Вибери протилежне значення:", k: "m", i: `
gorący|zimny|letni,ciepły|гарячий ↔ холодний
otwierać|zamykać|otwarty,odkrywać|відчиняти ↔ зачиняти
kupować|sprzedawać|płacić,wydawać|купувати ↔ продавати
wygrać|przegrać|zagrać,zdobyć|виграти ↔ програти
pamiętać|zapominać|przypominać,wspominać|пам'ятати ↔ забувати
łatwy|trudny|prosty,lekki|легкий ↔ складний
tani|drogi|tańszy,niedrogi|дешевий ↔ дорогий
pełny|pusty|cały,gruby|повний ↔ порожній
przyjaciel|wróg|kolega,znajomy|друг ↔ ворог
wcześnie|późno|rano,szybko|рано ↔ пізно
głośno|cicho|mocno,wyraźnie|голосно ↔ тихо
mokry|suchy|wilgotny,zimny|мокрий ↔ сухий
pytać|odpowiadać|prosić,mówić|питати ↔ відповідати
zwycięstwo|porażka|walka,sukces|перемога ↔ поразка
przyjechać|wyjechać|dojechać,pojechać|приїхати ↔ виїхати
ciemny|jasny|czarny,szary|темний ↔ світлий
wąski|szeroki|długi,krótki|вузький ↔ широкий
lekki|ciężki|łatwy,mały|легкий ↔ важкий
leniwy|pracowity|zmęczony,wolny|лінивий ↔ працьовитий
prawda|kłamstwo|racja,fakt|правда ↔ брехня
`}
], "x8-idioms3");

ADD("s8", [
{ id: "m8-ff4", t: "Хибні друзі 4: маленькі слова", d: "Chyba, zaraz, lub, skoro, nadal – схожі на українські, але означають інше.", k: "m", i: `
ostatnio|останнім часом|востаннє,нарешті|Востаннє польською – ostatni raz.
zaraz|за хвилину, незабаром|саме зараз,щойно|Зараз (у цю мить) польською – teraz.
chyba|мабуть|хіба,помилка|Хіба (невже) польською – czyżby; chyba że = хіба що.
oraz|а також, і|раз,зараз|Раз польською – raz.
lub|або|любий,люб'язно|Любий польською – kochany, drogi.
również|також|рівно,рівномірно|Рівно польською – równo.
więc|отже, тож|вічно,віче|Вічно польською – wiecznie.
zatem|отже|затим (потім),заразом|Потім польською – potem, następnie.
dlatego|тому|для того,для цього|«Для того, щоб» польською – po to, żeby.
przecież|адже, та ж|перечити,попри|Перечити польською – sprzeciwiać się.
owszem|звісно, авжеж|зовсім,овес|Зовсім польською – zupełnie, całkiem.
wcale|зовсім (не)|в цілому,цілком|«В цілому» польською – w ogóle, ogólnie.
lecz|але|лікувати,ліки|Лікувати польською – leczyć.
skoro|раз уже, оскільки|скоро,швидко|Скоро польською – wkrótce, niedługo.
niedługo|незабаром|недовго,ненадовго|Недовго польською – krótko.
czyli|тобто|чи,чий|«Чи» польською – czy.
prosto|прямо|просто (легко),простенько|Просто (легко) польською – łatwo; просто так – po prostu.
zaś|а, натомість|зась (не можна),зараз|«Зась!» польською – nie wolno!
nadal|досі, і далі|надалі (у майбутньому),надто|Надалі польською – w przyszłości, odtąd.
pochodzić|походити (з якогось місця)|походжати,підійти|Походжати (прогулюватися) польською – przechadzać się.
`},
{ id: "g8-norms", t: "Правильно польською", d: "Типові помилки україномовних: zadzwoń do mnie, mam trzydzieści lat, pracuję jako…", k: "f", i: `
Zadzwoń {do mnie}!|Подзвони мені!|mi,mnie|dzwonić do kogoś: zadzwoń do mnie (а не «zadzwoń mi»).
Uczę się {polskiego}.|Я вчу польську.|polski,po polsku|uczyć się + родовий: uczę się polskiego (języka polskiego).
{Mam} trzydzieści lat.|Мені тридцять років.|Mi,Jestem|Вік: mam … lat (а не «mi jest»).
Jestem {w} Polsce od roku.|Я в Польщі вже рік.|na,u
Pojechałem {do} Niemiec.|Я поїхав до Німеччини.|w,na|До країни: do Polski, do Niemiec.
Czekam {na} ciebie.|Я чекаю на тебе.|o,za
Wyjechałem {za} granicę.|Я виїхав за кордон.|na,do|za granicę (куди), za granicą (де).
Mieszkam za {granicą}.|Я живу за кордоном.|granicę,granicy
Pracuję {jako} kierowca.|Я працюю водієм.|za,na|«Працюю водієм» = pracuję jako kierowca (називний після jako).
On jest {wyższy} od brata.|Він вищий за брата.|wyżej,więcej
Idę {na} pocztę.|Я йду на пошту.|do,w
Byłem {u} lekarza.|Я був у лікаря.|w,na|u + родовий = у когось (u lekarza, u babci).
Zapomniałem {kluczy}.|Я забув ключі.|klucze,kluczach|zapomnieć + родовий (czegoś) або o + місцевий.
Gram {w} tenisa.|Я граю в теніс.|na,o|grać w + знахідний: w tenisa, w piłkę, w karty.
Przepraszam {za} spóźnienie.|Перепрошую за запізнення.|o,na
Dziękuję {bardzo}.|Дуже дякую.|dużo,wiele|«Дуже дякую» = dziękuję bardzo (а не «dużo»).
Jest mi {przykro}.|Мені шкода. (співчуття)|szkoda,żal|Jest mi przykro = мені прикро, шкода.
{Szkoda}, że nie przyjdziesz.|Шкода, що ти не прийдеш.|Przykro,Żal|Szkoda, że… = шкода, що…
Zdałem {egzamin}!|Я склав іспит!|na egzamin,z egzaminu|zdać egzamin = скласти іспит (без прийменника); zdawać – складати (процес).
Biorę {udział} w konkursie.|Я беру участь у конкурсі.|część,uczestnictwo|brać udział = брати участь.
`}
], "x8-character");
})();
