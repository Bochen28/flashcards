/* Етап 7 – граматика B2: вид у практиці, числівники у відмінках, żeby, ввічливі й рішучі накази, префікси дієслів руху. */
(function () {
ADD("s7", [
{ id: "g7-aspect2", t: "Вид дієслова на практиці", d: "Otwórz okno – nie otwieraj okna. Zaczynam pracować. Kiedy przyjdziesz…", k: "f", i: `
{Otwórz} okno, proszę.|Відчини вікно, будь ласка.|Otworzysz,Otworzył|Одноразове прохання – доконаний вид: otwórz, zamknij.
Nie {otwieraj} okna, jest zimno.|Не відчиняй вікна, холодно.|otwórz,otworzysz|Заборона – зазвичай недоконаний вид: nie otwieraj, nie mów.
Nie {mów} nikomu!|Нікому не кажи!|powiedz,powiesz
{Powiedz} mi prawdę.|Скажи мені правду.|Powiedział,Powiedzieć
Ile razy ci {mówiłem}?|Скільки разів я тобі казав?|powiedziałem,powiem|Повторювана дія – недоконаний вид.
Wczoraj {powiedziałem} mu całą prawdę.|Учора я сказав йому всю правду.|mówiłem,mówię
Codziennie {biorę} lekarstwa.|Щодня я приймаю ліки.|wezmę,wziąłem
Jutro {wezmę} urlop.|Завтра я візьму відпустку.|brałem,wziąłem
Nie musisz tego {robić} dzisiaj.|Тобі не обов'язково робити це сьогодні.|zrobisz,zrobię|Після nie musisz, nie trzeba, nie warto – частіше недоконаний вид.
Zaczynam {pracować} o ósmej.|Я починаю працювати о восьмій.|popracować,zapracować|Після zaczynać, kończyć, przestać – лише недоконаний вид.
Przestań {krzyczeć}!|Перестань кричати!|krzyknąć,krzyknij
Skończyłem {czytać} tę książkę.|Я дочитав цю книжку.|przeczytać,przeczytam
{Spróbuj} jeszcze raz.|Спробуй ще раз.|Próbował,Spróbował
Zawsze {zostawiasz} klucze w drzwiach!|Ти завжди залишаєш ключі в дверях!|zostawisz,zostawiłeś
Znowu {zostawiłeś} klucze w drzwiach!|Ти знову залишив ключі в дверях!|zostawiasz,zostawisz
Kiedy {przyjdziesz}, porozmawiamy.|Коли прийдеш, поговоримо.|przychodzisz,przyszedłeś|Після kiedy, jak, gdy про майбутнє – доконаний вид: kiedy przyjdziesz.
Gdy {wracałem} do domu, zaczął padać deszcz.|Коли я повертався додому, почався дощ.|wróciłem,wrócę
Gdy {wróciłem} do domu, zjadłem kolację.|Коли я повернувся додому, то повечеряв.|wracałem,wracam
Nie {zdążyłem} na autobus.|Я не встиг на автобус.|zdążałem,zdążę
Muszę to {zrobić} do piątku.|Мені треба зробити це до п'ятниці.|robię,zrobiłem
`},
{ id: "g7-numcase", t: "Числівники у відмінках", d: "Z dwoma kolegami, trzech panów / trzej panowie, pięć osób przyszło.", k: "f", i: `
Rozmawiałem z {dwoma} kolegami.|Я розмовляв із двома колегами.|dwa,dwóch|Числівник відмінюється: z dwoma (орудний), o dwóch (місцевий).
Mówiliśmy o {dwóch} sprawach.|Ми говорили про дві справи.|dwa,dwoma
Mieszkam z {trzema} koleżankami.|Я живу з трьома подругами.|trzy,trzech
{Trzech} panów czeka na pana.|На вас чекають троє панів.|Trzy,Trzej|Чоловіки-особи: trzech panów (+ дієслово в однині) або trzej panowie (+ множина).
{Trzej} panowie czekają na pana.|На вас чекають троє панів.|Trzech,Trzy
{Pięciu} studentów zdało egzamin.|П'ятеро студентів склали іспит.|Pięć,Pięcioro|5+ для чоловіків-осіб: pięciu, sześciu… + родовий.
{Pięć} studentek zdało egzamin.|П'ять студенток склали іспит.|Pięciu,Pięcioro|Жінки: pięć studentek.
Pięć osób {przyszło}.|Прийшло п'ять людей.|przyszły,przyszli|5+ і родовий → дієслово в однині середнього роду: przyszło.
Dwie osoby {przyszły}.|Прийшли дві людини.|przyszło,przyszli|2–4 → дієслово в множині: przyszły.
Czekaliśmy ponad {godzinę}.|Ми чекали понад годину.|godzina,godziny
Pociąg odjeżdża za {dziesięć} minut.|Потяг відходить через десять хвилин.|dziesięciu,dziesiątą
Kupiłem prezenty dla {czworga} dzieci.|Я купив подарунки для чотирьох дітей.|cztery,czterech|Збірні числівники: dwoje → dla dwojga, troje → trojga, czworo → czworga.
Przyjechało {troje} dzieci.|Приїхало троє дітей.|trzy,trzech
Wydałem ponad {tysiąc} złotych.|Я витратив понад тисячу злотих.|tysiące,tysięcy
Mieszkam tu od {pięciu} lat.|Я живу тут уже п'ять років.|pięć,pięcioma|od + родовий: od pięciu lat.
Spotkamy się za {dwa} tygodnie.|Зустрінемося через два тижні.|dwóch,dwoma
Byłem w {trzech} krajach.|Я був у трьох країнах.|trzy,trzema
Z {jednym} wyjątkiem.|За одним винятком.|jeden,jednego
Pierwszy raz byłem tu {dwa} lata temu.|Уперше я був тут два роки тому.|dwóch,dwoma
Tysiąc {złotych} to dużo pieniędzy.|Тисяча злотих – це великі гроші.|złote,złoty
`},
{ id: "g7-zeby", t: "Żeby, aby: мета і бажання", d: "Chcę, żebyś przyszedł. Przyszedłem, żeby pomóc.", k: "f", i: `
Chcę, {żebyś} przyszedł na imprezę.|Я хочу, щоб ти прийшов на вечірку.|że,czy|żeby + особа: żebym, żebyś, żeby, żebyśmy, żebyście.
Przyszedłem, {żeby} ci pomóc.|Я прийшов, щоб тобі допомогти.|że,bo|żeby + інфінітив – мета (той самий виконавець).
Poproś go, {żeby} poczekał.|Попроси його, щоб він зачекав.|że,czy
Mama chce, {żebym} więcej jadł.|Мама хоче, щоб я більше їв.|żebyś,że
Musimy się pospieszyć, {żeby} zdążyć.|Нам треба поспішити, щоб устигнути.|bo,więc
Zrobiłem to, {żebyście} byli zadowoleni.|Я зробив це, щоб ви були задоволені.|żebyśmy,że
Uczę się, {aby} zdać egzamin.|Я вчуся, щоб скласти іспит.|bo,że|aby = żeby (офіційніше).
Nie chcę, {żeby} padało.|Я не хочу, щоб ішов дощ.|że,czy
Ważne, {żebyś} odpoczął.|Важливо, щоб ти відпочив.|że,czy
Proszę, {żeby} pan usiadł.|Прошу вас сісти. (до чоловіка)|że,czy
Chciałbym, {żebyśmy} się spotkali.|Я хотів би, щоб ми зустрілися.|żebyście,że
Zamknij okno, {żeby} nie było zimno.|Зачини вікно, щоб не було холодно.|bo,że
Chcę, żeby {był} szczęśliwy.|Я хочу, щоб він був щасливий.|jest,będzie|Після żeby – форма минулого часу: żeby był, żeby przyszła.
Chcę, żeby ona {przyszła}.|Я хочу, щоб вона прийшла.|przyjdzie,przychodzi
Pożyczył mi pieniądze, {żebym} kupił bilet.|Він позичив мені гроші, щоб я купив квиток.|żeby,że
Zadzwoń, {jak} dojedziesz.|Подзвони, як доїдеш.|żeby,bo|jak у розмові = коли.
Trzeba, {żeby} ktoś to sprawdził.|Треба, щоб хтось це перевірив.|że,czy
Boję się, {że} nie zdążę.|Боюся, що не встигну.|żeby,czy|Після bać się – że (що), а не żeby.
Wydaje mi się, {że} to dobry pomysł.|Мені здається, що це гарна ідея.|żeby,czy
Mówię to, {żebyś} wiedział.|Кажу це, щоб ти знав.|że,bo
`},
{ id: "g7-imper2", t: "Накази: ввічливо і рішуче", d: "Proszę usiąść. Niech pan poczeka. Proszę nie palić. Zamknąć drzwi!", k: "f", i: `
{Proszę} usiąść.|Сідайте, будь ласка.|Niech,Prosi|proszę + інфінітив – ввічливо до pan / pani.
Proszę {nie} palić.|Прохання не курити.|ani,bez
{Niech} pan poczeka chwilę.|Зачекайте хвилинку. (до чоловіка)|Proszę,Żeby|niech pan / pani + 3-я особа.
Niech państwo {wejdą}.|Заходьте, будь ласка. (до групи)|wejdzie,wejdźcie|niech państwo + 3-я особа множини.
Niech {żyje} para młoda!|Хай живуть молодята!|żyją,żyć|niech = хай (побажання).
Niech {będzie}!|Хай буде! / Гаразд!|jest,był
{Zamknąć} drzwi!|Зачинити двері! (наказ)|Zamknij,Zamykać|Інфінітив як наказ – різко, офіційно (вивіски, армія).
Nie {wychylać} się!|Не висовуватися! (табличка в потязі)|wychyl,wychylaj
{Bądź} tak dobry i podaj mi sól.|Будь такий добрий, подай мені сіль.|Jesteś,Być
{Zechce} pan usiąść.|Прошу, сідайте. (дуже ввічливо)|Zechcesz,Chce|zechce pan / zechciej – дуже ввічливо, книжно.
Mógłby pan {zamknąć} okno?|Чи не могли б ви зачинити вікно?|zamknie,zamyka
{Pozwól}, że ci pomogę.|Дозволь, я тобі допоможу.|Pozwolisz,Pozwolić
{Uważaj}!|Обережно!|Uważasz,Uważać
{Słuchaj}, mam pomysł.|Слухай, у мене є ідея.|Słuchasz,Słucha
{Daj} spokój!|Та годі тобі!|Dasz,Dając
{Spokojnie}, wszystko będzie dobrze.|Спокійно, усе буде добре.|Spokojny,Spokój
Nie {przejmuj} się!|Не переймайся!|przejmujesz,przejąć
{Weźcie} parasole, będzie padać.|Візьміть парасольки, буде дощ.|Weź,Weźmiecie
Proszę {zapiąć} pasy.|Прохання застебнути паски безпеки.|zapnij,zapnie
{Odezwij} się!|Озвися! / Дай про себе знати!|Odezwiesz,Odezwać
`}
], "x7-linkers");

ADD("s7", [
{ id: "g7-prefix", t: "Префікси в реченнях", d: "Wejść, wyjść, przejść, dojść, odjeżdżać, przeprowadzić się, wysiadać.", k: "f", i: `
{Wejdź} do środka!|Заходь усередину!|Wyjdź,Przejdź|w- = у, всередину (wejść, wjechać).
{Wyjdź} z pokoju!|Вийди з кімнати!|Wejdź,Dojdź|wy- = ви-, назовні.
Musimy {przejść} przez ulicę.|Нам треба перейти через вулицю.|wejść,dojść|prze- = пере-, крізь.
Jak {dojść} do dworca?|Як дійти до вокзалу?|przejść,odejść|do- = до-, дістатися.
Pociąg {odjeżdża} o piątej.|Потяг відходить о п'ятій.|przyjeżdża,dojeżdża|od- = від-, геть.
Pociąg {przyjeżdża} o szóstej.|Потяг прибуває о шостій.|odjeżdża,wyjeżdża|przy- = при-, прибуття.
{Zejdź} na dół!|Спустися вниз!|Wejdź,Obejdź|zejść = спуститися; wejść na górę = піднятися.
Musimy {objechać} korek.|Нам треба об'їхати затор.|przejechać,odjechać|ob- = об-, навколо.
{Podejdź} bliżej.|Підійди ближче.|Odejdź,Wejdź|pod- = під-, наблизитися.
{Odejdź} ode mnie!|Відійди від мене!|Podejdź,Przejdź
Wczoraj {wyjechał} za granicę.|Учора він виїхав за кордон.|wjechał,dojechał
Samochód {wjechał} na parking.|Машина в'їхала на парковку.|wyjechał,zjechał
Kiedy {przyjdziesz} do nas?|Коли ти прийдеш до нас?|wyjdziesz,odejdziesz
Ledwo {doszedłem} do domu.|Я ледве дійшов додому.|przeszedłem,wyszedłem
{Przeprowadziliśmy} się do Wrocławia.|Ми переїхали до Вроцлава.|Wyprowadziliśmy,Odprowadziliśmy|przeprowadzić się = переїхати (на нове житло).
{Wyprowadziłem} się od rodziców.|Я виїхав від батьків.|Przeprowadziłem,Doprowadziłem|wyprowadzić się = виселитися, виїхати звідкись.
{Odprowadzę} cię na dworzec.|Я проведу тебе на вокзал.|Doprowadzę,Przeprowadzę|odprowadzić = провести (когось).
Muszę się {przesiąść} w Poznaniu.|Мені треба пересісти в Познані.|wsiąść,wysiąść|przesiąść się = пересісти.
{Wsiadaj} do samochodu!|Сідай у машину!|Wysiadaj,Przesiadaj|wsiadać / wsiąść = сідати (у транспорт).
Na następnym przystanku {wysiadamy}.|На наступній зупинці ми виходимо.|wsiadamy,przesiadamy
`}
], "x7-workverbs");
})();
