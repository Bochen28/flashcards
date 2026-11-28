/* Етап 3 – граматика A1–A2: відмінки (знахідний, родовий, місцевий, орудний, давальний, кличний) і прийменники напрямку. */
(function () {
ADD("s3", [
{ id: "g3-acc", t: "Кого? Що? Знахідний відмінок", d: "Lubię kawę. Widzę psa. Kupuję chleb.", k: "f", i: `
Lubię {kawę}.|Я люблю каву.|kawa,kawy|Жіночий рід у знахідному: -a → -ę (kawa → kawę).
Piję {herbatę}.|Я п'ю чай.|herbata,herbaty
Znam {Martę}.|Я знаю Марту.|Marta,Marty
Mam {brata} i siostrę.|У мене є брат і сестра.|brat,bratem|Чоловічий рід, істоти: -a (brat → brata, pies → psa).
Widzę {psa}.|Я бачу собаку.|pies,psem
Kupuję {chleb}.|Я купую хліб.|chleba,chlebem|Чоловічий рід, неістоти: без змін (chleb, dom, telefon).
Czytam {list}.|Я читаю листа.|listu,lista
Oglądam {film}.|Я дивлюся фільм.|filmu,filmem
Jem {jabłko}.|Я їм яблуко.|jabłka,jabłkiem|Середній рід: без змін.
Mam {nową} sukienkę.|У мене нова сукня.|nowa,nowej
Odwiedzam {babcię}.|Я відвідую бабусю.|babcia,babci
Kocham {cię}.|Я тебе кохаю.|ty,tobie|Займенники: mnie, cię, go, ją, nas, was, ich.
Znasz {mnie}?|Ти мене знаєш?|ja,mi
Widzę {go} codziennie.|Я бачу його щодня.|on,mu
Pytam {ją} o drogę.|Я питаю в неї дорогу.|ona,jej
Mam {sąsiada} z Ukrainy.|У мене є сусід з України.|sąsiad,sąsiadem
Zamawiam {pizzę}.|Я замовляю піцу.|pizza,pizzy
Płacę za {bilet}.|Я плачу за квиток.|biletu,biletem|za + знахідний: płacić za coś, dziękować za coś.
Szukam {pracy}.|Я шукаю роботу.|pracę,praca|Увага: szukać + родовий: szukam pracy (а не pracę).
Potrzebuję {pomocy}.|Мені потрібна допомога.|pomoc,pomocą|potrzebować + родовий: potrzebuję pomocy, czasu.
`}
], "x3-city2");

ADD("s3", [
{ id: "g3-gen", t: "Кого? Чого? Родовий відмінок", d: "Nie ma chleba. Szklanka wody. Bez cukru. Do domu.", k: "f", i: `
Nie ma {chleba}.|Немає хліба.|chleb,chlebem|Чоловічий рід у родовому: -a або -u (chleba, cukru).
Poproszę szklankę {wody}.|Склянку води, будь ласка.|woda,wodę|Жіночий рід у родовому: -y або -i (wody, kawy, herbaty).
Kawa bez {cukru}.|Кава без цукру.|cukier,cukrem|bez + родовий.
Idę do {sklepu}.|Я йду в магазин.|sklep,sklepie|do + родовий: do sklepu, do domu, do pracy.
Jadę do {Krakowa}.|Я їду до Кракова.|Kraków,Krakowie
Wracam do {domu}.|Я повертаюся додому.|dom,domem
To jest samochód {brata}.|Це машина брата.|brat,bratem
To jest pokój {siostry}.|Це кімната сестри.|siostra,siostrę
Nie lubię {mleka}.|Я не люблю молока.|mleko,mlekiem|Після заперечення знахідний стає родовим: lubię mleko → nie lubię mleka.
Nie znam {tego} pana.|Я не знаю цього пана.|ten,temu
Nie piję {kawy}.|Я не п'ю кави.|kawę,kawa
Kilogram {jabłek}.|Кілограм яблук.|jabłka,jabłkami|Родовий множини: jabłko → jabłek.
Butelka {wina}.|Пляшка вина.|wino,winem
Dużo {ludzi}.|Багато людей.|ludzie,ludźmi|dużo, mało, trochę, ile + родовий.
Trochę {czasu}.|Трохи часу.|czas,czasem
Ile {osób}?|Скільки людей?|osoby,osoba
Szukam {apteki}.|Я шукаю аптеку.|apteka,aptekę|szukać + родовий.
Boję się {psów}.|Я боюся собак.|psy,psami|bać się + родовий – як в українській.
Uczę się {polskiego}.|Я вчу польську.|polski,polskim|uczyć się + родовий: uczę się polskiego (języka).
Dzwonię do {mamy}.|Я дзвоню мамі.|mamie,mamę|Увага: dzwonić do + родовий (дзвоню мамі → dzwonię do mamy).
`}
], "x3-sent-day");

ADD("s3", [
{ id: "g3-loc", t: "Де? Про кого? Місцевий відмінок", d: "W domu, w Polsce, na uniwersytecie, o tobie.", k: "f", i: `
Mieszkam w {Polsce}.|Я живу в Польщі.|Polska,Polski|w/na + місцевий: Polska → w Polsce.
Pracuję w {Warszawie}.|Я працюю у Варшаві.|Warszawa,Warszawy
Jestem w {domu}.|Я вдома.|dom,domie|Увага: w domu (а не domie).
Studiuję na {uniwersytecie}.|Я навчаюся в університеті.|uniwersytet,uniwersytetu|na uniwersytecie, na poczcie, na dworcu – з «na».
Czekam na {przystanku}.|Я чекаю на зупинці.|przystanek,przystankiem
Kupuję warzywa na {rynku}.|Я купую овочі на ринку.|rynek,rynkiem
Jesteśmy w {kinie}.|Ми в кіні.|kino,kina
Siedzę w {kuchni}.|Я сиджу на кухні.|kuchnia,kuchnię|Польською – w kuchni, а українською – «на кухні».
Książka leży na {stole}.|Книжка лежить на столі.|stół,stołu|stół → na stole (ó → o).
Myślę o {tobie}.|Я думаю про тебе.|ty,ciebie|o + місцевий = про: o tobie, o pracy.
Rozmawiamy o {pracy}.|Ми говоримо про роботу.|praca,pracę
Byłem w {Gdańsku}.|Я був у Гданську.|Gdańsk,Gdańska
Moja rodzina jest w {Ukrainie}.|Моя родина в Україні.|Ukraina,Ukrainy|Можна сказати w Ukrainie або na Ukrainie – обидва варіанти правильні.
Spotkamy się w {centrum}.|Зустрінемося в центрі.|centra,centrem|Centrum, muzeum в однині не змінюються.
Pracuje w {szpitalu}.|Він працює в лікарні.|szpital,szpitala
Na {ścianie} wisi obraz.|На стіні висить картина.|ściana,ścianę
W {lesie} jest cicho.|У лісі тихо.|las,lasu|las → w lesie (а → е).
W {mieście} jest dużo ludzi.|У місті багато людей.|miasto,miasta|miasto → w mieście.
Śpi w {łóżku}.|Він спить у ліжку.|łóżko,łóżka
Jestem na {spacerze}.|Я на прогулянці.|spacer,spaceru
`}
], "x3-sent-shop");

ADD("s3", [
{ id: "g3-inst", t: "Ким? Чим? Орудний відмінок", d: "Jestem lekarzem. Jadę autobusem. Kawa z mlekiem.", k: "f", i: `
Jestem {lekarzem}.|Я лікар.|lekarz,lekarza|Професія після być – орудний: jestem lekarzem, ona jest nauczycielką.
Ona jest {nauczycielką}.|Вона вчителька.|nauczycielka,nauczycielki
On jest {Ukraińcem}.|Він українець.|Ukrainiec,Ukraińca
Ona jest {Polką}.|Вона полька.|Polka,Polki
Jadę do pracy {autobusem}.|Я їду на роботу автобусом.|autobus,autobusu|Транспорт – орудний: autobusem, tramwajem, pociągiem.
Jedziemy {pociągiem}.|Ми їдемо потягом.|pociąg,pociągu
Mieszkam z {mamą}.|Я живу з мамою.|mama,mamę|z + орудний = з кимось, з чимось.
Kawa z {mlekiem}.|Кава з молоком.|mleko,mleka
Rozmawiam z {kolegą}.|Я розмовляю з колегою.|kolega,kolegę
Piszę {długopisem}.|Я пишу ручкою.|długopis,długopisu
Interesuję się {muzyką}.|Я цікавлюся музикою.|muzyka,muzyki|interesować się + орудний.
Zajmuję się {dziećmi}.|Я займаюся дітьми.|dzieci,dzieciom
Spotkam się z {przyjaciółmi}.|Я зустрінуся з друзями.|przyjaciele,przyjaciół
Przed {domem} jest ogród.|Перед будинком є сад.|dom,domu|przed, za, nad, pod, między + орудний (де?).
Kot śpi pod {stołem}.|Кіт спить під столом.|stół,stole
Lampa wisi nad {stołem}.|Лампа висить над столом.|stołu,stole
Między {nami} nie ma tajemnic.|Між нами немає таємниць.|my,nas
Chcę zostać {programistą}.|Я хочу стати програмістом.|programista,programisty|zostać + орудний: zostać lekarzem.
Idę na spacer z {psem}.|Я йду на прогулянку з собакою.|pies,psa
Płacę {kartą}.|Я плачу карткою.|karta,kartę
`}
], "x3-sent-city");

ADD("s3", [
{ id: "g3-dat", t: "Кому? Чому? Давальний відмінок", d: "Daję mamie kwiaty. Pomagam bratu. Podoba mi się.", k: "f", i: `
Daję {mamie} kwiaty.|Я дарую мамі квіти.|mama,mamę|Жіночий рід у давальному: -e або -i (mamie, siostrze, Marii).
Pomagam {bratu}.|Я допомагаю братові.|brat,brata|Чоловічий рід – зазвичай -owi (synowi, lekarzowi), але кілька слів мають -u: bratu, ojcu, panu.
Kupię {synowi} rower.|Я куплю синові велосипед.|syna,synem
Dziękuję {ci}.|Дякую тобі.|cię,ty|dziękować + давальний: dziękuję ci, dziękuję panu.
Podoba {mi} się ta sukienka.|Мені подобається ця сукня.|mnie,ja|podobać się + давальний: podoba mi się = мені подобається.
Smakuje {ci} zupa?|Тобі смакує суп?|cię,ty
Jest {mi} zimno.|Мені холодно.|mnie,ja|Стан: jest mi zimno, gorąco, smutno.
Daj {mu} spokój.|Дай йому спокій.|go,on
Powiedz {jej} prawdę.|Скажи їй правду.|ją,ona
Wyślę {Marii} prezent.|Я надішлю Марії подарунок.|Marię,Maria
Pokaż {nam} zdjęcia.|Покажи нам фото.|nas,my
Ufam {ci}.|Я тобі довіряю.|cię,ty
Pomagamy {sąsiadce}.|Ми допомагаємо сусідці.|sąsiadka,sąsiadkę|sąsiadka → sąsiadce (k → c).
Daję {dzieciom} cukierki.|Я даю дітям цукерки.|dzieci,dziećmi|Множина давального: -om (dzieciom, ludziom, studentom).
Przyglądam się {ludziom}.|Я придивляюся до людей.|ludzie,ludźmi|przyglądać się + давальний.
Opowiem {wam} historię.|Я розповім вам історію.|was,wy
Zrobię {tacie} kawę.|Я зроблю татові каву.|tata,tatę|tata → tacie (як жіночий рід).
Udało {mi} się!|Мені вдалося!|mnie,ja
Przeszkadzam {panu}?|Я вам не заважаю? (чоловікові)|pana,pan|przeszkadzać + давальний.
Pożyczę {koledze} książkę.|Я позичу колезі книжку.|kolegę,kolega|kolega → koledze (g → dz).
`}
], "x3-sent-like");

ADD("s3", [
{ id: "g3-dir", t: "Куди? Звідки? Прийменники", d: "Do Polski, na pocztę, z pracy, od lekarza, u babci.", k: "f", i: `
Jadę do {Polski}.|Я їду до Польщі.|Polsce,Polska|do + родовий – куди (до міста, країни, будинку).
Idę na {pocztę}.|Я йду на пошту.|poczcie,poczta|na + знахідний – куди (na pocztę); na + місцевий – де (na poczcie).
Jestem na {poczcie}.|Я на пошті.|pocztę,poczta
Idziemy do {kina}.|Ми йдемо в кіно.|kinie,kino
Wracam z {pracy}.|Я повертаюся з роботи.|pracę,pracą|z + родовий – звідки.
Jadę na {wakacje}.|Я їду у відпустку.|wakacjach,wakacji
Jestem na {wakacjach}.|Я у відпустці.|wakacje,wakacji
Idę do {lekarza}.|Я йду до лікаря.|lekarzu,lekarzem|До людей – do + родовий: do lekarza, do mamy.
Wracam od {lekarza}.|Я повертаюся від лікаря.|lekarzu,lekarzem|Від людей – od + родовий: od lekarza, od babci.
Jestem u {babci}.|Я в бабусі.|babcię,babcią|u + родовий – у когось: u babci, u lekarza.
Jadę nad {morze}.|Я їду на море.|morzu,morza|nad morze, w góry – куди їдуть відпочивати.
Odpoczywam nad {morzem}.|Я відпочиваю на морі.|morze,morza
Jedziemy w {góry}.|Ми їдемо в гори.|górach,gór
Mieszkam w {górach}.|Я живу в горах.|góry,gór
Idę na {dworzec}.|Я йду на вокзал.|dworcu,dworca
Pociąg przyjechał z {Lublina}.|Потяг приїхав з Любліна.|Lublin,Lublinie
Wychodzę z {domu} o ósmej.|Я виходжу з дому о восьмій.|dom,domie
Idę na {spacer}.|Я йду на прогулянку.|spacerze,spacerem
Przyjechałam z {Ukrainy}.|Я приїхала з України.|Ukrainie,Ukraina
Idę do {pracy} na ósmą.|Я йду на роботу на восьму.|pracę,pracą|Українське «на роботу» = do pracy.
`},
{ id: "g3-voc", t: "Звертання: кличний відмінок", d: "Mamo! Tato! Panie doktorze! Kasiu! – майже як в українській.", k: "f", i: `
{Mamo}, gdzie jesteś?|Мамо, де ти?|Mama,Mamę|Кличний відмінок, як в українській: mama → mamo.
{Tato}, pomóż mi!|Тату, допоможи мені!|Tata,Tatę
Dzień dobry, panie {doktorze}!|Добрий день, пане лікарю!|doktor,doktora
Dzień dobry, pani {profesor}!|Добрий день, пані професорко!|profesorze,profesorko|Звання жінок не змінюються: pani profesor, pani doktor.
{Kasiu}, chodź tutaj!|Касю, ходи сюди!|Kasia,Kasię|Здрібнілі імена на -sia, -nia: Kasia → Kasiu, Ania → Aniu.
{Aniu}, dziękuję!|Аню, дякую!|Ania,Anię
Cześć, {Tomku}!|Привіт, Томеку!|Tomek,Tomka
Panie {Janie}, mam pytanie.|Пане Яне, у мене запитання.|Jan,Jana
Pani {Ewo}, proszę wejść.|Пані Єво, заходьте, будь ласка.|Ewa,Ewę
Drodzy {państwo}!|Шановні панове!|państwa,państwem|Państwo в кличному не змінюється.
{Synku}, chodź na obiad!|Синку, йди обідати!|Synek,Synka
{Babciu}, jak się czujesz?|Бабусю, як ти почуваєшся?|Babcia,Babcię
{Dziadku}, opowiedz bajkę!|Дідусю, розкажи казку!|Dziadek,Dziadka
Szanowny {Panie}!|Шановний пане! (у листі)|Pan,Pana|У листах: Szanowny Panie / Szanowna Pani.
Szanowna {Pani}!|Шановна пані! (у листі)|Panią,Panu
{Przyjacielu}, co słychać?|Друже, як справи?|Przyjaciel,Przyjaciela
Panie {kierowco}, proszę się zatrzymać!|Пане водію, зупиніться, будь ласка!|kierowca,kierowcę
{Marto}, gdzie są klucze?|Марто, де ключі?|Marta,Martę|У розмові поляки часто кажуть і «Marta, chodź!», але кличний – це норма.
{Piotrze}, zadzwoń do mnie!|Петре, подзвони мені!|Piotr,Piotra
{Oleno}, witaj w Polsce!|Олено, вітаю в Польщі!|Olena,Oleną
`}
], "x3-sent-now");
})();
