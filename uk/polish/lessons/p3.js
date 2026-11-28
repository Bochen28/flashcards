/* Уроки: етап 3 (A1–A2) – відмінки, напрямок, годинник, гроші. */
LESSON({
  id: 'l-pl-cases', stage: 's3', before: 'g3-acc', practice: ['g3-acc'],
  t: 'Сім відмінків – як в українській', d: 'Добра новина: система та сама. Нове – лише закінчення.',
  body: `
| польська назва | питання | українською |
| mianownik | kto? co? | називний |
| dopełniacz | kogo? czego? | родовий |
| celownik | komu? czemu? | давальний |
| biernik | kogo? co? | знахідний |
| narzędnik | kim? czym? | орудний |
| miejscownik | o kim? o czym? | місцевий |
| wołacz | o! | кличний |

## Що схоже
Відмінки вживаються майже так само, як в українській: **bez cukru** – без цукру, **z mamą** – з мамою, **o tobie** – про тебе.

## Що інакше
- після заперечення знахідний завжди стає родовим: **mam czas → nie mam czasu**;
- професія після **być** – в орудному: **jestem lekarzem**;
- деякі дієслова керують іншим відмінком: **szukać pracy** (родовий), **dzwonić do mamy**.

! Не вчи таблиці напам'ять. Вчи короткі фрази: **do domu, w domu, z domu** – і закінчення запам'ятаються самі.
`
}, {
  id: 'l-pl-acc', stage: 's3', before: 'g3-acc', practice: ['g3-acc'],
  t: 'Знахідний: kogo? co?', d: 'Lubię kawę, widzę psa, kupuję chleb.',
  body: `
| рід | називний | знахідний |
| жіночий | kawa | kawę |
| чоловічий, істота | pies, brat | psa, brata |
| чоловічий, неістота | chleb, dom | chleb, dom |
| середній | okno | okno |

## Жіночий рід: -a → -ę
Там, де українська має -у (каву, маму), польська має **-ę**:

> Piję kawę. | Я п'ю каву.
> Odwiedzam babcię. | Я відвідую бабусю.

## Прикметник жіночого роду: -ą
> Mam nową pracę. | У мене нова робота.

## Займенники
> Kocham cię. | Я тебе кохаю.
> Widzę go. | Я бачу його.
> Znasz ją? | Ти її знаєш?
`
}, {
  id: 'l-pl-gen', stage: 's3', before: 'g3-gen', practice: ['g3-gen'],
  t: 'Родовий: kogo? czego?', d: 'Найчастіший відмінок: після заперечення, кількості і багатьох прийменників.',
  body: `
| рід | називний | родовий |
| чоловічий | dom, brat | domu, brata |
| жіночий | kawa, woda | kawy, wody |
| середній | mleko | mleka |

## Коли родовий
- після **nie** замість знахідного: **Nie lubię mleka.**
- після кількості: **dużo, mało, trochę, ile, kilogram, butelka**;
- після прийменників **do, od, z, bez, dla, u, obok**;
- «чий?»: **samochód brata** – машина брата.

> Poproszę butelkę wody. | Пляшку води, будь ласка.
> Kawa bez cukru. | Кава без цукру.
> Idę do sklepu. | Я йду в магазин.

## -a чи -u?
Чоловічий рід має **-a** (люди, тварини, багато предметів) або **-u** (абстрактні та багато інших). Найпростіше – запам'ятовувати разом зі словом: **do domu, bez cukru, nie mam czasu**.

!! **szukać** і **potrzebować** вимагають родового: **Szukam pracy. Potrzebuję pomocy.**
`
}, {
  id: 'l-pl-loc', stage: 's3', before: 'g3-loc', practice: ['g3-loc'],
  t: 'Місцевий: де? про що?', d: 'W Polsce, na stole, o tobie – і чергування звуків.',
  body: `
Місцевий завжди стоїть після прийменника: **w, na, o, po, przy**.

## Звуки змінюються
Як і в українській (рука → на руці), перед закінченням **-e** приголосний пом'якшується:

| називний | місцевий |
| Polska | w Polsce |
| Warszawa | w Warszawie |
| stół | na stole |
| las | w lesie |
| miasto | w mieście |
| ręka | w ręce |

> Mieszkam w Polsce. | Я живу в Польщі.
> Książka leży na stole. | Книжка лежить на столі.

## -u після k, g, ch і в багатьох словах
> w domu, w parku, na rynku, w Gdańsku | вдома, у парку, на ринку, у Гданську

## o + місцевий = про
> Myślę o tobie. | Я думаю про тебе.

!! **w kuchni** – польською «в кухні», хоча українською «на кухні». А **na uniwersytecie, na poczcie, na dworcu** – з «na».
`
}, {
  id: 'l-pl-inst', stage: 's3', before: 'g3-inst', practice: ['g3-inst'],
  t: 'Орудний: kim? czym?', d: 'Jestem lekarzem. Jadę autobusem. Kawa z mlekiem.',
  body: `
| рід | однина | множина |
| чоловічий | -em: lekarzem | -ami: lekarzami |
| жіночий | -ą: mamą | -ami: kobietami |
| середній | -em: mlekiem | -ami: oknami |

## Хто ти? – орудний після być
Українською кажемо «Я лікар». Польською після **być** професія і національність стоять в орудному:

> Jestem lekarzem. | Я лікар.
> Ona jest Ukrainką. | Вона українка.

!! Але після **to jest** – називний: **To jest lekarz.** (Це лікар.)

## Транспорт і знаряддя
> Jadę autobusem. | Я їду автобусом.
> Płacę kartą. | Я плачу карткою.

## z + орудний = з кимось, з чимось
> Mieszkam z mamą. | Я живу з мамою.
> Kawa z mlekiem. | Кава з молоком.

## Де? – przed, za, nad, pod, między
> Kot śpi pod stołem. | Кіт спить під столом.
`
}, {
  id: 'l-pl-dat', stage: 's3', before: 'g3-dat', practice: ['g3-dat'],
  t: 'Давальний: komu? czemu?', d: 'Daję mamie kwiaty. Podoba mi się. Jest mi zimno.',
  body: `
| рід | приклад | давальний |
| чоловічий | syn, lekarz | synowi, lekarzowi |
| чоловічий (кілька слів) | brat, ojciec, pan | bratu, ojcu, panu |
| жіночий | mama, Maria | mamie, Marii |
| множина | dzieci, ludzie | dzieciom, ludziom |

## Mi, ci, mu, jej
Короткі займенники **mi, ci, mu** вживаються найчастіше:

> Podoba mi się. | Мені подобається.
> Dziękuję ci. | Дякую тобі.
> Daj mu spokój. | Дай йому спокій.

## Стан: jest mi…
> Jest mi zimno. | Мені холодно.
> Jest mi przykro. | Мені шкода.

## Хто кому?
Українське «я дзвоню мамі» польською – **dzwonię do mamy** (do + родовий). А **pomagać, dziękować, ufać, wierzyć** – з давальним, як в українській.
`
}, {
  id: 'l-pl-dir', stage: 's3', before: 'g3-dir', practice: ['g3-dir'],
  t: 'Куди? Де? Звідки?', d: 'Do kina – w kinie – z kina. Na pocztę – na poczcie – z poczty.',
  body: `
| куди? | де? | звідки? |
| do kina | w kinie | z kina |
| na pocztę | na poczcie | z poczty |
| do lekarza | u lekarza | od lekarza |
| nad morze | nad morzem | znad morza |
| w góry | w górach | z gór |

## do чи na?
Більшість місць – з **do** (do sklepu, do pracy, do Polski). Деякі – з **na**: **na pocztę, na dworzec, na uniwersytet, na koncert, na spacer, na wakacje**.

## До людей – do, у людей – u
> Idę do lekarza. | Я йду до лікаря.
> Jestem u babci. | Я в бабусі.
> Wracam od mamy. | Я повертаюся від мами.

!! «Іду на роботу» – **idę do pracy**, а «на роботі» – **w pracy**.
`
}, {
  id: 'l-pl-voc', stage: 's3', before: 'g3-voc', practice: ['g3-voc'],
  t: 'Кличний відмінок', d: 'Mamo! Panie doktorze! Kasiu! – майже як «мамо», «пане лікарю».',
  body: `
Польська, як і українська, має кличний відмінок:

| називний | кличний |
| mama | mamo |
| Anna | Anno |
| Kasia | Kasiu |
| Piotr | Piotrze |
| Tomek | Tomku |
| pan doktor | panie doktorze |

> Mamo, gdzie jesteś? | Мамо, де ти?
> Dzień dobry, panie doktorze! | Добрий день, пане лікарю!

## У розмові часто без нього
Друзі нерідко кличуть одне одного в називному: **Kasia, chodź!** Але у ввічливому звертанні кличний обов'язковий: **pani Ewo, panie Janie**.

## У листах
> Szanowny Panie! Szanowna Pani! | Шановний пане! Шановна пані!
`
}, {
  id: 'l-pl-time', stage: 's3', before: 'gtime-1', practice: ['gtime-1', 'gtime-2', 'gtime-7'],
  t: 'Котра година?', d: 'Która jest godzina? Jest trzecia. Wpół do czwartej.',
  body: `
Години – це порядкові числівники жіночого роду, як в українській «третя».

> Która jest godzina? | Котра година?
> Jest trzecia. | Третя година.

| час | розмовно |
| 3:00 | trzecia |
| 3:15 | kwadrans po trzeciej |
| 3:30 | wpół do czwartej |
| 3:45 | za kwadrans czwarta |
| 3:10 | dziesięć po trzeciej |
| 3:50 | za dziesięć czwarta |

## wpół do = пів на
**Wpół do czwartej** – це 3:30, як українське «пів на четверту».

## О котрій? – o + місцевий
> O której zaczyna się film? | О котрій починається фільм?
> O ósmej. | О восьмій.

! На вокзалі, у розкладі й по радіо кажуть офіційно: **siedemnasta trzydzieści** = 17:30.
`
}, {
  id: 'l-pl-money', stage: 's3', before: 'gcnt-1', practice: ['gcnt-1', 'gcnt-2'],
  t: 'Злоті й вік: число + іменник', d: 'Jeden złoty, dwa złote, pięć złotych – і чому 21 = złotych.',
  body: `
| число | злоті | роки |
| 1 | jeden złoty | rok |
| 2, 3, 4 | złote | lata |
| 5–21 | złotych | lat |
| 22, 23, 24 | złote | lata |
| 25–31 | złotych | lat |

## Важить останнє слово
Як і в українській, дивимося на останню цифру: 2–4 → **złote, lata**, решта → **złotych, lat**. Числа 12–14 – завжди **złotych, lat**.

## Головна різниця: 21, 31, 41…
Українською – «двадцять **одна** гривня», «двадцять **один** рік». Польською 21 поводиться як 5: **dwadzieścia jeden złotych, dwadzieścia jeden lat**.

> To kosztuje dwadzieścia jeden złotych. | Це коштує двадцять один злотий.
> Mam trzydzieści jeden lat. | Мені тридцять один рік.

## 1 złoty = 100 groszy
> pięćdziesiąt groszy | п'ятдесят грошів
`
});
