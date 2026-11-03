import type { Config } from "tailwindcss";

/** Colour helper backed by CSS custom properties (supports Tailwind opacity). */
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
    darkMode: ["class"],
    content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
  	extend: {
  		colors: {
  			// Public-site / marketing palette
  			bg: v("pk-bg"),
  			sf: v("pk-sf"),
  			mut: v("pk-mut"),
  			sun: v("pk-sun"),
  			sun2: v("pk-sun2"),
  			sky: v("pk-sky"),
  			sky2: v("pk-sky2"),
  			red: v("pk-red"),
  			// App palette (kept compatible with the existing dashboard)
  			surface: v("app-surface"),
  			cream: v("app-cream"),
  			ink: {
  				DEFAULT: v("app-ink"),
  				soft: v("app-ink-soft"),
  			},
  			line: v("app-line"),
  			leaf: {
  				DEFAULT: v("app-leaf"),
  				light: v("app-leaf-light"),
  				soft: v("app-leaf-soft"),
  			},
  			limeAccent: v("app-lime"),
  			amberAccent: v("app-amber"),
  			mutedInk: v("app-muted"),
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			},
  			sidebar: {
  				DEFAULT: 'hsl(var(--sidebar-background))',
  				foreground: 'hsl(var(--sidebar-foreground))',
  				primary: 'hsl(var(--sidebar-primary))',
  				'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
  				accent: 'hsl(var(--sidebar-accent))',
  				'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
  				border: 'hsl(var(--sidebar-border))',
  				ring: 'hsl(var(--sidebar-ring))'
  			}
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
    		fontFamily: {
    			sans: [
    				'var(--font-lexend)',
    				'Lexend',
    				'ui-sans-serif',
    				'system-ui',
    				'sans-serif'
    			],
    			display: [
    				'var(--font-display)',
    				'"Bricolage Grotesque"',
    				'ui-sans-serif',
    				'system-ui',
    				'sans-serif'
    			],
    			hand: [
    				'var(--font-hand)',
    				'Caveat',
    				'cursive'
    			],
    			mono: [
    				'var(--font-geist-mono)',
    				'ui-monospace',
    				'monospace'
    			]
    		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
