import Lenis from 'lenis';
// Con movimento ridotto Lenis non si crea: lo scroll resta nativo (regola di progetto).
// shortcut: la preferenza è letta solo al caricamento; se cambia a pagina aperta serve un ricaricamento.
export const lenis: Lenis | null = matchMedia('(prefers-reduced-motion: reduce)').matches
	? null
	: new Lenis({ autoRaf: true });
