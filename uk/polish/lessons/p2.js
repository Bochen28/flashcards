/* Уроки: етап 2 (A1) – być, рід, займенники, прикметники, теперішній час, питання, mam, pan і pani. */
LESSON({
  id: 'l-pl-byc', stage: 's2', before: 'g2-byc', practice: ['g2-byc'],
  t: 'Być: jestem, jesteś, jest', d: 'Польською «бути» не пропускають: «Я студент» = Jestem studentem.',
  body: `
| особа | być | українською |
| ja | jestem | я є |
| ty | jesteś | ти є |
| on, ona, ono | jest | він, вона, воно є |
| my | jesteśmy | ми є |
| wy | jesteście | ви є |
| oni, one | są | вони є |

## Дієслово не зникає
Українською кажемо «Я з України», «Це мій брат». Польською дієслово **być** у таких реченнях потрібне.

> Jestem z Ukrainy. | Я з України.
> To jest mój brat. | Це мій брат.
> Gdzie jest dworzec? | Де вокзал?

## Займенник зазвичай пропускаємо
Форма дієслова вже показує, хто це: **jestem** – це завжди «я». Тому **ja, ty, my** кажуть лише для наголосу.

> Jesteś zmęczony? | Ти втомився?

! Після **jestem / jesteś** професія і національність стоять в орудному відмінку: **Jestem lekarzem.** Детальніше – в уроці про орудний.
`
}, {
  id: 'l-pl-gender', stage: 's2', before: 'gn-g1', practice: ['gn-g1', 'gn-g2'],
  t: 'Рід іменників', d: 'Чоловічий, жіночий, середній – як в українській. Але не завжди ті самі!',
  body: `
## Як упізнати рід
| рід | закінчення | приклад |
| чоловічий | приголосний | dom, kot, stół |
| жіночий | -a | kawa, mama, szkoła |
| середній | -o, -e, -ę, -um | okno, morze, imię, muzeum |

## Слова з «чужим» родом
Більшість слів мають той самий рід, що й в українській. Але є пастки:

| польською | рід | українською |
| herbata | жіночий | чай (чол.) |
| pokój | чоловічий | кімната (жін.) |
| dziecko | середній | дитина (жін.) |
| człowiek | чоловічий | людина (жін.) |
| pies | чоловічий | собака (жін.) |
| muzeum | середній | музей (чол.) |

## Жіночий рід на приголосний
Кілька частих слів жіночого роду закінчуються на приголосний – як укр. ніч, річ:

> noc, rzecz, twarz, sól, kość | ніч, річ, обличчя, сіль, кістка

!! **mężczyzna, kierowca, kolega** закінчуються на -a, але це чоловічий рід: **ten mężczyzna**.
`
}, {
  id: 'l-pl-poss', stage: 's2', before: 'g2-poss', practice: ['g2-poss'],
  t: 'Mój, twój, jego…', d: 'Присвійні займенники майже такі, як в українській.',
  body: `
| | чол. | жін. | сер. |
| мій | mój | moja | moje |
| твій | twój | twoja | twoje |
| наш | nasz | nasza | nasze |
| ваш | wasz | wasza | wasze |

## jego, jej, ich не змінюються
Вони не залежать від роду й числа, як українські «його» і «її». Українське «їхній» змінюється, а польське **ich** – ні:

> jego dom, jego siostra | його дім, його сестра
> ich mieszkanie, ich dzieci | їхня квартира, їхні діти

## swój – свій
Як і українське «свій», **swój** вказує на того, хто виконує дію:

> Lubię swoją pracę. | Я люблю свою роботу.

## Ввічливо: pana, pani
До незнайомих не кажемо «wasz». «Ваш» – це **pana** (до чоловіка) або **pani** (до жінки):

> Czy to jest pana płaszcz? | Це ваше пальто?
`
}, {
  id: 'l-pl-this', stage: 's2', before: 'g2-this', practice: ['g2-this'],
  t: 'Ten, ta, to – цей, ця, це', d: 'І перше знайомство з польською особливістю: ci і te.',
  body: `
| | однина | множина |
| чоловічий | ten dom | te domy |
| жіночий | ta książka | te książki |
| середній | to okno | te okna |
| чоловіки-особи | ten pan | ci panowie |

## ci – лише для чоловіків
У множині польська розрізняє, чи йдеться про **чоловіків** (або змішану групу людей) – тоді **ci**, чи про все інше – тоді **te**.

> Ci chłopcy grają w piłkę. | Ці хлопці грають у м'яч.
> Te dziewczyny są z Ukrainy. | Ці дівчата з України.
> Te psy są głośne. | Ці собаки гучні.

## to jest – «це є»
**To** також означає просто «це»: **To jest mój brat.** Тут **to** не змінюється.

! Цю різницю «чоловіки ↔ усі інші» ти ще зустрінеш у прикметниках (**dobrzy / dobre**) і в минулому часі (**byli / były**).
`
}, {
  id: 'l-pl-adj', stage: 's2', before: 'g2-adj', practice: ['g2-adj', 'ga-f1'],
  t: 'Прикметники: -y, -a, -e', d: 'Duży dom, duża szkoła, duże miasto.',
  body: `
| | однина | множина |
| чоловічий | nowy dom | nowe domy |
| жіночий | nowa szkoła | nowe szkoły |
| середній | nowe okno | nowe okna |
| чоловіки-особи | nowy kolega | nowi koledzy |

## Після k і g – -i, -ie
> wysoki, wysoka, wysokie | високий, висока, високе
> drogi, droga, drogie | дорогий, дорога, дороге

## Чоловіки в множині
Для чоловіків-осіб приголосний перед -i часто змінюється:

| однина | чоловіки |
| dobry | dobrzy |
| wysoki | wysocy |
| młody | młodzi |
| duży | duzi |

> To są dobrzy lekarze. | Це хороші лікарі.
> To są dobre książki. | Це хороші книжки.

! Прикметник зазвичай стоїть перед іменником, як в українській: **polska kuchnia**.
`
}, {
  id: 'l-pl-pres', stage: 's2', before: 'g2-pres1', practice: ['g2-pres1', 'g2-pres2'],
  t: 'Теперішній час: три типи', d: 'Czytam, piszę, robię – запам’ятай форми ja і ty, решта підкаже сама.',
  body: `
| | czytać | pisać | robić |
| ja | czytam | piszę | robię |
| ty | czytasz | piszesz | robisz |
| on, ona | czyta | pisze | robi |
| my | czytamy | piszemy | robimy |
| wy | czytacie | piszecie | robicie |
| oni | czytają | piszą | robią |

## Секрет: форма ty
Від форми **ty** легко утворити решту: прибери **-sz** – маєш форму **on**, додай **-my** чи **-cie** – маєш **my** і **wy**.

> czytasz → czyta → czytamy → czytacie | читаєш → читає → читаємо → читаєте

## -ować → -uję
Дієслова на **-ować** змінюються так: **pracować → pracuję, pracujesz** (як укр. працювати → працюю).

> Gdzie pracujesz? | Де ти працюєш?
> Pracuję w sklepie. | Я працюю в магазині.

! Особливі: **być** (jestem), **mieć** (mam), **iść** (idę), **jeść** (jem), **wiedzieć** (wiem), **chcieć** (chcę), **móc** (mogę).
`
}, {
  id: 'l-pl-q', stage: 's2', before: 'g2-qwords', practice: ['g2-qwords'],
  t: 'Питання: czy, gdzie, skąd, dokąd', d: 'Czy на початку – це як українське «чи».',
  body: `
## Питання «так чи ні»
Додаємо **czy** на початку – або просто підвищуємо голос у кінці:

> Czy mówisz po polsku? | Ти говориш польською?
> Masz czas? | У тебе є час?

## Питальні слова
| польською | українською |
| kto? co? | хто? що? |
| gdzie? | де? |
| skąd? | звідки? |
| dokąd? | куди? |
| kiedy? | коли? |
| ile? | скільки? |
| jak? | як? |
| dlaczego? | чому? |
| jaki? jaka? jakie? | який? яка? яке? |

> Skąd jesteś? | Звідки ти?
> Dokąd idziesz? | Куди ти йдеш?

!! **kiedy** = коли, а не «куди»! «Куди» – це **dokąd**.
`
}, {
  id: 'l-pl-mam', stage: 's2', before: 'g2-mam', practice: ['g2-mam'],
  t: 'Mam – у мене є', d: 'Mieć = мати. І чому «нема часу» – це nie mam czasu.',
  body: `
## «У мене є» = mam
Польська не каже «у мене є». Використовуємо дієслово **mieć** – мати:

> Mam brata. | У мене є брат.
> Masz samochód? | У тебе є машина?

## Заперечення – родовий відмінок
Після **nie mam** і **nie ma** іменник стоїть у родовому відмінку, як і в українській:

> Nie mam czasu. | У мене немає часу.
> Nie ma problemu. | Немає проблем.

## Вік і ім'я
> Mam dwadzieścia lat. | Мені двадцять років.
> Mam na imię Olena. | Мене звати Олена.

!! «Мені 20 років» – не «mi jest», а **mam** dwadzieścia lat.
`
}, {
  id: 'l-pl-pan', stage: 's2', before: 'g2-pan', practice: ['g2-pan'],
  t: 'Pan, pani – ввічливість по-польськи', d: 'Найважливіша різниця з українською: до незнайомих – не «ви», а «пан» і «пані».',
  body: `
## «Ви» – це не ввічливо
В українській до незнайомих звертаємося на «Ви». Польською так говорять лише до кількох людей. Ввічливо – **pan** (до чоловіка) або **pani** (до жінки), а дієслово – у 3-й особі, як про «нього» чи «неї».

> Czy pan wie, gdzie jest dworzec? | Ви не знаєте, де вокзал? (до чоловіка)
> Czy pani mówi po ukraińsku? | Ви говорите українською? (до жінки)
> Czy państwo mają rezerwację? | У вас є бронювання? (до групи)

## Pan, pani у відмінках
| | чоловік | жінка | група |
| хто? | pan | pani | państwo |
| кого? | pana | panią | państwa |
| кому? | panu | pani | państwu |

> Dziękuję panu. | Дякую вам. (чоловікові)

## Звертання
> Panie Piotrze! Pani Anno! | Пане Петре! Пані Анно!

!! Фраза «Wy jesteście z Ukrainy?» до однієї незнайомої людини звучить грубо. Кажи: **Pan jest z Ukrainy? / Pani jest z Ukrainy?**
`
}, {
  id: 'l-pl-num2', stage: 's2', before: 'gnum-3', practice: ['gnum-3', 'gnum-4'],
  t: 'Числа до 100', d: 'Dwadzieścia, trzydzieści, czterdzieści, pięćdziesiąt…',
  body: `
| 20 dwadzieścia | 60 sześćdziesiąt |
| 30 trzydzieści | 70 siedemdziesiąt |
| 40 czterdzieści | 80 osiemdziesiąt |
| 50 pięćdziesiąt | 90 dziewięćdziesiąt |

## Складені числа – як в українській
> dwadzieścia jeden | двадцять один
> czterdzieści pięć | сорок п'ять
> dziewięćdziesiąt dziewięć | дев'яносто дев'ять

!! «Сорок» польською **czterdzieści** (дослівно «чотири десятки»), а «дев'яносто» – **dziewięćdziesiąt**.
`
});
