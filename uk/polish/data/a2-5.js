/* Етап 2 – основи (A1): слова й речення. Рядок: "польською|українською|емодзі" (речення: "польською|українською"). */
ADD("s2", [
{ id: "x2-verbs1", t: "Дієслова 1", d: "Być, mieć, robić…", k: "v", i: `
być|бути
mieć|мати
robić|робити
iść|йти
jeść|їсти
pić|пити
spać|спати
czytać|читати
pisać|писати
mówić|говорити
słuchać|слухати
patrzeć/oglądać|дивитися
widzieć|бачити
wiedzieć/znać|знати
chcieć|хотіти
móc|могти
kochać/lubić|любити
mieszkać/żyć|жити
pracować|працювати
uczyć się|вчитися
grać|грати
kupować|купувати
dawać|давати
brać|брати
otwierać|відкривати
`},
{ id: "x2-verbs2", t: "Дієслова 2", d: "Siedzieć, stać, leżeć…", k: "v", i: `
siedzieć|сидіти
stać|стояти
leżeć|лежати
biegać|бігати
pływać|плавати
śpiewać|співати
tańczyć|танцювати
gotować/przygotowywać|готувати
myć|мити
prać|прати
sprzątać|прибирати
odpoczywać|відпочивати
czekać|чекати
szukać|шукати
znajdować|знаходити
pytać|питати
odpowiadać|відповідати
myśleć|думати
rozumieć|розуміти
pamiętać|пам'ятати
zapominać|забувати
zaczynać|починати
kończyć|закінчувати
przychodzić|приходити
wracać|повертатися
`},
{ id: "x2-opposites", t: "Прикметники: протилежності", d: "Duży, mały, nowy…", k: "v", i: `
duży|великий
mały|малий
nowy|новий
stary|старий
młody|молодий
dobry|добрий
zły/kiepski|поганий
gorący|гарячий
zimny|холодний
ciepły|теплий
długi|довгий
krótki|короткий
wysoki|високий
niski|низький
szybki|швидкий
powolny/wolny|повільний
lekki/łatwy|легкий
ciężki/trudny|важкий
drogi|дорогий
tani|дешевий
czysty|чистий
brudny|брудний
pełny|повний
pusty|порожній
mokry|мокрий
`},
{ id: "x2-jobs", t: "Професії", d: "Lekarz, nauczyciel, kierowca…", k: "v", i: `
lekarz|лікар
nauczyciel|вчитель
kierowca|водій
kucharz|кухар
sprzedawca|продавець
inżynier|інженер
adwokat|адвокат
pielęgniarka|медсестра
policjant|поліцейський
strażak|пожежник
rolnik|фермер
budowlaniec|будівельник
programista|програміст
księgowy|бухгалтер
fryzjer|перукар
kelner|офіціант
listonosz|листоноша
dziennikarz|журналіст
aktor|актор
piosenkarz|співак
malarz/artysta|художник
muzyk|музикант
pilot|пілот
mechanik|механік
sprzątaczka|прибиральниця
`},
{ id: "x2-things", t: "Речі в домі", d: "Szafa, komoda, fotel…", k: "v", i: `
szafa|шафа
komoda|комод
fotel|крісло
kanapa|диван
półka|полиця
lustro|дзеркало
lampa|лампа
dywan|килим
zasłony|штори
poduszka|подушка
prześcieradło|простирадло
ręcznik|рушник
mydło|мило
szczoteczka do zębów|зубна щітка
pasta do zębów|зубна паста
szampon|шампунь
pralka|пральна машина
zmywarka|посудомийна машина
mikrofalówka|мікрохвильовка
czajnik|чайник
żelazko|праска
telewizor|телевізор
wentylator|вентилятор
zegar/zegarek|годинник
klucz|ключ
`},
{ id: "x2-sport", t: "Спорт", d: "Piłka nożna, koszykówka, siatkówka…", k: "v", i: `
piłka nożna|футбол
koszykówka|баскетбол
siatkówka|волейбол
tenis|теніс
pływanie|плавання
bieganie|біг
rower|велосипед
narty|лижі
łyżwy|ковзани
gimnastyka|гімнастика
boks|бокс
piłka|м'яч
drużyna|команда
zawodnik/gracz|гравець
trener|тренер
stadion|стадіон
basen|басейн
siłownia|спортзал
mecz|матч
gol|гол
wygrać|перемогти
przegrać|програти
remis|нічия
mistrz|чемпіон
zawody|змагання
`},
{ id: "x2-questions", t: "Перші запитання", d: "Jak masz na imię?, Ile masz lat?, Skąd jesteś?…", k: "v", ex: ["en2pl","pl2en","listen"], i: `
Jak masz na imię?|Як тебе звати?
Ile masz lat?|Скільки тобі років?
Skąd jesteś?|Звідки ти?
Gdzie mieszkasz?|Де ти живеш?
Kim jesteś z zawodu?|Ким ти працюєш?
Która godzina?|Котра година?
Co to jest?|Що це?
Kto to jest?|Хто це?
Ile to kosztuje?|Скільки це коштує?
Gdzie jest toaleta?|Де туалет?
Mówisz po polsku?|Ти говориш польською?
Rozumiesz?|Ти розумієш?
Co robisz?|Що ти робиш?
Dokąd idziesz?|Куди ти йдеш?
Kiedy przyjdziesz?|Коли ти прийдеш?
Dlaczego jesteś smutny?|Чому ти сумний?
Jesteś głodny?|Ти голодний?
Chcesz kawy?|Хочеш кави?
Można?|Можна?
Jaka jest dziś pogoda?|Яка сьогодні погода?
Jaki jest dziś dzień?|Який сьогодні день?
Masz brata?|У тебе є брат?
Lubisz muzykę?|Ти любиш музику?
Gdzie pracujesz?|Де ти працюєш?
Jak to powiedzieć po polsku?|Як це сказати польською?
`},
{ id: "x2-freetime", t: "Вільний час", d: "Muzyka, piosenka, gitara…", k: "v", i: `
muzyka|музика
piosenka|пісня
gitara|гітара
pianino|піаніно
skrzypce|скрипка
bęben|барабан
koncert|концерт
film|фільм
gra|гра
zdjęcie/fotografia|фотографія
rysować/malować|малювати
spacerować|гуляти
podróżować|подорожувати
łowić ryby|рибалити
grać w szachy|грати в шахи
słuchać muzyki|слухати музику
oglądać telewizję|дивитися телевізор
jeździć na rowerze|кататися на велосипеді
jeździć na nartach|кататися на лижах
chodzić do kina|ходити в кіно
spotykać się z przyjaciółmi|зустрічатися з друзями
weekend|вихідні
urlop|відпустка
hobby|хобі
wolny czas|вільний час
`}
]);
/* Етап 3 – повсякдення (A1–A2): слова й речення. Рядок: "польською|українською|емодзі" (речення: "польською|українською"). */
ADD("s3", [
{ id: "x3-weather", t: "Погода", d: "Pogoda, słońce, słonecznie…", k: "v", i: `
pogoda|погода
słońce|сонце
słonecznie|сонячно
deszcz|дощ
pada deszcz|іде дощ
śnieg|сніг
pada śnieg|іде сніг
wiatr|вітер
wietrznie|вітряно
chmura|хмара
pochmurno|хмарно
mgła|туман
burza|гроза
błyskawica|блискавка
grzmot|грім
tęcza|веселка
ciepło|тепло
zimno|холодно
upalnie|спекотно
mróz|мороз
prognoza pogody|прогноз погоди
temperatura|температура
stopień|градус
mokro|мокро
ślisko|слизько
`},
{ id: "x3-howfeel", t: "Як ти почуваєшся? 2", d: "Jest mi zimno., Jest mi gorąco., Jest mi smutno.…", k: "v", ex: ["en2pl","pl2en","listen"], i: `
Jest mi zimno.|Мені холодно.
Jest mi gorąco.|Мені жарко.
Jest mi smutno.|Мені сумно.
Jest mi wesoło.|Мені весело.
Nudzę się.|Мені нудно.
Boję się.|Мені страшно.
Wstyd mi.|Мені соромно.
Źle się czuję.|Мені погано.
Już mi lepiej.|Мені вже краще.
Jestem zmęczony.|Я втомився.
Jestem głodny.|Я голодний.
Chce mi się pić.|Я хочу пити.
Jestem chory.|Я хворий.
Jestem szczęśliwy.|Я щасливий.
Jestem zły.|Я злий.
Denerwuję się./Martwię się.|Я хвилююся.
Cieszę się.|Я радий.
Jestem spokojny.|Я спокійний.
Jestem zajęty.|Я зайнятий.
Jestem wolny.|Я вільний.
Jestem gotowy.|Я готовий.
Zgadzam się.|Я згоден.
Jestem pewny.|Я впевнений.
Jestem zdziwiony.|Я здивований.
Jestem zakochany.|Я закоханий.
`},
{ id: "x3-routine", t: "Щоденні справи", d: "Budzić się, wstawać, myć się…", k: "v", i: `
budzić się|прокидатися
wstawać|вставати
myć się|вмиватися
myć zęby|чистити зуби
ubierać się|одягатися
jeść śniadanie|снідати
jeść obiad|обідати
jeść kolację|вечеряти
jechać do pracy|їхати на роботу
iść do szkoły|йти до школи
wracać do domu|повертатися додому
kłaść się spać|лягати спати
zasypiać|засинати
brać prysznic|приймати душ
golić się|голитися
malować się|фарбуватися
czesać się|зачісуватися
spieszyć się|поспішати
spóźniać się|запізнюватися
dzwonić|дзвонити
pisać wiadomość|писати повідомлення
sprawdzać pocztę|перевіряти пошту
wyprowadzać psa|гуляти з собакою
chodzić po sklepach|ходити по магазинах
sprzątać pokój|прибирати в кімнаті
`},
{ id: "x3-dishes", t: "Страви", d: "Kasza, zupa, barszcz…", k: "v", i: `
kasza/owsianka|каша
zupa|суп
barszcz|борщ
pierogi|вареники
gołąbki|голубці
kotlet|котлета
kiełbasa|ковбаса
parówka|сосиска
szynka|шинка
słonina|сало
jajecznica|яєчня
naleśniki|млинці
placuszki z twarogu|сирники
pierożek|пиріжок
sałatka|салат
kanapka|бутерброд
makaron/kluski|локшина
ryż|рис
kasza gryczana|гречка
puree ziemniaczane|картопляне пюре
sos|соус
keczup|кетчуп
musztarda|гірчиця
lody|морозиво
ciastka|печиво
`},
{ id: "x3-taste", t: "Смаки", d: "Słodki, słony, gorzki…", k: "v", i: `
słodki|солодкий
słony|солоний
gorzki|гіркий
kwaśny|кислий
ostry|гострий
smaczny|смачний
niesmaczny|несмачний
świeży|свіжий
zepsuty|зіпсований
surowy|сирий
gotowany|варений
smażony|смажений
pieczony|печений
wędzony|копчений
tłusty|жирний
sycący|ситний
chrupiący|хрусткий
miękki|м'який
soczysty|соковитий
dojrzały|стиглий
domowy|домашній
gorąca zupa|гарячий суп
zimne piwo|холодне пиво
ciepła herbata|теплий чай
gorzka kawa|гірка кава
`},
{ id: "x3-where", t: "Де це?", d: "Na stole, pod stołem, nad stołem…", k: "v", ex: ["en2pl","pl2en","listen"], i: `
na stole|на столі
pod stołem|під столом
nad stołem|над столом
przy oknie|біля вікна
między książkami|між книжками
za drzwiami|за дверима
przed domem|перед будинком
w szafie|у шафі
obok mnie|поруч зі мною
naprzeciwko banku|навпроти банку
po lewej|ліворуч
po prawej|праворуч
prosto|прямо
na górze|нагорі
na dole|внизу
w środku|всередині
na dworze|надворі
w pobliżu|поблизу
daleko od centrum|далеко від центру
pośrodku|посередині
w kącie|у кутку
na rogu|на розі
z drugiej strony|з іншого боку
z tyłu|позаду
z przodu|попереду
`},
{ id: "x3-shops", t: "Магазини і послуги", d: "Sklep spożywczy, piekarnia, sklep mięsny…", k: "v", i: `
sklep spożywczy|продуктовий магазин
piekarnia|пекарня
sklep mięsny|м'ясний магазин
księgarnia|книгарня
kwiaciarnia|квітковий магазин
sklep obuwniczy|взуттєвий магазин
sklep odzieżowy|магазин одягу
jubiler|ювелірний магазин
fryzjer/salon fryzjerski|перукарня
pralnia chemiczna|хімчистка
pralnia|пральня
szewc/naprawa butów|ремонт взуття
pracownia krawiecka/krawiec|ательє
optyk|оптика
sklep zoologiczny|зоомагазин
sklep papierniczy|канцтовари
kiosk|кіоск
centrum handlowe|торговий центр
targ|ринок
supermarket|супермаркет
warsztat samochodowy|автосервіс
stacja benzynowa|заправка
bankomat|банкомат
apteka|аптека
poczta|пошта
`},
{ id: "x3-family2", t: "Родина 2", d: "Rodzice, mąż, żona…", k: "v", i: `
rodzice|батьки
mąż|чоловік
żona|дружина
wnuk|онук
wnuczka|онука
wujek|дядько
ciocia|тітка
kuzyn|двоюрідний брат
kuzynka|двоюрідна сестра
bratanek/siostrzeniec|племінник
bratanica/siostrzenica|племінниця
teść|тесть / свекор
teściowa|теща / свекруха
zięć|зять
synowa|невістка
ojciec chrzestny|хрещений батько
matka chrzestna|хрещена мати
bliźniaki|близнюки
krewni|родичі
żonaty|одружений
zamężna|заміжня
nieżonaty/kawaler|неодружений
prababcia|прабабуся
`}
]);
