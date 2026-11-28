/*
 * Вправи, згенеровані з 200 польських дієслів (недоконаний вид):
 * значення, теперішній час (ja … oni), минулий час (on / ona / oni; ja, ty – з родом), умовний спосіб,
 * доконаний вид і його майбутній час.
 * Рядок: "інфінітив|значення|ja|ty|oni|минулий (on)[,ona,oni]|доконаний[>форма ja]"
 *   решта форм теперішнього часу виводиться з ty (czytasz → czyta, czytamy, czytacie);
 *   неправильна відміна – усі шість форм через кому в полі ja;
 *   минулий: czytał → czytała, czytali; -eć: miał → mieli; ó: mógł → mogłem (неправильні – через кому);
 *   доконаний вид: "przeczytać" (префікс + інфінітив → przeczytam) або "kupić>kupię".
 * Цей файл завантажується ПІСЛЯ файлів із вмістом.
 */
(function () {
  var LEX = `
być|бути|jestem,jesteś,jest,jesteśmy,jesteście,są|||był|
mieć|мати|mam|masz|mają|miał|
robić|робити|robię|robisz|robią|robił|zrobić
mówić|говорити|mówię|mówisz|mówią|mówił|powiedzieć>powiem
czytać|читати|czytam|czytasz|czytają|czytał|przeczytać
pisać|писати|piszę|piszesz|piszą|pisał|napisać
wiedzieć|знати (щось)|wiem|wiesz|wiedzą|wiedział|
znać|знати (когось, щось)|znam|znasz|znają|znał|
rozumieć|розуміти|rozumiem|rozumiesz|rozumieją|rozumiał|zrozumieć
mieszkać|жити, мешкати|mieszkam|mieszkasz|mieszkają|mieszkał|zamieszkać
pracować|працювати|pracuję|pracujesz|pracują|pracował|
chcieć|хотіти|chcę|chcesz|chcą|chciał|
lubić|любити (подобатися)|lubię|lubisz|lubią|lubił|polubić
kochać|кохати|kocham|kochasz|kochają|kochał|pokochać
iść|іти|idę|idziesz|idą|szedł,szła,szli|pójść>pójdę
jechać|їхати|jadę|jedziesz|jadą|jechał|pojechać
widzieć|бачити|widzę|widzisz|widzą|widział|zobaczyć>zobaczę
słyszeć|чути|słyszę|słyszysz|słyszą|słyszał|usłyszeć
słuchać|слухати|słucham|słuchasz|słuchają|słuchał|posłuchać
oglądać|дивитися (фільм)|oglądam|oglądasz|oglądają|oglądał|obejrzeć>obejrzę
patrzeć|дивитися|patrzę|patrzysz|patrzą|patrzył|popatrzeć
uczyć się|вчитися|uczę się|uczysz się|uczą się|uczył się|nauczyć się
pytać|питати|pytam|pytasz|pytają|pytał|zapytać
odpowiadać|відповідати|odpowiadam|odpowiadasz|odpowiadają|odpowiadał|odpowiedzieć>odpowiem
myśleć|думати|myślę|myślisz|myślą|myślał|pomyśleć
pamiętać|пам'ятати|pamiętam|pamiętasz|pamiętają|pamiętał|zapamiętać
zapominać|забувати|zapominam|zapominasz|zapominają|zapominał|zapomnieć>zapomnę
jeść|їсти|jem,jesz,je,jemy,jecie,jedzą|||jadł,jadła,jedli|zjeść
pić|пити|piję|pijesz|piją|pił|wypić
spać|спати|śpię|śpisz|śpią|spał|
czekać|чекати|czekam|czekasz|czekają|czekał|poczekać
szukać|шукати|szukam|szukasz|szukają|szukał|poszukać
kupować|купувати|kupuję|kupujesz|kupują|kupował|kupić>kupię
płacić|платити|płacę|płacisz|płacą|płacił|zapłacić
sprzedawać|продавати|sprzedaję|sprzedajesz|sprzedają|sprzedawał|sprzedać>sprzedam
dawać|давати|daję|dajesz|dają|dawał|dać>dam
brać|брати|biorę|bierzesz|biorą|brał|wziąć>wezmę
nosić|носити|noszę|nosisz|noszą|nosił|
chodzić|ходити|chodzę|chodzisz|chodzą|chodził|
jeździć|їздити|jeżdżę|jeździsz|jeżdżą|jeździł|
biegać|бігати|biegam|biegasz|biegają|biegał|
latać|літати|latam|latasz|latają|latał|
pływać|плавати|pływam|pływasz|pływają|pływał|
stać|стояти|stoję|stoisz|stoją|stał|
siedzieć|сидіти|siedzę|siedzisz|siedzą|siedział|
leżeć|лежати|leżę|leżysz|leżą|leżał|
gotować|готувати (їжу)|gotuję|gotujesz|gotują|gotował|ugotować
myć|мити|myję|myjesz|myją|mył|umyć
sprzątać|прибирати|sprzątam|sprzątasz|sprzątają|sprzątał|posprzątać
grać|грати|gram|grasz|grają|grał|zagrać
śpiewać|співати|śpiewam|śpiewasz|śpiewają|śpiewał|zaśpiewać
tańczyć|танцювати|tańczę|tańczysz|tańczą|tańczył|zatańczyć
rysować|малювати|rysuję|rysujesz|rysują|rysował|narysować
śmiać się|сміятися|śmieję się|śmiejesz się|śmieją się|śmiał się|zaśmiać się
płakać|плакати|płaczę|płaczesz|płaczą|płakał|
pomagać|допомагати|pomagam|pomagasz|pomagają|pomagał|pomóc>pomogę
dzwonić|дзвонити|dzwonię|dzwonisz|dzwonią|dzwonił|zadzwonić
wstawać|вставати|wstaję|wstajesz|wstają|wstawał|wstać>wstanę
wracać|повертатися|wracam|wracasz|wracają|wracał|wrócić>wrócę
ubierać się|одягатися|ubieram się|ubierasz się|ubierają się|ubierał się|ubrać się>ubiorę się
myć się|умиватися|myję się|myjesz się|myją się|mył się|umyć się
podobać się|подобатися|podobam się|podobasz się|podobają się|podobał się|spodobać się
odpoczywać|відпочивати|odpoczywam|odpoczywasz|odpoczywają|odpoczywał|odpocząć>odpocznę
otwierać|відчиняти|otwieram|otwierasz|otwierają|otwierał|otworzyć>otworzę
zamykać|зачиняти|zamykam|zamykasz|zamykają|zamykał|zamknąć>zamknę
zaczynać|починати|zaczynam|zaczynasz|zaczynają|zaczynał|zacząć>zacznę
kończyć|закінчувати|kończę|kończysz|kończą|kończył|skończyć
uczyć|учити (когось)|uczę|uczysz|uczą|uczył|nauczyć
studiować|навчатися (у виші)|studiuję|studiujesz|studiują|studiował|
spotykać się|зустрічатися|spotykam się|spotykasz się|spotykają się|spotykał się|spotkać się>spotkam się
rozmawiać|розмовляти|rozmawiam|rozmawiasz|rozmawiają|rozmawiał|porozmawiać
czuć się|почуватися|czuję się|czujesz się|czują się|czuł się|poczuć się
bać się|боятися|boję się|boisz się|boją się|bał się|
cieszyć się|радіти|cieszę się|cieszysz się|cieszą się|cieszył się|ucieszyć się
martwić się|хвилюватися|martwię się|martwisz się|martwią się|martwił się|zmartwić się
musieć|мусити|muszę|musisz|muszą|musiał|
móc|могти|mogę|możesz|mogą|mógł,mogła,mogli|
umieć|уміти|umiem|umiesz|umieją|umiał|
woleć|воліти|wolę|wolisz|wolą|wolał|
potrzebować|потребувати|potrzebuję|potrzebujesz|potrzebują|potrzebował|
próbować|пробувати|próbuję|próbujesz|próbują|próbował|spróbować
zmieniać|змінювати|zmieniam|zmieniasz|zmieniają|zmieniał|zmienić>zmienię
wybierać|вибирати|wybieram|wybierasz|wybierają|wybierał|wybrać>wybiorę
decydować|вирішувати|decyduję|decydujesz|decydują|decydował|zdecydować
wysyłać|надсилати|wysyłam|wysyłasz|wysyłają|wysyłał|wysłać>wyślę
dostawać|отримувати|dostaję|dostajesz|dostają|dostawał|dostać>dostanę
pokazywać|показувати|pokazuję|pokazujesz|pokazują|pokazywał|pokazać>pokażę
opowiadać|розповідати|opowiadam|opowiadasz|opowiadają|opowiadał|opowiedzieć>opowiem
tłumaczyć|перекладати, пояснювати|tłumaczę|tłumaczysz|tłumaczą|tłumaczył|przetłumaczyć
zapraszać|запрошувати|zapraszam|zapraszasz|zapraszają|zapraszał|zaprosić>zaproszę
odwiedzać|відвідувати|odwiedzam|odwiedzasz|odwiedzają|odwiedzał|odwiedzić>odwiedzę
przepraszać|перепрошувати|przepraszam|przepraszasz|przepraszają|przepraszał|przeprosić>przeproszę
dziękować|дякувати|dziękuję|dziękujesz|dziękują|dziękował|podziękować
prowadzić|вести, водити (авто)|prowadzę|prowadzisz|prowadzą|prowadził|
parkować|паркуватися|parkuję|parkujesz|parkują|parkował|zaparkować
naprawiać|лагодити|naprawiam|naprawiasz|naprawiają|naprawiał|naprawić>naprawię
budować|будувати|buduję|budujesz|budują|budował|zbudować
malować|фарбувати, малювати фарбами|maluję|malujesz|malują|malował|pomalować
prać|прати|piorę|pierzesz|piorą|prał|wyprać
prasować|прасувати|prasuję|prasujesz|prasują|prasował|wyprasować
smażyć|смажити|smażę|smażysz|smażą|smażył|usmażyć
piec|пекти|piekę|pieczesz|pieką|piekł|upiec
kroić|різати (ножем)|kroję|kroisz|kroją|kroił|pokroić
nalewać|наливати|nalewam|nalewasz|nalewają|nalewał|nalać>naleję
zmywać|мити посуд|zmywam|zmywasz|zmywają|zmywał|zmyć>zmyję
wycierać|витирати|wycieram|wycierasz|wycierają|wycierał|wytrzeć>wytrę
czyścić|чистити|czyszczę|czyścisz|czyszczą|czyścił|wyczyścić
suszyć|сушити|suszę|suszysz|suszą|suszył|wysuszyć
wieszać|вішати|wieszam|wieszasz|wieszają|wieszał|powiesić>powieszę
kłaść|класти|kładę|kładziesz|kładą|kładł|położyć>położę
stawiać|ставити|stawiam|stawiasz|stawiają|stawiał|postawić>postawię
trzymać|тримати|trzymam|trzymasz|trzymają|trzymał|
dotykać|торкатися|dotykam|dotykasz|dotykają|dotykał|dotknąć>dotknę
rzucać|кидати|rzucam|rzucasz|rzucają|rzucał|rzucić>rzucę
łapać|ловити|łapię|łapiesz|łapią|łapał|złapać
ciągnąć|тягнути|ciągnę|ciągniesz|ciągną|ciągnął,ciągnęła,ciągnęli|pociągnąć
pchać|штовхати|pcham|pchasz|pchają|pchał|pchnąć>pchnę
skakać|стрибати|skaczę|skaczesz|skaczą|skakał|skoczyć>skoczę
biec|бігти|biegnę|biegniesz|biegną|biegł|pobiec
nieść|нести|niosę|niesiesz|niosą|niósł,niosła,nieśli|
wieźć|везти|wiozę|wieziesz|wiozą|wiózł,wiozła,wieźli|
lecieć|летіти|lecę|lecisz|lecą|leciał|polecieć
płynąć|пливти|płynę|płyniesz|płyną|płynął,płynęła,płynęli|popłynąć
rosnąć|рости|rosnę|rośniesz|rosną|rósł,rosła,rośli|urosnąć
chorować|хворіти|choruję|chorujesz|chorują|chorował|zachorować
leczyć|лікувати|leczę|leczysz|leczą|leczył|wyleczyć
badać|обстежувати, досліджувати|badam|badasz|badają|badał|zbadać
oddychać|дихати|oddycham|oddychasz|oddychają|oddychał|odetchnąć>odetchnę
kaszleć|кашляти|kaszlę|kaszlesz|kaszlą|kaszlał|
umierać|помирати|umieram|umierasz|umierają|umierał|umrzeć>umrę
żyć|жити (бути живим)|żyję|żyjesz|żyją|żył|
rodzić|народжувати|rodzę|rodzisz|rodzą|rodził|urodzić
wierzyć|вірити|wierzę|wierzysz|wierzą|wierzył|uwierzyć
ufać|довіряти|ufam|ufasz|ufają|ufał|zaufać
radzić|радити|radzę|radzisz|radzą|radził|poradzić
obiecywać|обіцяти|obiecuję|obiecujesz|obiecują|obiecywał|obiecać>obiecam
kłamać|брехати|kłamię|kłamiesz|kłamią|kłamał|skłamać
kłócić się|сваритися|kłócę się|kłócisz się|kłócą się|kłócił się|pokłócić się
całować|цілувати|całuję|całujesz|całują|całował|pocałować
przytulać|обіймати|przytulam|przytulasz|przytulają|przytulał|przytulić>przytulę
nienawidzić|ненавидіти|nienawidzę|nienawidzisz|nienawidzą|nienawidził|znienawidzić
krzyczeć|кричати|krzyczę|krzyczysz|krzyczą|krzyczał|krzyknąć>krzyknę
milczeć|мовчати|milczę|milczysz|milczą|milczał|
szeptać|шепотіти|szepczę|szepczesz|szepczą|szeptał|szepnąć>szepnę
żartować|жартувати|żartuję|żartujesz|żartują|żartował|zażartować
dyskutować|дискутувати|dyskutuję|dyskutujesz|dyskutują|dyskutował|
wygrywać|вигравати|wygrywam|wygrywasz|wygrywają|wygrywał|wygrać>wygram
przegrywać|програвати|przegrywam|przegrywasz|przegrywają|przegrywał|przegrać>przegram
walczyć|боротися|walczę|walczysz|walczą|walczył|
bronić|захищати|bronię|bronisz|bronią|bronił|obronić
uciekać|тікати|uciekam|uciekasz|uciekają|uciekał|uciec>ucieknę
gonić|гнатися|gonię|gonisz|gonią|gonił|dogonić
znajdować|знаходити|znajduję|znajdujesz|znajdują|znajdował|znaleźć>znajdę
gubić|губити|gubię|gubisz|gubią|gubił|zgubić
tracić|втрачати|tracę|tracisz|tracą|tracił|stracić
zbierać|збирати|zbieram|zbierasz|zbierają|zbierał|zebrać>zbiorę
dzielić|ділити|dzielę|dzielisz|dzielą|dzielił|podzielić
liczyć|рахувати|liczę|liczysz|liczą|liczył|policzyć
mierzyć|міряти|mierzę|mierzysz|mierzą|mierzył|zmierzyć
ważyć|важити|ważę|ważysz|ważą|ważył|zważyć
sprawdzać|перевіряти|sprawdzam|sprawdzasz|sprawdzają|sprawdzał|sprawdzić>sprawdzę
planować|планувати|planuję|planujesz|planują|planował|zaplanować
organizować|організовувати|organizuję|organizujesz|organizują|organizował|zorganizować
przygotowywać|підготовлювати|przygotowuję|przygotowujesz|przygotowują|przygotowywał|przygotować>przygotuję
zarabiać|заробляти|zarabiam|zarabiasz|zarabiają|zarabiał|zarobić>zarobię
wydawać|витрачати|wydaję|wydajesz|wydają|wydawał|wydać>wydam
oszczędzać|заощаджувати|oszczędzam|oszczędzasz|oszczędzają|oszczędzał|zaoszczędzić>zaoszczędzę
pożyczać|позичати|pożyczam|pożyczasz|pożyczają|pożyczał|pożyczyć>pożyczę
wynajmować|орендувати|wynajmuję|wynajmujesz|wynajmują|wynajmował|wynająć>wynajmę
podróżować|подорожувати|podróżuję|podróżujesz|podróżują|podróżował|
zwiedzać|оглядати (місто, музей)|zwiedzam|zwiedzasz|zwiedzają|zwiedzał|zwiedzić>zwiedzę
spacerować|гуляти|spaceruję|spacerujesz|spacerują|spacerował|pospacerować
fotografować|фотографувати|fotografuję|fotografujesz|fotografują|fotografował|sfotografować
ćwiczyć|тренуватися, вправлятися|ćwiczę|ćwiczysz|ćwiczą|ćwiczył|poćwiczyć
powtarzać|повторювати|powtarzam|powtarzasz|powtarzają|powtarzał|powtórzyć>powtórzę
zdawać|складати (іспит)|zdaję|zdajesz|zdają|zdawał|zdać>zdam
budzić się|прокидатися|budzę się|budzisz się|budzą się|budził się|obudzić się
zasypiać|засинати|zasypiam|zasypiasz|zasypiają|zasypiał|zasnąć>zasnę
marzyć|мріяти|marzę|marzysz|marzą|marzył|
czuć|відчувати|czuję|czujesz|czują|czuł|poczuć
witać|вітати|witam|witasz|witają|witał|przywitać
żegnać się|прощатися|żegnam się|żegnasz się|żegnają się|żegnał się|pożegnać się
chronić|охороняти|chronię|chronisz|chronią|chronił|ochronić
rządzić|правити, керувати|rządzę|rządzisz|rządzą|rządził|
głosować|голосувати|głosuję|głosujesz|głosują|głosował|zagłosować
świecić|світити|świecę|świecisz|świecą|świecił|zaświecić
spieszyć się|поспішати|spieszę się|spieszysz się|spieszą się|spieszył się|pospieszyć się
spóźniać się|запізнюватися|spóźniam się|spóźniasz się|spóźniają się|spóźniał się|spóźnić się>spóźnię się
zgadzać się|погоджуватися|zgadzam się|zgadzasz się|zgadzają się|zgadzał się|zgodzić się>zgodzę się
interesować się|цікавитися|interesuję się|interesujesz się|interesują się|interesował się|zainteresować się
opiekować się|доглядати, опікуватися|opiekuję się|opiekujesz się|opiekują się|opiekował się|zaopiekować się
przeprowadzać się|переїжджати (на нове житло)|przeprowadzam się|przeprowadzasz się|przeprowadzają się|przeprowadzał się|przeprowadzić się>przeprowadzę się
golić się|голитися|golę się|golisz się|golą się|golił się|ogolić się
nazywać się|називатися|nazywam się|nazywasz się|nazywają się|nazywał się|
zostawać|залишатися|zostaję|zostajesz|zostają|zostawał|zostać>zostanę
przychodzić|приходити|przychodzę|przychodzisz|przychodzą|przychodził|przyjść>przyjdę
wychodzić|виходити|wychodzę|wychodzisz|wychodzą|wychodził|wyjść>wyjdę
przyjeżdżać|приїжджати|przyjeżdżam|przyjeżdżasz|przyjeżdżają|przyjeżdżał|przyjechać>przyjadę
wyjeżdżać|виїжджати|wyjeżdżam|wyjeżdżasz|wyjeżdżają|wyjeżdżał|wyjechać>wyjadę
wchodzić|заходити|wchodzę|wchodzisz|wchodzą|wchodził|wejść>wejdę
`;

  function stage(id) { return window.STAGES.filter(function (s) { return s.id === id; })[0]; }

  // рівномірно розкладає рівні між уже наявними рівнями етапу (після абетки)
  window.SPREAD = function (stageId, lvls) {
    var st = stage(stageId);
    if (!st || !lvls.length) return;
    var start = 0;
    st.levels.forEach(function (l, i) { if (!/^(x\d|g|m\d)/.test(l.id)) start = i + 1; });
    var rest = st.levels.length - start, n = lvls.length;
    for (var k = n - 1; k >= 0; k--) st.levels.splice(start + Math.round((k + 1) * rest / (n + 1)), 0, lvls[k]);
  };

  // слова (x…) і вправи – граматика (g2-…), речення, хибні друзі (m…) – чергуємо, зберігаючи порядок вправ
  window.STAGES.forEach(function (st) {
    var core = [], vocab = [], practice = [];
    st.levels.forEach(function (l) {
      if (!/^(x\d|g\d|m\d)/.test(l.id)) core.push(l);
      else if (l.k === 'f' || l.k === 'o' || l.k === 'm') practice.push(l);
      else vocab.push(l);
    });
    var merged = vocab.slice(), rest = merged.length;
    for (var k = practice.length - 1; k >= 0; k--) merged.splice(Math.round((k + 1) * rest / (practice.length + 1)), 0, practice[k]);
    st.levels = core.concat(merged);
  });

  var PERS = [['ja', 'я'], ['ty', 'ти'], ['on', 'він'], ['my', 'ми'], ['wy', 'ви'], ['oni', 'вони']];
  var verbs = LEX.split('\n').map(function (l) { return l.trim(); }).filter(Boolean).map(function (l) {
    var p = l.split('|');
    var refl = / się$/.test(p[0]), sie = refl ? ' się' : '';
    var core = function (s) { return s.replace(/ się$/, ''); };
    var inf = core(p[0]), forms;
    if (p[2].indexOf(',') > 0) forms = p[2].split(',').map(function (f) { return f + sie; });
    else {
      var he = core(p[3]).replace(/sz$/, '');
      forms = [p[2], p[3], he + sie, he + 'my' + sie, he + 'cie' + sie, p[4]];
    }
    var ps = core(p[5]).split(','), on = ps[0];
    var ona = ps[1] || on.replace(/ł$/, 'ła');
    var oni = ps[2] || (/eć$/.test(inf) && /ał$/.test(on) ? on.replace(/ał$/, 'eli') : on.replace(/ł$/, 'li'));
    var one = ona.replace(/a$/, 'y');
    var jaM = (/ó/.test(on) ? ona.replace(/a$/, '') : on) + 'em';
    var past = {
      on: on + sie, ona: ona + sie, oni: oni + sie, jaM: jaM + sie, jaF: ona + 'm' + sie, tyM: jaM.replace(/em$/, 'eś') + sie,
      tyF: ona + 'ś' + sie, myM: oni + 'śmy' + sie, myF: one + 'śmy' + sie
    };
    var cond = { jaM: on + 'bym' + sie, jaF: ona + 'bym' + sie, oni: oni + 'by' + sie };
    var perf = null;
    if (p[6]) {
      var q = p[6].split('>'), pInf = core(q[0]), pJa;
      if (q[1]) pJa = q[1];
      else if (pInf.slice(-inf.length) === inf) pJa = pInf.slice(0, pInf.length - inf.length) + core(forms[0]) + sie;
      perf = { inf: q[0], ja: pJa };
    }
    return { inf: p[0], uk: p[1], forms: forms, past: past, cond: cond, perf: perf };
  });

  var short = function (s) { return s.replace(/\s*\([^)]*\)/g, ''); };
  var label = function (v) { return v.inf + ' (' + short(v.uk) + ')'; };
  function chunks(a, n) { var out = []; for (var i = 0; i < a.length; i += n) out.push(a.slice(i, i + n)); return out; }
  function form(id, t, d, qp, items) {
    return { id: id, t: t, d: d, k: 'v', qp: qp, flip: true, strict: true, ex: ['pl2en', 'type', 'pl2en'], i: items };
  }
  var groups = {};
  function put(st, lv) { (groups[st] = groups[st] || []).push(lv); }
  var at = function (list, i) { return list[Math.min(i, list.length - 1)]; };

  // значення: по 20 дієслів
  chunks(verbs, 20).forEach(function (c, ci) {
    put(at(['s2', 's2', 's3', 's3', 's4', 's4', 's5', 's5', 's6', 's7'], ci), { id: 'gv-m-' + (ci + 1), t: 'Дієслова: набір ' + (ci + 1),
      d: 'Двадцять дієслів – значення.', k: 'v', i: c.map(function (v) { return v.inf + '|' + v.uk; }) });
  });

  // по 10 дієслів: теперішній час (2 рівні), минулий on/ona/oni, минулий ja/ty
  chunks(verbs, 10).forEach(function (c, ci) {
    var n = ci + 1, a = [], b = [], ps = [], pj = [];
    c.forEach(function (v) {
      for (var i = 0; i < 3; i++) a.push(v.forms[i] + '|' + PERS[i][0] + ' (' + PERS[i][1] + ') … — ' + label(v));
      for (var j = 3; j < 6; j++) b.push(v.forms[j] + '|' + PERS[j][0] + ' (' + PERS[j][1] + ') … — ' + label(v));
      ps.push(v.past.on + '|on (він) … — ' + label(v));
      ps.push(v.past.ona + '|ona (вона) … — ' + label(v));
      ps.push(v.past.oni + '|oni (вони, чоловіки) … — ' + label(v));
      pj.push(v.past.jaM + '|ja (я, чоловік) … — ' + label(v));
      pj.push(v.past.jaF + '|ja (я, жінка) … — ' + label(v));
      pj.push(v.past.tyM + '|ty (ти, чоловік) … — ' + label(v));
    });
    var st = at(['s2', 's2', 's2', 's2', 's3', 's3', 's3', 's3', 's4', 's4', 's4', 's4', 's5', 's5', 's5', 's5', 's6', 's6', 's6', 's6'], ci);
    put(st, form('gv-p' + n + 'a', 'Відмінювання ' + n + ': ja, ty, on', 'Теперішній час: ja, ty, on / ona.', 'Відміняй дієслово:', a));
    put(st, form('gv-p' + n + 'b', 'Відмінювання ' + n + ': my, wy, oni', 'Теперішній час: my, wy, oni.', 'Відміняй дієслово:', b));
    put(at(['s4', 's4', 's4', 's4', 's4', 's4', 's5', 's5', 's5', 's5', 's5', 's5', 's6', 's6', 's6', 's6', 's7', 's7', 's7', 's7'], ci),
      form('gv-pt' + n, 'Минулий час: набір ' + n, 'On czytał – він читав, ona czytała – вона читала, oni czytali – вони читали.', 'Минулий час:', ps));
    put(at(['s4', 's4', 's4', 's4', 's5', 's5', 's5', 's5', 's5', 's5', 's6', 's6', 's6', 's6', 's6', 's6', 's7', 's7', 's7', 's7'], ci),
      form('gv-pj' + n, 'Минулий час: ja, ty – набір ' + n, 'Czytałem (я, чоловік), czytałam (я, жінка), czytałeś (ти, чоловік).', 'Минулий час:', pj));
  });

  // умовний спосіб: перші 100 дієслів
  chunks(verbs.slice(0, 100), 10).forEach(function (c, ci) {
    var it = [];
    c.forEach(function (v) {
      it.push(v.cond.jaM + '|ja (я, чоловік) … — ' + label(v));
      it.push(v.cond.jaF + '|ja (я, жінка) … — ' + label(v));
      it.push(v.cond.oni + '|oni (вони, чоловіки) … — ' + label(v));
    });
    put(at(['s5', 's5', 's5', 's5', 's5', 's6', 's6', 's6', 's6', 's6'], ci), form('gv-c' + (ci + 1), 'Умовний спосіб: набір ' + (ci + 1),
      'Czytałbym (я б читав), czytałabym (я б читала), czytaliby (вони б читали).', 'Умовний спосіб:', it));
  });

  // доконаний вид: пари і майбутній час
  var pf = verbs.filter(function (v) { return v.perf; });
  chunks(pf, 18).forEach(function (c, ci) {
    var n = ci + 1;
    put(at(['s4', 's4', 's5', 's5', 's6', 's6', 's7', 's7', 's8', 's8'], ci), form('gasp-' + n, 'Доконаний вид: набір ' + n,
      'Robić → zrobić, pisać → napisać, kupować → kupić – як в українській.', 'Доконаний вид:',
      c.map(function (v) { return v.perf.inf + '|' + v.inf + ' → ? (' + short(v.uk) + ')'; })));
    var fi = c.filter(function (v) { return v.perf.ja; });
    put(at(['s4', 's4', 's5', 's5', 's6', 's6', 's7', 's7', 's8', 's8'], ci), form('gv-f' + n, 'Майбутній доконаний: набір ' + n,
      'Zrobię = зроблю. Доконаний вид у формі теперішнього часу означає майбутнє.', 'Майбутній час:',
      fi.map(function (v) { return v.perf.ja + '|ja (я) … — ' + v.perf.inf + ' (' + short(v.uk) + ' → доконаний)'; })));
  });

  Object.keys(groups).forEach(function (st) { window.SPREAD(st, groups[st]); });
})();
