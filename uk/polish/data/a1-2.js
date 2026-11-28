/* Етап 2 – основи (A1): слова й речення. Рядок: "польською|українською|емодзі" (речення: "польською|українською"). */
ADD("s2", [
{ id: "x2-sent1", t: "Речення: про себе", d: "Mam na imię Olena.", k: "o", ex: ["order","pl2en","order","en2pl","listen"], i: `
Mam na imię Olena.|Мене звати Олена.
Jestem z Ukrainy.|Я з України.
Mieszkam w Warszawie.|Я живу у Варшаві.
Mam trzydzieści lat.|Мені тридцять років.
Pracuję w biurze.|Я працюю в офісі.
Uczę się języka polskiego.|Я вчу польську мову.
Trochę mówię po polsku.|Я трохи говорю польською.
Mam brata i siostrę.|У мене є брат і сестра.
Moja żona jest nauczycielką.|Моя дружина – вчителька.
Bardzo mi miło.|Дуже приємно.
Jak masz na imię?|Як тебе звати?
Skąd jesteś?|Звідки ти?
Gdzie pracujesz?|Де ти працюєш?
Lubię muzykę i sport.|Я люблю музику і спорт.
Mój ulubiony kolor to zielony.|Мій улюблений колір – зелений.
Nie jestem żonaty.|Я не одружений.
Mam kota.|У мене є кіт.
Jestem studentem.|Я студент.
Rozumiem, ale słabo mówię.|Я розумію, але погано говорю.
Do zobaczenia jutro!|До зустрічі завтра!
`},
{ id: "x2-sent2", t: "Речення: дім і родина", d: "Mój dom jest mały, ale ładny.", k: "o", ex: ["order","pl2en","order","en2pl","listen"], i: `
Mój dom jest mały, ale ładny.|Мій дім маленький, але гарний.
Mamy dużą kuchnię.|У нас велика кухня.
Mój pokój jest na drugim piętrze.|Моя кімната на другому поверсі.
Łazienka jest obok kuchni.|Ванна кімната поруч з кухнею.
W mieszkaniu są trzy pokoje.|У квартирі три кімнати.
Moja siostra ma długie włosy.|Моя сестра має довге волосся.
Nasz kot śpi na kanapie.|Наш кіт спить на дивані.
Moi dziadkowie mieszkają na wsi.|Мої бабуся і дідусь живуть у селі.
Mama bardzo dobrze gotuje.|Мама дуже добре готує.
Ogród jest za domem.|Сад за будинком.
Jemy razem obiad.|Ми обідаємо разом.
Tata pracuje w szpitalu.|Тато працює в лікарні.
Dzieci są w swoim pokoju.|Діти в своїй кімнаті.
Mój brat jest starszy ode mnie.|Мій брат старший за мене.
Telewizor jest w salonie.|Телевізор у вітальні.
Mamy nową lodówkę.|У нас новий холодильник.
Moja córka chodzi do szkoły.|Моя донька ходить до школи.
Mój wujek mieszka w Kanadzie.|Мій дядько живе в Канаді.
Klucze są na stole.|Ключі на столі.
Okno jest otwarte.|Вікно відчинене.
`},
{ id: "x2-sent3", t: "Речення: прості запитання", d: "Co słychać?", k: "o", ex: ["order","pl2en","order","en2pl","listen"], i: `
Co słychać?|Як справи?
Gdzie jest dworzec?|Де вокзал?
Ile to kosztuje?|Скільки це коштує?
Która godzina?|Котра година?
Jesteś głodny?|Ти голодний?
Kto to jest?|Хто це?
Co to takiego?|Що це таке?
Gdzie tu jest toaleta?|Де тут туалет?
Czy mówi Pan po angielsku?|Ви говорите англійською?
Czy mogę Pana o coś zapytać?|Можна вас запитати?
Gdzie można kupić bilet?|Де можна купити квиток?
Kiedy odjeżdża pociąg?|Коли відходить поїзд?
Czy to daleko?|Чи це далеко?
Rozumiesz mnie?|Ти мене розумієш?
Czego chcesz?|Що ти хочеш?
Dokąd jedziesz?|Куди ти їдеш?
Dlaczego jesteś smutny?|Чому ти сумний?
Jaka jest dziś pogoda?|Яка сьогодні погода?
Czy mogę prosić wody?|Можна мені води?
Czy już zjadłeś?|Ти вже поїв?
`},
{ id: "x2-sent4", t: "Речення: речі навколо нас", d: "Książka jest na stole.", k: "o", ex: ["order","pl2en","order","en2pl","listen"], i: `
Książka jest na stole.|Книга на столі.
Mój telefon jest w torbie.|Мій телефон у сумці.
Ta torba jest bardzo ciężka.|Ця сумка дуже важка.
Te buty są za małe.|Ці черевики замалі.
Dziś niebo jest niebieskie.|Сьогодні небо синє.
Mam czerwony samochód.|У мене червона машина.
Jej sukienka jest bardzo ładna.|Її сукня дуже гарна.
Sklep jest zamknięty.|Магазин зачинений.
Woda jest zimna.|Вода холодна.
Herbata jest bardzo gorąca.|Чай дуже гарячий.
To dobry pomysł.|Це гарна ідея.
Tamten budynek jest bardzo stary.|Той будинок дуже старий.
Mój komputer jest nowy.|Мій комп'ютер новий.
Pies jest pod stołem.|Собака під столом.
Gdzie są moje okulary?|Де мої окуляри?
Filiżanki są w szafie.|Чашки в шафі.
Dziś jest piękny dzień.|Сьогодні гарний день.
Dzieci są szczęśliwe.|Діти щасливі.
Kawa jest smaczna.|Кава смачна.
Mieszkanie jest duże i jasne.|Квартира велика і світла.
`},
{ id: "x2-phrases", t: "Корисні фрази", d: "Nie rozumiem., Proszę powtórzyć., Proszę mówić wolniej.…", k: "v", ex: ["en2pl","pl2en","listen"], i: `
Nie rozumiem.|Я не розумію.|🤷
Proszę powtórzyć.|Повторіть, будь ласка.|🔁
Proszę mówić wolniej.|Говоріть повільніше, будь ласка.|🐢
Jak to powiedzieć po polsku?|Як це сказати польською?|💬
Co to znaczy?|Що це означає?|❓
Gdzie jest toaleta?|Де туалет?|🚻
Proszę pomóc!|Допоможіть, будь ласка!|🆘
Zgubiłem się.|Я загубився.|🗺️
Jestem Ukraińcem.|Я українець.|🙋‍♂️
Jestem Ukrainką.|Я українка.|🙋‍♀️
Mam na imię…|Мене звати…|📛
Jak Pan ma na imię?|Як вас звати?|🤝
Rachunek, proszę.|Рахунок, будь ласка.|🧾
Czy można?|Можна?|✋
Nie wiem.|Не знаю.|🤔
Wszystko w porządku.|Все добре.|👌
Bez problemu.|Без проблем.|👍
Miłego dnia!|Гарного дня!|🌞
Szczęśliwej podróży!|Щасливої дороги!|🧳
Powodzenia!|Удачі!|🍀
Na zdrowie!/Zdrowie!|Будьмо!|🥂
Proszę chwilę poczekać.|Зачекайте хвилинку.|⏳
Dziękuję, nie trzeba.|Дякую, не треба.|🙅
Przepraszam, gdzie tu jest dworzec?|Вибачте, де тут вокзал?|🚉
Chcę kawę.|Я хочу каву.|☕
`},
{ id: "x2-adverbs", t: "Де? Як? Скільки?", d: "Tutaj, tam, bardzo…", k: "v", i: `
tutaj|тут
tam|там
bardzo|дуже
trochę|трохи
dużo|багато
mało|мало
zawsze|завжди
nigdy|ніколи
czasami|іноді
często|часто
już|вже
jeszcze|ще
też|теж
także|також
razem|разом
szybko|швидко
powoli|повільно
daleko|далеко
blisko|близько
na górze|вгорі
na dole|внизу
teraz/obecnie|тепер
może|може
prawie|майже
tylko|тільки
`},
{ id: "x2-feelings", t: "Як ти почуваєшся?", d: "Szczęśliwy, smutny, wesoły…", k: "v", i: `
szczęśliwy|щасливий|😀
smutny|сумний|😢
wesoły|веселий|😄
zmęczony|втомлений|😴
głodny|голодний|🍽️
spragniony|спраглий|🥤
zły|злий|😠
chory|хворий|🤒
zdrowy|здоровий|💪
zajęty|зайнятий|📅
wolny|вільний|🆓
zadowolony/rad|радий|😊
przestraszony|наляканий|😨
zdziwiony|здивований|😮
spokojny|спокійний|😌
nerwowy|нервовий|😬
zakochany|закоханий|😍
samotny|самотній
zadowolony|задоволений|🙂
śpiący|сонний|🥱
zimno|холодно|🥶
gorąco|жарко|🥵
nudno|нудно
wesoło|весело|🎉
boję się/strasznie|страшно|😱
`},
{ id: "x2-nature", t: "Погода і природа", d: "Słońce, niebo, chmura…", k: "v", i: `
słońce|сонце|☀️
niebo|небо
chmura|хмара|☁️
deszcz|дощ|🌧️
śnieg|сніг|❄️
wiatr|вітер|💨
pogoda|погода|🌦️
ciepło|тепло|🌡️
burza|гроза|⛈️
mgła|туман|🌫️
tęcza|веселка|🌈
gwiazda|зірка|⭐
księżyc|місяць (на небі)|🌙
ziemia|земля|🌍
morze|море|🌊
rzeka|річка
jezioro|озеро
góra|гора|⛰️
las|ліс|🌲
drzewo|дерево|🌳
kwiat|квітка|🌼
trawa|трава|🌱
pole|поле|🌾
plaża|пляж|🏖️
wyspa|острів|🏝️
`}
]);
