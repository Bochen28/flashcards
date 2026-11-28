/* Етап 2 – граматика A1: być, присвійні займенники, ten/ta/to, прикметники, теперішній час, питання, mam, pan/pani.
   Рядок: "речення з {відповіддю}|переклад|хибна1,хибна2|підказка". Рівні вставляються між реченнями етапу. */
(function () {
ADD("s2", [
{ id: "g2-byc", t: "Być: jestem, jesteś, jest", d: "Ja jestem, ty jesteś, on jest, my jesteśmy, wy jesteście, oni są.", k: "f", i: `
Ja {jestem} z Ukrainy.|Я з України.|jest,jesteś|być: ja jestem, ty jesteś, on/ona/ono jest.
Ty {jesteś} studentem?|Ти студент?|jestem,jest
On {jest} w domu.|Він удома.|są,jestem
Ona {jest} bardzo miła.|Вона дуже мила.|jesteś,są
My {jesteśmy} z Kijowa.|Ми з Києва.|jesteście,są|my jesteśmy, wy jesteście, oni/one są.
Wy {jesteście} gotowi?|Ви готові?|jesteśmy,są
Oni {są} w pracy.|Вони на роботі.|jest,jesteście
To {jest} mój brat.|Це мій брат.|są,jestem|To jest… = Це… Польською дієслово być не пропускають.
To {są} moje dzieci.|Це мої діти.|jest,jesteś|To są… – коли мова про кілька речей чи людей.
Gdzie {jest} dworzec?|Де вокзал?|są,jesteś
Gdzie {są} klucze?|Де ключі?|jest,jesteście
Kim {jesteś} z zawodu?|Ким ти працюєш?|jest,jestem
{Jestem} zmęczona.|Я втомилася.|Jest,Jesteś
Czy pan {jest} lekarzem?|Ви лікар? (до чоловіка)|jesteś,jesteście|Pan, pani + дієслово в 3-й особі: Czy pan jest…? = Ви…?
Czy pani {jest} z Polski?|Ви з Польщі? (до жінки)|jesteś,są
Nie {jestem} pewien.|Я не впевнений.|jest,są
Dzisiaj {jest} poniedziałek.|Сьогодні понеділок.|są,jestem
Moi rodzice {są} w Ukrainie.|Мої батьки в Україні.|jest,jesteśmy
Wy {jesteście} z Polski?|Ви з Польщі? (до кількох людей)|jesteśmy,są
To {jest} trudne.|Це складно.|są,jesteś
`},
{ id: "g2-poss", t: "Mój, moja, moje", d: "Mój brat, moja siostra, moje dziecko, moi przyjaciele.", k: "f", i: `
To jest {mój} dom.|Це мій дім.|moja,moje|mój – чоловічий рід, moja – жіночий, moje – середній.
To jest {moja} mama.|Це моя мама.|mój,moje
To jest {moje} dziecko.|Це моя дитина.|moja,mój|Dziecko – середній рід (як «дитя»).
Gdzie jest {twój} telefon?|Де твій телефон?|twoja,twoje
Gdzie jest {twoja} torba?|Де твоя сумка?|twój,twoje
To jest {jego} samochód.|Це його машина.|jej,ich|jego, jej, ich не змінюються: jego dom, jego siostra.
To jest {jej} pokój.|Це її кімната.|jego,ich
To są {nasze} książki.|Це наші книжки.|nasi,nasza|Множина: nasze książki, але nasi przyjaciele (чоловіки).
To są {moi} przyjaciele.|Це мої друзі.|moje,mój|moi – лише про чоловіків або змішані групи людей.
To są {moje} koleżanki.|Це мої подруги.|moi,moja
{Wasz} syn jest wysoki.|Ваш син високий.|Wasza,Wasze
{Wasza} córka jest bardzo miła.|Ваша донька дуже мила.|Wasz,Wasze
To jest {ich} mieszkanie.|Це їхня квартира.|jego,nasz
{Nasz} nauczyciel jest z Krakowa.|Наш учитель з Кракова.|Nasza,Nasze
Lubię {swoją} pracę.|Я люблю свою роботу.|swój,swoje|swój – «свій»: власник – підмет речення. Praca – жіночий рід, знахідний: swoją.
To jest {nasza} ulica.|Це наша вулиця.|nasz,nasze
Gdzie są {twoje} klucze?|Де твої ключі?|twoi,twój
{Mój} tata pracuje w Warszawie.|Мій тато працює у Варшаві.|Moja,Moje
Czy to jest {pana} płaszcz?|Це ваше пальто? (до чоловіка)|panu,pani|Ввічливо: pana (чоловіка), pani (жінки) = ваш.
Czy to jest {pani} torebka?|Це ваша сумочка? (до жінки)|pana,panią
`}
], "^");

ADD("s2", [
{ id: "g2-this", t: "Ten, ta, to, ci, te", d: "Ten dom, ta książka, to okno, te buty, ci ludzie.", k: "f", i: `
{Ten} dom jest duży.|Цей будинок великий.|Ta,To|ten – чоловічий, ta – жіночий, to – середній рід.
{Ta} książka jest ciekawa.|Ця книжка цікава.|Ten,To
{To} okno jest otwarte.|Це вікно відчинене.|Ten,Ta
{Te} buty są nowe.|Ці черевики нові.|Ci,Ta|Множина: te (речі, тварини, жінки), ci (чоловіки-особи).
{Ci} chłopcy grają w piłkę.|Ці хлопці грають у м'яч.|Te,Ten
{Te} dziewczyny są z Ukrainy.|Ці дівчата з України.|Ci,Ta
Ile kosztuje {ten} chleb?|Скільки коштує цей хліб?|ta,to
Ile kosztuje {ta} kawa?|Скільки коштує ця кава?|ten,to
Poproszę {to} ciastko.|Мені це тістечко, будь ласка.|ten,ta
{Ten} pan jest moim sąsiadem.|Цей пан – мій сусід.|Ta,To
{Ta} pani jest lekarką.|Ця пані – лікарка.|Ten,Te
Kim jest {ten} mężczyzna?|Хто цей чоловік?|ta,to|Mężczyzna – чоловічий рід, хоч і закінчується на -a.
{Ci} studenci są z Polski.|Ці студенти з Польщі.|Te,Ten
{Te} kwiaty są dla ciebie.|Ці квіти для тебе.|Ci,Ten
Czy {to} miejsce jest wolne?|Це місце вільне?|ten,ta
{Ten} pokój jest mały.|Ця кімната маленька.|Ta,To|Pokój – чоловічий рід, а «кімната» – жіночий!
{Ta} herbata jest zimna.|Цей чай холодний.|Ten,To|Herbata – жіночий рід, а «чай» – чоловічий!
{To} muzeum jest zamknięte.|Цей музей зачинений.|Ten,Ta|Muzeum – середній рід.
{Ta} ulica jest długa.|Ця вулиця довга.|Ten,To
{Ci} ludzie czekają na autobus.|Ці люди чекають на автобус.|Te,To
`}
], "x2-sent1");

ADD("s2", [
{ id: "g2-adj", t: "Прикметник + іменник", d: "Duży dom, duża szkoła, duże miasto, dobrzy lekarze.", k: "f", i: `
To jest {duży} dom.|Це великий будинок.|duża,duże|Прикметник: -y/-i (чол. рід), -a (жін.), -e (сер.).
To jest {duża} szkoła.|Це велика школа.|duży,duże
To jest {duże} miasto.|Це велике місто.|duży,duża
Mam {nowy} telefon.|У мене новий телефон.|nowa,nowe
Mam {nową} pracę.|У мене нова робота.|nowa,nowy|Знахідний відмінок жіночого роду: -ą (nową, dobrą).
Ona ma {długie} włosy.|У неї довге волосся.|długi,długa|Włosy – множина.
To jest {tani} sklep.|Це дешевий магазин.|tania,tanie
Kawa jest {gorąca}.|Кава гаряча.|gorący,gorące
Woda jest {zimna}.|Вода холодна.|zimny,zimne
Piwo jest {zimne}.|Пиво холодне.|zimny,zimna
Mój brat jest {wysoki}.|Мій брат високий.|wysoka,wysokie
Moja siostra jest {wysoka}.|Моя сестра висока.|wysoki,wysokie
To są {dobrzy} lekarze.|Це хороші лікарі.|dobre,dobry|Чоловіки-особи у множині: dobry → dobrzy, nowy → nowi.
To są {dobre} książki.|Це хороші книжки.|dobrzy,dobra
Mam {czerwony} samochód.|У мене червона машина.|czerwona,czerwone|Samochód – чоловічий рід.
{Polska} kuchnia jest smaczna.|Польська кухня смачна.|Polski,Polskie
Lubię {polskie} jedzenie.|Я люблю польську їжу.|polski,polską|Jedzenie – середній рід.
Mieszkam w {małym} mieszkaniu.|Я живу в маленькій квартирі.|mała,małej|Mieszkanie – середній рід; місцевий: w małym mieszkaniu.
To był {piękny} dzień.|Це був гарний день.|piękna,piękne
Ci studenci są {młodzi}.|Ці студенти молоді.|młode,młody
`}
], "x2-sent2");

ADD("s2", [
{ id: "g2-pres1", t: "Теперішній час: -am, -asz", d: "Czytać: czytam, czytasz, czyta, czytamy, czytacie, czytają.", k: "f", i: `
Ja {czytam} książkę.|Я читаю книжку.|czyta,czytasz|-ać: ja -am, ty -asz, on/ona -a.
Ty {czytasz} gazetę?|Ти читаєш газету?|czytam,czyta
On {czyta} wiadomości.|Він читає новини.|czytają,czytasz
My {mieszkamy} w Gdańsku.|Ми живемо в Гданську.|mieszkają,mieszkacie|my -amy, wy -acie, oni -ają.
Wy {mieszkacie} razem?|Ви живете разом?|mieszkamy,mieszkają
Oni {mieszkają} w Polsce.|Вони живуть у Польщі.|mieszka,mieszkamy
Ja {mam} dwoje dzieci.|У мене двоє дітей.|ma,masz|mieć: mam, masz, ma, mamy, macie, mają.
Ona {ma} brata.|У неї є брат.|mam,mają
Czy {masz} czas?|У тебе є час?|mam,ma
Oni {mają} psa.|У них є собака.|ma,macie
Ja {słucham} muzyki.|Я слухаю музику.|słucha,słuchasz|słuchać + родовий: słucham muzyki, radia.
Na kogo {czekasz}?|На кого ти чекаєш?|czekam,czeka
Ona {gra} na gitarze.|Вона грає на гітарі.|gram,grają
Często {pytam} o drogę.|Я часто питаю дорогу.|pyta,pytają
Dzieci {śpiewają} piosenkę.|Діти співають пісню.|śpiewa,śpiewamy
Wieczorem {oglądamy} film.|Увечері ми дивимося фільм.|oglądają,oglądacie
Czy pani {zna} tego pana?|Ви знаєте цього пана? (до жінки)|znasz,znam|З pan/pani – дієслово в 3-й особі: pani zna.
{Znasz} Kraków?|Ти знаєш Краків?|Znam,Zna
Ja nie {pamiętam}.|Я не пам'ятаю.|pamięta,pamiętasz
Wy {czekacie} na tramwaj?|Ви чекаєте на трамвай?|czekamy,czekają
`},
{ id: "g2-pres2", t: "Теперішній час: -ę, -esz, -isz", d: "Pisać: piszę, piszesz; robić: robię, robisz; pracować: pracuję.", k: "f", i: `
Ja {piszę} list.|Я пишу листа.|pisze,piszesz|-ę в 1-й особі: piszę, robię, idę.
Co ty {piszesz}?|Що ти пишеш?|piszę,pisze
Ja {robię} obiad.|Я готую обід.|robi,robisz|robić: robię, robisz, robi, robimy, robicie, robią.
Co {robisz} wieczorem?|Що робиш увечері?|robię,robi
Ona {mówi} po polsku.|Вона говорить польською.|mówię,mówisz
Ja {mówię} trochę po polsku.|Я трохи говорю польською.|mówi,mówisz
Oni {mówią} szybko.|Вони говорять швидко.|mówi,mówimy
Gdzie {pracujesz}?|Де ти працюєш?|pracuję,pracuje|-ować → -uję, -ujesz: pracować → pracuję.
Ja {pracuję} w sklepie.|Я працюю в магазині.|pracuje,pracujesz
My {pracujemy} w biurze.|Ми працюємо в офісі.|pracują,pracujecie
Ona {kupuje} chleb.|Вона купує хліб.|kupuję,kupują
{Lubię} kawę z mlekiem.|Я люблю каву з молоком.|Lubi,Lubisz
Czy ty {lubisz} sport?|Ти любиш спорт?|lubię,lubi
Nie {rozumiem}.|Я не розумію.|rozumie,rozumiesz|rozumieć: rozumiem, rozumiesz – як mam, masz.
{Rozumiesz} mnie?|Ти мене розумієш?|Rozumiem,Rozumie
Ja {idę} do domu.|Я йду додому.|idzie,idziesz|iść: idę, idziesz, idzie, idziemy, idziecie, idą.
Dokąd {idziesz}?|Куди ти йдеш?|idę,idą
Ja {chcę} pić.|Я хочу пити.|chce,chcesz|chcieć: chcę, chcesz, chce, chcemy, chcecie, chcą.
Czego pan {chce}?|Чого ви хочете? (до чоловіка)|chcesz,chcę
Ja {mogę} pomóc.|Я можу допомогти.|może,możesz|móc: mogę, możesz, może, możemy, możecie, mogą.
`}
], "x2-sent3");

ADD("s2", [
{ id: "g2-qwords", t: "Питальні слова", d: "Gdzie? Kiedy? Ile? Skąd? Dokąd? Dlaczego?", k: "f", i: `
{Gdzie} jest toaleta?|Де туалет?|Kiedy,Kto
{Kiedy} masz urodziny?|Коли в тебе день народження?|Gdzie,Jak
{Ile} to kosztuje?|Скільки це коштує?|Ilu,Jaki|Ile – про речі, ilu – про чоловіків-осіб (ilu studentów?).
{Jak} masz na imię?|Як тебе звати?|Co,Kto|Jak masz na imię? – дослівно «як маєш на ім'я?».
{Kto} to jest?|Хто це?|Co,Jak
{Co} to jest?|Що це?|Kto,Gdzie
{Dlaczego} płaczesz?|Чому ти плачеш?|Gdzie,Kto|Dlaczego = чому; відповідь: bo… / ponieważ…
{Skąd} jesteś?|Звідки ти?|Dokąd,Gdzie|Skąd = звідки, dokąd = куди, gdzie = де.
{Dokąd} jedziesz?|Куди ти їдеш?|Skąd,Gdzie
{Która} jest godzina?|Котра година?|Który,Ile
{Jaki} jest twój numer telefonu?|Який твій номер телефону?|Jaka,Jakie
{Jaka} jest dzisiaj pogoda?|Яка сьогодні погода?|Jaki,Jakie
{Czyj} to jest długopis?|Чия це ручка?|Czyja,Czyje|Długopis – чоловічий рід, тому czyj.
{Czy} mówisz po angielsku?|Ти говориш англійською?|Co,Jak|Czy на початку – питання «так чи ні» (як укр. «чи»).
{Ile} masz lat?|Скільки тобі років?|Ilu,Kiedy
{Kogo} szukasz?|Кого ти шукаєш?|Kto,Komu
{Komu} dajesz prezent?|Кому ти даруєш подарунок?|Kogo,Kto
Z {kim} mieszkasz?|З ким ти живеш?|kto,kogo|z + орудний: z kim? z kolegą.
O {której} zaczyna się film?|О котрій починається фільм?|która,ile|O której? = о котрій годині?
Po {co} tam idziesz?|Навіщо ти туди йдеш?|kto,gdzie|Po co? = навіщо?
`},
{ id: "g2-mam", t: "Mam – у мене є", d: "Mam brata. Nie mam czasu. Mam dwadzieścia lat.", k: "f", i: `
{Mam} brata.|У мене є брат.|Jestem,Ma|«У мене є» = mam (дієслово mieć).
Czy {masz} samochód?|У тебе є машина?|jesteś,ma
Ona {ma} kota.|У неї є кіт.|jest,mam
My {mamy} duże mieszkanie.|У нас велика квартира.|mają,jesteśmy
Oni {mają} dwoje dzieci.|У них двоє дітей.|mamy,są
Nie mam {czasu}.|У мене немає часу.|czas,czasem|Після «nie mam» – родовий відмінок: czas → czasu.
Nie mam {pieniędzy}.|У мене немає грошей.|pieniądze,pieniądzach
Nie mam {samochodu}.|У мене немає машини.|samochód,samochodem
Nie mam {siostry}.|У мене немає сестри.|siostrę,siostra
Mam {siostrę}.|У мене є сестра.|siostra,siostry|Mam + знахідний: siostra → siostrę.
Mam {pytanie}.|У мене є запитання.|pytania,pytaniem
Czy masz {długopis}?|У тебе є ручка?|długopisu,długopisem
Nie mam {długopisu}.|У мене немає ручки.|długopis,długopisem
{Mam} dwadzieścia lat.|Мені двадцять років.|Jestem,Mi|Вік: mam … lat (дослівно «маю … років»).
Ile {masz} lat?|Скільки тобі років?|jesteś,ty
Mam na {imię} Olena.|Мене звати Олена.|imienia,imieniem|Mam na imię … = мене звати …
Ona ma na imię {Anna}.|Її звати Анна.|Annę,Anny
Nie ma {problemu}.|Немає проблем.|problem,problemy|Nie ma + родовий = немає.
Tu nie ma {nikogo}.|Тут нікого немає.|nikt,nic|Подвійне заперечення, як в українській: nie ma nikogo.
Dzisiaj nie ma {lekcji}.|Сьогодні немає уроку.|lekcja,lekcję
`},
{ id: "g2-pan", t: "Pan, pani – ввічливо", d: "До незнайомих: Czy pan…? Czy pani…? Дієслово – у 3-й особі.", k: "f", i: `
Przepraszam, czy {pan} wie, gdzie jest dworzec?|Перепрошую, ви не знаєте, де вокзал? (до чоловіка)|ty,wy|До незнайомих – pan (чоловік), pani (жінка) і дієслово в 3-й особі.
Przepraszam, czy {pani} wie, która godzina?|Перепрошую, ви не знаєте, котра година? (до жінки)|pan,ty
Czy pan {ma} chwilę?|У вас є хвилинка? (до чоловіка)|masz,macie
Czy pani {mówi} po ukraińsku?|Ви говорите українською? (до жінки)|mówisz,mówicie
Skąd pan {jest}?|Звідки ви? (до чоловіка)|jesteś,jesteście
Dziękuję {panu}.|Дякую вам. (чоловікові)|pan,pana|Dziękować + давальний: panu (чоловікові), pani (жінці).
Dziękuję {pani}.|Дякую вам. (жінці)|panu,panią
Czy mogę {pana} o coś zapytać?|Можна вас дещо запитати? (чоловіка)|panu,pan
Czy mogę {panią} o coś prosić?|Можна вас дещо попросити? (жінку)|pani,panu
{Państwo} są z Ukrainy?|Ви з України? (до пари чи групи)|Panowie,Pan|Państwo – до кількох людей (чоловіків і жінок), дієслово в 3-й особі множини.
Czy {państwo} mają rezerwację?|У вас є бронювання? (до групи)|pan,panie
Proszę {pana}, to jest pana bilet.|Прошу, пане, ось ваш квиток.|pan,panu
Dzień dobry, pani {Anno}!|Добрий день, пані Анно!|Anna,Annę|Звертання – кличний відмінок: pani Anno, panie Piotrze.
Dzień dobry, panie {Piotrze}!|Добрий день, пане Петре!|Piotr,Piotra
Jak się pan {nazywa}?|Як ваше прізвище? (до чоловіка)|nazywasz,nazywacie|Jak się pan nazywa? – питання про прізвище.
Jak pani {ma} na imię?|Як вас звати? (до жінки)|masz,macie
Czy {pan} jest tu nowy?|Ви тут новенький? (до чоловіка)|pani,panu
Proszę {usiąść}.|Сідайте, будь ласка.|siadaj,siadajcie|Proszę + інфінітив – ввічливе прохання.
Proszę {poczekać} chwilę.|Зачекайте хвилинку, будь ласка.|czekaj,poczekaj
Jak się pani {czuje}?|Як ви почуваєтеся? (до жінки)|czujesz,czujecie
`}
], "x2-sent4");
})();
