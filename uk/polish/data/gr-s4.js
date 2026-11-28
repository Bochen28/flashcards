/* Етап 4 – граматика A2: минулий час (особа в закінченні), oni/one, майбутній час, вид дієслова, порівняння, модальні дієслова. */
(function () {
ADD("s4", [
{ id: "g4-past1", t: "Минулий час: był, była, byli", d: "On czytał, ona czytała, ono czytało, oni czytali, one czytały.", k: "f", i: `
Wczoraj on {był} w pracy.|Учора він був на роботі.|była,byli|Минулий час: on był, ona była, ono było.
Ona {była} chora.|Вона була хвора.|był,było
Dziecko {było} zmęczone.|Дитина була втомлена.|był,była|Dziecko – середній рід: było.
Oni {byli} w kinie.|Вони були в кіні.|były,był|oni (є хоч один чоловік) → byli; one (жінки, діти, речі) → były.
Dziewczyny {były} na plaży.|Дівчата були на пляжі.|byli,była
On {czytał} książkę.|Він читав книжку.|czytała,czytali
Ona {pracowała} w hotelu.|Вона працювала в готелі.|pracował,pracowali
Mama {gotowała} obiad.|Мама готувала обід.|gotował,gotowało
Koledzy {grali} w piłkę.|Колеги грали у футбол.|grały,grał
Koleżanki {rozmawiały} o filmie.|Подруги розмовляли про фільм.|rozmawiali,rozmawiała
Pociąg {przyjechał} punktualnie.|Потяг приїхав вчасно.|przyjechała,przyjechali
Wczoraj {padał} deszcz.|Учора йшов дощ.|padała,padało|Deszcz pada = іде дощ.
Film {zaczął} się o ósmej.|Фільм почався о восьмій.|zaczęła,zaczęło|zacząć: zaczął, zaczęła, zaczęli.
Ona {zaczęła} nową pracę.|Вона почала нову роботу.|zaczął,zaczęli
On {szedł} do domu.|Він ішов додому.|szła,szli|iść: szedł, szła, szli – як «ішов, ішла, ішли».
Ona {szła} przez park.|Вона йшла через парк.|szedł,szło
On {jadł} śniadanie.|Він снідав.|jadła,jedli|jeść: jadł, jadła, jedli.
Nie {mógł} przyjść.|Він не міг прийти.|mogła,mogli|móc: mógł, mogła, mogli.
Oni {mieli} rację.|Вони мали рацію.|miały,miał|mieć: miał, miała, mieli (а → е).
Dzieci {bawiły} się w ogrodzie.|Діти гралися в саду.|bawili,bawił|Dzieci → one: bawiły się.
`},
{ id: "g4-past2", t: "Минулий час: -łem, -łam, -łeś", d: "Ja byłem / byłam, ty byłeś / byłaś, my byliśmy, wy byliście.", k: "f", i: `
Wczoraj {byłem} w kinie.|Учора я був у кіні.|byłam,był|Я (чоловік): -łem, я (жінка): -łam. Особа – в закінченні, займенник не потрібен.
Wczoraj {byłam} w kinie.|Учора я була в кіні.|byłem,była
Gdzie {byłeś} wczoraj?|Де ти був учора?|byłaś,był|Ти (до чоловіка): -łeś, ти (до жінки): -łaś.
Gdzie {byłaś} wczoraj?|Де ти була вчора?|byłeś,była
{Pracowałem} w Niemczech.|Я працював у Німеччині.|Pracowałam,Pracował
{Mieszkałam} w Kijowie.|Я жила в Києві.|Mieszkałem,Mieszkała
Co {robiłeś} w weekend?|Що ти робив на вихідних?|robiłaś,robił
Co {robiłaś} w weekend?|Що ти робила на вихідних?|robiłeś,robiła
Z Piotrem {byliśmy} na koncercie.|Ми з Петром були на концерті.|byłyśmy,byli|my: -liśmy, якщо в групі є чоловік; лише жінки: -łyśmy.
Z Anią {byłyśmy} na zakupach.|Ми з Анею були на покупках. (каже дівчина)|byliśmy,były
Wy {byliście} w Polsce?|Ви були в Польщі? (до чоловіків або змішаної групи)|byłyście,byli|wy: -liście (є чоловік), -łyście (лише жінки).
{Zrobiłam} zakupy.|Я зробила покупки.|Zrobiłem,Zrobiła
{Kupiłem} nowy telefon.|Я купив новий телефон.|Kupiłam,Kupił
Nie {spałam} całą noc.|Я не спала всю ніч.|spałem,spała
{Widziałeś} ten film?|Ти бачив цей фільм?|Widziałaś,Widział|widzieć: widziałem, widziałeś (е → а).
{Zapomniałam} kluczy.|Я забула ключі.|Zapomniałem,Zapomniała
Dlaczego nie {zadzwoniłeś}?|Чому ти не подзвонив?|zadzwoniłaś,zadzwonił
{Szedłem} do pracy pieszo.|Я йшов на роботу пішки.|Szłam,Szedł|iść: szedłem, szłam.
{Jadłam} już obiad.|Я вже обідала.|Jadłem,Jadła
Wczoraj z Tomkiem {mogliśmy} zostać dłużej.|Учора ми з Томеком могли залишитися довше.|mogłyśmy,mogli
`}
], "x4-emotions");

ADD("s4", [
{ id: "g4-onione", t: "Oni чи one?", d: "Oni – якщо в групі є хоч один чоловік; one – жінки, діти, тварини, речі.", k: "f", i: `
{Oni} są studentami.|Вони студенти (хлопці).|One,Ono|oni – чоловіки або змішана група; one – усі інші.
{One} są studentkami.|Вони студентки.|Oni,Ona
Gdzie są dzieci? {One} są w szkole.|Де діти? Вони в школі.|Oni,Ono|Dzieci → one.
Gdzie są klucze? {One} są w torbie.|Де ключі? Вони в сумці.|Oni,On
Anna i Piotr {byli} w kinie.|Анна і Петро були в кіні.|były,był|Анна + Петро = змішана група → byli.
Anna i Kasia {były} w kinie.|Анна і Кася були в кіні.|byli,była
Moi koledzy {przyszli}.|Мої колеги прийшли.|przyszły,przyszedł
Moje koleżanki {przyszły}.|Мої подруги прийшли.|przyszli,przyszła
Psy {szczekały} całą noc.|Собаки гавкали всю ніч.|szczekali,szczekał|Тварини → one: psy szczekały.
Lekarze {pracowali} do późna.|Лікарі працювали допізна.|pracowały,pracował
Pielęgniarki {pracowały} w nocy.|Медсестри працювали вночі.|pracowali,pracowała
To są {moi} bracia.|Це мої брати.|moje,mój
To są {moje} siostry.|Це мої сестри.|moi,moja
{Ci} panowie czekają.|Ці пани чекають.|Te,Ten
{Te} panie czekają.|Ці пані чекають.|Ci,Ta
Studenci są {zmęczeni}.|Студенти втомлені.|zmęczone,zmęczony|Прикметник теж: oni zmęczeni, one zmęczone.
Studentki są {zmęczone}.|Студентки втомлені.|zmęczeni,zmęczona
{Dwaj} bracia mieszkają w Gdyni.|Двоє братів живуть у Гдині.|Dwie,Dwa|Для чоловіків: dwaj (або dwóch + родовий), для жінок: dwie, для решти: dwa.
{Dwie} siostry mieszkają w Gdyni.|Дві сестри живуть у Гдині.|Dwaj,Dwa
{Dwa} psy biegają po parku.|Два собаки бігають у парку.|Dwaj,Dwie
`}
], "x4-sent-past");

ADD("s4", [
{ id: "g4-future", t: "Майбутній час", d: "Będę pracować / będę pracował. Zrobię. Pojadę.", k: "f", i: `
Jutro {będę} pracować.|Завтра я працюватиму.|będzie,byłem|Недоконаний вид: będę + інфінітив (або będę pracował / pracowała).
Co {będziesz} robić w weekend?|Що будеш робити на вихідних?|będę,byłeś
Ona {będzie} czekać na dworcu.|Вона чекатиме на вокзалі.|będą,była
My {będziemy} mieszkać w Krakowie.|Ми житимемо в Кракові.|będziecie,byliśmy
Oni {będą} zadowoleni.|Вони будуть задоволені.|będzie,byli
Jutro {będzie} padać.|Завтра падатиме дощ.|będą,padało
Wieczorem {będę} czytała książkę.|Увечері я читатиму книжку. (каже жінка)|będzie,czytałam|Можна й так: będę + форма минулого часу (czytał, czytała).
Jutro {zrobię} zakupy.|Завтра я зроблю покупки.|zrobiłem,zrobi|Доконаний вид: форма теперішнього часу означає майбутнє (zrobię = зроблю).
{Zadzwonię} do ciebie wieczorem.|Я подзвоню тобі ввечері.|Zadzwoniłem,Zadzwoni
Kiedy {przyjedziesz}?|Коли ти приїдеш?|przyjechałeś,przyjadę
{Kupię} chleb po pracy.|Я куплю хліб після роботи.|Kupiłem,Kupi
Zaraz {wrócę}.|Я зараз повернуся.|wróciłem,wróci
Za rok {pojedziemy} do Hiszpanii.|Через рік ми поїдемо до Іспанії.|pojechaliśmy,pojadą
Czy {pomożesz} mi?|Ти мені допоможеш?|pomogłeś,pomogę
{Napiszę} do ciebie jutro.|Я напишу тобі завтра.|Napisałem,Napisze
Film {skończy} się o dziesiątej.|Фільм закінчиться о десятій.|skończył,skończą
Nie {zapomnę} o tym.|Я не забуду про це.|zapomniałem,zapomni
Kiedy {będziesz} gotowy?|Коли ти будеш готовий?|byłeś,będę
Jutro {będzie} ładna pogoda.|Завтра буде гарна погода.|była,będą
Jutro {zobaczymy} się w pracy.|Завтра побачимося на роботі.|zobaczyliśmy,zobaczą
`}
], "x4-sent-plans");

ADD("s4", [
{ id: "g4-aspect", t: "Вид: robić чи zrobić?", d: "Недоконаний – процес і повторення, доконаний – результат. Як в українській!", k: "f", i: `
Codziennie {piszę} maile.|Щодня я пишу листи.|napiszę,napisałem|Повторення, звичка – недоконаний вид (piszę).
Zaraz {napiszę} maila.|Зараз я напишу листа.|piszę,pisałem|Одна завершена дія в майбутньому – доконаний (napiszę).
Wczoraj cały wieczór {czytałem} książkę.|Учора я весь вечір читав книжку.|przeczytałem,przeczytam|Процес, тривалість – недоконаний.
Wczoraj {przeczytałem} całą książkę.|Учора я прочитав усю книжку.|czytałem,czytam|Результат – доконаний.
Często {kupuję} owoce na rynku.|Я часто купую фрукти на ринку.|kupię,kupiłam
Jutro {kupię} ci prezent.|Завтра я куплю тобі подарунок.|kupuję,kupowałem
Zawsze {zapominam} o urodzinach.|Я завжди забуваю про дні народження.|zapomnę,zapomniałem
Przepraszam, {zapomniałem}.|Вибач, я забув.|zapominałem,zapominam
Kiedy {jadłem} obiad, zadzwonił telefon.|Коли я обідав, задзвонив телефон.|zjadłem,zjem|Фонова дія – недоконаний, раптова подія – доконаний.
{Zjadłem} obiad i poszedłem spać.|Я пообідав і пішов спати.|Jadłem,Jem
Co wieczór {oglądamy} wiadomości.|Щовечора ми дивимося новини.|obejrzymy,obejrzeliśmy
Wreszcie {obejrzeliśmy} ten film.|Нарешті ми подивилися цей фільм.|oglądaliśmy,oglądamy
Ona długo {szukała} pracy.|Вона довго шукала роботу.|znalazła,znajdzie|szukać (процес) ↔ znaleźć (результат).
Wreszcie {znalazła} pracę.|Нарешті вона знайшла роботу.|szukała,szuka
Dzieci teraz {sprzątają} pokój.|Діти зараз прибирають кімнату.|posprzątają,posprzątały
Czy już {posprzątałeś} pokój?|Ти вже прибрав кімнату?|sprzątałeś,sprzątasz|Już + результат – доконаний.
Codziennie {odpoczywam} po obiedzie.|Щодня я відпочиваю після обіду.|odpocznę,odpocząłem
{Wstaję} o szóstej każdego dnia.|Я встаю о шостій щодня.|Wstanę,Wstałem
Jutro {wstanę} wcześnie.|Завтра я встану рано.|wstaję,wstawałem
Już {skończyłem} pracę.|Я вже закінчив роботу.|kończyłem,kończę
`}
], "x4-sent-compare");

ADD("s4", [
{ id: "g4-compare", t: "Порівняння: większy, najlepszy", d: "Duży → większy → największy. Dobry → lepszy → najlepszy.", k: "f", i: `
Kraków jest {mniejszy} niż Warszawa.|Краків менший за Варшаву.|mały,najmniejszy|Порівняння: -szy / -ejszy + niż (або od + родовий).
Warszawa jest {większa} od Krakowa.|Варшава більша за Краків.|duża,największa
Ten telefon jest {lepszy}.|Цей телефон кращий.|dobry,najlepszy|dobry → lepszy → najlepszy.
To jest {najlepsza} pizza w mieście.|Це найкраща піца в місті.|lepsza,dobra
Dziś jest {cieplej} niż wczoraj.|Сьогодні тепліше, ніж учора.|ciepło,najcieplej
Pociąg jest {szybszy} niż autobus.|Потяг швидший за автобус.|szybki,szybko
Mój brat jest {starszy} ode mnie.|Мій брат старший за мене.|stary,najstarszy
To jest {najwyższy} budynek w Polsce.|Це найвищий будинок у Польщі.|wyższy,wysoki
Zima jest {gorsza} niż lato.|Зима гірша за літо.|zła,najgorsza|zły → gorszy → najgorszy.
Mów {wolniej}, proszę.|Говори повільніше, будь ласка.|wolno,najwolniej
Ta sukienka jest {ładniejsza}.|Ця сукня гарніша.|ładna,najładniejsza
Kawa jest {droższa} niż herbata.|Кава дорожча за чай.|droga,najdroższa
On jest {bardziej} zmęczony niż ja.|Він більш утомлений, ніж я.|więcej,bardzo|Довгі прикметники: bardziej + прикметник.
To jest {najbardziej} interesujący film.|Це найцікавіший фільм.|bardziej,najwięcej
Mam {więcej} czasu niż ty.|У мене більше часу, ніж у тебе.|bardziej,dużo|Кількість: więcej (більше), mniej (менше).
Mam {mniej} pracy niż wczoraj.|У мене менше роботи, ніж учора.|mało,mniejszy
Ona śpiewa {lepiej} niż ja.|Вона співає краще за мене.|lepsza,dobrze|Прислівник: dobrze → lepiej → najlepiej.
To {najlepszy} dzień w moim życiu.|Це найкращий день у моєму житті.|lepszy,dobry
Lato jest {najpiękniejszą} porą roku.|Літо – найгарніша пора року.|piękniejszą,piękną
Morze jest {zimniejsze} niż jezioro.|Море холодніше за озеро.|zimne,najzimniejsze
`}
], "x4-sent-travel");

ADD("s4", [
{ id: "g4-modal", t: "Musieć, móc, trzeba, można", d: "Muszę iść. Mogę pomóc. Trzeba czekać. Tu nie można palić.", k: "f", i: `
{Muszę} iść do lekarza.|Мені треба йти до лікаря.|Mogę,Chcę|musieć: muszę, musisz, musi – мусити.
{Musisz} odpocząć.|Тобі треба відпочити.|Możesz,Musi
On {musi} pracować w sobotę.|Він мусить працювати в суботу.|może,muszą
Czy {mogę} wejść?|Можна ввійти?|muszę,może|móc = могти; Czy mogę…? = Чи можна мені…?
{Możesz} mi pomóc?|Можеш мені допомогти?|Mogę,Musisz
Nie {mogę} spać.|Я не можу спати.|muszę,może
Tu nie {można} palić.|Тут не можна курити.|trzeba,musi|można = можна; nie można = не можна (безособово).
Czy {można} zapłacić kartą?|Чи можна заплатити карткою?|trzeba,musi
{Trzeba} kupić bilet w automacie.|Треба купити квиток в автоматі.|Można,Musi|trzeba = треба.
Nie {trzeba} się spieszyć.|Не треба поспішати.|można,musi
{Powinieneś} więcej spać.|Тобі слід більше спати.|Powinnaś,Powinien|powinien = слід, варто: powinienem, powinieneś, powinien.
{Powinnaś} odpocząć.|Тобі слід відпочити. (до жінки)|Powinieneś,Powinna
Ona {powinna} iść do lekarza.|Їй слід піти до лікаря.|powinien,powinnaś
{Chcę} nauczyć się polskiego.|Я хочу вивчити польську.|Muszę,Mogę
Oni {muszą} wcześnie wstawać.|Їм доводиться рано вставати.|mogą,musimy
My {możemy} się spotkać jutro.|Ми можемо зустрітися завтра.|musimy,mogą
{Wolno} tu parkować?|Тут можна паркуватися?|Trzeba,Musi|wolno = можна, дозволено (трохи офіційніше, ніж można).
Nie {wolno} tu wchodzić!|Сюди не можна заходити!|trzeba,musi
{Umiesz} pływać?|Ти вмієш плавати?|Możesz,Musisz|umieć = вміти (навичка); móc = могти (можливість).
{Potrafię} to zrobić sam.|Я зумію зробити це сам.|Muszę,Wolno|potrafić = зуміти, бути здатним.
`}
], "x4-sent-advice");
})();
