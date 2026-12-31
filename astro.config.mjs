// @ts-check
import { defineSubject } from '@computer-science-practice/toolkit';

export default defineSubject({
	slug: 'sistemas-operativos',
	parts: [
		{ label: { es: 'Conocer el sistema', en: 'Getting to know the system' }, topics: [1, 2] },
		{ label: { es: 'La terminal', en: 'The terminal' }, topics: [3, 4, 5] },
		{ label: { es: 'Procesos', en: 'Processes' }, topics: [6, 7, 8, 9, 10] },
		{ label: { es: 'Memoria', en: 'Memory' }, topics: [11, 12, 13] },
		{ label: { es: 'Archivos y dispositivos', en: 'Files and devices' }, topics: [14, 15, 16, 17, 18] },
		{ label: { es: 'Coordinar procesos', en: 'Coordinating processes' }, topics: [19, 20, 21, 22, 23] },
	],
	system: true,
	name: { es: 'Sistemas Operativos', en: 'Operating Systems' },
	starlight: {
		customCss: [
			'./src/styles/sistemas-operativos.css',
		],
	},
	description: {
		es: 'Qué hace Linux mientras tus programas funcionan y cómo pedírselo: la terminal, los guiones, y procesos, memoria, archivos e hilos desde C, con una terminal en la propia página.',
		en: 'What Linux does while your programs run and how to ask for it: the terminal, scripts, and processes, memory, files and threads from C, with a terminal on the page itself.',
	},
});
