import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Con movimento ridotto Lenis non si crea: lo scroll resta nativo (regola di progetto).
// shortcut: la preferenza è letta solo al caricamento; se cambia a pagina aperta serve un ricaricamento.
// Importato da Base.astro, Tenda e Footer (newsletter). Istruzione: prova slide scrub newsletter.
const ridotto = matchMedia('(prefers-reduced-motion: reduce)').matches;

gsap.registerPlugin(ScrollTrigger);

export const lenis: Lenis | null = ridotto ? null : new Lenis({ autoRaf: false });

// Lenis guida il ticker GSAP così ScrollTrigger resta allineato allo scroll fluido.
if (lenis) {
	lenis.on('scroll', ScrollTrigger.update);
	gsap.ticker.add((time) => {
		lenis.raf(time * 1000);
	});
	gsap.ticker.lagSmoothing(0);
}
