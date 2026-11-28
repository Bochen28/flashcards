/*
 * Картки – польська для україномовних. Каркас етапів + абетка.
 * Формат той самий, що в інших курсах (поле «en» = польське слово, «pl» = переклад українською):
 *   k:"v"  слова:       "польською|українською|емодзі"      (польською: варіанти через /, напр. "patrzeć/oglądać")
 *   k:"f"  доповни:     "речення з {відповіддю}|переклад|хибна1,хибна2|підказка"
 *   k:"o"  речення:     "польське речення|переклад"
 *   k:"m"  значення:    "слово|правильне значення|хибне1,хибне2|підказка"
 * Решта рівнів – у папці data/, вони додаються через ADD(idЕтапу, [рівні], idПісляЯкого) ('^' = на початок етапу).
 * Слова й речення (a1-1.js … c1-4.js) – це рівні українського курсу, перевернуті: польська|українська.
 * Граматика (gr-s2.js … gr-s8.js) і хибні друзі написані окремо для україномовних і вставляються між ними.
 */
window.STAGES = [
  {
    id: "s1", name: "Абетка і перші слова", tag: "A1", ex: ["en2pl", "pl2en", "listen"],
    levels: [
      { id: "abc1", t: "Абетка 1: знайомі літери", d: "a, b, d, e, k, l, m, n, o, p, r, s, t. Зверни увагу: dom – дім, kot – кіт.", k: "v", i: `
mama|мама|👩
tata|тато|👨
dom|дім|🏠
kot|кіт|🐱
nos|ніс|👃
most|міст|🌉
las|ліс|🌲
ser|сир|🧀
sok|сік|🧃
park|парк|🌳
lampa|лампа|💡
banan|банан|🍌
pomidor|помідор|🍅
teatr|театр|🎭
student|студент|🧑‍🎓
`},
      { id: "abc2", t: "Абетка 2: y, i, j, w, c, h, ch", d: "y = и, i = і, j = й, w = в, c = ц, h і ch = х.", k: "v", i: `
ryba|риба|🐟
syn|син|👦
dym|дим|💨
kino|кіно|🎬
wino|вино|🍷
woda|вода|💧
noc|ніч|🌙
ulica|вулиця|🛣️
jajko|яйце|🥚
jutro|завтра|📅
moja mama|моя мама|👩
herbata|чай|🍵
hotel|готель|🏨
chleb|хліб|🍞
ucho|вухо|👂
dach|дах|🛖
`},
      { id: "abc3", t: "Абетка 3: sz, cz, rz, ż", d: "sz = ш, cz = ч, szcz = щ. rz і ż – це той самий звук ж, лише різне написання.", k: "v", i: `
szafa|шафа|🗄️
kasza|каша|🥣
mysz|миша|🐭
zeszyt|зошит|📓
czas|час|⏰
czarny|чорний|⬛
czekolada|шоколад|🍫
rzeka|річка|🏞️
rzecz|річ|📦
morze|море|🌊
żaba|жаба|🐸
żona|дружина|👰
jeż|їжак|🦔
plaża|пляж|🏖️
deszcz|дощ|🌧️
szczur|щур|🐀
`},
      { id: "abc4", t: "Абетка 4: ś, ć, ź, ń, dź", d: "Риска над літерою – м'який звук: ś = сь, ć = ць, ź = зь, ń = нь, dź = дзь.", k: "v", i: `
koń|кінь|🐴
dzień|день|☀️
jesień|осінь|🍂
cześć|привіт|👋
gość|гість|🧑
kość|кістка|🦴
miś|ведмедик|🧸
liść|листок|🍃
śnieg|сніг|❄️
środa|середа|📅
źle|погано|👎
ćma|міль (метелик)|🦋
dźwig|підйомний кран|🏗️
Gdańsk|Гданськ|⚓
Poznań|Познань|🏙️
śpiewać|співати|🎤
`},
      { id: "abc5", t: "Абетка 5: si, ci, zi, ni, dzi", d: "Перед голосним i лише пом'якшує: nie = нє, siostra = сьостра, ciocia = цьоця.", k: "v", i: `
nie|ні|❌
niebo|небо|☁️
siostra|сестра|👧
siedem|сім|7️⃣
ciocia|тітка|👩
ciasto|тісто / пиріг|🥧
zima|зима|❄️
ziemia|земля|🌍
zielony|зелений|🟩
dziecko|дитина|🧒
dziadek|дідусь|👴
babcia|бабуся|👵
kawiarnia|кав'ярня|☕
niedziela|неділя|📅
dziewczyna|дівчина|👧
pies|собака|🐶
`},
      { id: "abc6", t: "Абетка 6: ą і ę – носові голосні", d: "ą ≈ он/ом, ę ≈ ен/ем. У кінці слова ę звучить як е: proszę = проше.", k: "v", i: `
ząb|зуб|🦷
mąż|чоловік (у шлюбі)|🤵
wąż|змія|🐍
ręka|рука|✋
pięć|п'ять|5️⃣
gęś|гуска|🪿
dziękuję|дякую|🙏
proszę|будь ласка|😊
książka|книжка|📕
miesiąc|місяць|📅
piątek|п'ятниця|🗓️
mięso|м'ясо|🥩
idę|я йду|🚶
oni są|вони є|👥
język|мова / язик|👅
pieniądze|гроші|💰
`},
      { id: "abc7", t: "Абетка 7: ł, ó, u", d: "ł = в (як в українському «вовк»), ó і u звучать однаково – як у.", k: "v", i: `
łóżko|ліжко|🛏️
stół|стіл|🪑
mały|малий|🤏
głowa|голова|🧠
jabłko|яблуко|🍎
szkoła|школа|🏫
łyżka|ложка|🥄
masło|масло|🧈
słońce|сонце|☀️
góra|гора|⛰️
ołówek|олівець|✏️
mówić|говорити|🗣️
król|король|👑
ogród|сад|🌻
ból|біль|🤕
pół|половина|🌓
`},
      { id: "abc8", t: "Читаємо перші слова", d: "Слова, які знадобляться в Польщі з першого дня.", k: "v", i: `
Polska|Польща|🇵🇱
Ukraina|Україна|🇺🇦
Warszawa|Варшава|🏙️
Kraków|Краків|🏰
dworzec|вокзал|🚉
przystanek|зупинка|🚏
sklep|магазин|🛒
apteka|аптека|💊
lekarz|лікар|🧑‍⚕️
praca|робота|💼
bilet|квиток|🎫
toaleta|туалет|🚻
wejście|вхід|➡️
wyjście|вихід|🚪
otwarte|відчинено|🔓
zamknięte|зачинено|🔒
`}
    ]
  },
  { id: "s2", name: "Основи", tag: "A1", ex: ["en2pl", "pl2en", "listen", "type"], levels: [] },
  { id: "s3", name: "Повсякдення", tag: "A1–A2", ex: ["pl2en", "type", "listen", "en2pl"], levels: [] },
  { id: "s4", name: "Минуле і майбутнє", tag: "A2", ex: ["type", "pl2en", "type", "listen", "en2pl"], levels: [] },
  { id: "s5", name: "Середній рівень", tag: "B1", ex: ["type", "pl2en", "type", "listen", "en2pl"], levels: [] },
  { id: "s6", name: "Впевнено", tag: "B1–B2", ex: ["type", "pl2en", "type", "listen", "en2pl"], levels: [] },
  { id: "s7", name: "Просунутий рівень", tag: "B2", ex: ["type", "pl2en", "type", "listen", "en2pl"], levels: [] },
  { id: "s8", name: "Експерт", tag: "C1", ex: ["type", "pl2en", "en2pl", "listen"], levels: [] }
];

window.ADD = function (stageId, levels, afterId) {
  var st = window.STAGES.filter(function (s) { return s.id === stageId; })[0];
  if (!st) { console.error('ADD: невідомий етап ' + stageId); return; }
  var at = st.levels.length;
  if (afterId === '^') at = 0; // на самий початок етапу
  else if (afterId) {
    for (var j = 0; j < st.levels.length; j++) { if (st.levels[j].id === afterId) { at = j + 1; break; } }
  }
  st.levels.splice.apply(st.levels, [at, 0].concat(levels));
};

// Уроки (пояснення правил) – файли lessons/*.js викликають LESSON({ id, stage, before, practice, t, d, body }).
window.LESSONS = window.LESSONS || [];
window.LESSON = function () { for (var i = 0; i < arguments.length; i++) window.LESSONS.push(arguments[i]); };
