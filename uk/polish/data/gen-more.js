/*
 * Згенеровані вправи: числа, порядкові числівники й дати, годинник, ціни та вік, рахування предметів,
 * рід і множина іменників, форми та вищий ступінь прикметників. Завантажується після gen-verbs.js (потрібен SPREAD).
 * Іменник: "слово|переклад|рід (m/f/n, ! = рід інший, ніж в українській)|множина"
 * Прикметник: "чол. рід|переклад|множина для чоловіків-осіб|вищий ступінь (- = без)"
 */
(function () {
  var NOUNS = `
stół|стіл|m|stoły
krzesło|стілець|n!|krzesła
okno|вікно|n|okna
dom|дім|m|domy
mieszkanie|квартира|n!|mieszkania
pokój|кімната|m!|pokoje
kuchnia|кухня|f|kuchnie
łazienka|ванна кімната|f|łazienki
ogród|сад|m|ogrody
ulica|вулиця|f|ulice
miasto|місто|n|miasta
wieś|село|f!|wsie
sklep|магазин|m|sklepy
szkoła|школа|f|szkoły
książka|книжка|f|książki
zeszyt|зошит|m|zeszyty
długopis|ручка|m!|długopisy
telefon|телефон|m|telefony
komputer|комп'ютер|m|komputery
samochód|автомобіль|m|samochody
rower|велосипед|m|rowery
autobus|автобус|m|autobusy
pociąg|потяг|m|pociągi
bilet|квиток|m|bilety
lekarz|лікар|m|lekarze
student|студент|m|studenci
nauczyciel|учитель|m|nauczyciele
Polak|поляк|m|Polacy
Ukrainiec|українець|m|Ukraińcy
mężczyzna|чоловік|m|mężczyźni
kobieta|жінка|f|kobiety
dziecko|дитина|n!|dzieci
człowiek|людина|m!|ludzie
brat|брат|m|bracia
siostra|сестра|f|siostry
syn|син|m|synowie
córka|донька|f|córki
przyjaciel|друг|m|przyjaciele
kolega|колега, приятель|m|koledzy
koleżanka|подруга, колега|f|koleżanki
kot|кіт|m|koty
pies|собака|m!|psy
koń|кінь|m|konie
krowa|корова|f|krowy
ptak|птах|m|ptaki
ryba|риба|f|ryby
kwiat|квітка|m!|kwiaty
drzewo|дерево|n|drzewa
liść|листок|m|liście
morze|море|n|morza
rzeka|річка|f|rzeki
jezioro|озеро|n|jeziora
góra|гора|f|góry
słońce|сонце|n|słońca
gwiazda|зірка|f|gwiazdy
noc|ніч|f|noce
dzień|день|m|dni
tydzień|тиждень|m|tygodnie
miesiąc|місяць|m|miesiące
rok|рік|m|lata
godzina|година|f|godziny
minuta|хвилина|f|minuty
herbata|чай|f!|herbaty
kawa|кава|f|kawy
chleb|хліб|m|chleby
ser|сир|m|sery
jabłko|яблуко|n|jabłka
gruszka|груша|f|gruszki
ziemniak|картоплина|m!|ziemniaki
pomidor|помідор|m|pomidory
jajko|яйце|n|jajka
cukierek|цукерка|m!|cukierki
zupa|суп|f!|zupy
obiad|обід|m|obiady
kolacja|вечеря|f|kolacje
talerz|тарілка|m!|talerze
łyżka|ложка|f|łyżki
widelec|виделка|m!|widelce
nóż|ніж|m|noże
kubek|горнятко|m!|kubki
szklanka|склянка|f|szklanki
butelka|пляшка|f|butelki
ręka|рука|f|ręce
noga|нога|f|nogi
oko|око|n|oczy
ucho|вухо|n|uszy
głowa|голова|f|głowy
ząb|зуб|m|zęby
twarz|обличчя|f!|twarze
serce|серце|n|serca
kość|кістка|f|kości
rzecz|річ|f|rzeczy
myśl|думка|f|myśli
mysz|миша|f|myszy
muzeum|музей|n!|muzea
centrum|центр|n!|centra
teatr|театр|m|teatry
film|фільм|m|filmy
piosenka|пісня|f|piosenki
zdjęcie|фотографія|n!|zdjęcia
list|лист|m|listy
gazeta|газета|f|gazety
pytanie|запитання|n|pytania
odpowiedź|відповідь|f|odpowiedzi
lekcja|урок|f!|lekcje
problem|проблема|m!|problemy
sprawa|справа|f|sprawy
miejsce|місце|n|miejsca
imię|ім'я|n|imiona
kierowca|водій|m|kierowcy
artysta|митець|m|artyści
sąsiad|сусід|m|sąsiedzi
gość|гість|m|goście
klient|клієнт|m|klienci
pracownik|працівник|m|pracownicy
szef|начальник|m|szefowie
dworzec|вокзал|m|dworce
przystanek|зупинка|m!|przystanki
lotnisko|аеропорт|n!|lotniska
szpital|лікарня|m!|szpitale
apteka|аптека|f|apteki
plaża|пляж|f!|plaże
`;
  var ADJ = `
duży|великий|duzi|większy
mały|малий|mali|mniejszy
dobry|добрий, хороший|dobrzy|lepszy
zły|поганий, злий|źli|gorszy
nowy|новий|nowi|nowszy
stary|старий|starzy|starszy
młody|молодий|młodzi|młodszy
wysoki|високий|wysocy|wyższy
niski|низький|niscy|niższy
długi|довгий|dłudzy|dłuższy
krótki|короткий|krótcy|krótszy
ładny|гарний|ładni|ładniejszy
piękny|прекрасний|piękni|piękniejszy
brzydki|негарний|brzydcy|brzydszy
miły|милий, приємний|mili|milszy
tani|дешевий|tani|tańszy
drogi|дорогий|drodzy|droższy
szybki|швидкий|szybcy|szybszy
ciepły|теплий|ciepli|cieplejszy
zimny|холодний|zimni|zimniejszy
gorący|гарячий|gorący|gorętszy
łatwy|легкий, простий|łatwi|łatwiejszy
trudny|складний|trudni|trudniejszy
ciekawy|цікавий|ciekawi|ciekawszy
nudny|нудний|nudni|nudniejszy
mądry|розумний|mądrzy|mądrzejszy
głupi|дурний|głupi|głupszy
bogaty|багатий|bogaci|bogatszy
biedny|бідний|biedni|biedniejszy
zdrowy|здоровий|zdrowi|zdrowszy
chory|хворий|chorzy|-
szczęśliwy|щасливий|szczęśliwi|szczęśliwszy
smutny|сумний|smutni|smutniejszy
wesoły|веселий|weseli|weselszy
zmęczony|утомлений|zmęczeni|-
gruby|товстий|grubi|grubszy
chudy|худий|chudzi|chudszy
silny|сильний|silni|silniejszy
słaby|слабкий|słabi|słabszy
ciężki|важкий|ciężcy|cięższy
lekki|легкий (за вагою)|lekcy|lżejszy
czysty|чистий|czyści|czystszy
brudny|брудний|brudni|brudniejszy
pełny|повний|pełni|pełniejszy
pusty|порожній|puści|-
głośny|гучний|głośni|głośniejszy
cichy|тихий|cisi|cichszy
jasny|світлий|jaśni|jaśniejszy
ciemny|темний|ciemni|ciemniejszy
bliski|близький|bliscy|bliższy
daleki|далекий|dalecy|dalszy
ważny|важливий|ważni|ważniejszy
polski|польський|polscy|-
ukraiński|український|ukraińscy|-
biały|білий|biali|bielszy
czarny|чорний|czarni|-
spokojny|спокійний|spokojni|spokojniejszy
nerwowy|нервовий|nerwowi|-
grzeczny|чемний|grzeczni|grzeczniejszy
odważny|сміливий|odważni|odważniejszy
leniwy|лінивий|leniwi|-
pracowity|працьовитий|pracowici|pracowitszy
uprzejmy|ввічливий|uprzejmi|uprzejmiejszy
sympatyczny|симпатичний|sympatyczni|sympatyczniejszy
znany|відомий|znani|-
głodny|голодний|głodni|-
pewny|упевнений|pewni|pewniejszy
`;

  var lines = function (s) { return s.split('\n').map(function (l) { return l.trim(); }).filter(Boolean).map(function (l) { return l.split('|'); }); };
  function chunks(a, n) { var out = []; for (var i = 0; i < a.length; i += n) out.push(a.slice(i, i + n)); return out; }
  var range = function (a, b) { var r = []; for (var i = a; i <= b; i++) r.push(i); return r; };
  function form(id, t, d, qp, items, ex) {
    return { id: id, t: t, d: d, k: 'v', qp: qp, flip: true, strict: true, ex: ex || ['pl2en', 'type', 'pl2en'], i: items };
  }
  var groups = {};
  function put(st, lv) { (groups[st] = groups[st] || []).push(lv); }
  var at = function (list, i) { return list[Math.min(i, list.length - 1)]; };

  /* ---------- іменники: рід і множина ---------- */
  var G = { m: 'чоловічий рід', f: 'жіночий рід', n: 'середній рід' };
  var THIS = { m: 'ten', f: 'ta', n: 'to' };
  var nouns = lines(NOUNS);
  chunks(nouns, 20).forEach(function (c, ci) {
    var n = ci + 1;
    put(at(['s2', 's2', 's3', 's3', 's4', 's4'], ci), { id: 'gn-g' + n, t: 'Рід іменника: набір ' + n,
      d: 'Чоловічий, жіночий чи середній? Не завжди так, як в українській!', qp: 'Який рід має це слово?', k: 'm',
      i: c.map(function (p) {
        var g = p[2].charAt(0), diff = p[2].length > 1;
        var wrong = ['m', 'f', 'n'].filter(function (x) { return x !== g; }).map(function (x) { return G[x]; });
        var tip = G[g].charAt(0).toUpperCase() + G[g].slice(1) + ': ' + THIS[g] + ' ' + p[0] + ' (' + p[1] + ').' +
          (diff ? ' Увага: в українській рід інший!' : '');
        return p[0] + '|' + G[g] + '|' + wrong.join(',') + '|' + tip;
      }) });
    put(at(['s3', 's3', 's4', 's4', 's5', 's5'], ci), form('gn-p' + n, 'Множина: набір ' + n,
      'Kot → koty, książka → książki, okno → okna, student → studenci.', 'Множина:',
      c.map(function (p) { return p[3] + '|' + p[0] + ' (' + p[1] + ')'; })));
  });

  /* ---------- прикметники: значення, форми, вищий ступінь ---------- */
  var adjs = lines(ADJ).map(function (p) {
    var m = p[0], f, n;
    if (/[kg]i$/.test(m)) { f = m.slice(0, -1) + 'a'; n = m + 'e'; }
    else if (/i$/.test(m)) { f = m + 'a'; n = m + 'e'; }
    else { f = m.slice(0, -1) + 'a'; n = m.slice(0, -1) + 'e'; }
    return { m: m, uk: p[1], f: f, n: n, mp: p[2], cmp: p[3] !== '-' ? p[3] : '' };
  });
  chunks(adjs, 17).forEach(function (c, ci) {
    var n = ci + 1, st = at(['s2', 's3', 's4', 's5'], ci), it = [];
    c.forEach(function (a) {
      var lab = ' — ' + a.m + ' (' + a.uk.replace(/\s*\([^)]*\)/g, '') + ')';
      it.push(a.f + '|ona (вона) …' + lab);
      it.push(a.n + '|ono (воно) …' + lab);
      it.push(a.mp + '|oni (вони, чоловіки) …' + lab);
    });
    put(st, { id: 'ga-m' + n, t: 'Прикметники: набір ' + n, d: 'Прикметники – значення.', k: 'v',
      i: c.map(function (a) { return a.m + '|' + a.uk; }) });
    put(st, form('ga-f' + n, 'Закінчення прикметників: набір ' + n,
      'Nowy → nowa, nowe, nowi; wysoki → wysoka, wysokie, wysocy.', 'Узгодь прикметник:', it));
  });
  chunks(adjs.filter(function (a) { return a.cmp; }), 19).forEach(function (c, ci) {
    put(at(['s4', 's5', 's6'], ci), form('gcmp-' + (ci + 1), 'Вищий ступінь: набір ' + (ci + 1),
      'Duży → większy, dobry → lepszy, tani → tańszy. Найвищий: naj- (największy).', 'Вищий ступінь:',
      c.map(function (a) { return a.cmp + '|' + a.m + ' → ? (' + a.uk.replace(/\s*\([^)]*\)/g, '') + ')'; })));
  });

  /* ---------- числа ---------- */
  var U = ['zero', 'jeden', 'dwa', 'trzy', 'cztery', 'pięć', 'sześć', 'siedem', 'osiem', 'dziewięć'];
  var TEEN = ['dziesięć', 'jedenaście', 'dwanaście', 'trzynaście', 'czternaście', 'piętnaście', 'szesnaście', 'siedemnaście', 'osiemnaście', 'dziewiętnaście'];
  var TENS = ['', '', 'dwadzieścia', 'trzydzieści', 'czterdzieści', 'pięćdziesiąt', 'sześćdziesiąt', 'siedemdziesiąt', 'osiemdziesiąt', 'dziewięćdziesiąt'];
  var HUN = ['', 'sto', 'dwieście', 'trzysta', 'czterysta', 'pięćset', 'sześćset', 'siedemset', 'osiemset', 'dziewięćset'];
  var few = function (n) { var u = n % 10, t = n % 100; return u >= 2 && u <= 4 && !(t >= 12 && t <= 14); };
  function small(n) { // 1–999
    var out = [], h = Math.floor(n / 100), r = n % 100;
    if (h) out.push(HUN[h]);
    if (r >= 10 && r < 20) out.push(TEEN[r - 10]);
    else { if (r >= 20) out.push(TENS[Math.floor(r / 10)]); if (r % 10) out.push(U[r % 10]); }
    return out.join(' ');
  }
  function pl(n) {
    if (n === 0) return U[0];
    var t = Math.floor(n / 1000), r = n % 1000, out = [];
    if (t === 1) out.push('tysiąc');
    else if (t) out.push(small(t) + ' ' + (few(t) ? 'tysiące' : 'tysięcy'));
    if (r) out.push(small(r));
    return out.join(' ');
  }
  // жіночий рід: 1 → jedna (лише саме 1), 2 → dwie (також 22, 32…)
  function plF(n) { var w = pl(n); if (n === 1) return 'jedna'; if (n % 10 === 2 && n % 100 !== 12) w = w.replace(/dwa$/, 'dwie'); return w; }
  var NUM = { k: 'v', qp: 'Напиши це число польською:', ex: ['en2pl', 'pl2en', 'type', 'listen'], strict: true };
  function numLevel(id, t, d, items) { var o = { id: id, t: t, d: d, i: items }; for (var k in NUM) o[k] = NUM[k]; return o; }
  var numItem = function (n) { return pl(n) + '|' + n; };
  put('s1', numLevel('gnum-1', 'Числа 0–10', 'Zero, jeden, dwa, trzy… Pięć і dziewięć – з носовим ę.', range(0, 10).map(numItem)));
  put('s1', numLevel('gnum-2', 'Числа 11–20', 'Jedenaście, dwanaście… -naście = -надцять.', range(11, 20).map(numItem)));
  chunks(range(21, 100), 20).forEach(function (c, ci) {
    put('s2', numLevel('gnum-' + (ci + 3), 'Числа ' + c[0] + '–' + c[c.length - 1], 'Dwadzieścia jeden, czterdzieści pięć, dziewięćdziesiąt dziewięć.', c.map(numItem)));
  });
  var picks = function (count, base, span, mul, add) {
    var out = [], seen = {};
    for (var i = 1; out.length < count; i++) { var v = base + (i * mul + add) % span; if (!seen[v]) { seen[v] = 1; out.push(v); } }
    return out.sort(function (a, b) { return a - b; });
  };
  chunks(picks(40, 100, 900, 137, 61), 20).forEach(function (c, ci) {
    put('s3', numLevel('gnum-h' + (ci + 1), 'Сотні ' + (ci + 1), 'Sto, dwieście, trzysta, czterysta, pięćset…', c.map(numItem)));
  });
  chunks([1000, 2000, 3000, 5000, 1991, 2014, 2022, 2025].concat(picks(22, 1000, 9000, 1979, 433)), 15).forEach(function (c, ci) {
    put('s4', numLevel('gnum-t' + (ci + 1), 'Тисячі ' + (ci + 1), 'Tysiąc, dwa tysiące, pięć tysięcy (як тисяча, тисячі, тисяч).', c.map(numItem)));
  });

  /* ---------- порядкові числівники і дати ---------- */
  var PORZ = ['', 'pierwszy', 'drugi', 'trzeci', 'czwarty', 'piąty', 'szósty', 'siódmy', 'ósmy', 'dziewiąty', 'dziesiąty', 'jedenasty', 'dwunasty',
    'trzynasty', 'czternasty', 'piętnasty', 'szesnasty', 'siedemnasty', 'osiemnasty', 'dziewiętnasty', 'dwudziesty'];
  var ORD = ['', 'перший', 'другий', 'третій', 'четвертий', "п'ятий", 'шостий', 'сьомий', 'восьмий', "дев'ятий", 'десятий', 'одинадцятий', 'дванадцятий',
    'тринадцятий', 'чотирнадцятий', "п'ятнадцятий", 'шістнадцятий', 'сімнадцятий', 'вісімнадцятий', "дев'ятнадцятий", 'двадцятий'];
  function porz(n) { return n <= 20 ? PORZ[n] : n < 30 ? 'dwudziesty ' + PORZ[n - 20] : n === 30 ? 'trzydziesty' : 'trzydziesty ' + PORZ[n - 30]; }
  function ord(n) { return n <= 20 ? ORD[n] : n < 30 ? 'двадцять ' + ORD[n - 20] : n === 30 ? 'тридцятий' : 'тридцять ' + ORD[n - 30]; }
  var gen = function (w) { return w.split(' ').map(function (x) { return x.replace(/y$/, 'ego').replace(/i$/, 'iego'); }).join(' '); };
  chunks(range(1, 31), 16).forEach(function (c, ci) {
    put('s3', numLevel('gord-' + (ci + 1), 'Порядкові числівники ' + (ci + 1), 'Pierwszy, drugi, trzeci… – знадобляться для дат.',
      c.map(function (n) { return porz(n) + '|' + n + '. (' + ord(n) + ')'; })));
  });
  var MON = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
  var MIS = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
  var dates = [[1, 1], [3, 5], [11, 11], [24, 12], [25, 12], [31, 12], [14, 2], [8, 3], [1, 6], [24, 8], [1, 9], [15, 8], [2, 4], [7, 7], [20, 1], [16, 10],
    [5, 2], [9, 6], [13, 9], [18, 3], [21, 4], [22, 7], [23, 11], [26, 5], [27, 1], [28, 2], [29, 10], [30, 6], [4, 8], [6, 12], [10, 3], [12, 4], [17, 5],
    [19, 9], [2, 11], [11, 10], [14, 7], [3, 3], [8, 8], [30, 4]];
  chunks(dates, 20).forEach(function (c, ci) {
    put(at(['s4', 's5'], ci), numLevel('gdate-' + (ci + 1), 'Дати ' + (ci + 1), 'Trzeciego maja = 3 травня: порядковий числівник і місяць – у родовому відмінку.',
      c.map(function (d) { return gen(porz(d[0])) + ' ' + MON[d[1] - 1] + '|' + d[0] + ' ' + MIS[d[1] - 1]; })));
  });

  /* ---------- годинник ---------- */
  var H = ['', 'pierwsza', 'druga', 'trzecia', 'czwarta', 'piąta', 'szósta', 'siódma', 'ósma', 'dziewiąta', 'dziesiąta', 'jedenasta', 'dwunasta',
    'trzynasta', 'czternasta', 'piętnasta', 'szesnasta', 'siedemnasta', 'osiemnasta', 'dziewiętnasta', 'dwudziesta', 'dwudziesta pierwsza',
    'dwudziesta druga', 'dwudziesta trzecia'];
  var HG = function (h) { return H[h].split(' ').map(function (x) { return x.replace(/([kg])a$/, '$1iej').replace(/a$/, 'ej'); }).join(' '); }; // po trzeciej, wpół do czwartej
  var nx = function (h) { return h === 12 ? 1 : h + 1; };
  var pad = function (m) { return (m < 10 ? '0' : '') + m; };
  function clock(h, m) {
    var t = h + ':' + pad(m);
    if (m === 0) return H[h] + '|' + t;
    if (m === 30) return 'wpół do ' + HG(nx(h)) + '|' + t;
    if (m === 15) return 'kwadrans po ' + HG(h) + '|' + t;
    if (m === 45) return 'za kwadrans ' + H[nx(h)] + '|' + t;
    if (m < 30) return pl(m) + ' po ' + HG(h) + '|' + t;
    return 'za ' + pl(60 - m) + ' ' + H[nx(h)] + '|' + t;
  }
  var TIME = { k: 'v', qp: 'Як це сказати польською?', ex: ['pl2en', 'en2pl', 'listen', 'pl2en'] };
  function timeLevel(id, t, d, mins) {
    var items = [];
    range(1, 12).forEach(function (h) { mins.forEach(function (m) { items.push(clock(h, m)); }); });
    var o = { id: id, t: t, d: d, i: items }; for (var k in TIME) o[k] = TIME[k]; return o;
  }
  put('s3', timeLevel('gtime-1', 'Годинник: повні години й «wpół do»', 'Trzecia = 3:00. Wpół do czwartej = 3:30 (як «пів на четверту»).', [0, 30]));
  put('s3', timeLevel('gtime-2', 'Годинник: чверті', 'Kwadrans po trzeciej = 3:15, za kwadrans czwarta = 3:45.', [15, 45]));
  put('s4', timeLevel('gtime-3', 'Годинник: хвилини «po»', 'Dziesięć po trzeciej = 3:10 (po + місцевий відмінок).', [10, 20]));
  put('s4', timeLevel('gtime-4', 'Годинник: хвилини «za»', 'Za dziesięć czwarta = 3:50 (як «за десять четверта»).', [40, 50]));
  put('s4', timeLevel('gtime-5', 'Годинник: по п\'ять хвилин', 'Pięć po trzeciej = 3:05, za pięć czwarta = 3:55.', [5, 55]));
  var official = [[13, 15], [14, 30], [15, 45], [16, 10], [17, 0], [17, 30], [18, 20], [19, 0], [19, 45], [20, 15], [20, 50], [21, 30], [22, 0],
    [22, 40], [23, 15], [13, 50], [14, 0], [15, 20], [16, 45], [18, 0], [21, 10], [23, 0]];
  var o6 = { id: 'gtime-6', t: 'Офіційний час: 13:00–23:59', d: 'На вокзалі й у розкладі: siedemnasta trzydzieści = 17:30.',
    i: official.map(function (x) { return H[x[0]] + (x[1] ? ' ' + pl(x[1]) : '') + '|' + x[0] + ':' + pad(x[1]); }) };
  for (var k6 in TIME) o6[k6] = TIME[k6];
  put('s5', o6);
  var GO = ['', 'першій', 'другій', 'третій', 'четвертій', "п'ятій", 'шостій', 'сьомій', 'восьмій', "дев'ятій", 'десятій', 'одинадцятій', 'дванадцятій'];
  var GN = ['', 'першу', 'другу', 'третю', 'четверту', "п'яту", 'шосту', 'сьому', 'восьму', "дев'яту", 'десяту', 'одинадцяту', 'дванадцяту'];
  var oKt = range(1, 12).map(function (h) { return 'o ' + HG(h) + '|о ' + GO[h] + ' (' + h + ':00)'; })
    .concat([4, 6, 8, 10].map(function (h) { return 'o wpół do ' + HG(nx(h)) + '|о пів на ' + GN[nx(h)] + ' (' + h + ':30)'; }));
  var o7 = { id: 'gtime-7', t: 'О котрій? O piątej', d: 'O + місцевий відмінок: o piątej, o wpół do ósmej.', i: oKt };
  for (var k7 in TIME) o7[k7] = TIME[k7];
  put('s3', o7);

  /* ---------- ціни, вік, рахування ---------- */
  var plForm = function (n, f) { return n === 1 ? f[0] : few(n) ? f[1] : f[2]; };
  var uaForm = function (n, f) { var u = n % 10, t = n % 100; return u === 1 && t !== 11 ? f[0] : few(n) ? f[1] : f[2]; };
  var N = {
    zl: [['złoty', 'złote', 'złotych'], null, false, 'zł'], gr: [['grosz', 'grosze', 'groszy'], null, false, 'gr'],
    rok: [['rok', 'lata', 'lat'], ['рік', 'роки', 'років'], false], min: [['minuta', 'minuty', 'minut'], ['хвилина', 'хвилини', 'хвилин'], true],
    godz: [['godzina', 'godziny', 'godzin'], ['година', 'години', 'годин'], true], dzien: [['dzień', 'dni', 'dni'], ['день', 'дні', 'днів'], false],
    tydz: [['tydzień', 'tygodnie', 'tygodni'], ['тиждень', 'тижні', 'тижнів'], false], mies: [['miesiąc', 'miesiące', 'miesięcy'], ['місяць', 'місяці', 'місяців'], false],
    os: [['osoba', 'osoby', 'osób'], ['особа', 'особи', 'осіб'], true], ks: [['książka', 'książki', 'książek'], ['книжка', 'книжки', 'книжок'], true],
    kg: [['kilogram', 'kilogramy', 'kilogramów'], ['кілограм', 'кілограми', 'кілограмів'], false], bil: [['bilet', 'bilety', 'biletów'], ['квиток', 'квитки', 'квитків'], false]
  };
  function cnt(key, n) {
    var x = N[key], w = (x[2] ? plF(n) : pl(n)) + ' ' + plForm(n, x[0]);
    var prompt = x[1] ? n + ' ' + uaForm(n, x[1]) : n + ' ' + x[3];
    return w + '|' + prompt;
  }
  var of = function (key, nums) { return nums.map(function (n) { return [key, n]; }); };
  var CNT_TIP = '1 złoty, 2–4 złote, 5–21 złotych; 22–24 złote, 25 złotych. Важить останнє слово числа.';
  function cntLevel(id, t, d, spec) {
    return { id: id, t: t, d: d, k: 'v', qp: 'Як це сказати польською?', ex: ['en2pl', 'pl2en', 'listen', 'type'], strict: true,
      i: spec.map(function (s) { return cnt(s[0], s[1]); }) };
  }
  put('s3', cntLevel('gcnt-1', 'Ціни в злотих', CNT_TIP,
    of('zl', [1, 2, 3, 4, 5, 7, 10, 12, 15, 21, 22, 24, 25, 33, 44, 50, 99, 100]).concat(of('gr', [1, 2, 5, 10, 20, 50]))));
  put('s3', cntLevel('gcnt-2', 'Скільки тобі років?', 'Mam rok, dwa lata, pięć lat, dwadzieścia jeden lat (а українською «21 рік»!).',
    of('rok', [1, 2, 3, 4, 5, 11, 12, 14, 18, 20, 21, 22, 23, 25, 30, 31, 34, 40, 45, 52])));
  put('s4', cntLevel('gcnt-3', 'Хвилини й години', 'Jedna minuta, dwie minuty, pięć minut; jedna godzina, dwie godziny, pięć godzin.',
    of('min', [1, 2, 3, 5, 10, 12, 15, 20, 21, 22, 25, 30, 45]).concat(of('godz', [1, 2, 3, 4, 5, 8, 12, 24]))));
  put('s5', cntLevel('gcnt-4', 'Дні, тижні, місяці, роки', 'Jeden dzień, dwa dni, pięć dni; tydzień → tygodnie → tygodni; miesiąc → miesiące → miesięcy.',
    of('dzien', [1, 2, 3, 5, 7, 14, 21, 30]).concat(of('tydz', [1, 2, 3, 4, 6])).concat(of('mies', [1, 2, 3, 5, 6, 12, 18]))));
  put('s6', cntLevel('gcnt-5', 'Люди, книжки, кілограми, квитки', 'Dwie osoby, pięć osób; dwie książki, dziesięć książek; dwa kilogramy, pięć kilogramów.',
    of('os', [1, 2, 3, 4, 5, 10, 22, 25]).concat(of('ks', [1, 2, 4, 5, 12, 22])).concat(of('kg', [1, 2, 3, 5, 10])).concat(of('bil', [1, 2, 4, 5, 6]))));
  put('s6', cntLevel('gcnt-6', 'Ціни: сотні й тисячі', 'Sto złotych, dwieście dwadzieścia dwa złote, tysiąc złotych, dwa tysiące złotych.',
    of('zl', [100, 120, 150, 202, 222, 299, 350, 404, 500, 999, 1000, 1200, 1500, 2000, 2500, 3000, 4800, 5000])));

  Object.keys(groups).forEach(function (st) { window.SPREAD(st, groups[st]); });
})();
