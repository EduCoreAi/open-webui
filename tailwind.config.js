import typography from '@tailwindcss/typography';
import containerQuries from '@tailwindcss/container-queries';

/** @type {import('tailwindcss').Config} */
export default {
	darkMode: 'class',
	content: ['./src/**/*.{html,js,svelte,ts}'],
	theme: {
		extend: {
			colors: {
				gray: {
					50: 'var(--color-gray-50, #f8fafc)',
					100: 'var(--color-gray-100, #e2e8f0)',
					200: 'var(--color-gray-200, #cbd5e1)',
					300: 'var(--color-gray-300, #94a3b8)',
					400: 'var(--color-gray-400, #64748b)',
					500: 'var(--color-gray-500, #475569)',
					600: 'var(--color-gray-600, #334155)',
					700: 'var(--color-gray-700, #1e293b)',
					800: 'var(--color-gray-800, #2d3748)',
					850: 'var(--color-gray-850, #1e293b)',
					900: 'var(--color-gray-900, #0f172a)',
					950: 'var(--color-gray-950, #020617)'
				}
			},
			typography: {
				DEFAULT: {
					css: {
						pre: false,
						code: false,
						'pre code': false,
						'code::before': false,
						'code::after': false
					}
				}
			},
			padding: {
				'safe-bottom': 'env(safe-area-inset-bottom)'
			},
			transitionProperty: {
				width: 'width'
			}
		}
	},
	plugins: [typography, containerQuries]
};
