import { jsxRenderer } from 'hono/jsx-renderer'

export const renderer = jsxRenderer(({ children }) => {
  return (
    <html lang="ru">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Превращаем 100 посетителей в 12 заявок за 5 дней | EdTech воронки</title>
        <meta name="description" content="Специализируемся только на EdTech. Знаем, что конвертит. Оплата по результату — платите только за учеников." />
        
        {/* Tailwind CSS */}
        <script src="https://cdn.tailwindcss.com"></script>
        
        {/* FontAwesome Icons */}
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet" />
        
        {/* Chart.js для графиков */}
        <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
        
        {/* Axios для AJAX запросов */}
        <script src="https://cdn.jsdelivr.net/npm/axios@1.6.0/dist/axios.min.js"></script>
        
        {/* Day.js для работы с датами */}
        <script src="https://cdn.jsdelivr.net/npm/dayjs@1.11.10/dayjs.min.js"></script>
        
        {/* Inter Font - современный гуманистический шрифт */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
        
        {/* Google Analytics 4 - готово для подключения */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
        <script dangerouslySetInnerHTML={{__html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-XXXXXXXXXX');
          
          // Функция для отправки событий
          function trackEvent(action, category, label, value) {
            if (typeof gtag !== 'undefined') {
              gtag('event', action, {
                event_category: category,
                event_label: label,
                value: value
              });
            }
            console.log('Event tracked:', action, category, label, value);
          }
        `}} />
        
        {/* Custom CSS */}
        <link href="/static/style.css" rel="stylesheet" />
        
        {/* Tailwind Config для современной палитры */}
        <script dangerouslySetInnerHTML={{__html: `
          tailwind.config = {
            theme: {
              extend: {
                colors: {
                  // Современная палитра с градиентами
                  primary: {
                    50: '#F0F9FF',
                    100: '#E0F2FE', 
                    500: '#0EA5E9',
                    600: '#0284C7',
                    700: '#0369A1',
                    900: '#0C4A6E'
                  },
                  accent: {
                    400: '#818CF8',
                    500: '#6366F1', 
                    600: '#4F46E5',
                    700: '#4338CA'
                  },
                  success: {
                    400: '#4ADE80',
                    500: '#22C55E',
                    600: '#16A34A'
                  },
                  warning: {
                    400: '#FBBF24',
                    500: '#F59E0B'
                  },
                  dark: {
                    50: '#F8FAFC',
                    100: '#F1F5F9',
                    200: '#E2E8F0',
                    800: '#1E293B',
                    900: '#0F172A'
                  },
                  glass: 'rgba(255, 255, 255, 0.1)'
                },
                fontFamily: {
                  'display': ['Inter', 'system-ui', 'sans-serif'],
                  'body': ['Inter', 'system-ui', 'sans-serif']
                },
                animation: {
                  'fade-in-up': 'fadeInUp 0.8s ease-in-out',
                  'fade-in-left': 'fadeInLeft 0.6s ease-in-out',
                  'fade-in-right': 'fadeInRight 0.6s ease-in-out',
                  'bounce-subtle': 'bounceSubtle 2s infinite',
                  'pulse-slow': 'pulse 3s infinite',
                  'float': 'float 3s ease-in-out infinite',
                  'glow': 'glow 2s ease-in-out infinite alternate',
                  'slide-up': 'slideUp 0.6s ease-in-out',
                  'scale-in': 'scaleIn 0.4s ease-in-out'
                },
                backgroundImage: {
                  'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                  'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
                  'hero-pattern': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  'glass': 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))'
                },
                backdropBlur: {
                  'xs': '2px',
                  'sm': '4px',
                  'md': '8px'
                },
                boxShadow: {
                  'glow': '0 0 20px rgba(99, 102, 241, 0.4)',
                  'glow-lg': '0 0 40px rgba(99, 102, 241, 0.6)',
                  'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                  'card-hover': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
                }
              }
            }
          }
        `}} />
      </head>
      <body className="font-sans text-dark bg-white">
        {children}
      </body>
    </html>
  )
})
