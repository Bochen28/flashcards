/* Етап 3 – повсякдення (A1–A2): слова й речення. Рядок: "польською|українською|емодзі" (речення: "польською|українською"). */
ADD("s3", [
{ id: "x3-shopping", t: "Покупки", d: "Kupujący, sprzedawca, kasjer…", k: "v", i: `
kupujący|покупець
sprzedawca|продавець
kasjer|касир
cena|ціна
paragon|чек
reszta|решта
zniżka|знижка
wyprzedaż|розпродаж
kolejka|черга
koszyk|кошик
wózek sklepowy|візок
reklamówka|пакет
przymierzalnia|примірочна
centrum handlowe|торговий центр
dom towarowy|універмаг
piekarnia|пекарня
sklep mięsny|м'ясний магазин
warzywniak|овочевий магазин
księgarnia|книгарня
gotówka|готівка
karta płatnicza|банківська картка
bankomat|банкомат
zwrot pieniędzy|повернення грошей
rozmiar|розмір
drogo|дорого
`},
{ id: "x3-restaurant", t: "У ресторані", d: "Kelner, kelnerka, kucharz…", k: "v", i: `
kelner|офіціант
kelnerka|офіціантка
kucharz|кухар
przystawka|закуска
pierwsze danie|перша страва
drugie danie|друга страва
deser|десерт
rachunek|рахунок
napiwek|чайові
stolik|столик
rezerwacja|бронювання
napoje|напої
ostry/pikantny|гострий
słony|солоний
smażony|смажений
gotowany|варений
pieczony|запечений
surowy|сирий
sos|соус
danie/potrawa|страва
wegetariański|вегетаріанський
na wynos|на винос
widelec|виделка
łyżka|ложка
serwetka|серветка
`},
{ id: "x3-health", t: "У лікаря", d: "Lekarz, pielęgniarka, pacjent…", k: "v", i: `
lekarz|лікар
pielęgniarka|медсестра
pacjent|пацієнт
choroba|хвороба
przeziębienie|застуда
grypa|грип
gorączka/temperatura|температура
kaszel|кашель
katar|нежить
ból głowy|головний біль
ból zęba|зубний біль
ból gardła|біль у горлі
ból|біль
lekarstwa|ліки
tabletka|таблетка
recepta/przepis|рецепт
zastrzyk|укол
alergia|алергія
pogotowie ratunkowe|швидка допомога
zdrowie|здоров'я
wracać do zdrowia|одужувати
odpoczynek|відпочинок
dentysta|стоматолог
badanie krwi|аналіз крові
prześwietlenie|рентген
`},
{ id: "x3-work", t: "Робота", d: "Praca, pracownik, pracodawca…", k: "v", i: `
praca|робота
pracownik|працівник
pracodawca|роботодавець
szef|начальник
kolega z pracy|колега
pensja|зарплата
rozmowa kwalifikacyjna|співбесіда
umowa|договір
biuro|офіс
zebranie/narada|нарада
projekt|проєкт
raport|звіт
klient|клієнт
kariera|кар'єра
doświadczenie|досвід
umiejętność|вміння
niepełny etat|неповний робочий день
pełny etat|повний робочий день
bezrobotny|безробітний
dzień wolny|вихідний день
delegacja|відрядження
CV|резюме
awans|підвищення
zadanie|завдання
termin|термін
`},
{ id: "x3-internet", t: "Комп’ютер та інтернет", d: "Ekran, klawiatura, myszka…", k: "v", i: `
ekran|екран
klawiatura|клавіатура
myszka|мишка
hasło|пароль
strona internetowa|сайт
pobierać|завантажувати
plik|файл
naciskać/klikać|натискати
aplikacja|застосунок
wiadomość|повідомлення
załącznik|вкладення
wyszukiwanie|пошук
sieć|мережа
konto użytkownika|обліковий запис
zalogować się|увійти
wylogować się|вийти
zapisać|зберегти
usunąć|видалити
aktualizacja|оновлення
bateria|акумулятор
media społecznościowe|соцмережі
użytkownik|користувач
ustawienia|налаштування
poczta elektroniczna|електронна пошта
laptop|ноутбук
`},
{ id: "x3-road", t: "Автомобіль і дорога", d: "Ruch uliczny, korek, rondo…", k: "v", i: `
ruch uliczny|рух
korek|затор
rondo|кільце
autostrada|автомагістраль
stacja benzynowa|заправка
benzyna|бензин
parking|стоянка
opona|шина
silnik|двигун
pas bezpieczeństwa|ремінь безпеки
prawo jazdy|водійські права
prędkość|швидкість
hamulec|гальмо
znak|знак
przejście dla pieszych|пішохідний перехід
tunel|тунель
mandat|штраф
garaż|гараж
wypadek drogowy|аварія
awaria|поломка
pieszy|пішохід
zakręt|поворот
parkować|паркувати
pobocze|узбіччя
kask|шолом
`},
{ id: "x3-countries", t: "Країни", d: "Polska, Ukraina, Niemcy…", k: "v", i: `
Polska|Польща
Ukraina|Україна
Niemcy|Німеччина
Francja|Франція
Hiszpania|Іспанія
Włochy|Італія
Anglia|Англія
Wielka Brytania|Велика Британія
USA|США
Kanada|Канада
Czechy|Чехія
Słowacja|Словаччина
Litwa|Литва
Białoruś|Білорусь
Rumunia|Румунія
Węgry|Угорщина
Mołdawia|Молдова
Grecja|Греція
Turcja|Туреччина
Szwecja|Швеція
Norwegia|Норвегія
Holandia|Нідерланди
Chiny|Китай
Japonia|Японія
Austria|Австрія
`},
{ id: "x3-nations", t: "Національності й мови", d: "Polak, Polka, Ukrainiec…", k: "v", i: `
Polak|поляк
Polka|полька
Ukrainiec|українець
Ukrainka|українка
Niemiec|німець
Francuz|француз
Anglik|англієць
Amerykanin|американець
cudzoziemiec|іноземець
język polski|польська мова
język ukraiński|українська мова
język angielski|англійська мова
język niemiecki|німецька мова
język francuski|французька мова
język hiszpański|іспанська мова
język rosyjski|російська мова
po polsku|польською
po ukraińsku|українською
po angielsku|англійською
język obcy|іноземна мова
język ojczysty|рідна мова
tłumacz|перекладач
akcent|акцент
słownik|словник
granica|кордон
`},
{ id: "x3-when", t: "Як часто? Коли?", d: "Zwykle, rzadko, raz w tygodniu…", k: "v", i: `
zwykle|зазвичай
rzadko|рідко
raz w tygodniu|раз на тиждень
dwa razy w miesiącu|двічі на місяць
co tydzień|щотижня
co miesiąc|щомісяця
co roku|щороку
wkrótce|незабаром
niedawno|нещодавно
kiedyś|колись
do tej pory|досі
temu|тому
w zeszłym tygodniu|минулого тижня
w przyszłym roku|наступного року
dziś wieczorem|сьогодні ввечері
rano|вранці
w dzień|вдень
wieczorem|увечері
w nocy|вночі
w weekend|на вихідних
na czas|вчасно
od razu|одразу
na razie|поки що
najpierw|спочатку
potem|потім
`},
{ id: "x3-holiday", t: "Відпустка і подорожі", d: "Wycieczka z przewodnikiem, turysta, przewodnik…", k: "v", i: `
wycieczka z przewodnikiem|екскурсія
turysta|турист
przewodnik|гід / путівник (книжка)
pamiątka|сувенір
pocztówka|листівка
namiot|намет
śpiwór|спальник
krem do opalania|крем від засмаги
opalać się|засмагати
za granicą|за кордоном
lot/rejs|рейс
odlot|виліт
przylot|приліт
opóźnienie|затримка
odprawa|реєстрація
karta pokładowa|посадковий талон
bagaż|багаж
bagaż podręczny|ручна поклажа
pokój hotelowy|номер
pokój jednoosobowy|одномісний номер
pokój dwuosobowy|двомісний номер
kemping|кемпінг
widok/krajobraz|краєвид
zabytek|пам'ятка
`},
{ id: "x3-money", t: "Гроші", d: "Pieniądze, hrywna, złoty…", k: "v", i: `
pieniądze|гроші
hrywna|гривня
złoty|злотий
kopiejka|копійка
moneta|монета
banknot|банкнота
konto bankowe|рахунок у банку
oszczędności|заощадження
kredyt|кредит
pożyczka|позика
dług|борг
najem/wynajem|оренда
podatek|податок
dochód|дохід
wydatki|витрати
waluta|валюта
kurs walut|курс валют
kantor|обмін валют
przelew|переказ
faktura|рахунок-фактура
budżet|бюджет
ubezpieczenie|страховка
emerytura|пенсія
portfel|гаманець
kieszonkowe|кишенькові гроші
`},
{ id: "x3-kitchen", t: "Кухня і кількість", d: "Garnek, patelnia, piekarnik…", k: "v", i: `
garnek|каструля
patelnia|сковорідка
piekarnik|духовка
kuchenka|плита
czajnik|чайник
mikrofalówka|мікрохвильовка
talerz|тарілка
miska|миска
deska do krojenia|дошка для нарізання
tarka|терка
otwieracz|відкривачка
kawałek chleba|шматок хліба
kromka/plaster|скибка
szczypta soli|дрібка солі
butelka wody|пляшка води
słoik|банка
paczka|пачка
pudełko|коробка
kilogram|кілограм
litr|літр
dziesięć jajek|десяток яєць
bochenek|буханка
tabliczka czekolady|плитка шоколаду
łyżka cukru|ложка цукру
szklanka mleka|склянка молока
`},
{ id: "x3-looks", t: "Зовнішність", d: "Kręcone włosy, proste włosy, jasne włosy…", k: "v", i: `
kręcone włosy|кучеряве волосся
proste włosy|пряме волосся
jasne włosy|світле волосся
ciemne włosy|темне волосся
łysy|лисий
broda|борода
wąsy|вуса
niebieskie oczy|блакитні очі
brązowe oczy|карі очі
piegi|веснянки
zmarszczki|зморшки
tatuaż|татуювання
uśmiech|посмішка
wzrost|зріст
waga|вага
szczupły|стрункий
tęgi|повний
średniego wzrostu|середнього зросту
przystojny|вродливий
ładniutka|гарненька
sympatyczny/ładny|симпатичний
podobny do|схожий на
wygląd|зовнішність
starszy pan|літній чоловік
nastolatek|підліток
`},
{ id: "x3-character", t: "Характер", d: "Samolubny, skąpy, gadatliwy…", k: "v", i: `
samolubny|егоїстичний
skąpy|скупий
gadatliwy|балакучий
ciekawski|допитливий
uparty|упертий
przyjazny|дружелюбний
niegrzeczny/opryskliwy|грубий
tępy|тупий
przebiegły|хитрий
zazdrosny|ревнивий
zawistny|заздрісний
wierny|вірний
odpowiedzialny|відповідальний
punktualny|пунктуальний
niechlujny|неохайний
twórczy|творчий
towarzyski|товариський
energiczny|енергійний
cierpliwy|терплячий
niecierpliwy|нетерплячий
uważny|уважний
nieuważny|неуважний
pewny siebie|впевнений у собі
nieśmiały|сором'язливий
charakter|характер
`},
{ id: "x3-chores", t: "Хатні справи", d: "Zmywać naczynia, prać, ścielić łóżko…", k: "v", i: `
zmywać naczynia|мити посуд
prać|прати білизну
ścielić łóżko|застеляти ліжко
odkurzać|пилососити
ścierać kurze|витирати пил
zamiatać podłogę|підмітати підлогу
myć podłogę|мити підлогу
prasować|прасувати
wynosić śmieci|виносити сміття
podlewać kwiaty|поливати квіти
karmić kota|годувати кота
gotować obiad|готувати обід
nakrywać do stołu|накривати на стіл
sprzątać ze stołu|прибирати зі столу
wieszać pranie|розвішувати білизну
zmieniać pościel|міняти постіль
myć okna|мити вікна
chodzić po sklepach|ходити по магазинах
wyprowadzać psa|вигулювати собаку
myć samochód|мити машину
kosić trawę|косити траву
prace domowe|хатня робота
obowiązki|обов'язки
porządek|лад
bałagan|безлад
`},
{ id: "x3-city2", t: "У місті 2", d: "Ratusz, zamek, wieża…", k: "v", i: `
ratusz|ратуша
zamek|замок
wieża|вежа
pałac|палац
policja|поліція
remiza strażacka|пожежна частина
więzienie|в'язниця
fabryka|фабрика
wieżowiec|хмарочос
dzielnica|район
okolica|околиця
centrum miasta|центр міста
pomnik|пам'ятник
fontanna|фонтан
cmentarz|кладовище
plac zabaw|дитячий майданчик
basen|басейн
kiosk|кіоск
skrzynka pocztowa|поштова скринька
dworzec autobusowy|автовокзал
galeria|галерея
katedra|собор
bulwar nad rzeką|набережна
rada miasta|міська рада
ogród botaniczny|ботанічний сад
`}
]);
