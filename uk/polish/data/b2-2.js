/* Етап 6 – впевнено (B1–B2): слова й речення. Рядок: "польською|українською|емодзі" (речення: "польською|українською"). */
ADD("s6", [
{ id: "x6-sent-news", t: "Речення: новини", d: "Rząd przyjął nową ustawę.", k: "o", ex: ["order","pl2en","order","en2pl","listen"], i: `
Rząd przyjął nową ustawę.|Уряд ухвалив новий закон.
Ceny paliwa znowu wzrosły.|Ціни на пальне знову зросли.
Wybory odbędą się jesienią.|Вибори відбудуться восени.
Prezydent spotkał się z ambasadorami.|Президент зустрівся з послами.
W mieście wybuchł duży pożar.|У місті сталася велика пожежа.
Nikt nie ucierpiał.|Ніхто не постраждав.
Policja prowadzi śledztwo w tej sprawie.|Поліція розслідує цю справу.
Jutro spodziewany jest silny deszcz.|Завтра очікується сильний дощ.
Bezrobocie nieco spadło.|Безробіття трохи зменшилося.
Naukowcy dokonali ważnego odkrycia.|Науковці зробили важливе відкриття.
Firma otworzyła nową fabrykę.|Компанія відкрила новий завод.
Mecz zakończył się remisem.|Матч закінчився внічию.
Nasza drużyna wygrała mistrzostwa.|Наша команда виграла чемпіонат.
Most zamknięto z powodu remontu.|Міст закрили на ремонт.
Tysiące ludzi wyszło na protest.|Тисячі людей вийшли на протест.
Kraje podpisały umowę o współpracy.|Країни підписали угоду про співпрацю.
Inflacja osiągnęła rekordowy poziom.|Інфляція досягла рекордного рівня.
Film otrzymał główną nagrodę.|Фільм отримав головну нагороду.
Naukowcy ostrzegają przed zmianami klimatu.|Вчені попереджають про зміну клімату.
Nową linię metra otworzą w przyszłym roku.|Нову лінію метро відкриють наступного року.
`},
{ id: "x6-sent-feelings", t: "Речення: почуття", d: "Bardzo za tobą tęsknię.", k: "o", ex: ["order","pl2en","order","en2pl","listen"], i: `
Bardzo za tobą tęsknię.|Я дуже за тобою сумую.
Przykro mi, że tak się stało.|Мені шкода, що так сталося.
Jestem z ciebie dumny.|Я пишаюся тобою.
Nie obrażaj się na mnie.|Не ображайся на мене.
Zakochał się w niej od pierwszego wejrzenia.|Він закохався в неї з першого погляду.
Pokłóciliśmy się o drobiazg.|Ми посварилися через дрібницю.
Pogodzili się następnego dnia.|Вони помирилися наступного дня.
W pełni ci ufam.|Я тобі повністю довіряю.
Wstydzę się swojego zachowania.|Мені соромно за свою поведінку.
Rozgniewała się na brata.|Вона розсердилася на брата.
Nie martw się, wszystko będzie dobrze.|Не хвилюйся, все буде добре.
Cieszę się, że cię widzę.|Я радий тебе бачити.
Bardzo mnie to zasmuciło.|Мене це дуже засмутило.
On boi się wysokości.|Він боїться висоти.
Jestem ci wdzięczny za pomoc.|Я вдячний тобі за допомогу.
Ona czuje się samotna.|Вона почувається самотньою.
Mam dość tej pracy.|Мені набридла ця робота.
Przyjaźnimy się już dziesięć lat.|Ми дружимо вже десять років.
On jest o nią zazdrosny.|Він її ревнує.
Nie potrafię się na ciebie gniewać.|Я не можу на тебе сердитися.
`},
{ id: "x6-sent-debate", t: "Речення: дискусія", d: "Moim zdaniem to dobry pomysł.", k: "o", ex: ["order","pl2en","order","en2pl","listen"], i: `
Moim zdaniem to dobry pomysł.|На мою думку, це хороша ідея.
Z jednej strony to drogie.|З одного боку, це дорого.
Z drugiej strony to rzecz dobrej jakości.|З іншого боку, це якісна річ.
Całkowicie się z tobą zgadzam.|Я повністю з тобою згоден.
Nie do końca się zgadzam.|Я не зовсім згоден.
To zależy od sytuacji.|Це залежить від ситуації.
Masz rację.|Ти маєш рацію.
Mylisz się.|Ти помиляєшся.
Rzecz w tym, że nie mamy czasu.|Справа в тому, що в нас немає часу.
Spójrzmy na to inaczej.|Давай подивимося на це інакше.
Główny problem to pieniądze.|Головна проблема в грошах.
Rozumiem twój punkt widzenia.|Я розумію твою точку зору.
Na przykład można pracować z domu.|Наприклад, можна працювати з дому.
Poza tym to szkodliwe dla zdrowia.|Крім того, це шкідливо для здоров'я.
A zatem mamy wybór.|Отже, ми маємо вибір.
Szczerze mówiąc, nie podoba mi się to.|Чесно кажучи, мені це не подобається.
Powiedziałbym, że to nieprawda.|Я б сказав, що це неправда.
Nie ma sensu się o to kłócić.|Немає сенсу про це сперечатися.
Wróćmy do tematu.|Давайте повернемося до теми.
To pytanie nie jest takie proste.|Це питання не таке просте.
`},
{ id: "x6-sent-home", t: "Речення: дім", d: "Trzeba zapłacić rachunki za media.", k: "o", ex: ["order","pl2en","order","en2pl","listen"], i: `
Trzeba zapłacić rachunki za media.|Треба заплатити за комунальні послуги.
Zepsuła nam się pralka.|У нас зламалася пральна машина.
Wezwałem fachowca.|Я викликав майстра.
Sąsiedzi znowu hałasują.|Сусіди знову шумлять.
Przeprowadzamy się do nowego mieszkania.|Ми переїжджаємо в нову квартиру.
Czynsz jest za wysoki.|Орендна плата занадто висока.
Kto dziś wynosi śmieci?|Хто сьогодні виносить сміття?
Zapomniałem wyłączyć żelazko.|Я забув вимкнути праску.
W łazience cieknie kran.|У ванній протікає кран.
Musimy kupić nową lodówkę.|Нам треба купити новий холодильник.
Dzieci już poszły spać.|Діти вже пішли спати.
Sprzątam w każdą sobotę.|Я прибираю щосуботи.
Klucze leżą na półce.|Ключі лежать на полиці.
Nie zapomnij zamknąć drzwi.|Не забудь зачинити двері.
Prąd wyłączono na dwie godziny.|Світло вимкнули на дві години.
Naładowałem powerbank.|Я зарядив павербанк.
Zamówiliśmy jedzenie do domu.|Ми замовили їжу додому.
Paczka przyjdzie jutro.|Посилка прийде завтра.
Podlałem kwiaty.|Я полив квіти.
Dziś moja kolej gotować.|Сьогодні моя черга готувати.
`}
]);
