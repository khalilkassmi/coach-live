// Pont entre la page de Coach Live et le téléphone. La page ne voit que window.CoachNative.
import { Capacitor, SystemBars } from '@capacitor/core';
import { Directory, Encoding, Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { KeepAwake } from '@capacitor-community/keep-awake';
import { TextToSpeech } from '@capacitor-community/text-to-speech';
import { Printer } from '@capgo/capacitor-printer';

// La page passe-t-elle sous la barre d'état ? (non avec les anciennes WebView : la barre a alors son propre fond clair)
const underBar = () => {
  const d = document.createElement('div'); d.style.cssText = 'position:fixed;top:0;height:env(safe-area-inset-top,0px)';
  document.body.append(d); const h = d.offsetHeight; d.remove(); return h > 0;
};
const quiet = p => p.catch(e => console.warn(e && e.message || e));

if (Capacitor.isNativePlatform()) {
  window.CoachNative = {
    platform: Capacitor.getPlatform(),                       // 'android' | 'ios'
    // La voix du navigateur n'existe pas dans une app Android : on passe par celle du téléphone.
    // queueStrategy 0 : la dernière correction coupe la précédente.
    speak: (text, lang) => quiet(TextToSpeech.speak({ text, lang, rate: 1.05, queueStrategy: 0 })),
    hush: () => quiet(TextToSpeech.stop()),
    awake: on => on ? KeepAwake.keepAwake() : KeepAwake.allowSleep(),
    bars: light => quiet(SystemBars.setStyle({ style: light && underBar() ? 'DARK' : 'LIGHT' })),   // DARK = icônes claires sur fond sombre
    print: name => quiet(Printer.printWebView({ name })),
    async share(text, name) {
      const { uri } = await Filesystem.writeFile({ path: name, data: text, directory: Directory.Cache, encoding: Encoding.UTF8 });
      try { await Share.share({ files: [uri] }); } catch (e) { if (!/cancel/i.test(e.message || '')) throw e; }
    },
  };
}
