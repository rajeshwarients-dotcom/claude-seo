/* Rajeshwari Tools: search typo fixes + spare-part routing.
   Fixes common misspellings before a search runs (full search and the predictive dropdown),
   and sends part-code searches (e.g. "sp32", "rh 150028 piston") to the spare-parts finder. */
(function () {
  'use strict';
  var FINDER = '/pages/spare-parts';
  var MODELS = ' AAC1408 AAC2508 AB4018 AB4038 AB4068 AB6008 AB6038 AB6508 AB8008 AB8038 ABG031-3 ACN50401 ACS111242 ACS112501 ACS175241 AG110038 AG1100385 AG150028 AG200018 AG71182 AG750282 AG90028 AG900282 AG900285 AGL02301 AIW11222 AIW11223 AIW12562 AIW341302 AKT0053-3 AP140016 AP140028 APLI20151 APS1512 ARW121 ASG1061 ASG1065 ASG3101 ASG4041 ASG4042 ATG0601 AWG1001 BAS3502 BG61502 BG83502 BM2S180017 BM2S24007 BMS18007 CABLI2001 CABLI203232 CABLI203235 CABLI20428 CABLI20682 CABLI20781 CABLI20782 CACLI2026 CAGLI2120232 CAGLI2210031 CAGLI2210032 CAGLI261021 CAGLI7601 CAIWLI208 CBNLI2005 CBNLI5005 CCGLI2001 CCVLI2023011 CCVLI2025021 CDBLI203582 CDLI1211 CDLI1218 CDLI12202 CDLI12206 CDLI122061 CDLI12428 CDLI12456 CDLI20028 CDLI200528 CDLI205582 CDLI20602 CDLI206021 CDLI206681 CDLI206686 CDRLI2060152 CDRLI20652 CDRLI2065292 CFALI20112 CGSLI20126 CGSLI201262 CGSLI20128 CGSLI20561 CGSLI2066 CGSLI20662 CGSLI20882 CGTLI20301 CGTLI20328 CGTLI203285 CHTLI20018 CHTLI40028 CIDLI12206 CIDLI201668 CIDLI20558 CIDLI20668 CIDLI207686 CIDLI208682 CIDLI208688 CIDLI209686 CIDLI209687 CIRLI12015 CIRLI16178 CIRLI2028 CIWLI2001 CIWLI20100 CIWLI20105 CIWLI201056 CIWLI20135 CIWLI201356 CIWLI201751 CIWLI20208 CIWLI2035 CIWLI2038 CIWLI2040 CIWLI20401 CIWLI2045 CIWLI20451 CIWLI2050 CIWLI20501 CIWLI2055 CIWLI2065 CIWLI2085 CIWLI20851 CJSLI1008 COPLI202548 COS223558 COS243558 COS35538 COS4051 CPHT201601 CPTS201681 CPWLI2036 CRCLI2005 CRHLI201881 CRHLI202287 CRHLI202482 CRHLI202862 CRHLI21228 CRHLI212282 CRHLI222085 CRHLI26208 CRHLI262085 CRLI3403 CROSLI20021 CRSLI6508 CSDLI0442 CSDLI04425 CSDLI0458 CSDLI08025 CSGLI2004 CSLI14023 CSLI16521 CSLI1851 CSLI18513 CSSLI203083 CSTLI20018 CTLI2005 CTVLI2001 CTVLI20018 CVLI20126 CVLI201582 CWLI2025 CWLI20887 DDM28001 DP133505 DP207505 DWS10501 DWS10508 ED45658 ED50028 ED55038 ED550382 FS3216 GCS5451811 GCS5622611 GE8005 GGLI2010 HG200038 HG200047 HG200058 HG200078 HG205086 HG210065 HGLI20035 HPWR14008 HPWR15028 HPWR16008 HPWR18008 HPWR20008 HPWR25008 ID11008 ID211008 ID6808 ID7108 ID7118 ID8108 ID9008 IW10508 JAP15001 JS57028 JS80028 LMLI4020 MC14008 MF3008 MG13328 MG133281 MG2008 PDB130018 PDB13008 PDB15006 PDB170068 PDB17008 PDG5501 PL5508 PLM6001 PS2416 PSLI2028 PTWTLI20182 RGH6528 RGH9028 RGH9028-2 RGH9528 RH10506 RH150028 RH150038 RH15008 RH1600388 RS3208 RS3216 RS4508 RS4516 RS7508 RS8008 RT160028 SG11008 SPG3508 SPG4506 SPG45061 SS852 TS150078 VC14122 VC14301 ';
  var FIX = [
    [/\b(?:i|in|ing|ingc|ingco)angle\b/gi, 'ingco angle'],
    [/\b(?:i|in|inc|incc|ingc|ingco)demolition\b/gi, 'ingco demolition'],
    [/\b(?:ingo|incco|inco|ignco|engco|ingcco|igco|incgo|ingoc|inngco|ingko|imgco)\b/gi, 'ingco'],
    [/\b(?:cardless|cardles|codless|codles|codle|cordlless|cordles|cordlees|cordeless|cordlesss|corldess)\b/gi, 'cordless'],
    [/\bsprit\b/gi, 'spirit'],
    [/\b(?:mejareg|mausring|measring|mesuring|measuaring|meauring|measuring)\s+(?:tep|teb|tap)\b/gi, 'measuring tape'],
    [/\b(?:mejareg|mausring|measring|mesuring|measuaring|meauring)\b/gi, 'measuring'],
    [/\b(?:tep|teb)\b/gi, 'tape'],
    [/\b(?:leser|lazer|laiser)\b/gi, 'laser'],
    [/\b(?:armichar|armeture|armeachar|armachar|armature)\b/gi, 'rotor'],
    [/\b(?:breslesh|brushles|brusless|brushlesh)\b/gi, 'brushless'],
    [/\bmoter\b/gi, 'motor'],
    [/\b(?:battry|batery|betry|bettery|batry)\b/gi, 'battery'],
    [/\bchegar\b/gi, 'chaser'],
    [/\b(?:bacum|vaccum|vacum|vaccume|vacume)\b/gi, 'vacuum'],
    [/\bcar\s+passer\b/gi, 'car pressure washer'],
    [/\bcutt\b/gi, 'cut'],
    [/\bscroill\b/gi, 'scroll'],
    [/\brachet\b/gi, 'ratchet'],
    [/\bwrech\b/gi, 'wrench'],
    [/\bdril\b/gi, 'drill'],
    [/\bhammar\b/gi, 'hammer'],
    [/\bblover\b/gi, 'blower'],
    [/\bgrinder\s*machin\w*\b/gi, 'grinder'],
    [/\bnot\s+bult\b/gi, 'nut bolt'],
    [/\brimove\b/gi, 'remover'],
    [/\bmachi\d\b/gi, 'machine'],
    [/\bswtich\b/gi, 'switch'],
    [/\bpresure\b/gi, 'pressure'],
    [/\b([a-z]{1,6})\s+(\d{4,}[a-z0-9]*)\b/gi, function (m, a, b) { return (a + b).toUpperCase(); }]
  ];
  // Live model list: same Shopify File the hub is updated with, so new diagrams need no theme change.
  var LIST = '/cdn/shop/files/sp-models.json', KEY = 'rtSpModels';
  function addModels(arr) { if (arr && arr.length) MODELS = ' ' + arr.join(' ').toUpperCase() + ' ' + MODELS; }
  var modelsReady = (function () {
    try {
      var c = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (c && Date.now() - c.t < 3 * 3600e3) { addModels(c.m); return Promise.resolve(); }
    } catch (e) { /* no storage */ }
    if (!window.fetch) return Promise.resolve();
    return window.fetch(LIST + '?h=' + Math.floor(Date.now() / 3600e3)).then(function (r) { return r.ok ? r.json() : []; })
      .then(function (m) { addModels(m); try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), m: m })); } catch (e) {} })
      .catch(function () {});
  })();
  var SPARE_WORDS = /\b(?:spare|spares|rotor|stator|carbon\s*brush|piston|cylinder|gear\s*box|armature)\b/i;
  var SP_CODE = /(?:^|[\s-])sp\s*-?\s*\d+/i;

  function fix(q) {
    var s = String(q || '');
    for (var i = 0; i < FIX.length; i++) s = s.replace(FIX[i][0], FIX[i][1]);
    return s.replace(/\s+/g, ' ').trim();
  }
  function modelIn(q) {
    var re = /\b([A-Za-z]{1,6})\s*-?\s*(\d{3,}[A-Za-z0-9]*(?:-\d)?)\b/g, m;
    while ((m = re.exec(q))) {
      var code = (m[1] + m[2]).toUpperCase();
      if (MODELS.indexOf(' ' + code + ' ') > -1) return code;
    }
    return '';
  }
  // Where a search for q should go: a finder URL, or '' to search the store normally.
  function route(q) {
    var spare = SP_CODE.test(q) || /-sp-/i.test(q) || SPARE_WORDS.test(q);
    if (!spare) return '';
    var model = modelIn(q);
    var code = q.match(/\b([a-z]{1,6}\d{3,}[a-z0-9]*)\s*-?\s*sp\s*-?\s*(\d+)/i);
    if (code && MODELS.indexOf(' ' + code[1].toUpperCase() + ' ') > -1) {
      return FINDER + '?model=' + code[1].toUpperCase() + '&part=' + encodeURIComponent(code[1].toUpperCase() + '-SP-' + code[2]);
    }
    if (model) return FINDER + '?model=' + model;
    if (SP_CODE.test(q) && !/[a-z]{3,}/i.test(q.replace(/\bsp\b/i, ''))) {
      return FINDER + '?q=' + encodeURIComponent(q.replace(/\s+/g, ''));
    }
    return '';
  }

  // 1) Search forms anywhere on the site
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f || !f.querySelector) return;
    var action = f.getAttribute('action') || '';
    if (action.indexOf('/search') === -1) return;
    var input = f.querySelector('input[name="q"]');
    if (!input) return;
    var q = fix(input.value);
    var to = route(q);
    if (to) { e.preventDefault(); window.location.href = to; return; }
    if (q !== input.value) input.value = q;
  }, true);

  // 2) Search page opened with a misspelled or part-code query
  if (/^\/search\/?$/.test(location.pathname)) {
    var params = new URLSearchParams(location.search);
    var q0 = params.get('q') || '';
    if (q0 && !params.get('rtfix')) {
      var q1 = fix(q0), to1 = route(q1);
      if (to1) { location.replace(to1); return; }
      if (q1 !== q0) { params.set('q', q1); params.set('rtfix', '1'); location.replace('/search?' + params.toString()); return; }
      modelsReady.then(function () { var to2 = route(q1); if (to2) location.replace(to2); });
    }
  }

  // 3) Predictive search dropdown: fix the query it fetches
  if (window.fetch && !window.__rtSearchFix) {
    window.__rtSearchFix = true;
    var _fetch = window.fetch;
    window.fetch = function (input, init) {
      try {
        var url = typeof input === 'string' ? input : (input && input.url) || '';
        if (url.indexOf('/search/suggest') > -1) {
          var u = new URL(url, location.origin);
          var q = u.searchParams.get('q');
          var fq = q && fix(q);
          if (fq && fq !== q) {
            u.searchParams.set('q', fq);
            input = typeof input === 'string' ? u.pathname + u.search : new Request(u.toString(), input);
          }
        }
      } catch (err) { /* leave the request as it was */ }
      return _fetch.call(this, input, init);
    };
  }

  window.rtSearchFix = { fix: fix, route: route };
})();
