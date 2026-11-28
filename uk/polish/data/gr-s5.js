/* Етап 5 – граматика B1: умовний і наказовий спосіб, który, дієслова руху, числівник + іменник, się; хибні друзі. */
(function () {
ADD("s5", [
{ id: "g5-cond", t: "Умовний спосіб: -bym, -byś", d: "Chciałbym, chciałabym, mógłbyś, gdybym miał czas…", k: "f", i: `
{Chciałbym} kawę, proszę.|Я хотів би каву, будь ласка.|Chciałabym,Chciałby|Умовний спосіб = минулий час + -bym, -byś, -by: chciałbym, chciałabym.
{Chciałabym} zarezerwować stolik.|Я хотіла б забронювати столик.|Chciałbym,Chciałaby
Co {chciałbyś} zjeść?|Що ти хотів би з'їсти?|chciałabyś,chciałby
{Mógłbyś} mi pomóc?|Ти міг би мені допомогти?|Mogłabyś,Mógłby|Ввічливе прохання: Mógłbyś…? Mogłaby pani…?
Czy {mogłaby} pani powtórzyć?|Чи не могли б ви повторити? (до жінки)|mógłby,mogłabyś
Czy {mógłby} pan mówić wolniej?|Чи не могли б ви говорити повільніше? (до чоловіка)|mogłaby,mógłbyś
{Gdybym} miał czas, pojechałbym nad morze.|Якби я мав час, я поїхав би на море.|Jeśli,Kiedy|gdyby + минулий час: gdybym miał = якби я мав.
Gdybym {miała} pieniądze, kupiłabym dom.|Якби я мала гроші, я купила б будинок.|mam,będę miała
Gdyby {padało}, zostalibyśmy w domu.|Якби йшов дощ, ми залишилися б удома.|pada,będzie padać
{Zrobiłbym} to, ale nie mam czasu.|Я зробив би це, але не маю часу.|Zrobię,Zrobiłem
Na twoim miejscu {poszedłbym} do lekarza.|На твоєму місці я пішов би до лікаря.|pójdę,poszedłem
{Byłoby} miło cię zobaczyć.|Було б приємно тебе побачити.|Było,Będzie
{Wolałabym} zostać w domu.|Я б краще залишилася вдома.|Wolałbym,Wolę|woleć = воліти: wolałbym, wolałabym.
Gdybyś {wiedział}, co się stało!|Якби ти знав, що сталося!|wiesz,wiedziałeś
Co byś {zrobił} na moim miejscu?|Що б ти зробив на моєму місці?|zrobisz,robisz|-byś може стояти окремо: Co byś zrobił?
Oni {chcieliby} tu zamieszkać.|Вони хотіли б тут оселитися.|chciałyby,chciałby
{Dobrze} by było odpocząć.|Добре було б відпочити.|Dobry,Dobra
Jeśli {będzie} ładna pogoda, pójdziemy na spacer.|Якщо буде гарна погода, ми підемо на прогулянку.|byłoby,była|jeśli + майбутній час – реальна умова; gdyby – нереальна.
Jeśli {zdążysz}, zadzwoń.|Якщо встигнеш, подзвони.|zdążyłbyś,zdążyłeś
{Gdyby} nie ty, nie dałbym rady.|Якби не ти, я б не впорався.|Jeśli,Że
`}
], "x5-nouns");

ADD("s5", [
{ id: "g5-imper", t: "Наказовий спосіб", d: "Czekaj! Słuchajcie! Chodźmy! Niech pan wejdzie.", k: "f", i: `
{Czekaj} na mnie!|Зачекай на мене!|Czekasz,Czekam|Наказовий: czekać → czekaj, czekajcie.
{Słuchajcie} uważnie!|Слухайте уважно!|Słuchaj,Słuchacie
{Chodź} tutaj!|Ходи сюди!|Chodzisz,Chodzić
{Zadzwoń} do mnie wieczorem.|Подзвони мені ввечері.|Zadzwonisz,Dzwonię
Nie {martw} się!|Не хвилюйся!|martwisz,martwić|martwić się → martw się, nie martw się.
{Usiądź}, proszę.|Сідай, будь ласка.|Usiądziesz,Siedzisz
{Weź} parasol.|Візьми парасольку.|Wziąć,Weźmiesz
{Pomóż} mi, proszę.|Допоможи мені, будь ласка.|Pomożesz,Pomagać
{Zróbmy} sobie przerwę.|Зробімо перерву.|Zróbcie,Robimy|my: -my (zróbmy, chodźmy) = давайте зробимо.
{Chodźmy} do kina!|Ходімо в кіно!|Chodźcie,Chodzimy
Nie {zapomnij} o spotkaniu.|Не забудь про зустріч.|zapomnisz,zapomniałeś
{Otwórz} okno, proszę.|Відчини вікно, будь ласка.|Otworzysz,Otwierasz
{Napiszcie} do nas!|Напишіть нам!|Napisz,Napiszecie
{Niech} pan wejdzie.|Заходьте, будь ласка. (до чоловіка)|Żeby,Jeśli|Ввічливий наказ: niech + pan / pani + 3-я особа.
{Niech} pani spróbuje.|Спробуйте, будь ласка. (до жінки)|Żeby,Kiedy
Proszę {podać} mi sól.|Подайте мені сіль, будь ласка.|podaj,podaje|Proszę + інфінітив – ввічливо.
{Bądź} cicho!|Тихіше!|Jesteś,Być|być → bądź, bądźcie.
{Bądźcie} ostrożni!|Будьте обережні!|Bądź,Jesteście
{Jedz} powoli.|Їж повільно.|Jesz,Jeść|jeść → jedz.
{Daj} mi znać.|Дай мені знати.|Dasz,Dawać
`}
], "x5-sent-exp");

ADD("s5", [
{ id: "g5-ktory", t: "Який, котрий: który, która, które", d: "Człowiek, który… Książka, którą czytam… Miasto, w którym mieszkam.", k: "f", i: `
To jest człowiek, {który} mi pomógł.|Це людина, яка мені допомогла.|która,które|który узгоджується з іменником: człowiek (чол. рід) → który.
To jest kobieta, {która} mieszka obok.|Це жінка, яка живе поруч.|który,które
To jest dziecko, {które} płakało.|Це дитина, яка плакала.|który,która
Książka, {którą} czytam, jest ciekawa.|Книжка, яку я читаю, цікава.|która,której|Знахідний: którą (жін.), którego (чол., істота), który (чол., неістота), które (сер.).
Film, {który} oglądaliśmy, był nudny.|Фільм, який ми дивилися, був нудний.|którego,którym
Miasto, w {którym} mieszkam, jest małe.|Місто, в якому я живу, маленьке.|które,którego|w + місцевий: w którym (чол., сер.), w której (жін.).
Firma, w {której} pracuję, jest duża.|Фірма, в якій я працюю, велика.|którą,którym
Ludzie, {którzy} tu mieszkają, są mili.|Люди, які тут живуть, привітні.|które,który|Чоловіки-особи у множині: którzy; решта: które.
Rzeczy, {które} kupiłem, są w torbie.|Речі, які я купив, у сумці.|którzy,która
Pan, z {którym} rozmawiałem, jest lekarzem.|Пан, з яким я розмовляв, – лікар.|który,którego
To jest koleżanka, {której} pomagam.|Це подруга, якій я допомагаю.|którą,która|Давальний: któremu (чол.), której (жін.).
To jest kolega, {któremu} pożyczyłem rower.|Це колега, якому я позичив велосипед.|którego,który
Nie wiem, {który} autobus jedzie do centrum.|Я не знаю, який автобус їде в центр.|która,które
To jest dom, {gdzie} się urodziłem.|Це будинок, де я народився.|kiedy,co|gdzie = де; можна й w którym.
To był dzień, {kiedy} się poznaliśmy.|Це був день, коли ми познайомилися.|gdzie,który
Wszystko, {co} mówisz, jest prawdą.|Усе, що ти кажеш, правда.|który,że|wszystko, co… = усе, що…
Nie rozumiem, {co} mówisz.|Я не розумію, що ти кажеш.|który,czy
Mam przyjaciela, {którego} znam od dziecka.|У мене є друг, якого я знаю з дитинства.|który,któremu
Ten, {kto} pyta, nie błądzi.|Хто питає, той не блукає.|który,co|ten, kto… = той, хто…
Dziewczyna, {którą} poznałem wczoraj, jest z Odessy.|Дівчина, з якою я вчора познайомився, з Одеси.|która,której|poznać kogoś = познайомитися з кимось (знахідний!).
`}
], "x5-sent-work");

ADD("s5", [
{ id: "g5-motion", t: "Дієслова руху: iść чи chodzić?", d: "Idę (зараз, в один бік) – chodzę (регулярно). Jadę – jeżdżę.", k: "f", i: `
Teraz {idę} do sklepu.|Зараз я йду в магазин.|chodzę,jadę|iść – йти зараз, в одному напрямку; chodzić – ходити регулярно.
Codziennie {chodzę} na basen.|Щодня я ходжу в басейн.|idę,jeżdżę
Dokąd {idziesz}?|Куди ти йдеш?|chodzisz,jeździsz
Często {chodzisz} do kina?|Ти часто ходиш у кіно?|idziesz,jedziesz
Jutro {jadę} do Lublina.|Завтра я їду до Любліна.|jeżdżę,idę|jechać – їхати (зараз, один раз); jeździć – їздити регулярно.
Co roku {jeździmy} nad morze.|Щороку ми їздимо на море.|jedziemy,chodzimy
Do pracy {jeżdżę} tramwajem.|На роботу я їжджу трамваєм.|jadę,chodzę
Teraz {jedziemy} autobusem.|Зараз ми їдемо автобусом.|jeździmy,idziemy
Dziecko już {chodzi}.|Дитина вже ходить.|idzie,jeździ|chodzić – також «уміти ходити».
On dobrze {jeździ} na rowerze.|Він добре їздить на велосипеді.|jedzie,chodzi
Samolot {leci} do Paryża.|Літак летить до Парижа.|lata,jedzie|lecieć – летіти зараз; latać – літати (взагалі).
Często {latam} samolotem.|Я часто літаю літаком.|lecę,jeżdżę
{Niosę} ciężką torbę.|Я несу важку сумку.|Noszę,Wiozę|nieść – нести зараз; nosić – носити (регулярно, одяг).
Ona zawsze {nosi} okulary.|Вона завжди носить окуляри.|niesie,wozi
Wczoraj {szedłem} przez park.|Учора я йшов через парк.|chodziłem,jechałem
W dzieciństwie {chodziłem} do szkoły pieszo.|У дитинстві я ходив до школи пішки.|szedłem,jechałem
{Pójdę} do lekarza jutro.|Я піду до лікаря завтра.|Chodzę,Jeżdżę|Майбутнє доконане: pójdę, pojadę.
W sobotę {pojedziemy} do babci.|У суботу ми поїдемо до бабусі.|chodzimy,jeździliśmy
Kierowca {wiezie} pasażerów.|Водій везе пасажирів.|wozi,niesie|wieźć – везти зараз; wozić – возити регулярно.
Muszę już {iść} do domu.|Мені вже треба йти додому.|chodzić,jeździć
`}
], "x5-sent-opinion");

ADD("s5", [
{ id: "g5-num", t: "Числівник + іменник", d: "Dwa koty, pięć kotów. Dwa złote, pięć złotych. Dwoje dzieci.", k: "f", i: `
Mam dwa {koty}.|У мене два коти.|kotów,kot|2, 3, 4 + називний множини: dwa koty.
Mam pięć {kotów}.|У мене п'ять котів.|koty,kotami|5 і більше + родовий множини: pięć kotów.
To kosztuje dwa {złote}.|Це коштує два злотих.|złotych,złoty|1 złoty, 2–4 złote, 5+ złotych.
To kosztuje dziesięć {złotych}.|Це коштує десять злотих.|złote,złoty
Kupiłem trzy {bilety}.|Я купив три квитки.|biletów,bilet
Czekam już dwadzieścia {minut}.|Я чекаю вже двадцять хвилин.|minuty,minutę
Za trzy {minuty} przyjedzie autobus.|Через три хвилини приїде автобус.|minut,minutę
Mieszkam tu od dwóch {lat}.|Я живу тут уже два роки.|lata,roku|lat – родовий множини від rok: dwa lata, pięć lat.
Mój syn ma cztery {lata}.|Моєму синові чотири роки.|lat,roku
Mam dwadzieścia dwa {lata}.|Мені двадцять два роки.|lat,roku|22, 23, 24 → lata; але 12, 13, 14 → lat.
Córka ma dwanaście {lat}.|Доньці дванадцять років.|lata,roku
W klasie jest piętnaście {osób}.|У класі п'ятнадцять людей.|osoby,osoba
Przyszły trzy {osoby}.|Прийшли три людини.|osób,osobą
{Dwóch} studentów czeka.|Чекають двоє студентів.|Dwa,Dwie|Чоловіки-особи: dwóch, trzech, pięciu + родовий (dwóch studentów).
Pięciu {mężczyzn} pracuje w ogrodzie.|П'ятеро чоловіків працюють у саду.|mężczyźni,mężczyzna
Mamy {dwoje} dzieci.|У нас двоє дітей.|dwa,dwie|Діти: dwoje, troje, pięcioro dzieci (як укр. двоє, троє).
Mam {troje} rodzeństwa.|У мене троє братів і сестер.|trzy,trzech
Kupiłam pół {kilo} jabłek.|Я купила пів кіло яблук.|kilogram,kila
Dwadzieścia pięć {złotych}.|Двадцять п'ять злотих.|złote,złoty|25 → złotych: важить останнє слово (pięć).
Dwadzieścia cztery {złote}.|Двадцять чотири злотих.|złotych,złoty
`},
{ id: "g5-sie", t: "Się, siebie, sobie", d: "Uczę się, nazywam się. Kupiłem sobie… Opowiedz o sobie.", k: "f", i: `
Jak {się} nazywasz?|Як твоє прізвище?|siebie,sobie|się – окреме слово: nazywam się, uczę się (= -ся в українській).
{Uczę} się polskiego.|Я вчу польську.|Uczysz,Uczy
Bardzo się {cieszę}!|Я дуже радий!|cieszy,cieszysz
Nie {boję} się.|Я не боюся.|boi,boisz
Spotkamy {się} o piątej.|Ми зустрінемося о п'ятій.|nas,sobie
Gdzie się {spotkamy}?|Де ми зустрінемося?|spotykacie,spotkać
Czy możesz {się} pospieszyć?|Ти можеш поквапитися?|siebie,sobą
Myję {się} zimną wodą.|Я вмиваюся холодною водою.|siebie,sobie
Dzieci bawią {się} w ogrodzie.|Діти граються в саду.|sobą,siebie
Jak {się} masz?|Як справи?|ci,cię
Kłócą {się} o pieniądze.|Вони сваряться через гроші.|sobą,siebie
Patrzę na {siebie} w lustrze.|Я дивлюся на себе в дзеркало.|się,sobie|siebie – наголошене «себе»: patrzę na siebie.
Kupiłem {sobie} nowe buty.|Я купив собі нові черевики.|się,siebie|sobie = собі.
Wezmę to ze {sobą}.|Візьму це з собою.|się,siebie|ze sobą = з собою.
Zrób {sobie} przerwę.|Зроби собі перерву.|się,siebie
Opowiedz coś o {sobie}.|Розкажи щось про себе.|się,siebie|o + місцевий: o sobie.
Tu się nie {pali}.|Тут не курять.|palę,palisz|się + 3-я особа = безособово: tu się nie pali.
Jak się to {mówi} po polsku?|Як це кажуть польською?|mówisz,mówię
Nie wiem, co {się} stało.|Я не знаю, що сталося.|sobie,siebie|stać się = статися: co się stało?
Podoba mi {się} ten film.|Мені подобається цей фільм.|sobie,siebie
`},
{ id: "m5-ff1", t: "Хибні друзі 1", d: "Схожі на українські, але означають інше: dywan, sklep, dynia…", k: "m", i: `
dywan|килим|диван,ковдра|Диван польською – kanapa або sofa.
kanapa|диван|канапка,лавка|Бутерброд польською – kanapka.
krzesło|стілець|крісло,ліжко|Крісло польською – fotel.
sklep|магазин|склеп,підвал|Склеп (гробниця) польською – grobowiec.
dynia|гарбуз|диня,кабачок|Диня польською – melon.
owoc|фрукт|овоч,ягода|Овоч польською – warzywo.
warzywa|овочі|варення,вариво|Варення польською – dżem або konfitura.
zapomnieć|забути|запам'ятати,нагадати|Запам'ятати польською – zapamiętać.
pensja|зарплата|пенсія,стипендія|Пенсія польською – emerytura.
gruby|товстий|грубий,грубуватий|Грубий (неввічливий) польською – niegrzeczny, chamski.
uroda|краса|урода,народження|Урода (негарна людина) польською – brzydal.
lustro|дзеркало|люстра,скло|Люстра польською – żyrandol.
pokój|кімната (або мир)|покій,спокій|Спокій польською – spokój.
zakaz|заборона|замовлення,наказ|Замовлення – zamówienie, наказ – rozkaz.
rozkaz|наказ|розповідь,указ|Розповідь польською – opowieść.
jutro|завтра|ранок,вранці|Ранок польською – rano або poranek.
rano|вранці|рано (завчасно),пізно|«Рано» (завчасно) польською – wcześnie.
prawie|майже|праве,правильно|Правильно польською – poprawnie, dobrze.
kiedy|коли|куди,звідки|Куди польською – dokąd.
łazienka|ванна кімната|лазня,лавка|Лазня польською – łaźnia.
`},
{ id: "m5-ff2", t: "Хибні друзі 2", d: "Urząd, statek, zawód, wypadek, pyszny…", k: "m", i: `
urząd|установа|уряд,урядник|Уряд польською – rząd.
rząd|уряд (або ряд)|рід,розряд|Рід польською – ród.
statek|корабель|статок,стаття|Статок (майно) польською – majątek.
zawód|професія (або розчарування)|завод,заклад|Завод польською – fabryka або zakład.
wypadek|аварія, нещасний випадок|випадок,нагода|Випадок польською – przypadek.
nagle|раптом|нагло,нахабно|Нахабно польською – bezczelnie.
pyszny|смачний|пишний,гордий|Пишний польською – wspaniały, okazały.
świetny|чудовий|світлий,святковий|Світлий польською – jasny.
obraz|картина|ікона,образа|Ікона польською – ikona, образа – obraza.
czaszka|череп|чашка,чаша|Чашка польською – filiżanka.
żywot|життя (книжне слово)|живіт,живопис|Живіт польською – brzuch.
wątroba|печінка|утроба,шлунок|Шлунок польською – żołądek.
dzik|дикий кабан|дикий,дикун|Дикий польською – dziki.
jagoda|чорниця|ягода,журавлина|Будь-яка ягода польською – owoc jagodowy; jagody – здебільшого чорниці.
puszka|бляшанка|гармата,пушок|Гармата польською – armata.
zlew|кухонна мийка|злив,злива|Злива польською – ulewa.
grzejnik|батарея опалення|грілка,гриль|Грілка польською – termofor.
bateria|батарейка (або змішувач)|батарея опалення,армійська батарея|Батарея опалення польською – kaloryfer або grzejnik.
liść|листок|лист (пошта),лише|Лист польською – list.
bluza|кофта, світшот|блуза,блузка|Блуза польською – bluzka.
`}
], "x5-sent-cond");
})();
