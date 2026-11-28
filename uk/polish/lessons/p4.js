/* Уроки: етап 4 (A2) – минулий час, oni/one, майбутній час, вид, порівняння, модальні дієслова, дати. */
LESSON({
  id: 'l-pl-past', stage: 's4', before: 'g4-past1', practice: ['g4-past1'],
  t: 'Минулий час: był, była, było', d: 'Суфікс -ł- – як українське -в-, -ла, -ло.',
  body: `
| | польською | українською |
| він | był, czytał | був, читав |
| вона | była, czytała | була, читала |
| воно | było, czytało | було, читало |
| вони (є чоловік) | byli, czytali | були, читали |
| вони (без чоловіків) | były, czytały | були, читали |

## Як утворити
Від інфінітива відкидаємо **-ć** і додаємо **-ł, -ła, -ło**:

> czytać → czytał | читати → читав
> robić → robił | робити → робив

## -eć → -ał, але -eli
У дієсловах на **-eć** у минулому з'являється **a**, а для чоловіків – знову **e**:

> mieć: miał, miała, mieli | мати: мав, мала, мали
> chcieć: chciał, chcieli | хотіти: хотів, хотіли

## Неправильні
> iść: szedł, szła, szli | іти: ішов, ішла, ішли
> jeść: jadł, jadła, jedli | їсти: їв, їла, їли
> móc: mógł, mogła, mogli | могти: міг, могла, могли
`
}, {
  id: 'l-pl-past2', stage: 's4', before: 'g4-past2', practice: ['g4-past2', 'gv-pj1'],
  t: 'Я був = byłem', d: 'Головна особливість: «я», «ти», «ми» ховаються в закінченні.',
  body: `
Українською кажемо «я був», «ти була». Польською займенник не потрібен – особу показує закінчення:

| | чоловік | жінка |
| ja | byłem | byłam |
| ty | byłeś | byłaś |
| on / ona | był | była |
| my | byliśmy | byłyśmy |
| wy | byliście | byłyście |
| oni / one | byli | były |

> Wczoraj byłem w kinie. | Учора я був у кіні.
> Gdzie byłaś? | Де ти була?
> Byliśmy na koncercie. | Ми були на концерті.

## Наголос
У формах **byliśmy, byliście** наголос стоїть на третьому складі з кінця: БИ-лі-шми.

## Рід важливий
Жінка завжди каже **byłam, zrobiłam, mogłam**. Чоловік – **byłem, zrobiłem, mogłem**.

!! «Ja był» – помилка. Правильно: **byłem** (або **ja byłem**, якщо хочеш наголосити «саме я»).
`
}, {
  id: 'l-pl-onione', stage: 's4', before: 'g4-onione', practice: ['g4-onione'],
  t: 'Oni чи one?', d: 'Польська множина ділить світ на «чоловіків» і «все інше».',
  body: `
## Два «вони»
- **oni** – чоловіки або змішана група людей (хоча б один чоловік);
- **one** – жінки, діти, тварини, речі.

> Anna i Piotr byli w kinie. | Анна й Петро були в кіні.
> Anna i Kasia były w kinie. | Анна й Кася були в кіні.
> Dzieci bawiły się w ogrodzie. | Діти гралися в саду.

## Що змінюється
| | чоловіки-особи | усі інші |
| займенник | oni, ci | one, te |
| минулий час | byli, robili | były, robiły |
| прикметник | dobrzy, mili | dobre, miłe |
| «мої» | moi | moje |
| числівник 2 | dwaj / dwóch | dwa / dwie |

> To są moi bracia. | Це мої брати.
> To są moje siostry. | Це мої сестри.

! Діти (**dzieci**) і собаки (**psy**) – завжди **one**, навіть якщо це хлопчики чи пси.
`
}, {
  id: 'l-pl-future', stage: 's4', before: 'g4-future', practice: ['g4-future'],
  t: 'Майбутній час', d: 'Буду робити / зроблю – дві форми, як в українській.',
  body: `
## Недоконаний вид: będę + …
| | być |
| ja | będę |
| ty | będziesz |
| on, ona | będzie |
| my | będziemy |
| wy | będziecie |
| oni | będą |

Після **będę** можна поставити інфінітив або форму минулого часу – обидва варіанти правильні:

> Jutro będę pracować. | Завтра я працюватиму.
> Jutro będę pracował / pracowała. | Завтра я працюватиму.

## Доконаний вид: форма «теперішнього» = майбутнє
Як в українській «зроблю», «напишу»:

> Zrobię to jutro. | Я зроблю це завтра.
> Zadzwonię wieczorem. | Я подзвоню ввечері.

## Плани – теперішнім часом
Як і в українській, про заплановане часто кажуть теперішнім: **Jutro jadę do Krakowa.**
`
}, {
  id: 'l-pl-aspect', stage: 's4', before: 'g4-aspect', practice: ['g4-aspect', 'gasp-1'],
  t: 'Вид дієслова', d: 'Robić – zrobić, pisać – napisać. Система та сама, що в українській!',
  body: `
У польській, як і в українській, майже кожне дієслово має пару:

| недоконаний (процес) | доконаний (результат) |
| robić | zrobić |
| pisać | napisać |
| czytać | przeczytać |
| kupować | kupić |
| brać | wziąć |
| mówić | powiedzieć |

> Wczoraj czytałem książkę. | Учора я читав книжку.
> Wczoraj przeczytałem książkę. | Учора я прочитав книжку.

## Повторення – недоконаний
> Codziennie piszę maile. | Щодня я пишу листи.

## Одна завершена дія – доконаний
> Zaraz napiszę maila. | Зараз я напишу листа.

! Доконаний вид часто утворюється префіксом, але не завжди тим самим, що в українській: **czytać → przeczytać** (читати → прочитати).
`
}, {
  id: 'l-pl-compare', stage: 's4', before: 'g4-compare', practice: ['g4-compare', 'gcmp-1'],
  t: 'Порівняння: większy, najlepszy', d: '-szy, -ejszy, naj- і niż.',
  body: `
| звичайний | вищий | найвищий |
| nowy | nowszy | najnowszy |
| ładny | ładniejszy | najładniejszy |
| tani | tańszy | najtańszy |
| duży | większy | największy |
| mały | mniejszy | najmniejszy |
| dobry | lepszy | najlepszy |
| zły | gorszy | najgorszy |

## niż або od
> Kraków jest mniejszy niż Warszawa. | Краків менший за Варшаву.
> Brat jest starszy ode mnie. | Брат старший за мене.

## Довгі слова – bardziej
> bardziej interesujący | цікавіший
> najbardziej zmęczony | найбільш утомлений

## Прислівники
> dobrze → lepiej → najlepiej | добре → краще → найкраще
`
}, {
  id: 'l-pl-modal', stage: 's4', before: 'g4-modal', practice: ['g4-modal'],
  t: 'Muszę, mogę, trzeba, można', d: 'Як сказати «треба», «можна», «мушу» і «варто».',
  body: `
| польською | українською |
| muszę | мушу, мені треба |
| mogę | можу |
| chcę | хочу |
| umiem | умію |
| powinienem / powinnam | мені слід |
| trzeba | треба |
| można | можна |
| nie wolno | не можна (заборонено) |

> Muszę iść do lekarza. | Мені треба йти до лікаря.
> Czy mogę wejść? | Можна ввійти?
> Tu nie wolno palić. | Тут не можна курити.

## trzeba, można – без особи
Як українські «треба», «можна»:

> Trzeba kupić bilet. | Треба купити квиток.

## umieć чи móc?
**Umieć** – мати навичку, **móc** – мати можливість:

> Umiem pływać, ale dziś nie mogę. | Я вмію плавати, але сьогодні не можу.
`
}, {
  id: 'l-pl-date', stage: 's4', before: 'gdate-1', practice: ['gdate-1'],
  t: 'Дати', d: 'Trzeciego maja – як «третього травня».',
  body: `
Дата польською – як українською: порядковий числівник і назва місяця в **родовому** відмінку.

> trzeciego maja | третього травня
> pierwszego stycznia | першого січня
> dwudziestego czwartego sierpnia | двадцять четвертого серпня

## Місяці
Більшість назв схожі на українські: **listopad, grudzień, lipiec**. Але **marzec** – березень, **październik** – жовтень, **wrzesień** – вересень.

## Питання
> Którego dzisiaj jest? | Котре сьогодні число?
> Kiedy masz urodziny? | Коли в тебе день народження?

!! **czerwiec** – це червень, а не «червоний»; **lipiec** – липень, **sierpień** – серпень.
`
});
