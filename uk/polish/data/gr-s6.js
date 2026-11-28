/* Етап 6 – граматика B1–B2: пасив, дієприслівники й дієприкметники, непряма мова, прийменники, сполучники, керування дієслів. */
(function () {
ADD("s6", [
{ id: "g6-passive", t: "Пасив: został zrobiony, zrobiono", d: "Dom został zbudowany. Sklep jest zamknięty. Zrobiono to wczoraj.", k: "f", i: `
Dom {został} zbudowany sto lat temu.|Будинок збудували сто років тому.|była,zostali|Пасив дії: zostać + дієприкметник (dom został zbudowany).
Książka {została} przetłumaczona na polski.|Книжку переклали польською.|został,zostało
Sklep {jest} zamknięty w niedzielę.|Магазин зачинений у неділю.|został,są|Стан: być + дієприкметник (sklep jest zamknięty).
Wszystkie bilety {zostały} sprzedane.|Усі квитки продано.|został,zostali|Bilety → one: zostały sprzedane.
Złodzieje {zostali} złapani.|Злодіїв спіймали.|zostały,został|Złodzieje – чоловіки-особи: zostali złapani.
List został {napisany} wczoraj.|Листа написали вчора.|napisana,napisane|Дієприкметник узгоджується: list (чол.) → napisany.
Decyzja została {podjęta}.|Рішення ухвалено.|podjęty,podjęte|Decyzja (жін.) → podjęta.
Okno jest {otwarte}.|Вікно відчинене.|otwarty,otwarta|Okno (сер.) → otwarte.
Problem został {rozwiązany}.|Проблему розв'язано.|rozwiązana,rozwiązane
Wiadomość została {wysłana}.|Повідомлення надіслано.|wysłany,wysłane
{Zrobiono} to bardzo szybko.|Це зробили дуже швидко.|Zrobiło,Zrobiony|Безособова форма -no / -to: zrobiono = зробили (хтось), як укр. «зроблено».
W Polsce {mówi} się po polsku.|У Польщі говорять польською.|mówią,mówimy|się + 3-я особа однини = «говорять» (люди взагалі).
{Nie da} się tego zrobić.|Цього неможливо зробити.|Nie ma,Nie wolno|nie da się = неможливо.
Ten obraz {został} namalowany przez Matejkę.|Цю картину намалював Матейко.|był,została|Виконавець дії: przez + знахідний (przez Matejkę).
Ustawa została przyjęta przez {Sejm}.|Закон ухвалив Сейм.|Sejmu,Sejmem
Ulica jest {remontowana} od miesiąca.|Вулицю ремонтують уже місяць.|remontowany,remontowane|Тривалий процес: jest + дієприкметник недоконаного виду.
Dzieci zostały {zaproszone} na urodziny.|Дітей запросили на день народження.|zaproszeni,zaproszony|Dzieci → one: zaproszone.
Goście zostali {zaproszeni} na kolację.|Гостей запросили на вечерю.|zaproszone,zaproszony|Goście – чоловіки-особи: zaproszeni.
{Znaleziono} zgubiony portfel.|Знайшли загублений гаманець.|Znalazło,Znaleziony
Zostałem {zwolniony} z pracy.|Мене звільнили з роботи.|zwolniona,zwolnione|Zostałem (я – чоловік) → zwolniony.
`},
{ id: "g6-gerund", t: "Дієприслівники і дієприкметники", d: "Idąc do pracy… Wróciwszy do domu… Dziewczyna czytająca książkę…", k: "f", i: `
{Idąc} do pracy, spotkałem kolegę.|Ідучи на роботу, я зустрів колегу.|Idący,Szedłszy|-ąc = роблячи (одночасно): idąc, czytając, słuchając.
Słuchał muzyki, {gotując} obiad.|Він слухав музику, готуючи обід.|gotujący,ugotowawszy
{Czytając} gazetę, piję kawę.|Читаючи газету, я п'ю каву.|Czytający,Przeczytawszy
{Wróciwszy} do domu, poszedł spać.|Повернувшись додому, він ліг спати.|Wracając,Wrócony|-wszy / -łszy = зробивши (раніше). Книжне; у розмові: Kiedy wrócił…
{Zjadłszy} śniadanie, wyszła z domu.|Поснідавши, вона вийшла з дому.|Jedząc,Zjedzona
Nie {mając} czasu, zrezygnowałem.|Не маючи часу, я відмовився.|mający,miawszy
Pracował, nie {robiąc} przerw.|Він працював, не роблячи перерв.|robiący,zrobiony
{Siedząc} w parku, karmiliśmy ptaki.|Сидячи в парку, ми годували птахів.|Siedzący,Usiadłszy
Wszedł do pokoju, {uśmiechając} się.|Він увійшов до кімнати, усміхаючись.|uśmiechający,uśmiechnięty
{Mieszkając} w Polsce, nauczyłem się języka.|Живучи в Польщі, я вивчив мову.|Mieszkający,Zamieszkany
Dziewczyna {czytająca} książkę to moja siostra.|Дівчина, яка читає книжку, – моя сестра.|czytając,czytana|Дієприкметник на -ący (czytający, czytająca) = який робить.
Mężczyzna {stojący} przy oknie to mój szef.|Чоловік, що стоїть біля вікна, – мій начальник.|stojąc,stała
Ludzie {mieszkający} w mieście ciągle się spieszą.|Люди, що живуть у місті, постійно поспішають.|mieszkając,mieszkane
Pociąg {jadący} do Krakowa jest opóźniony.|Потяг, що їде до Кракова, запізнюється.|jadąc,jechany
To książka {napisana} przez Szymborską.|Це книжка, написана Шимборською.|napisany,pisząca|Пасивний дієприкметник: napisany, napisana, napisane.
To jest {zamknięty} temat.|Це закрита тема.|zamknięta,zamykając
{Zmęczony} po pracy, zasnął w autobusie.|Утомлений після роботи, він заснув в автобусі.|Zmęczona,Męcząc
{Biorąc} pod uwagę ceny, to dobra oferta.|Беручи до уваги ціни, це вигідна пропозиція.|Brany,Biorący
{Szczerze} mówiąc, nie wiem.|Чесно кажучи, я не знаю.|Szczery,Szczerość|Сталі вирази: szczerze mówiąc, krótko mówiąc.
{Krótko} mówiąc, nie mamy czasu.|Коротко кажучи, у нас немає часу.|Krótki,Krótka
`},
{ id: "g6-reported", t: "Непряма мова: że, czy, żeby", d: "Powiedział, że przyjdzie. Zapytała, czy mam czas. Prosi, żebyś zadzwonił.", k: "f", i: `
Powiedział, {że} przyjdzie później.|Він сказав, що прийде пізніше.|czy,żeby|że = що (у твердженні).
Zapytała, {czy} mam czas.|Вона запитала, чи маю я час.|że,żeby|czy = чи (у питанні так / ні).
Mama prosi, {żebyś} zadzwonił.|Мама просить, щоб ти подзвонив.|że,czy|żeby + форма минулого часу: прохання, мета (żebyś zadzwonił).
Nie wiem, {gdzie} on mieszka.|Я не знаю, де він живе.|czy,że
Powiedz mi, {kiedy} wrócisz.|Скажи мені, коли повернешся.|który,ile
Powiedziała, że {jest} zmęczona.|Вона сказала, що втомлена.|była,będzie|Час у непрямій мові не змінюється: «Jestem zmęczona» → Powiedziała, że jest zmęczona.
Zapytał, {ile} kosztuje bilet.|Він запитав, скільки коштує квиток.|czy,że
Chcę, {żeby} było ciepło.|Я хочу, щоб було тепло.|że,czy
Lekarz kazał, {żebym} odpoczywał.|Лікар звелів, щоб я відпочивав.|że,czy
Myślę, {że} masz rację.|Я думаю, що ти маєш рацію.|czy,żeby
Nie jestem pewien, {czy} zdążę.|Я не впевнений, чи встигну.|że,żeby
Obiecał, {że} pomoże.|Він пообіцяв, що допоможе.|czy,żeby
Powiedz {mu}, żeby zadzwonił.|Скажи йому, щоб подзвонив.|go,on
Zapytaj, o {której} odjeżdża pociąg.|Запитай, о котрій відходить потяг.|która,kiedy
Wiem, {że} to trudne.|Я знаю, що це важко.|czy,żeby
Ciekawe, {czy} on przyjdzie.|Цікаво, чи він прийде.|że,żeby
Poprosiła, {żebyśmy} byli cicho.|Вона попросила, щоб ми були тихо.|że,czy
Zastanawiam się, {co} robić.|Я думаю, що робити.|czy,że
Mówią, {że} będzie zimna zima.|Кажуть, що буде холодна зима.|czy,żeby
Zapytał mnie, {skąd} jestem.|Він запитав мене, звідки я.|gdzie,dokąd
`},
{ id: "g6-prep", t: "Прийменники B2", d: "Mimo deszczu, dzięki tobie, przez korki, według prognozy.", k: "f", i: `
{Mimo} deszczu poszliśmy na spacer.|Незважаючи на дощ, ми пішли на прогулянку.|Dzięki,Według|mimo + родовий = незважаючи на.
{Dzięki} tobie zdałem egzamin.|Завдяки тобі я склав іспит.|Mimo,Przez|dzięki + давальний = завдяки (добра причина).
{Przez} korki spóźniłem się do pracy.|Через затори я запізнився на роботу.|Dzięki,Według|przez + знахідний = через (погана причина).
Z {powodu} choroby nie przyszedł.|Через хворобу він не прийшов.|przyczyny,celu|z powodu + родовий = через (офіційніше).
{Według} prognozy jutro będzie padać.|За прогнозом завтра буде дощ.|Dzięki,Mimo|według + родовий = згідно з, за.
Mieszkam {naprzeciwko} szkoły.|Я живу навпроти школи.|między,podczas|naprzeciwko + родовий = навпроти.
{Podczas} lekcji nie wolno rozmawiać.|Під час уроку не можна розмовляти.|Według,Oprócz|podczas + родовий = під час.
{Oprócz} mnie nikt nie przyszedł.|Окрім мене, ніхто не прийшов.|Mimo,Podczas|oprócz + родовий = окрім.
Czekam {od} rana.|Я чекаю з ранку.|z,do|od + родовий = з (якогось часу), від.
Pracuję tu {od} trzech lat.|Я працюю тут уже три роки.|przez,za|od trzech lat = уже три роки (і досі).
Pracowałem tam {przez} trzy lata.|Я працював там три роки.|od,za|przez + знахідний = протягом.
Wrócę {za} godzinę.|Я повернуся через годину.|przez,po|za + знахідний = через (у майбутньому).
{Po} pracy idę na siłownię.|Після роботи я йду в спортзал.|Za,Przez|po + місцевий = після.
{Przed} obiadem umyj ręce.|Перед обідом помий руки.|Po,Za|przed + орудний = перед.
Spotkajmy się {koło} dworca.|Зустріньмося біля вокзалу.|między,przez|koło, obok, przy = біля.
Rozmawialiśmy {o} polityce.|Ми розмовляли про політику.|na,po
Ten prezent jest {dla} ciebie.|Цей подарунок для тебе.|do,od
Dostałem list {od} mamy.|Я отримав листа від мами.|z,do
{Zamiast} kawy wypiję herbatę.|Замість кави я вип'ю чаю.|Oprócz,Mimo|zamiast + родовий = замість.
{Wbrew} radom lekarza nie odpoczywał.|Всупереч порадам лікаря він не відпочивав.|Dzięki,Według|wbrew + давальний = всупереч.
`},
{ id: "g6-conj", t: "Сполучники", d: "Bo, ponieważ, więc, chociaż, jednak, zanim, dopóki, skoro.", k: "f", i: `
Nie przyszedłem, {bo} byłem chory.|Я не прийшов, бо був хворий.|więc,chociaż|bo, ponieważ = бо, тому що.
{Ponieważ} padało, zostaliśmy w domu.|Оскільки йшов дощ, ми залишилися вдома.|Więc,Chociaż|ponieważ можна ставити на початку речення, bo – ні.
Było zimno, {więc} włożyłem kurtkę.|Було холодно, тож я вдягнув куртку.|bo,chociaż|więc = тож, отже.
{Chociaż} był zmęczony, pracował dalej.|Хоча він був утомлений, працював далі.|Ponieważ,Więc|chociaż (choć) = хоча.
Chciałem przyjść, {ale} nie mogłem.|Я хотів прийти, але не міг.|więc,bo
Jest drogo, {jednak} warto.|Дорого, однак варто.|bo,ponieważ|jednak = однак, проте.
Umyj ręce, {zanim} usiądziesz do stołu.|Помий руки, перш ніж сядеш за стіл.|kiedy,dopóki|zanim = перш ніж.
Poczekam, {dopóki} nie wrócisz.|Я почекаю, доки ти не повернешся.|zanim,chociaż|dopóki nie = доки не.
{Kiedy} skończysz, zadzwoń.|Коли закінчиш, подзвони.|Chociaż,Więc
Uczę się polskiego, {żeby} pracować w Polsce.|Я вчу польську, щоб працювати в Польщі.|bo,więc|żeby, aby = щоб (мета).
Nie tylko śpiewa, ale {też} tańczy.|Вона не тільки співає, а й танцює.|lub,ani|nie tylko…, ale też… = не тільки…, а й…
{Ani} ja, ani on nie wiemy.|Ні я, ні він не знаємо.|Albo,Lub|ani…, ani… = ні…, ні…
Herbata {czy} kawa?|Чай чи кава?|ani,więc|У питанні – czy; albo, lub = або.
Możemy iść do kina {albo} do teatru.|Ми можемо піти в кіно або в театр.|ani,więc
{Gdy} byłem dzieckiem, mieszkałem na wsi.|Коли я був дитиною, жив у селі.|Bo,Więc|gdy = kiedy (книжніше).
Jest tak zimno, {że} nie chce się wychodzić.|Так холодно, що не хочеться виходити.|żeby,bo|tak…, że… = так…, що…
{Skoro} już jesteś, pomóż mi.|Раз уже ти тут, допоможи мені.|Chociaż,Zanim|skoro = раз уже, якщо вже.
Zrobię to, {jeśli} mi pomożesz.|Я зроблю це, якщо ти мені допоможеш.|chociaż,zanim
Ja lubię morze, mój brat {natomiast} woli góry.|Я люблю море, а мій брат натомість любить гори.|ponieważ,zanim|natomiast = натомість, а.
Zostań, {dopóki} pada deszcz.|Залишайся, доки йде дощ.|zanim,więc
`},
{ id: "g6-govern", t: "Дієслова і відмінки", d: "Pytać o, czekać na, tęsknić za, grać w / na, opiekować się + орудний.", k: "f", i: `
Zapytaj {o} drogę.|Запитай дорогу.|na,za|pytać o + знахідний: pytać o drogę (в українській без прийменника).
Czekam {na} autobus.|Я чекаю на автобус.|o,za|czekać na + знахідний.
Dziękuję {za} pomoc.|Дякую за допомогу.|na,o|dziękować za + знахідний.
Martwię się {o} ciebie.|Я хвилююся за тебе.|za,na|martwić się o + знахідний = хвилюватися за.
Tęsknię {za} domem.|Я сумую за домом.|o,na|tęsknić za + орудний = сумувати за.
Zależy mi {na} tobie.|Ти мені не байдужий.|o,za|zależeć na: zależy mi na tobie = ти для мене важливий.
Gram {w} piłkę.|Я граю у футбол.|na,o|grać w + знахідний (ігри); grać na + місцевий (інструменти).
Gram {na} pianinie.|Я граю на піаніно.|w,o
Opiekuję się {babcią}.|Я доглядаю бабусю.|babcię,babci|opiekować się + орудний.
Kieruję {firmą}.|Я керую фірмою.|firmę,firmy|kierować + орудний.
Brakuje mi {pieniędzy}.|Мені бракує грошей.|pieniądze,pieniądzach|brakować + родовий.
Słucham {radia}.|Я слухаю радіо.|radio,radiem|słuchać + родовий.
Szukam {mieszkania}.|Я шукаю квартиру.|mieszkanie,mieszkaniu
Używam {telefonu} do pracy.|Я використовую телефон для роботи.|telefon,telefonem|używać + родовий.
Pomagam {sąsiadowi}.|Я допомагаю сусідові.|sąsiada,sąsiadem
Wierzę {ci}.|Я тобі вірю.|cię,tobą
Ożenił się {z} Polką.|Він одружився з полькою.|na,za|ożenić się z (про чоловіка), wyjść za mąż za (про жінку).
Wyszła {za} mąż za Polaka.|Вона вийшла заміж за поляка.|z,na
Uczę się {do} egzaminu.|Я готуюся до іспиту.|na,za|uczyć się do egzaminu = готуватися до іспиту.
Mówię {po} polsku.|Я говорю польською.|na,w|mówić po polsku, po ukraińsku = говорити польською, українською.
`}
], "x6-adj-b2");
})();
