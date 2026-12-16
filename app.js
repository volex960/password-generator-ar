// مولّد كلمات السر — المنطق (يشتغل على Node كمان)
var SETS = {
  lower: 'abcdefghijklmnopqrstuvwxyz',
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  digits: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{};:,.?/'
};
var LOOKALIKE = '0O1lI|`';

function buildCharset(o) {
  o = o || {};
  var out = '';
  ['lower', 'upper', 'digits', 'symbols'].forEach(function (k) {
    if (o[k] === false) return;
    var s = SETS[k];
    if (o.noLookalike) s = s.split('').filter(function (c) { return LOOKALIKE.indexOf(c) < 0; }).join('');
    out += s;
  });
  if (o.noLookalike) out = out.split('').filter(function (c) { return LOOKALIKE.indexOf(c) < 0; }).join('');
  return out;
}

function generate(o, rand) {
  o = o || {};
  var len = Math.max(4, Math.min(64, Number(o.length) || 16));
  var cs = buildCharset(o);
  if (!cs) return '';
  var rnd = rand || function (n) {
    var a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n;
  };
  var pw = '';
  for (var i = 0; i < len; i++) pw += cs.charAt(rnd(cs.length));
  return pw;
}

function entropy(o) {
  var len = Math.max(4, Math.min(64, Number(o && o.length) || 16));
  var n = buildCharset(o).length;
  if (!n) return 0;
  return Math.round(len * Math.log2(n));
}

function strength(bits) {
  if (bits < 40) return { key: 'weak', label: 'ضعيفة' };
  if (bits < 60) return { key: 'ok', label: 'مقبولة' };
  if (bits < 80) return { key: 'good', label: 'قوية' };
  return { key: 'strong', label: 'قوية جدًا' };
}

if (typeof module !== 'undefined') module.exports = { SETS: SETS, buildCharset: buildCharset, generate: generate, entropy: entropy, strength: strength };
