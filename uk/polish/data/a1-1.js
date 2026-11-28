/* Етап 1 – перші слова (A1): слова й речення. Рядок: "польською|українською|емодзі" (речення: "польською|українською"). */
ADD("s1", [
{ id: "x1-greet", t: "Привітання і ввічливість", d: "Cześć, dzień dobry, dobry wieczór…", k: "v", i: `
cześć|привіт|👋
dzień dobry|добрий день / доброго ранку|☀️
dobry wieczór|добрий вечір|🌆
dobranoc|на добраніч|🌙
do widzenia|до побачення|🚪
pa/na razie|бувай|🙋
dziękuję|дякую|🙏
proszę|будь ласка|😊
przepraszam|вибачте / перепрошую|😔
tak|так|✅
nie|ні|❌
jak się masz?|як справи?|🙂
dobrze|добре|👍
źle|погано|👎
w porządku|нормально|👌
bardzo mi miło|дуже приємно|🤝
do zobaczenia|до зустрічі|📅
witamy|ласкаво просимо|🎉
gratuluję!|вітаю!|🥳
smacznego!|смачного!|🍽️
na zdrowie!|на здоров'я!|🥂
nic się nie stało|нічого страшного|😌
oczywiście|звичайно|💯
`},
{ id: "x1-colors", t: "Кольори", d: "Czerwony, niebieski, błękitny…", k: "v", i: `
czerwony|червоний|🟥
niebieski|синій|🟦
błękitny|блакитний
zielony|зелений|🟩
żółty|жовтий|🟨
czarny|чорний|⬛
biały|білий|⬜
pomarańczowy|помаранчевий|🟧
fioletowy|фіолетовий|🟪
brązowy|коричневий|🟫
różowy|рожевий|🌸
szary|сірий|🐘
złoty|золотий|🥇
srebrny|срібний|🥈
jasny|світлий|💡
ciemny|темний|🌑
kolor|колір|🎨
kolorowy|кольоровий|🌈
beżowy|бежевий
turkusowy|бірюзовий
bordowy|бордовий|🍷
kremowy|кремовий
jasnozielony|салатовий|🥬
wielobarwny|різнокольоровий
jaskrawy|яскравий|✨
`},
{ id: "x1-family", t: "Родина", d: "Mama, tata, matka…", k: "v", i: `
mama|мама|👩
tata|тато|👨
matka|мати
ojciec|батько
brat|брат|👦
siostra|сестра|👧
syn|син|👶
córka|донька|🎀
babcia|бабуся|👵
dziadek|дідусь|👴
rodzice|батьки|👫
rodzina|сім'я|👪
mąż|чоловік (у шлюбі)|🤵
żona|дружина|👰
dziecko|дитина|🧒
dzieci|діти|🧸
wnuk|онук
wnuczka|онука
wujek|дядько
ciocia|тітка
kuzyn|двоюрідний брат
kuzynka|двоюрідна сестра
bratanek/siostrzeniec|племінник
bratanica/siostrzenica|племінниця
krewni|родичі
`},
{ id: "x1-animals", t: "Тварини", d: "Kot, pies, koń…", k: "v", i: `
kot|кіт|🐱
pies|собака|🐶
koń|кінь|🐴
krowa|корова|🐮
świnia|свиня|🐷
owca|вівця|🐑
koza|коза|🐐
kura|курка|🐔
kaczka|качка|🦆
gęś|гуска|🪿
ptak|птах|🐦
ryba|риба|🐟
mysz|миша|🐭
królik|кролик|🐰
niedźwiedź|ведмідь|🐻
wilk|вовк|🐺
lis|лисиця|🦊
zając|заєць|🐇
jeż|їжак|🦔
wiewiórka|білка|🐿️
żaba|жаба|🐸
wąż|змія|🐍
lew|лев|🦁
słoń|слон|🐘
małpa|мавпа|🐒
`},
{ id: "x1-food", t: "Їжа", d: "Chleb, masło, ser…", k: "v", i: `
chleb|хліб|🍞
masło|масло|🧈
ser|сир|🧀
jajko|яйце|🥚
mięso|м'ясо|🥩
kiełbasa|ковбаса|🌭
zupa|суп|🍲
barszcz|борщ|🥣
pierogi|вареники|🥟
kasza|каша
ryż|рис|🍚
makaron|макарони|🍝
ziemniaki|картопля|🥔
sałatka|салат|🥗
tort|торт|🎂
ciastka/herbatniki|печиво|🍪
cukier|цукор
sól|сіль|🧂
pieprz/papryka|перець|🌶️
miód|мед|🍯
konfitura|варення|🍓
naleśniki|млинці|🥞
kanapka|бутерброд|🥪
słonina|сало|🥓
lody|морозиво|🍦
`},
{ id: "x1-fruitveg", t: "Фрукти й овочі", d: "Jabłko, gruszka, banan…", k: "v", i: `
jabłko|яблуко|🍎
gruszka|груша|🍐
banan|банан|🍌
pomarańcza|апельсин|🍊
cytryna|лимон|🍋
winogrona|виноград|🍇
truskawka|полуниця|🍓
wiśnia|вишня|🍒
czereśnia|черешня
śliwka|слива
arbuz|кавун|🍉
melon|диня|🍈
dynia|гарбуз|🎃
pomidor|помідор|🍅
ogórek|огірок|🥒
cebula|цибуля|🧅
czosnek|часник|🧄
marchewka|морква|🥕
kapusta|капуста|🥬
burak|буряк
groch|горох|🫛
grzyb|гриб|🍄
kukurydza|кукурудза|🌽
malina|малина
brzoskwinia|персик|🍑
`},
{ id: "x1-drinks", t: "Напої", d: "Woda, mleko, kawa…", k: "v", i: `
woda|вода|💧
mleko|молоко|🥛
kawa|кава|☕
herbata|чай|🍵
sok|сік|🧃
piwo|пиво|🍺
wino|вино|🍷
wódka|горілка
kompot|компот
kwas chlebowy|квас
woda mineralna|мінеральна вода
woda gazowana|газована вода
kakao|какао
lemoniada|лимонад
koktajl|коктейль|🍹
filiżanka kawy|чашка кави
szklanka wody|склянка води
butelka|пляшка|🍾
filiżanka|чашка
szklanka|склянка|🥃
kufel|кухоль
lód|лід|🧊
gorąca czekolada|гарячий шоколад
napój|напій|🥤
śmietanka|вершки
`},
{ id: "x1-body", t: "Тіло", d: "Głowa, twarz, oko…", k: "v", i: `
głowa|голова|🙆
twarz|обличчя|🙂
oko|око|👁️
ucho|вухо|👂
nos|ніс|👃
usta|рот|👄
ząb|зуб|🦷
włosy|волосся|💇
szyja|шия
ramię|плече
ręka|рука|✋
palec|палець|☝️
noga|нога|🦵
kolano|коліно
stopa|ступня|🦶
plecy|спина
brzuch|живіт
serce|серце|❤️
warga|губа|💋
język|язик|👅
brew|брова
policzek|щока
czoło|лоб
skóra|шкіра
kość|кістка|🦴
`},
{ id: "x1-home", t: "Дім", d: "Dom, mieszkanie, pokój…", k: "v", i: `
dom|дім|🏠
mieszkanie|квартира|🏢
pokój|кімната
kuchnia|кухня|🍳
łazienka|ванна кімната|🛁
sypialnia|спальня|🛏️
salon|вітальня
toaleta|туалет|🚽
drzwi|двері|🚪
okno|вікно|🪟
stół|стіл|🍽️
krzesło|стілець|🪑
łóżko|ліжко|🛌
szafa|шафа
kanapa|диван|🛋️
lampa|лампа|💡
klucz|ключ|🔑
ogród|сад|🌷
balkon|балкон
schody|сходи|🪜
podłoga|підлога
sufit|стеля
ściana|стіна|🧱
lustro|дзеркало|🪞
lodówka|холодильник|🧊
`},
{ id: "x1-clothes", t: "Одяг", d: "Ubranie, koszula, koszulka…", k: "v", i: `
ubranie|одяг
koszula|сорочка|👔
koszulka|футболка|👕
spodnie|штани|👖
dżinsy|джинси
sukienka|сукня|👗
spódnica|спідниця
sweter|светр|🧶
kurtka|куртка|🧥
płaszcz|пальто
czapka|шапка|🧢
kapelusz|капелюх|👒
szalik|шарф|🧣
rękawiczki|рукавички|🧤
skarpetki|шкарпетки|🧦
obuwie|взуття
półbuty|черевики|👞
buty sportowe|кросівки|👟
kozaki|чоботи|👢
torba|сумка|👜
pasek|пояс
krawat|краватка
okulary|окуляри|👓
piżama|піжама
garnitur|костюм|🤵
`},
{ id: "x1-pronouns", t: "Займенники", d: "Ja, ty, on…", k: "v", i: `
ja|я|🙋
ty|ти|👉
on|він|👨
ona|вона|👩
ono|воно|📦
my|ми|👥
wy|ви (кілька людей)
oni/one|вони|👨‍👩‍👧
mój|мій
moja|моя
moje|моє
moje/moi|мої
twój|твій
jego|його
jej|її
nasz|наш
wasz|ваш (кількох людей)
ich|їхній
kto?|хто?|❓
co?|що?|❔
to|це
ten|цей
ta|ця
tamten|той
tamta|та
`},
{ id: "x1-days", t: "Дні й пори доби", d: "Poniedziałek, wtorek, środa…", k: "v", i: `
poniedziałek|понеділок
wtorek|вівторок
środa|середа
czwartek|четвер
piątek|п'ятниця
sobota|субота
niedziela|неділя
dzisiaj|сьогодні
jutro|завтра
wczoraj|вчора
dzień|день
tydzień|тиждень
weekend|вихідні
poranek|ранок
wieczór|вечір
noc|ніч
teraz|зараз
później|пізніше
wcześnie|рано
późno|пізно
codziennie|щодня
pojutrze|післязавтра
przedwczoraj|позавчора
doba|доба
dzień powszedni|будній день
`},
{ id: "x1-months", t: "Місяці і свята", d: "Styczeń, luty, marzec…", k: "v", i: `
styczeń|січень
luty|лютий
marzec|березень
kwiecień|квітень
maj|травень
czerwiec|червень
lipiec|липень
sierpień|серпень
wrzesień|вересень
październik|жовтень
listopad|листопад
grudzień|грудень
wiosna|весна|🌱
lato|літо|☀️
jesień|осінь|🍂
zima|зима|❄️
miesiąc|місяць|🗓️
rok|рік
pora roku|пора року
święto|свято|🎉
urodziny|день народження|🎂
Nowy Rok|Новий рік|🎆
Boże Narodzenie|Різдво|🎄
Wielkanoc|Великдень|🐣
urlop|відпустка|🏖️
`},
{ id: "x1-school", t: "Школа", d: "Szkoła, klasa, lekcja…", k: "v", i: `
szkoła|школа|🏫
klasa|клас
lekcja|урок
uczeń|учень|🧒
nauczyciel|вчитель|🧑‍🏫
tablica|дошка
długopis|ручка|🖊️
ołówek|олівець|✏️
zeszyt|зошит|📓
książka|книжка|📕
podręcznik|підручник|📘
plecak|рюкзак|🎒
linijka|лінійка|📏
gumka|гумка
nożyczki|ножиці|✂️
klej|клей
papier|папір|📄
strona|сторінка
pytanie|питання|❓
odpowiedź|відповідь|💬
praca domowa|домашнє завдання|📝
przerwa|перерва|🔔
ocena|оцінка
sprawdzian|контрольна робота
dzwonek|дзвінок
`},
{ id: "x1-city", t: "Місто", d: "Miasto, ulica, sklep…", k: "v", i: `
miasto|місто|🏙️
ulica|вулиця|🛣️
sklep|магазин|🏪
rynek|ринок
apteka|аптека|💊
szpital|лікарня|🏥
poczta|пошта|🏤
kawiarnia|кафе|☕
restauracja|ресторан|🍽️
plac|площа
cerkiew/kościół|церква|⛪
teatr|театр|🎭
kino|кінотеатр|🎬
muzeum|музей|🏛️
przystanek|зупинка|🚏
dworzec|вокзал|🚉
lotnisko|аеропорт|✈️
most|міст|🌉
budynek|будинок|🏢
hotel|готель|🏨
biblioteka|бібліотека|📚
skrzyżowanie|перехрестя
chodnik|тротуар
sygnalizacja świetlna|світлофор|🚦
wieś|село|🏡
`},
{ id: "x1-transport", t: "Транспорт", d: "Autobus, trolejbus, tramwaj…", k: "v", i: `
autobus|автобус|🚌
trolejbus|тролейбус|🚎
tramwaj|трамвай|🚋
pociąg|поїзд|🚆
samolot|літак|✈️
samochód|машина|🚗
taksówka|таксі|🚕
rower|велосипед|🚲
motocykl|мотоцикл|🏍️
statek|корабель|🚢
łódź|човен|⛵
ciężarówka|вантажівка|🚚
karetka|швидка|🚑
bus/marszrutka|маршрутка|🚐
bilet|квиток|🎫
kierowca|водій
pasażer|пасажир
stacja|станція|🚉
tor|колія
kierownica|кермо
koło|колесо|🛞
pieszo|пішки|🚶
prosto|прямо|⬆️
w lewo|ліворуч|⬅️
w prawo|праворуч|➡️
`}
]);
