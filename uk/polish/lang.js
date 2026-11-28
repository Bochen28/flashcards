/*
 * Польська для україномовних – налаштування мови для спільного застосунку (../../shared/app.js):
 * голос pl-PL і записи (audio/), вимова кирилицею, ряд літер ą ć ę ł ń ó ś ź ż
 * і поблажливість до пропущених діакритиків (zolw замість żółw = описка, а не помилка).
 */
(function () {
  var VOW = 'aeiouyóąę';
  var isV = function (c) { return !!c && VOW.indexOf(c) >= 0; };
  // голосний після м'якого приголосного або j: nie → нє, ja → я, się → сє, dziękuję → дзєнькує
  var IOT = { a: 'я', e: 'є', o: 'ьо', u: 'ю', 'ó': 'ю', 'ą': 'ьо', 'ę': 'є', y: 'и' };
  var PLAIN = { a: 'а', e: 'е', i: 'і', o: 'о', u: 'у', 'ó': 'у', y: 'и', 'ą': 'о', 'ę': 'е' };
  // приголосні, які перед i + голосний стають м'якими (ś, ć, ź, ń, dź) – решта лише пом'якшується
  var SOFT = { s: 'с', c: 'ц', z: 'з', n: 'н', dz: 'дз' };
  // кінець слова: дзвінкий → глухий (chleb → хлеп, róg → рук, też → теш)
  var DEVOICE = { 'б': 'п', 'д': 'т', 'ґ': 'к', 'в': 'ф', 'з': 'с', 'ж': 'ш', 'дз': 'ц', 'дзь': 'ць', 'зь': 'сь', 'дж': 'ч' };
  var VOICELESS = /^(p|t|k|s|ś|c|ć|f|h|ch|sz|cz)/;

  // носові ą, ę: перед b, p → ом/ем; перед ś, ć, ź, dź, ci, si… → онь/ень; перед l, ł і в кінці ę → о/е; інакше он/ен
  function nasal(base, rest) {
    if (/^[bp]/.test(rest)) return base + 'м';
    if (/^(ś|ć|ź|dź|[csz]i|dzi)/.test(rest)) return base + 'нь';
    if (/^[lł]/.test(rest)) return base;
    if (!rest || !/^[a-zżźćńółśąę]/.test(rest)) return null; // кінець слова – вирішує виклик
    return base + 'н';
  }

  // Dzień dobry → Дзєнь добри, Przepraszam → Пшепрашам, Łódź → Вудзь, chleb → хлеп, będę → бенде
  function word(w) {
    var s = w.toLowerCase(), out = [], i = 0;
    var push = function (x) { out.push(x); };
    while (i < s.length) {
      var r = s.slice(i), m, c = s[i], prev = i > 0 ? s[i - 1] : '';
      // приголосний + i + голосний = м'який приголосний: nie, się, ciocia, dziadek, miasto, kiedy
      if ((m = r.match(/^(dz|[sczn])i([aeouóąę])/))) {
        var v = m[2], tail = s.slice(i + m[0].length);
        push(SOFT[m[1]] + IOT[v] + (v === 'ą' || v === 'ę' ? (nasal('', tail) || (v === 'ę' ? '' : 'м')) : ''));
        i += m[0].length; continue;
      }
      if ((m = r.match(/^(szcz|sz|cz|ch|rz|dż|dź|dz)/))) {
        var d = m[1];
        if (d === 'rz') push(/[ptk]$|ch$/.test(s.slice(0, i)) ? 'ш' : 'ж');
        else push({ szcz: 'щ', sz: 'ш', cz: 'ч', ch: 'х', 'dż': 'дж', 'dź': 'дзь', dz: 'дз' }[d]);
        i += d.length; continue;
      }
      if (c === 'j') { // j + голосний = я, є, ю…; інакше й
        var nv = s[i + 1];
        if (isV(nv) && nv !== 'i' && nv !== 'y') {
          var t2 = s.slice(i + 2);
          push(nv === 'o' || nv === 'ą' ? 'йо' + (nv === 'ą' ? (nasal('', t2) || 'м') : '') : IOT[nv] + (nv === 'ę' ? (nasal('', t2) || '') : ''));
          i += 2; continue;
        }
        if (nv === 'i') { push('ї'); i += 2; continue; }
        push('й'); i++; continue;
      }
      if (c === 'i') {
        // m'якість після інших приголосних: pies → пєс, miasto → място, kiosk → кьоск
        var nx = s[i + 1];
        if (out.length && !isV(prev) && isV(nx) && nx !== 'i' && nx !== 'y') {
          var t3 = s.slice(i + 2);
          push(IOT[nx] + (nx === 'ą' ? (nasal('н', t3) ? nasal('', t3) : 'м') : nx === 'ę' ? (nasal('', t3) || '') : ''));
          i += 2; continue;
        }
        push(i > 0 && isV(prev) ? 'ї' : 'і'); i++; continue;
      }
      if (c === 'l') { // la → ля, lo → льо, lu → лю, le → ле, li → лі, l перед приголосним → ль
        var ln = s[i + 1];
        if (ln === 'a') { push('ля'); i += 2; continue; }
        if (ln === 'o') { push('льо'); i += 2; continue; }
        if (ln === 'u' || ln === 'ó') { push('лю'); i += 2; continue; }
        if (ln === 'e' || ln === 'i' || ln === 'ę' || ln === 'y') { push('л'); i++; continue; }
        push('ль'); i++; continue;
      }
      if (c === 'ą' || c === 'ę') {
        var rest = s.slice(i + 1), base = c === 'ą' ? 'о' : 'е', n = nasal(base, rest);
        push(n !== null ? n : (c === 'ą' ? 'ом' : 'е')); i++; continue;
      }
      if (PLAIN[c]) { push(PLAIN[c]); i++; continue; }
      if (c === 'w') { push(VOICELESS.test(s.slice(i + 1)) ? 'ф' : 'в'); i++; continue; }
      var C = { b: 'б', c: 'ц', 'ć': 'ць', d: 'д', f: 'ф', g: 'ґ', h: 'х', k: 'к', 'ł': 'ў', m: 'м', n: 'н', 'ń': 'нь',
                p: 'п', r: 'р', s: 'с', 'ś': 'сь', t: 'т', z: 'з', 'ź': 'зь', 'ż': 'ж', x: 'кс', q: 'к', v: 'в' };
      push(C[c] !== undefined ? C[c] : c); i++;
    }
    // оглушення в кінці слова (крім односкладових прийменників на кшталт w, z – вони окремі слова)
    if (out.length > 1 || s.length > 1) {
      var last = out[out.length - 1];
      if (DEVOICE[last]) out[out.length - 1] = DEVOICE[last];
    }
    var res = out.join('').replace(/ў/g, 'в'); // ł не оглушується: był → бив
    if (w.charAt(0) !== s.charAt(0)) res = res.charAt(0).toUpperCase() + res.slice(1);
    return res;
  }

  function translit(text) {
    return String(text).replace(/[A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż]+/g, word);
  }

  window.LANG = {
    name: 'Польська', short: 'PL', inLang: 'польською', storeKey: 'kartky-polska-v1',
    subtitle: 'Від абетки до рівня C1', sample: 'Cześć! Jak się masz?', home: '../../',
    voices: [{ code: 'pl-PL', label: 'польський' }], requireVoice: true,
    // записи всіх слів і речень (tools/make_audio.py uk/polish); без файлу → голос пристрою, якщо є
    audio: 'audio/', audioCredit: 'Записи: голос «Gosia» (Piper, дані CC0).',
    // у вправі «склади речення» перше слово пишеться з малої літери – крім назв і імен
    strip: null, keepFirst: /^(Adam|Gdańsk|Kraków|Polacy|Polska|Polski|Tatry|Wisła|Wisława|Warszaw\S*|Ukrain\S*|Lublin\S*)$/,
    translit: translit, keyboard: null,
    extraKeys: 'ą ć ę ł ń ó ś ź ż', foldAccents: true
  };
})();
