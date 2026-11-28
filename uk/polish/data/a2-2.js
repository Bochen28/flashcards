/* Етап 3 – повсякдення (A1–A2): слова й речення. Рядок: "польською|українською|емодзі" (речення: "польською|українською"). */
ADD("s3", [
{ id: "x3-sent-day", t: "Речення: мій день", d: "Wstaję o siódmej.", k: "o", ex: ["order","pl2en","order","en2pl","listen"], i: `
Wstaję o siódmej.|Я встаю о сьомій.
Jem śniadanie w domu.|Я снідаю вдома.
Jeżdżę do pracy autobusem.|Я їду на роботу автобусом.
Praca zaczyna się o dziewiątej.|Робота починається о дев'ятій.
Jem obiad o pierwszej.|Я обідаю о першій.
Kończę pracę o piątej.|Я закінчую роботу о п'ятій.
Wieczorem oglądam telewizję.|Увечері я дивлюся телевізор.
Kładę się spać o jedenastej.|Я лягаю спати об одинадцятій.
Ona bierze prysznic każdego ranka.|Вона приймає душ щоранку.
Robimy zakupy w sobotę.|Ми робимо покупки в суботу.
On wyprowadza psa po kolacji.|Він вигулює собаку після вечері.
Moje dzieci chodzą do szkoły pieszo.|Мої діти ходять до школи пішки.
Nigdy nie piję kawy wieczorem.|Я ніколи не п'ю кави ввечері.
Ona zwykle czyta przed snem.|Вона зазвичай читає перед сном.
Często jemy kolację w restauracji.|Ми часто вечеряємо в ресторані.
Nie pracuję w weekend.|Я не працюю на вихідних.
O której wstajesz?|О котрій ти встаєш?
Jak dojeżdżasz do pracy?|Як ти їдеш на роботу?
Czy gotujesz codziennie?|Ти готуєш щодня?
Mój mąż co rano parzy kawę.|Мій чоловік щоранку варить каву.
`},
{ id: "x3-sent-shop", t: "Речення: у магазині й ресторані", d: "Ile kosztują te buty?", k: "o", ex: ["order","pl2en","order","en2pl","listen"], i: `
Ile kosztują te buty?|Скільки коштують ці черевики?
Czy można zapłacić kartą?|Можна заплатити карткою?
Tylko się rozglądam, dziękuję.|Я тільки дивлюся, дякую.
Czy macie większy rozmiar?|У вас є більший розмір?
Gdzie jest przymierzalnia?|Де примірочна?
Poproszę kawę.|Мені каву, будь ласка.
Czy mogę prosić menu?|Можна меню, будь ласка?
Stolik dla dwóch osób, proszę.|Столик на двох, будь ласка.
Wezmę barszcz.|Я візьму борщ.
Proszę przynieść rachunek.|Принесіть рахунок, будь ласка.
Reszty nie trzeba.|Решти не треба.
Ta koszula jest za droga.|Ця сорочка задорога.
Szukam prezentu dla mamy.|Я шукаю подарунок для мами.
Czy mogę to przymierzyć?|Можна це приміряти?
Czy macie dania wegetariańskie?|У вас є вегетаріанські страви?
Chcę zwrócić te buty.|Я хочу повернути ці черевики.
Zupa jest zimna.|Суп холодний.
Dwie kawy na wynos, proszę.|Дві кави з собою, будь ласка.
Czy jest tu w pobliżu bankomat?|Тут поруч є банкомат?
To bardzo smaczne!|Це дуже смачно!
`},
{ id: "x3-sent-city", t: "Речення: як дійти?", d: "Przepraszam, gdzie jest poczta?", k: "o", ex: ["order","pl2en","order","en2pl","listen"], i: `
Przepraszam, gdzie jest poczta?|Вибачте, де пошта?
Proszę iść prosto.|Ідіть прямо.
Proszę skręcić w lewo na światłach.|Поверніть ліворуч на світлофорі.
Proszę skręcić w prawo przy aptece.|Поверніть праворуч біля аптеки.
To jest na rogu.|Це на розі.
Bank jest naprzeciwko cerkwi.|Банк навпроти церкви.
Muzeum jest obok parku.|Музей поруч із парком.
Jak dojść do dworca?|Як дійти до вокзалу?
Czy to daleko?|Це далеко?
To dziesięć minut pieszo.|Це десять хвилин пішки.
Proszę przejść przez most.|Перейдіть через міст.
Hotel jest na końcu ulicy.|Готель у кінці вулиці.
Proszę wsiąść w autobus numer pięć.|Сідайте на п'ятий автобус.
Gdzie jest przystanek trolejbusu?|Де зупинка тролейбуса?
Przepraszam, nie jestem stąd.|Вибачте, я не тутешній.
To jest po Pana prawej stronie.|Це праворуч від вас.
Proszę pokazać na mapie.|Покажіть, будь ласка, на карті.
Jak dojechać do centrum?|Як проїхати до центру?
Musi Pan wysiąść na następnym przystanku.|Вам треба вийти на наступній зупинці.
Zabłądziliśmy.|Ми заблукали.
`},
{ id: "x3-sent-like", t: "Речення: що я люблю?", d: "Lubię czytać książki.", k: "o", ex: ["order","pl2en","order","en2pl","listen"], i: `
Lubię czytać książki.|Я люблю читати книжки.
Ona bardzo lubi tańczyć.|Вона дуже любить танцювати.
On nie lubi zimnej pogody.|Він не любить холодну погоду.
Lubię spacerować po lesie.|Мені подобається гуляти в лісі.
Lubisz pływać?|Ти любиш плавати?
Mój ulubiony sport to siatkówka.|Мій улюблений спорт – волейбол.
Interesuję się historią.|Я цікавлюся історією.
Ona dobrze rysuje.|Вона добре малює.
Słabo gotuję.|Я погано готую.
Co robisz w wolnym czasie?|Що ти робиш у вільний час?
Gram na gitarze.|Я граю на гітарі.
On zbiera stare monety.|Він збирає старі монети.
Mój syn codziennie gra w gry komputerowe.|Мій син щодня грає в комп'ютерні ігри.
Chodzę na siłownię trzy razy w tygodniu.|Я ходжу в спортзал тричі на тиждень.
Chcesz pójść do kina?|Хочеш піти в кіно?
Bardziej lubię herbatę niż kawę.|Я більше люблю чай, ніж каву.
Oni nie lubią horrorów.|Вони не люблять фільми жахів.
Czy twoja siostra lubi zwierzęta?|Твоя сестра любить тварин?
Bardzo podoba mi się ta piosenka.|Мені дуже подобається ця пісня.
Lubimy podróżować.|Ми любимо подорожувати.
`},
{ id: "x3-sent-now", t: "Речення: що відбувається зараз?", d: "Teraz gotuję obiad.", k: "o", ex: ["order","pl2en","order","en2pl","listen"], i: `
Teraz gotuję obiad.|Зараз я готую обід.
Ona rozmawia przez telefon.|Вона розмовляє по телефону.
Dzieci bawią się na dworze.|Діти граються на вулиці.
Znowu pada śnieg.|Знову йде сніг.
Czekamy na autobus.|Ми чекаємо на автобус.
Co czytasz?|Що ти читаєш?
On mnie nie słucha.|Він мене не слухає.
Oglądasz ten film?|Ти дивишся цей фільм?
Szukam swoich okularów.|Я шукаю свої окуляри.
Dlaczego ona płacze?|Чому вона плаче?
Świeci słońce.|Світить сонце.
Tu budują nową szkołę.|Тут будують нову школу.
Źle się dziś czuję.|Я сьогодні погано почуваюся.
Z kim rozmawiasz?|З ким ти розмовляєш?
Teraz jemy obiad.|Ми зараз обідаємо.
Czy na dworze pada deszcz?|На вулиці йде дощ?
Telefon dzwoni.|Телефон дзвонить.
Mój brat uczy się prowadzić samochód.|Мій брат вчиться водити машину.
Stoisz na mojej nodze!|Ти стоїш на моїй нозі!
Woda się gotuje.|Вода кипить.
`}
]);
