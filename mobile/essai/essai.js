// Essai automatique dans le simulateur iPhone (ajouté par essai/preparer.mjs, jamais dans l'app livrée).
// L'app analyse elle-même essai.mp4 : deux photos de l'app qui alternent 5 fois (coudes à 173° puis 59°), donc 5 répétitions de pompes
// avec plus de 40° de marge sur les seuils. Le résultat s'affiche en grand et part dans Documents/essai.json.
(async () => {
  const ATTENDU = 5, out = { ua: navigator.userAgent, erreurs: [] };
  const pause = ms => new Promise(r => setTimeout(r, ms));
  const limite = (p, ms, nom) => Promise.race([p, pause(ms).then(() => { throw new Error(nom + ' : pas de réponse en ' + ms / 1000 + ' s'); })]);
  const brut = console.error; console.error = (...a) => { out.erreurs.push(a.map(String).join(' ').slice(0, 300)); brut(...a); };
  addEventListener('error', e => out.erreurs.push('page : ' + e.message));
  const natif = (plugin, methode, options = {}) => limite(window.Capacitor.nativePromise(plugin, methode, options), 15000, plugin + '.' + methode);
  try {
    for (let i = 0; i < 60 && !window.__coach; i++) await pause(500);
    const C = window.__coach;
    out.pont = window.CoachNative ? window.CoachNative.platform : null;
    out.surface = (() => { try { return new OffscreenCanvas(1, 1).getContext('webgl2') ? 'hors écran' : 'page'; } catch (e) { return 'page'; } })();
    C.setExercise('pushup');
    const film = await (await fetch('essai/essai.mp4')).blob(), t = performance.now();
    await limite(C.analyzeFile(new File([film], 'essai.mp4', { type: 'video/mp4', lastModified: 1 })), 240000, 'analyse');
    out.secondes = Math.round((performance.now() - t) / 1000);
    out.reps = C.sess.reps.length;
    out.scores = C.sess.reps.map(r => r.score);
    out.profondeur = C.sess.reps.map(r => r.ext);
    out.rejets = C.sess.rejected;
    out.angles = C.sess.series.filter((q, i) => i % 10 === 0).map(q => q[1]).join(' ');
    out.mesures = C.sess.series.filter(q => q[1] != null).length;
    out.ecran = document.getElementById('splash').style.display === 'none' ? null : document.getElementById('splash').innerText;
    await C.loadH(); out.historique = C.H.length;
    if (window.CoachNative) {
      out.voix = await natif('TextToSpeech', 'getSupportedLanguages').then(r => r.languages.filter(l => /^fr/.test(l)), e => 'erreur : ' + e.message);
      out.eveil = await window.CoachNative.awake(true).then(() => natif('KeepAwake', 'isKeptAwake')).then(r => r.isKeptAwake, e => 'erreur : ' + e.message);
    }
  } catch (e) { out.erreurs.push('essai : ' + (e && e.message || e)); }
  out.ok = out.reps === ATTENDU;
  window.__ESSAI = out;
  const d = document.createElement('pre');
  d.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:99999;margin:0;padding:14px 14px 40px;font:12px/1.4 monospace;white-space:pre-wrap;color:#fff;background:' + (out.ok ? '#17633a' : '#8f2a12');
  d.textContent = (out.ok ? 'ESSAI RÉUSSI' : 'ESSAI RATÉ') + '\n' + JSON.stringify(out, null, 1); document.body.append(d);
  if (window.CoachNative) await natif('Filesystem', 'writeFile', { path: 'essai.json', data: JSON.stringify(out, null, 1), directory: 'DOCUMENTS', encoding: 'utf8' }).catch(e => { d.textContent += '\nécriture : ' + e.message; });
})();
