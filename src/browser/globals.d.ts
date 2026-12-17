import type { Controller, Frame } from '@mercuryworkshop/scramjet-controller';
import '@mercuryworkshop/scramjet';

declare global {
	interface GuitarScramjet {
		controller: Controller;
		frame: Frame;
		createFrame: (
			element: HTMLIFrameElement,
			onUrl?: (url: string) => void
		) => Frame;
		ready: boolean;
	}

	interface Window {
		$guitarScramjet?: GuitarScramjet;
		$guitarScramjetError?: unknown;
		$guitarScramjetInitializing?: Promise<void>;
		$guitarParticles?: () => void;
	}
	const AOS: { init(options?: Record<string, unknown>): void };
}
