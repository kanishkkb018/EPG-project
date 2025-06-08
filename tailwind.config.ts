import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
    	container: {
    		center: true,
    		padding: '2rem',
    		screens: {
    			'2xl': '1400px'
    		}
    	},
    	extend: {
    		colors: {
    			border: 'hsl(var(--border))',
    			input: 'hsl(var(--input))',
    			ring: 'hsl(var(--ring))',
    			background: 'hsl(var(--background))',
    			foreground: 'hsl(var(--foreground))',
    			primary: {
    				DEFAULT: 'hsl(var(--primary))',
    				foreground: 'hsl(var(--primary-foreground))'
    			},
    			secondary: {
    				DEFAULT: 'hsl(var(--secondary))',
    				foreground: 'hsl(var(--secondary-foreground))'
    			},
    			destructive: {
    				DEFAULT: 'hsl(var(--destructive))',
    				foreground: 'hsl(var(--destructive-foreground))'
    			},
    			muted: {
    				DEFAULT: 'hsl(var(--muted))',
    				foreground: 'hsl(var(--muted-foreground))'
    			},
    			accent: {
    				DEFAULT: 'hsl(var(--accent))',
    				foreground: 'hsl(var(--accent-foreground))'
    			},
    			popover: {
    				DEFAULT: 'hsl(var(--popover))',
    				foreground: 'hsl(var(--popover-foreground))'
    			},
    			card: {
    				DEFAULT: 'hsl(var(--card))',
    				foreground: 'hsl(var(--card-foreground))'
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
    			},
    			stockup: '#22c55e',
    			stockdown: '#ef4444',
    			navy: {
    				'50': '#f0f2fd',
    				'100': '#e1e5fb',
    				'200': '#c3cbf6',
    				'300': '#a4b1f1',
    				'400': '#8698eb',
    				'500': '#677ee6',
    				'600': '#3d55db',
    				'700': '#3143c2',
    				'800': '#2a389f',
    				'900': '#101341',
    				'950': '#070a24'
    			},
    			brand: {
    				purple: '#9b87f5',
    				pink: '#D946EF',
    				darkblue: '#0a061f',
    				blue: '#3b82f6',
    				gold: '#FFD700',
    				green: '#116f3a',
    				lightgreen: '#75B777'
    			},
    			'rolex-green': '#006039',
    			'blue-accent': '#3B82F6'
    		},
    		borderRadius: {
    			lg: 'var(--radius)',
    			md: 'calc(var(--radius) - 2px)',
    			sm: 'calc(var(--radius) - 4px)',
    			xl: '1rem',
    			'2xl': '1.5rem'
    		},
    		keyframes: {
    			'accordion-down': {
    				from: {
    					height: '0'
    				},
    				to: {
    					height: 'var(--radix-accordion-content-height)'
    				}
    			},
    			'accordion-up': {
    				from: {
    					height: 'var(--radix-accordion-content-height)'
    				},
    				to: {
    					height: '0'
    				}
    			},
    			'fade-in': {
    				'0%': {
    					opacity: '0',
    					transform: 'translateY(10px)'
    				},
    				'100%': {
    					opacity: '1',
    					transform: 'translateY(0)'
    				}
    			},
    			'fade-out': {
    				'0%': {
    					opacity: '1',
    					transform: 'translateY(0)'
    				},
    				'100%': {
    					opacity: '0',
    					transform: 'translateY(10px)'
    				}
    			},
    			ticker: {
    				'0%': {
    					transform: 'translateX(0)'
    				},
    				'100%': {
    					transform: 'translateX(-100%)'
    				}
    			},
    			fadeIn: {
    				from: {
    					opacity: '0'
    				},
    				to: {
    					opacity: '1'
    				}
    			},
    			slideIn: {
    				from: {
    					transform: 'translateY(10px)',
    					opacity: '0'
    				},
    				to: {
    					transform: 'translateY(0)',
    					opacity: '1'
    				}
    			},
    			orbit: {
    				'0%': {
    					transform: 'rotate(0deg)'
    				},
    				'100%': {
    					transform: 'rotate(360deg)'
    				}
    			},
    			'orbit-reverse': {
    				'0%': {
    					transform: 'rotate(0deg)'
    				},
    				'100%': {
    					transform: 'rotate(-360deg)'
    				}
    			},
    			
    		},
    		animation: {
    			'accordion-down': 'accordion-down 0.2s ease-out',
    			'accordion-up': 'accordion-up 0.2s ease-out',
    			'fade-in': 'fade-in 0.3s ease-out',
    			'fade-out': 'fade-out 0.3s ease-out',
    			ticker: 'ticker 30s linear infinite',
    			'fade-in-alt': 'fadeIn 0.3s ease-out forwards',
    			'slide-in': 'slideIn 0.4s ease-out forwards',
    			first: 'moveVertical 30s ease infinite',
    			second: 'moveInCircle 20s reverse infinite',
    			third: 'moveInCircle 40s linear infinite',
    			fourth: 'moveHorizontal 40s ease infinite',
    			fifth: 'moveInCircle 20s ease infinite',
    			orbit: 'orbit var(--duration, 20s) linear infinite',
    			'orbit-reverse': 'orbit-reverse var(--duration, 20s) linear infinite',
    		},
    		backgroundImage: {
    			'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
    			'hero-pattern': 'linear-gradient(to bottom right, #0a061f, #1a103f)',
    			'feature-gradient': 'linear-gradient(to bottom, rgba(10,6,31,0.8), rgba(26,16,63,1))',
    			'card-gradient': 'linear-gradient(to bottom right, #1a1a3f, #0a061f)',
    			'green-gradient': 'linear-gradient(to right, #116f3a, #75B777)',
    			'dark-card': 'linear-gradient(to bottom right, #141429, #0a0a14)'
    		}
    	}
    },
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
