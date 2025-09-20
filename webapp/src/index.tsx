import { Hono } from 'hono'
import { renderer } from './renderer'

const app = new Hono()

app.use(renderer)

// Главная страница - лендинг
// API роуты для обработки форм
app.post('/api/audit', async (c) => {
  try {
    const data = await c.req.json()
    
    // Здесь можно добавить интеграцию с CRM, email-уведомлениями
    console.log('Audit request received:', data)
    
    // Имитация отправки в CRM или email сервис
    // await sendToCRM(data)
    // await sendNotificationEmail(data)
    
    return c.json({ 
      success: true, 
      message: 'Заявка принята! Мы свяжемся с вами в течение 24 часов.',
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    return c.json({ 
      success: false, 
      message: 'Произошла ошибка при отправке заявки' 
    }, 500)
  }
})

app.post('/api/offer', async (c) => {
  try {
    const data = await c.req.json()
    
    console.log('Offer request received:', data)
    
    return c.json({ 
      success: true, 
      message: 'Заявка принята! Мы свяжемся с вами в течение 2 часов.',
      offer_type: data.offer_type,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    return c.json({ 
      success: false, 
      message: 'Произошла ошибка при отправке заявки' 
    }, 500)
  }
})

// Главная страница
app.get('/', (c) => {
  return c.render(
    <div className="min-h-screen">
      {/* Modern Header с glass-эффектом */}
      <header className="fixed top-0 w-full glass backdrop-blur-md border-b border-white/20 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-18">
            <div className="flex items-center space-x-3">
              {/* Современный логотип с градиентом */}
              <div className="w-10 h-10 bg-gradient-to-br from-accent-500 to-primary-500 rounded-xl flex items-center justify-center">
                <i className="fas fa-chart-line text-white text-lg"></i>
              </div>
              <div>
                <span className="text-xl font-bold font-display bg-gradient-to-r from-accent-600 to-primary-600 bg-clip-text text-transparent">
                  ConvertEDU
                </span>
                <div className="text-xs text-dark-600">EdTech Performance Agency</div>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#process" className="nav-link text-dark-700 hover:text-accent-500 transition-all duration-300 font-medium">
                Процесс
              </a>
              <a href="#results" className="nav-link text-dark-700 hover:text-accent-500 transition-all duration-300 font-medium">
                Результаты
              </a>
              <a href="#calculator" className="nav-link text-dark-700 hover:text-accent-500 transition-all duration-300 font-medium">
                Калькулятор
              </a>
              
              <button 
                className="bg-gradient-to-r from-accent-500 to-primary-500 text-white px-6 py-3 rounded-xl hover:shadow-glow transition-all duration-300 font-semibold group"
                onclick="document.getElementById('audit-modal').classList.remove('hidden')"
              >
                <span className="group-hover:scale-105 transition-transform duration-200 inline-block">
                  Бесплатный аудит
                </span>
              </button>
            </div>
            
            {/* Mobile menu button */}
            <div className="md:hidden">
              <button className="text-dark-700 hover:text-accent-500 transition-colors">
                <i className="fas fa-bars text-xl"></i>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Modern Hero Section с градиентами и анимациями */}
      <section className="relative pt-20 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 gradient-mesh opacity-10"></div>
        
        {/* SVG Decorative Elements */}
        <div className="absolute top-10 left-10 w-20 h-20 animate-float">
          <svg viewBox="0 0 200 200" className="w-full h-full text-accent-400/30">
            <circle cx="100" cy="100" r="80" fill="currentColor" />
          </svg>
        </div>
        <div className="absolute bottom-10 right-10 w-32 h-32 animate-float" style={{"animation-delay": "1s"}}>
          <svg viewBox="0 0 200 200" className="w-full h-full text-primary-400/20">
            <polygon points="100,20 180,180 20,180" fill="currentColor" />
          </svg>
        </div>
        
        {/* Floating Dots Pattern */}
        <div className="absolute inset-0">
          {Array.from({length: 20}).map((_, i) => (
            <div 
              key={i}
              className="absolute w-2 h-2 bg-accent-400/20 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`
              }}
            ></div>
          ))}
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Левая колонка - Content */}
            <div className="space-y-10 animate-fade-in-left">
              {/* Badge */}
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-accent-500/10 to-primary-500/10 backdrop-blur-sm rounded-full px-4 py-2 border border-accent-500/20">
                <div className="w-2 h-2 bg-success-400 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-accent-700">EdTech Performance Agency</span>
              </div>

              {/* Главный заголовок */}
              <div className="space-y-6">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-black font-display leading-tight">
                  Получите первые&nbsp;
                  <span className="bg-gradient-to-r from-success-400 to-success-600 bg-clip-text text-transparent"> 
                    платные заявки
                  </span> 
                  <br />за&nbsp;
                  <span className="bg-gradient-to-r from-accent-500 via-primary-500 to-accent-600 bg-clip-text text-transparent highlighted-text">
                    5 дней
                  </span>
                </h1>
                
                <div className="text-lg text-dark-600 space-y-2 font-medium">
                  <p className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-accent-500 rounded-full"></span>
                    <span><strong>Только EdTech</strong> — конверсия <span className="text-red-500 font-bold">2% → 10%</span></span>
                  </p>
                  <p className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-success-500 rounded-full"></span>
                    <span className="text-success-600 font-bold">Реальный кейс: +387% выручки за 2 месяца</span>
                  </p>
                  <p className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-primary-500 rounded-full"></span>
                    <span><strong>49k + % с учеников</strong> — платите только за результат</span>
                  </p>
                </div>
              </div>

              {/* CTA Section */}
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  <button 
                    className="group bg-gradient-to-r from-accent-500 to-primary-500 text-white text-lg px-8 py-4 rounded-2xl hover:shadow-glow-lg transition-all duration-300 font-bold relative overflow-hidden"
                    onclick="document.getElementById('audit-modal').classList.remove('hidden')"
                  >
                    <span className="relative z-10 flex items-center justify-center">
                      <i className="fas fa-rocket mr-3 group-hover:animate-bounce"></i>
                      Получить аудит за 24 часа
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-accent-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </button>
                  
                  <button 
                    className="group text-accent-600 border-2 border-accent-200 px-6 py-4 rounded-2xl hover:border-accent-400 hover:bg-accent-50 transition-all duration-300 font-semibold"
                    onclick="scrollToCalculator()"
                  >
                    <i className="fas fa-calculator mr-2 group-hover:scale-110 transition-transform"></i>
                    Рассчитать потери
                  </button>
                </div>
                
                <div className="flex items-center space-x-6 text-sm text-dark-500">
                  <div className="flex items-center space-x-2">
                    <i className="fas fa-clock text-warning-400"></i>
                    <span>Анализ за 24 часа</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <i className="fas fa-shield-alt text-success-400"></i>
                    <span>Без навязывания</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <i className="fas fa-target text-accent-400"></i>
                    <span>Персональные рекомендации</span>
                  </div>
                </div>
              </div>

              {/* Social Proof */}
              <div className="glass-dark rounded-3xl p-6 border border-white/10">
                <p className="text-dark-700 font-medium">
                  <i className="fas fa-quote-left text-accent-500 mr-3"></i>
                  Мы проанализировали <strong className="text-accent-600">200+ воронок</strong> онлайн-школ
                  и знаем <strong className="text-success-600">50 точек роста</strong> конверсии
                </p>
              </div>
            </div>

            {/* Правая колонка - Interactive Calculator */}
            <div className="relative animate-fade-in-right" style={{"animation-delay": "0.3s"}}>
              {/* Main Calculator Card */}
              <div className="glass backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-card-hover hover-lift relative group calculator-card">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-accent-500/20 to-primary-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center space-x-3 mb-8">
                    <div className="w-12 h-12 bg-gradient-to-br from-accent-500 to-primary-500 rounded-2xl flex items-center justify-center">
                      <i className="fas fa-calculator text-white text-xl"></i>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-dark-800">Калькулятор потерь</h3>
                      <p className="text-dark-500 text-sm">Посчитайте упущенную прибыль</p>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <label className="block text-sm font-semibold text-dark-700">
                        Посетителей в месяц
                      </label>
                      <input 
                        type="number" 
                        className="w-full px-4 py-4 bg-white/50 border border-white/30 rounded-xl focus:ring-2 focus:ring-accent-400 focus:border-transparent transition-all backdrop-blur-sm"
                        placeholder="10,000"
                        id="traffic-input"
                        oninput="calculateLoss()"
                      />
                    </div>
                    
                    <div className="space-y-3">
                      <label className="block text-sm font-semibold text-dark-700">
                        Средний чек курса (₽)
                      </label>
                      <input 
                        type="number" 
                        className="w-full px-4 py-4 bg-white/50 border border-white/30 rounded-xl focus:ring-2 focus:ring-accent-400 focus:border-transparent transition-all backdrop-blur-sm"
                        placeholder="25,000"
                        id="price-input"
                        oninput="calculateLoss()"
                      />
                    </div>

                    {/* Result Card */}
                    <div className="bg-gradient-to-r from-red-50 to-red-100 rounded-2xl p-6 border-l-4 border-red-400">
                      <div className="text-center space-y-3">
                        <div className="text-sm text-dark-600">Вы теряете каждый месяц:</div>
                        <div className="text-4xl font-black text-red-600 counter" id="loss-amount">
                          1 750 000 ₽
                        </div>
                        <div className="text-xs text-dark-500">из-за низкой конверсии воронки</div>
                      </div>
                    </div>

                    <button 
                      className="w-full bg-gradient-to-r from-success-500 to-success-600 text-white py-4 rounded-xl font-bold hover:shadow-glow transition-all duration-300 group"
                      onclick="scrollToCalculator()"
                    >
                      <span className="group-hover:scale-105 transition-transform duration-200 inline-block">
                        Подробный расчёт ↓
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Floating Badges */}
              <div className="absolute -top-6 -right-6 bg-gradient-to-r from-success-400 to-success-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg animate-bounce-subtle">
                <i className="fas fa-arrow-up mr-2"></i>
                +387% выручки
              </div>
              <div className="absolute -bottom-6 -left-6 bg-gradient-to-r from-accent-400 to-primary-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg animate-pulse-slow">
                <i className="fas fa-clock mr-2"></i>
                5 дней
              </div>
              <div className="absolute top-1/2 -left-8 bg-gradient-to-r from-accent-400 to-accent-500 text-white px-3 py-2 rounded-full text-xs font-bold shadow-lg animate-float" style={{"animation-delay": "2s"}}>
                <i className="fas fa-target mr-1"></i>
                10% конверсия
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 animate-fade-in-up" style={{"animation-delay": "0.6s"}}>
            <div className="stat-card text-center p-6 rounded-2xl">
              <div className="bg-gradient-to-br from-accent-500 to-primary-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 icon-bounce">
                <i className="fas fa-percentage text-white text-xl"></i>
              </div>
              <div className="text-3xl font-black text-accent-600 counter">8-12%</div>
              <div className="text-sm text-dark-500 font-medium">Наша конверсия</div>
            </div>
            <div className="stat-card text-center p-6 rounded-2xl">
              <div className="bg-gradient-to-br from-success-400 to-success-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 icon-bounce">
                <i className="fas fa-rocket text-white text-xl"></i>
              </div>
              <div className="text-3xl font-black text-success-600 counter">5 дней</div>
              <div className="text-sm text-dark-500 font-medium">До результата</div>
            </div>
            <div className="stat-card text-center p-6 rounded-2xl">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 icon-bounce">
                <i className="fas fa-chart-bar text-white text-xl"></i>
              </div>
              <div className="text-3xl font-black text-purple-600 counter">200+</div>
              <div className="text-sm text-dark-500 font-medium">Воронок изучено</div>
            </div>
            <div className="stat-card text-center p-6 rounded-2xl">
              <div className="bg-gradient-to-br from-warning-400 to-orange-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 icon-bounce">
                <i className="fas fa-trophy text-white text-xl"></i>
              </div>
              <div className="text-3xl font-black text-warning-500 counter">400%</div>
              <div className="text-sm text-dark-500 font-medium">Средний ROI</div>
            </div>
          </div>
        </div>
      </section>

      {/* Модальное окно для аудита */}
      <div id="audit-modal" className="hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-dark">Бесплатный аудит</h3>
            <button onclick="document.getElementById('audit-modal').classList.add('hidden')" className="text-gray-400 hover:text-gray-600">
              <i className="fas fa-times text-xl"></i>
            </button>
          </div>

          <form className="space-y-4" onsubmit="submitAudit(event)">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Сайт вашей школы</label>
              <input 
                type="url" 
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                placeholder="https://your-school.com"
                name="website"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Трафик в месяц</label>
              <input 
                type="number" 
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                placeholder="10000"
                name="traffic"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Telegram для связи</label>
              <input 
                type="text" 
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                placeholder="@username"
                name="telegram"
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-primary-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              <i className="fas fa-video mr-2"></i>
              Получить видео-разбор воронки
            </button>
          </form>

          <div className="mt-6 space-y-2 text-sm text-gray-600">
            <div className="flex items-center">
              <i className="fas fa-check text-success mr-2"></i>
              Анализируем воронку (1 день)
            </div>
            <div className="flex items-center">
              <i className="fas fa-check text-success mr-2"></i>
              Записываем персональное видео (5-7 минут)
            </div>
            <div className="flex items-center">
              <i className="fas fa-check text-success mr-2"></i>
              Показываем 10+ точек роста
            </div>
            <div className="flex items-center">
              <i className="fas fa-check text-success mr-2"></i>
              Без навязывания и продаж
            </div>
          </div>
        </div>
      </div>

      {/* Блок "Проблема" - Узнаёте свою ситуацию? */}
      <section id="problems" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-dark mb-6">
              Узнаёте свою ситуацию?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Отметьте пункты, которые знакомы вашей онлайн-школе
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Левая колонка - чек-лист проблем */}
            <div className="space-y-4">
              <div className="bg-lightgray p-6 rounded-2xl space-y-4">
                <div
                  className="flex items-start space-x-4 cursor-pointer problem-item"
                  onClick={(e) => {
                    // Toggle checkbox and result block
                    const checkbox = (e.target as HTMLElement).closest('.problem-item')?.querySelector('input[type="checkbox"]') as HTMLInputElement;
                    if (checkbox) checkbox.checked = !checkbox.checked;
                    // Count checked
                    const checkedProblems = document.querySelectorAll('.problem-item input:checked').length;
                    const resultBlock = document.getElementById('problem-result');
                    if (resultBlock) {
                      if (checkedProblems > 0) resultBlock.classList.remove('hidden');
                      else resultBlock.classList.add('hidden');
                    }
                  }}
                >
                  <div className="flex-shrink-0 mt-1">
                    <input
                      type="checkbox"
                      className="w-5 h-5 text-accent rounded focus:ring-accent"
                      onClick={(e) => {
                        e.stopPropagation();
                        const checkbox = e.target as HTMLInputElement;
                        checkbox.checked = !checkbox.checked;
                        const checkedProblems = document.querySelectorAll('.problem-item input:checked').length;
                        const resultBlock = document.getElementById('problem-result');
                        if (resultBlock) {
                          if (checkedProblems > 0) resultBlock.classList.remove('hidden');
                          else resultBlock.classList.add('hidden');
                        }
                      }}
                    />
                  </div>
                  <div>
                    <p className="text-gray-800">
                      <strong>Тратите 500к+ на рекламу</strong>, но конверсия лендинга 2-3%
                    </p>
                  </div>
                </div>

                <div
                  className="flex items-start space-x-4 cursor-pointer problem-item"
                  onClick={(e) => {
                    const checkbox = (e.target as HTMLElement).closest('.problem-item')?.querySelector('input[type="checkbox"]') as HTMLInputElement;
                    if (checkbox) checkbox.checked = !checkbox.checked;
                    const checkedProblems = document.querySelectorAll('.problem-item input:checked').length;
                    const resultBlock = document.getElementById('problem-result');
                    if (resultBlock) {
                      if (checkedProblems > 0) resultBlock.classList.remove('hidden');
                      else resultBlock.classList.add('hidden');
                    }
                  }}
                >
                  <div className="flex-shrink-0 mt-1">
                    <input
                      type="checkbox"
                      className="w-5 h-5 text-accent rounded focus:ring-accent"
                      onClick={(e) => {
                        e.stopPropagation();
                        const checkbox = e.target as HTMLInputElement;
                        checkbox.checked = !checkbox.checked;
                        const checkedProblems = document.querySelectorAll('.problem-item input:checked').length;
                        const resultBlock = document.getElementById('problem-result');
                        if (resultBlock) {
                          if (checkedProblems > 0) resultBlock.classList.remove('hidden');
                          else resultBlock.classList.add('hidden');
                        }
                      }}
                    />
                  </div>
                  <div>
                    <p className="text-gray-800">
                      Таргетолог говорит <em>"проблема в лендинге"</em>, веб-студия — <em>"проблема в трафике"</em>
                    </p>
                  </div>
                </div>

                <div
                  className="flex items-start space-x-4 cursor-pointer problem-item"
                  onClick={(e) => {
                    const checkbox = (e.target as HTMLElement).closest('.problem-item')?.querySelector('input[type="checkbox"]') as HTMLInputElement;
                    if (checkbox) checkbox.checked = !checkbox.checked;
                    const checkedProblems = document.querySelectorAll('.problem-item input:checked').length;
                    const resultBlock = document.getElementById('problem-result');
                    if (resultBlock) {
                      if (checkedProblems > 0) resultBlock.classList.remove('hidden');
                      else resultBlock.classList.add('hidden');
                    }
                  }}
                >
                  <div className="flex-shrink-0 mt-1">
                    <input
                      type="checkbox"
                      className="w-5 h-5 text-accent rounded focus:ring-accent"
                      onClick={(e) => {
                        e.stopPropagation();
                        const checkbox = e.target as HTMLInputElement;
                        checkbox.checked = !checkbox.checked;
                        const checkedProblems = document.querySelectorAll('.problem-item input:checked').length;
                        const resultBlock = document.getElementById('problem-result');
                        if (resultBlock) {
                          if (checkedProblems > 0) resultBlock.classList.remove('hidden');
                          else resultBlock.classList.add('hidden');
                        }
                      }}
                    />
                  </div>
                  <div>
                    <p className="text-gray-800">
                      <strong>70% регистраций</strong> не доходят до вебинара
                    </p>
                  </div>
                </div>

                <div
                  className="flex items-start space-x-4 cursor-pointer problem-item"
                  onClick={(e) => {
                    const checkbox = (e.target as HTMLElement).closest('.problem-item')?.querySelector('input[type="checkbox"]') as HTMLInputElement;
                    if (checkbox) checkbox.checked = !checkbox.checked;
                    const checkedProblems = document.querySelectorAll('.problem-item input:checked').length;
                    const resultBlock = document.getElementById('problem-result');
                    if (resultBlock) {
                      if (checkedProblems > 0) resultBlock.classList.remove('hidden');
                      else resultBlock.classList.add('hidden');
                    }
                  }}
                >
                  <div className="flex-shrink-0 mt-1">
                    <input
                      type="checkbox"
                      className="w-5 h-5 text-accent rounded focus:ring-accent"
                      onClick={(e) => {
                        e.stopPropagation();
                        const checkbox = e.target as HTMLInputElement;
                        checkbox.checked = !checkbox.checked;
                        const checkedProblems = document.querySelectorAll('.problem-item input:checked').length;
                        const resultBlock = document.getElementById('problem-result');
                        if (resultBlock) {
                          if (checkedProblems > 0) resultBlock.classList.remove('hidden');
                          else resultBlock.classList.add('hidden');
                        }
                      }}
                    />
                  </div>
                  <div>
                    <p className="text-gray-800">
                      Нет понимания, <strong>где теряются лиды</strong>
                    </p>
                  </div>
                </div>

                <div
                  className="flex items-start space-x-4 cursor-pointer problem-item"
                  onClick={(e) => {
                    const checkbox = (e.target as HTMLElement).closest('.problem-item')?.querySelector('input[type="checkbox"]') as HTMLInputElement;
                    if (checkbox) checkbox.checked = !checkbox.checked;
                    const checkedProblems = document.querySelectorAll('.problem-item input:checked').length;
                    const resultBlock = document.getElementById('problem-result');
                    if (resultBlock) {
                      if (checkedProblems > 0) resultBlock.classList.remove('hidden');
                      else resultBlock.classList.add('hidden');
                    }
                  }}
                >
                  <div className="flex-shrink-0 mt-1">
                    <input
                      type="checkbox"
                      className="w-5 h-5 text-accent rounded focus:ring-accent"
                      onClick={(e) => {
                        e.stopPropagation();
                        const checkbox = e.target as HTMLInputElement;
                        checkbox.checked = !checkbox.checked;
                        const checkedProblems = document.querySelectorAll('.problem-item input:checked').length;
                        const resultBlock = document.getElementById('problem-result');
                        if (resultBlock) {
                          if (checkedProblems > 0) resultBlock.classList.remove('hidden');
                          else resultBlock.classList.add('hidden');
                        }
                      }}
                    />
                  </div>
                  <div>
                    <p className="text-gray-800">
                      Конкуренты с <strong>худшим продуктом</strong> продают больше
                    </p>
                  </div>
                </div>
              </div>

              <div id="problem-result" className="hidden bg-red-50 border-l-4 border-red-500 p-6 rounded-r-xl">
                <div className="flex items-center space-x-3">
                  <i className="fas fa-exclamation-triangle text-red-500 text-xl"></i>
                  <div>
                    <h3 className="font-bold text-red-800">Диагноз: неэффективная воронка</h3>
                    <p className="text-red-700 text-sm mt-1">
                      Каждый отмеченный пункт стоит вам минимум 200-300к рублей в месяц
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Правая колонка - калькулятор потерь */}
            <div id="calculator" className="bg-white border-2 border-gray-200 rounded-3xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-dark mb-6 text-center">
                <i className="fas fa-calculator text-red-500 mr-3"></i>
                Калькулятор потерь
              </h3>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Ваш трафик в месяц
                  </label>
                  <input 
                    type="range"
                    min="1000"
                    max="50000" 
                    step="1000"
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-accent"
                    id="traffic-slider"
                    oninput="updateCalculator()"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>1K</span>
                    <span id="traffic-display" className="font-bold text-accent">10K</span>
                    <span>50K</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Текущая конверсия
                  </label>
                  <input 
                    type="range"
                    min="1"
                    max="5" 
                    step="0.1"
                    value="2"
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-500"
                    id="conversion-slider"
                    oninput="updateCalculator()"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>1%</span>
                    <span id="conversion-display" className="font-bold text-red-500">2%</span>
                    <span>5%</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Средний чек курса
                  </label>
                  <select 
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent bg-white"
                    id="price-select"
                    onchange="updateCalculator()"
                  >
                    <option value="15000">15 000 ₽ - мини-курсы</option>
                    <option value="25000" selected>25 000 ₽ - базовые курсы</option>
                    <option value="50000">50 000 ₽ - продвинутые</option>
                    <option value="100000">100 000 ₽ - премиум</option>
                    <option value="200000">200 000 ₽ - интенсивы</option>
                  </select>
                </div>

                {/* Результат расчета */}
                <div className="bg-gradient-to-r from-red-50 to-red-100 rounded-xl p-6 border-l-4 border-red-500">
                  <div className="text-center space-y-3">
                    <div className="text-sm text-gray-600">Вы теряете каждый месяц:</div>
                    <div className="text-4xl font-bold text-red-600" id="monthly-loss">
                      1 750 000 ₽
                    </div>
                    <div className="text-xs text-gray-500">из-за плохой конверсии воронки</div>
                    
                    <div className="mt-4 pt-4 border-t border-red-200">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="text-center">
                          <div className="font-bold text-red-600" id="current-sales">0</div>
                          <div className="text-gray-600">Сейчас продаж</div>
                        </div>
                        <div className="text-center">
                          <div className="font-bold text-success" id="potential-sales">0</div>
                          <div className="text-gray-600">Могли бы иметь</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <button 
                  className="w-full bg-accent-400 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all duration-300 transform hover:-translate-y-1"
                  onclick="document.getElementById('audit-modal').classList.remove('hidden')"
                >
                  <i className="fas fa-rocket mr-2"></i>
                  Исправить за 5 дней
                </button>
              </div>
            </div>
          </div>

          {/* Статистика под калькулятором */}
          <div className="mt-16 grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 border-2 border-accent/20 bg-lightgray rounded-2xl">
              <div className="text-3xl font-bold text-red-500 mb-2">2-3%</div>
              <div className="text-gray-600">Средняя конверсия в EdTech</div>
            </div>
            <div className="text-center p-6 border-2 border-accent/20 bg-lightgray rounded-2xl">
              <div className="text-3xl font-bold text-success mb-2">8-12%</div>
              <div className="text-gray-600">Наши показатели</div>
            </div>
            <div className="text-center p-6 border-2 border-accent/20 bg-lightgray rounded-2xl">
              <div className="text-3xl font-bold text-accent mb-2">400%</div>
              <div className="text-gray-600">Средний ROI проектов</div>
            </div>
          </div>
        </div>
      </section>

      {/* Решение - Система CONVERT-12 */}
      <section id="solution" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-lightgray to-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-dark mb-6">
              Система <span className="text-accent">CONVERT-12</span> для онлайн-школ
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Не абстрактные обещания, а конкретная схема с проверенными цифрами
            </p>
          </div>

          {/* Схема воронки */}
          <div className="bg-white rounded-3xl p-10 shadow-lg mb-16">
            <div className="flex flex-wrap justify-center items-center gap-2">
              {/* Реклама */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-3">
                  <i className="fas fa-bullhorn text-red-600 text-2xl"></i>
                </div>
                <div className="text-center">
                  <div className="font-bold text-dark">Реклама</div>
                  <div className="text-sm text-gray-500">Входящий трафик</div>
                </div>
              </div>

              <div className="hidden md:block">
                <i className="fas fa-arrow-right text-gray-300 text-2xl"></i>
              </div>

              {/* Квиз */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                  <i className="fas fa-question-circle text-blue-600 text-2xl"></i>
                </div>
                <div className="text-center">
                  <div className="font-bold text-dark">Квиз-сегментация</div>
                  <div className="text-sm text-success font-semibold">+40% к конверсии</div>
                </div>
              </div>

              <div className="hidden md:block">
                <i className="fas fa-arrow-right text-gray-300 text-2xl"></i>
              </div>

              {/* Лендинг */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-3">
                  <i className="fas fa-desktop text-green-600 text-2xl"></i>
                </div>
                <div className="text-center">
                  <div className="font-bold text-dark">Лендинг</div>
                  <div className="text-sm text-success font-semibold">8-12% конверсия</div>
                </div>
              </div>

              <div className="hidden md:block">
                <i className="fas fa-arrow-right text-gray-300 text-2xl"></i>
              </div>

              {/* Бот */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mb-3">
                  <i className="fas fa-robot text-purple-600 text-2xl"></i>
                </div>
                <div className="text-center">
                  <div className="font-bold text-dark">Бот-прогрев</div>
                  <div className="text-sm text-success font-semibold">+60% доходимость</div>
                </div>
              </div>

              <div className="hidden md:block">
                <i className="fas fa-arrow-right text-gray-300 text-2xl"></i>
              </div>

              {/* Вебинар */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mb-3">
                  <i className="fas fa-video text-yellow-600 text-2xl"></i>
                </div>
                <div className="text-center">
                  <div className="font-bold text-dark">Вебинар</div>
                  <div className="text-sm text-gray-500">Презентация продукта</div>
                </div>
              </div>

              <div className="hidden md:block">
                <i className="fas fa-arrow-right text-gray-300 text-2xl"></i>
              </div>

              {/* Автоследование */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mb-3">
                  <i className="fas fa-envelope-open-text text-indigo-600 text-2xl"></i>
                </div>
                <div className="text-center">
                  <div className="font-bold text-dark">Автоследование</div>
                  <div className="text-sm text-success font-semibold">+25% продаж</div>
                </div>
              </div>

              <div className="hidden md:block">
                <i className="fas fa-arrow-right text-gray-300 text-2xl"></i>
              </div>

              {/* Продажа */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-3">
                  <i className="fas fa-hand-holding-usd text-green-600 text-2xl"></i>
                </div>
                <div className="text-center">
                  <div className="font-bold text-dark">Продажа</div>
                  <div className="text-sm text-gray-500">Довольный ученик</div>
                </div>
              </div>
            </div>
          </div>

          {/* Таблица "Почему мы" */}
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <h3 className="text-3xl font-bold text-dark mb-8 text-center">
              Мы не дизайн-студия. Мы — партнёр по росту.
            </h3>

            {/* Десктопная таблица */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full comparison-table">
                <thead>
                  <tr className="bg-lightgray">
                    <th className="text-left py-4 px-6 font-bold text-dark">Критерий</th>
                    <th className="text-center py-4 px-6 font-bold text-gray-600">Обычное агентство</th>
                    <th className="text-center py-4 px-6 font-bold text-accent">Мы</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="py-4 px-6 font-semibold">Результат</td>
                    <td className="py-4 px-6 text-center text-gray-600">Красивый дизайн</td>
                    <td className="py-4 px-6 text-center advantage-cell">Конверсия 8-12%</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="py-4 px-6 font-semibold">Сроки</td>
                    <td className="py-4 px-6 text-center text-gray-600">3-4 недели</td>
                    <td className="py-4 px-6 text-center advantage-cell">5 рабочих дней</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="py-4 px-6 font-semibold">Оплата</td>
                    <td className="py-4 px-6 text-center text-gray-600">100% аванс</td>
                    <td className="py-4 px-6 text-center advantage-cell">49к + % с продаж</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="py-4 px-6 font-semibold">Подход</td>
                    <td className="py-4 px-6 text-center text-gray-600">"Надо тестировать"</td>
                    <td className="py-4 px-6 text-center advantage-cell">Знаем, что работает</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-6 font-semibold">Специализация</td>
                    <td className="py-4 px-6 text-center text-gray-600">Универсалисты</td>
                    <td className="py-4 px-6 text-center advantage-cell">Только EdTech</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Мобильная версия - карточки */}
            <div className="md:hidden space-y-4">
              <div className="bg-white rounded-xl p-4 border-2 border-accent">
                <div className="text-center mb-4">
                  <div className="text-lg font-bold text-accent">ConvertEDU</div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="font-medium text-gray-700">Результат:</span>
                    <span className="font-bold text-success">Конверсия 8-12%</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="font-medium text-gray-700">Сроки:</span>
                    <span className="font-bold text-success">5 дней</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="font-medium text-gray-700">Оплата:</span>
                    <span className="font-bold text-success">49к + %</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="font-medium text-gray-700">Подход:</span>
                    <span className="font-bold text-success">Знаем что работает</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="font-medium text-gray-700">Ниша:</span>
                    <span className="font-bold text-success">Только EdTech</span>
                  </div>
                </div>
              </div>

              <div className="bg-lightgray rounded-xl p-4">
                <div className="text-center mb-4">
                  <div className="text-lg font-bold text-gray-600">Обычные агентства</div>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span>Результат:</span>
                    <span className="text-gray-600">Красивый дизайн</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span>Сроки:</span>
                    <span className="text-gray-600">3-4 недели</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span>Оплата:</span>
                    <span className="text-gray-600">100% аванс</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span>Подход:</span>
                    <span className="text-gray-600">"Надо тестировать"</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span>Ниша:</span>
                    <span className="text-gray-600">Универсалисты</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Процесс работы - 5 дней до первых заявок */}
      <section id="process" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-dark mb-6">
          <span className="text-accent">5 дней</span> до первых заявок
        </h2>
        <p className="text-xl text-gray-600">
          Прозрачный процесс с гарантиями и точными сроками
        </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* День 0 */}
        <div className="bg-lightgray rounded-2xl p-6 border-2 border-accent/20 hover-lift flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-accent text-gray-500 rounded-full flex items-center justify-center font-bold hover-scale">0</div>
          <h3 className="text-xl font-bold text-dark">Аудит и стратегия</h3>
            </div>
            <p className="text-gray-600 mb-4">
          Анализируем текущую воронку, находим точки роста, составляем план
            </p>
          </div>
          <div className="bg-success text-gray-500 px-3 py-1 rounded-full text-sm inline-block pulse-green mt-auto">
            Бесплатно
          </div>
        </div>

        {/* День 1-2 */}
        <div className="bg-lightgray rounded-2xl p-6 border-2 border-accent/20 hover-lift flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-accent text-gray-500 rounded-full flex items-center justify-center font-bold hover-scale">1-2</div>
          <h3 className="text-xl font-bold text-dark">Сборка и копирайт</h3>
            </div>
            <p className="text-gray-600 mb-4">
          Создаём лендинг, квиз, прописываем все тексты под вашу аудиторию
            </p>
          </div>
          <div className="text-sm text-gray-500 mt-auto">
            <i className="fas fa-clock mr-2 icon-bounce"></i>48 часов
          </div>
        </div>

        {/* День 3-4 */}
        <div className="bg-lightgray rounded-2xl p-6 border-2 border-accent/20 hover-lift flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-accent text-gray-500 rounded-full flex items-center justify-center font-bold hover-scale">3-4</div>
          <h3 className="text-xl font-bold text-dark">Интеграции</h3>
            </div>
            <p className="text-gray-600 mb-4">
          Настраиваем CRM, боты, автоворонки, все технические интеграции
            </p>
          </div>
          <div className="text-sm text-gray-500 mt-auto">
            <i className="fas fa-cogs mr-2 icon-bounce"></i>Автоматизация
          </div>
        </div>

        {/* День 5 */}
        <div className="bg-lightgray rounded-2xl p-6 border-2 border-accent/20 hover-lift flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-success text-gray-500 rounded-full flex items-center justify-center font-bold hover-scale">5</div>
          <h3 className="text-xl font-bold text-dark">Тесты и запуск</h3>
            </div>
            <p className="text-gray-600 mb-4">
          Тестируем все сценарии, запускаем воронку, передаём вам
            </p>
          </div>
          <div className="text-sm text-success font-semibold mt-auto">
            <i className="fas fa-rocket mr-2 icon-bounce"></i>Готово к трафику
          </div>
        </div>

        {/* День 6+ */}
        <div className="bg-gradient-to-r from-accent/10 to-success/10 rounded-2xl p-6 border-2 border-accent/20 hover-lift hover-glow flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-r from-accent to-success text-gray-500 rounded-full flex items-center justify-center font-bold hover-scale">6+</div>
          <h3 className="text-xl font-bold text-dark">Оптимизация</h3>
            </div>
            <p className="text-gray-600 mb-4">
          Анализируем данные, улучшаем конверсию, масштабируем результат
            </p>
          </div>
          <div className="text-sm text-accent font-semibold mt-auto">
            <i className="fas fa-chart-line mr-2 icon-bounce"></i>Рост метрик
          </div>
        </div>
          </div>

          {/* Гарантия */}
          <div className="mt-12 bg-gradient-to-r from-accent/10 to-success/10 rounded-3xl p-8 border-2 border-accent/20">
        <div className="text-center">
          <i className="fas fa-shield-alt text-4xl text-accent mb-4"></i>
          <h3 className="text-2xl font-bold text-dark mb-4">Гарантия сроков</h3>
          <p className="text-lg text-gray-700">
            Не уложимся в срок — <strong>следующий проект бесплатно</strong>
          </p>
        </div>
          </div>
        </div>
      </section>

      {/* Кейс-калькулятор результатов */}
      <section id="results" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-lightgray to-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-dark mb-6">
          Посчитайте свой результат
        </h2>
        <p className="text-xl text-gray-600">
          Прогноз основан на данных 200+ проанализированных воронок EdTech
        </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
        {/* Левая колонка - форма расчета */}
        <div className="bg-white rounded-3xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-dark mb-8 text-center">
            <i className="fas fa-chart-bar text-accent mr-3"></i>
            Калькулятор результата
          </h3>

          <div className="space-y-6">
            <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Ваша ниша в EdTech
          </label>
          <select 
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent bg-white"
            id="niche-select"
            onchange="calculateResults()"
          >
            <option value="1.08">IT и программирование</option>
            <option value="1.05">Бизнес и маркетинг</option>
            <option value="1.12">Дизайн и творчество</option>
            <option value="1.00" selected>Психология и коучинг</option>
            <option value="0.95">Языки и лингвистика</option>
            <option value="1.15">Финансы и инвестиции</option>
          </select>
            </div>

            <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Средний чек курса
          </label>
          <input 
            type="range"
            min="15000"
            max="150000" 
            step="5000"
            value="50000"
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-accent"
            id="result-price-slider"
            oninput="calculateResults()"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>15K</span>
            <span id="result-price-display" className="font-bold text-accent">50K ₽</span>
            <span>150K</span>
          </div>
            </div>

            <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Текущая конверсия воронки
          </label>
          <input 
            type="range"
            min="1"
            max="7" 
            step="0.1"
            value="2.5"
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-500"
            id="result-conversion-slider"
            oninput="calculateResults()"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>1%</span>
            <span id="result-conversion-display" className="font-bold text-red-500">2.5%</span>
            <span>7%</span>
          </div>
            </div>

            <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Бюджет на трафик в месяц
          </label>
          <input 
            type="range"
            min="50000"
            max="1000000" 
            step="50000"
            value="300000"
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-500"
            id="result-budget-slider"
            oninput="calculateResults()"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>50K</span>
            <span id="result-budget-display" className="font-bold text-purple-500">300K ₽</span>
            <span>1M</span>
          </div>
            </div>

            <button 
          className="w-full bg-gradient-to-r from-accent-400 to-success-400 text-white py-4 rounded-xl font-bold hover:shadow-lg transition-all duration-300"
          onclick="calculateResults()"
            >
          <i className="fas fa-calculator mr-2"></i>
          Рассчитать результат
            </button>
          </div>
        </div>

            {/* Правая колонка - результат расчета */}
            <div className="space-y-6">
              {/* Прогноз результата */}
              <div className="bg-gradient-to-r from-success/10 to-accent/10 rounded-3xl p-8 border-2 border-success/20">
                <h3 className="text-2xl font-bold text-dark mb-6 text-center">
                  🎯 Прогноз результата
                </h3>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-white/50 rounded-xl">
                    <span className="text-gray-700">Конверсия вырастет до:</span>
                    <span className="text-2xl font-bold text-success" id="new-conversion">9-11%</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-white/50 rounded-xl">
                    <span className="text-gray-700">Дополнительно продаж:</span>
                    <span className="text-2xl font-bold text-accent" id="additional-sales">+40-60</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-white/50 rounded-xl">
                    <span className="text-gray-700">Дополнительная выручка:</span>
                    <span className="text-2xl font-bold text-success" id="additional-revenue">2 100 000 ₽</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-gradient-to-r from-accent/20 to-success/20 rounded-xl border border-accent/30">
                    <span className="text-gray-800 font-semibold">ROI от воронки:</span>
                    <span className="text-3xl font-bold text-accent" id="roi-result">400%</span>
                  </div>
                </div>

                <button 
                  className="w-full mt-6 bg-accent-500 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors"
                  onclick="document.getElementById('audit-modal').classList.remove('hidden')"
                >
                  <i className="fas fa-rocket mr-2"></i>
                  Получить такой результат
                </button>
              </div>

              {/* Мини-кейсы с логотипами */}
              <div className="bg-white rounded-3xl p-8 shadow-lg">
                <h3 className="text-xl font-bold text-dark mb-6">📈 Проверенные результаты</h3>
                
                <div className="space-y-6">
                  {/* Кейс 1 */}
                  <div className="border border-gray-200 rounded-xl p-5">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                        C
                      </div>
                      <div>
                        <div className="font-semibold text-dark">CodeAcademy Pro</div>
                        <div className="text-xs text-gray-500">IT-курсы • 15K учеников</div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mb-3">
                      <div className="bg-red-50 p-3 rounded-lg text-center">
                        <div className="text-xs text-gray-600">ДО</div>
                        <div className="text-lg font-bold text-red-600">2.3%</div>
                        <div className="text-xs text-gray-500">конверсия</div>
                      </div>
                      <div className="bg-green-50 p-3 rounded-lg text-center">
                        <div className="text-xs text-gray-600">ПОСЛЕ</div>
                        <div className="text-lg font-bold text-success">11.2%</div>
                        <div className="text-xs text-gray-500">конверсия</div>
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <div className="text-success font-bold">+387% выручки • Сентябрь 2024</div>
                      <div className="text-xs text-gray-500 mt-1">Бюджет: 800К/мес • Трафик: 25K</div>
                    </div>
                  </div>

                  {/* Кейс 2 */}
                  <div className="border border-gray-200 rounded-xl p-5">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-12 h-12 bg-pink-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                        P
                      </div>
                      <div>
                        <div className="font-semibold text-dark">PsySkills Online</div>
                        <div className="text-xs text-gray-500">Психология • 8K учеников</div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-2 mb-3">
                      <div className="bg-red-50 p-2 rounded text-center">
                        <div className="text-xs text-gray-600">Было CPL</div>
                        <div className="text-sm font-bold text-red-600">3000₽</div>
                      </div>
                      <div className="bg-green-50 p-2 rounded text-center">
                        <div className="text-xs text-gray-600">Стало CPL</div>
                        <div className="text-sm font-bold text-success">900₽</div>
                      </div>
                      <div className="bg-blue-50 p-2 rounded text-center">
                        <div className="text-xs text-gray-600">Конверсия</div>
                        <div className="text-sm font-bold text-blue-600">9.4%</div>
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <div className="text-success font-bold">-70% стоимость лида • Октябрь 2024</div>
                    </div>
                  </div>

                  {/* Кейс 3 */}
                  <div className="border border-gray-200 rounded-xl p-5">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                        B
                      </div>
                      <div>
                        <div className="font-semibold text-dark">BizMentor School</div>
                        <div className="text-xs text-gray-500">Бизнес • 12K учеников</div>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-success mb-1">+514% ROI</div>
                      <div className="text-sm text-gray-600">за 3 месяца работы</div>
                      <div className="text-xs text-gray-500 mt-2">
                        Конверсия: 2.1% → 10.8% • Ноябрь 2024
                      </div>
                    </div>
                  </div>
                </div>

                {/* Доказательства внизу */}
                <div className="mt-6 pt-4 border-t border-gray-200">
                  <div className="text-xs text-gray-500 text-center">
                    <div className="flex items-center justify-center space-x-4">
                      <span>📊 Данные из Google Analytics</span>
                      <span>💬 Скриншоты переписок</span>
                      <span>📈 Отчеты CRM</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Блок медиа-контента */}
      <section id="media" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-lightgray to-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-dark mb-6">
              Наша команда и процесс работы
            </h2>
            <p className="text-xl text-gray-600">
              Познакомьтесь с экспертами и посмотрите, как мы создаём результат
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Видео-презентация команды */}
            <div className="space-y-8">
              <div className="relative bg-gradient-to-br from-accent-500 to-primary-500 rounded-3xl p-8 text-white hover-lift">
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-semibold">
                  🎥 Видео 2:30
                </div>
                
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                    <i className="fas fa-play text-2xl text-white"></i>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">Знакомство с командой</h3>
                    <p className="text-white/80">Кто создаёт ваши воронки</p>
                  </div>
                </div>
                
                {/* Видео плейсхолдер */}
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl h-64 flex items-center justify-center relative overflow-hidden group cursor-pointer">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent-600/50 to-primary-600/50 group-hover:opacity-80 transition-opacity"></div>
                  <div className="relative z-10 text-center">
                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                      <i className="fas fa-play text-accent-500 text-2xl ml-1"></i>
                    </div>
                    <p className="text-lg font-semibold">Запустить видео</p>
                    <p className="text-sm text-white/80">Познакомьтесь с нашей командой экспертов</p>
                  </div>
                </div>
                
                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-sm">🎯 Стратег</span>
                  <span className="bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-sm">✍️ Копирайтер</span>
                  <span className="bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-sm">🎨 Дизайнер</span>
                  <span className="bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-sm">⚙️ Техник</span>
                </div>
              </div>
            </div>

            {/* Фотогалерея процесса */}
            <div className="space-y-6">
              <div className="bg-white rounded-3xl p-6 shadow-lg hover-lift">
                <h3 className="text-xl font-bold text-dark mb-6 flex items-center">
                  <i className="fas fa-camera mr-3 text-accent-500"></i>
                  Процесс работы в цифрах
                </h3>
                
                <div className="grid grid-cols-2 gap-4">
                  {/* Фото 1 - Аналитика */}
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-4 text-center hover-scale cursor-pointer">
                    <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-3">
                      <i className="fas fa-chart-line text-white text-xl"></i>
                    </div>
                    <div className="text-sm font-semibold text-blue-700">Аналитика воронки</div>
                    <div className="text-xs text-blue-600 mt-1">📊 Фото процесса</div>
                  </div>
                  
                  {/* Фото 2 - Тестирование */}
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-4 text-center hover-scale cursor-pointer">
                    <div className="w-16 h-16 bg-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-3">
                      <i className="fas fa-flask text-white text-xl"></i>
                    </div>
                    <div className="text-sm font-semibold text-purple-700">A/B тестирование</div>
                    <div className="text-xs text-purple-600 mt-1">🔬 Фото лаборатории</div>
                  </div>
                  
                  {/* Фото 3 - Результаты */}
                  <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-4 text-center hover-scale cursor-pointer">
                    <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mx-auto mb-3">
                      <i className="fas fa-trophy text-white text-xl"></i>
                    </div>
                    <div className="text-sm font-semibold text-green-700">Результаты клиентов</div>
                    <div className="text-xs text-green-600 mt-1">🏆 Фото успехов</div>
                  </div>
                  
                  {/* Фото 4 - Команда */}
                  <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-4 text-center hover-scale cursor-pointer">
                    <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-3">
                      <i className="fas fa-users text-white text-xl"></i>
                    </div>
                    <div className="text-sm font-semibold text-orange-700">Рабочие моменты</div>
                    <div className="text-xs text-orange-600 mt-1">👥 Фото команды</div>
                  </div>
                </div>
              </div>
              
              {/* Дополнительное видео - кейс */}
              <div className="bg-white rounded-3xl p-6 shadow-lg hover-lift">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-dark">🎬 Видео-кейс: +387% выручки</h3>
                  <div className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-semibold">
                    LIVE
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-2xl h-40 flex items-center justify-center relative overflow-hidden group cursor-pointer">
                  <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 to-pink-500/20 group-hover:opacity-80 transition-opacity"></div>
                  <div className="relative z-10 text-center">
                    <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                      <i className="fas fa-play text-white text-xl ml-1"></i>
                    </div>
                    <p className="font-semibold text-gray-700">Разбор реального кейса</p>
                    <p className="text-sm text-gray-500">3:45 минуты</p>
                  </div>
                </div>
                
                <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
                  <span>Школа программирования</span>
                  <span>👁 2.1K просмотров</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Инструкция для добавления медиа */}
          <div className="mt-12 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-2xl p-6">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-yellow-500 rounded-2xl flex items-center justify-center">
                <i className="fas fa-info text-white text-xl"></i>
              </div>
              <div>
                <h3 className="text-lg font-bold text-dark mb-2">📸 Как добавить ваши фото/видео</h3>
                <div className="text-gray-600 space-y-2">
                  <p>• Пришлите ваши фото команды, рабочих моментов, результатов через Telegram</p>
                  <p>• Видео-презентации можно загрузить на YouTube и прислать ссылки</p>
                  <p>• Рекомендуем: портретные фото команды (1:1), процесс работы (16:9), скриншоты результатов</p>
                  <p>• Мы оптимизируем и интегрируем контент в дизайн лендинга</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Блок доверия */}
      <section id="trust" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-dark mb-6">
              Откуда наша экспертиза
            </h2>
            <p className="text-xl text-gray-600">
              Не портфолио, а факты и цифры нашей работы
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div className="text-center p-6 bg-lightgray rounded-2xl hover-lift stat-card">
              <div className="text-4xl font-bold text-accent mb-2 counter">200+</div>
              <div className="text-gray-600">Проанализировано воронок EdTech</div>
            </div>
            <div className="text-center p-6 bg-lightgray rounded-2xl hover-lift stat-card">
              <div className="text-4xl font-bold text-success mb-2 counter">50+</div>
              <div className="text-gray-600">Протестировано гипотез конверсии</div>
            </div>
            <div className="text-center p-6 bg-lightgray rounded-2xl hover-lift stat-card">
              <div className="text-4xl font-bold text-purple-600 mb-2 counter">500+</div>
              <div className="text-gray-600">Работающих заголовков в базе</div>
            </div>
            <div className="text-center p-6 bg-lightgray rounded-2xl hover-lift stat-card">
              <div className="text-4xl font-bold text-orange-500 mb-2 counter">15</div>
              <div className="text-gray-600">Ниш обучения изучено</div>
            </div>
          </div>
        </div>
      </section>

      {/* Оффер с выбором */}
      <section id="offer" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-accent/10 to-success/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-dark mb-6">
              Выберите комфортный формат работы
            </h2>
            <p className="text-xl text-gray-600">
              Два варианта на любой бюджет и уровень доверия
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Performance-модель (рекомендуем) */}
            <div className="bg-white rounded-3xl p-8 shadow-lg border-4 border-accent relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-accent text-black px-6 py-2 rounded-full text-sm font-bold">
                  РЕКОМЕНДУЕМ
                </div>
              </div>
              
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-dark mb-4">
                  <i className="fas fa-chart-line text-accent mr-3"></i>
                  Performance-модель
                </h3>
                <div className="text-5xl font-bold text-accent mb-2">49 000 ₽</div>
                <div className="text-gray-600 mb-4">+ 700 ₽ за каждого ученика</div>
                <div className="text-sm text-gray-500">Платите только за результат</div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <i className="fas fa-check text-success mt-1"></i>
                  <span className="text-gray-700">Минимальные риски для вас</span>
                </div>
                <div className="flex items-start space-x-3">
                  <i className="fas fa-check text-success mt-1"></i>
                  <span className="text-gray-700">Мы заинтересованы в результате</span>
                </div>
                <div className="flex items-start space-x-3">
                  <i className="fas fa-check text-success mt-1"></i>
                  <span className="text-gray-700">Первые 100 учеников бесплатно</span>
                </div>
                <div className="flex items-start space-x-3">
                  <i className="fas fa-check text-success mt-1"></i>
                  <span className="text-gray-700">Постоянная оптимизация воронки</span>
                </div>
                <div className="flex items-start space-x-3">
                  <i className="fas fa-check text-success mt-1"></i>
                  <span className="text-gray-700">Гарантия конверсии 8%+</span>
                </div>
              </div>

              <button 
                className="w-full bg-accent-400 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors text-lg"
                onclick="openOfferModal('performance')"
              >
                Обсудить детали
              </button>
            </div>

            {/* Классическая модель */}
            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-dark mb-4">
                  <i className="fas fa-handshake text-gray-600 mr-3"></i>
                  Классическая модель
                </h3>
                <div className="text-5xl font-bold text-gray-700 mb-2">149 000 ₽</div>
                <div className="text-gray-600 mb-4">Полная стоимость проекта</div>
                <div className="text-sm text-gray-500">Оплата 50% + 50% по готовности</div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <i className="fas fa-check text-success mt-1"></i>
                  <span className="text-gray-700">100% гарантия сроков</span>
                </div>
                <div className="flex items-start space-x-3">
                  <i className="fas fa-check text-success mt-1"></i>
                  <span className="text-gray-700">Все правки включены</span>
                </div>
                <div className="flex items-start space-x-3">
                  <i className="fas fa-check text-success mt-1"></i>
                  <span className="text-gray-700">Передача всех исходников</span>
                </div>
                <div className="flex items-start space-x-3">
                  <i className="fas fa-check text-success mt-1"></i>
                  <span className="text-gray-700">Месяц техподдержки</span>
                </div>
                <div className="flex items-start space-x-3">
                  <i className="fas fa-check text-success mt-1"></i>
                  <span className="text-gray-700">Обучение команды</span>
                </div>
              </div>

              <button 
                className="w-full bg-gray-700 text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition-colors text-lg"
                onclick="openOfferModal('classic')"
              >
                Заказать воронку
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-dark mb-6">
              Частые вопросы
            </h2>
            <p className="text-xl text-gray-600">
              Ответы на вопросы, которые снимут ваши сомнения
            </p>
          </div>

          <div className="space-y-4">
            <div className="faq-item bg-lightgray rounded-2xl hover-lift" onclick="toggleFAQ(this)">
              <div className="p-6 cursor-pointer flex justify-between items-center">
                <h3 className="text-lg font-semibold text-dark">У нас уже есть лендинг, как быть?</h3>
                <i className="fas fa-chevron-down text-gray-400 transition-transform icon-bounce"></i>
              </div>
              <div className="hidden p-6 pt-0">
                <p className="text-gray-600">
                  Мы не ломаем работающее. Интегрируемся с вашими существующими системами, 
                  оптимизируем то что есть, и добавляем недостающие элементы. 
                  Если лендинг совсем не конвертит - создаём новый с нуля.
                </p>
              </div>
            </div>

            <div className="faq-item bg-lightgray rounded-2xl hover-lift" onclick="toggleFAQ(this)">
              <div className="p-6 cursor-pointer flex justify-between items-center">
                <h3 className="text-lg font-semibold text-dark">Почему у вас нет портфолио?</h3>
                <i className="fas fa-chevron-down text-gray-400 transition-transform icon-bounce"></i>
              </div>
              <div className="hidden p-6 pt-0">
                <p className="text-gray-600">
                  Мы новое специализированное агентство. Вместо портфолио предлагаем результат: 
                  покажем метрики после первого спринта. Performance-модель означает, 
                  что мы зарабатываем только с ваших продаж.
                </p>
              </div>
            </div>

            <div className="faq-item bg-lightgray rounded-2xl hover-lift" onclick="toggleFAQ(this)">
              <div className="p-6 cursor-pointer flex justify-between items-center">
                <h3 className="text-lg font-semibold text-dark">Дорого для теста, есть дешевле?</h3>
                <i className="fas fa-chevron-down text-gray-400 transition-transform icon-bounce"></i>
              </div>
              <div className="hidden p-6 pt-0">
                <p className="text-gray-600">
                  Performance-модель = минимальные риски. 49к за вход + плата только за учеников. 
                  Если не приведём результат - вы практически ничего не теряете. 
                  Дешевле только бесплатно, но бесплатное не работает.
                </p>
              </div>
            </div>

            <div className="faq-item bg-lightgray rounded-2xl hover-lift" onclick="toggleFAQ(this)">
              <div className="p-6 cursor-pointer flex justify-between items-center">
                <h3 className="text-lg font-semibold text-dark">Мы справимся сами, зачем агентство?</h3>
                <i className="fas fa-chevron-down text-gray-400 transition-transform icon-bounce"></i>
              </div>
              <div className="hidden p-6 pt-0">
                <p className="text-gray-600">
                  Конечно справитесь. Вопрос времени и стоимости ошибок. 
                  Мы уже протестировали 200+ гипотез, знаем что работает в EdTech. 
                  Ваша команда потратит месяцы на то, что мы делаем за 5 дней.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Финальный CTA */}
      <section id="final-cta" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-dark to-gray-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-8">
        Начните с бесплатного аудита
          </h2>
          <p className="text-xl text-gray-300 mb-12">
        Получите персональный видео-разбор вашей воронки с конкретными рекомендациями
          </p>

          {/* Прогрессивная форма */}
          <div className="bg-white rounded-3xl p-8 max-w-md mx-auto">
        <div id="step-progress" className="flex justify-center space-x-2 mb-6">
          <div className="w-3 h-3 bg-accent-400 rounded-full"></div>
          <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
          <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
        </div>

        <form id="progressive-form" className="space-y-6">
          {/* Шаг 1 */}
          <div id="step-1" className="step-content">
            <h3 className="text-2xl font-bold text-dark mb-4">Шаг 1 из 3</h3>
            <label className="block text-sm font-medium text-gray-700 mb-2">Сайт вашей школы</label>
            <input 
          type="url" 
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-400 focus:border-transparent"
          placeholder="https://your-link.com"
          name="website"
          id="step1-input"
            />
            <button 
          type="button"
          onclick="nextStep()"
          className="w-full mt-4 bg-accent-400 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
          Далее →
            </button>
          </div>

          {/* Шаг 2 */}
          <div id="step-2" className="step-content hidden">
            <h3 className="text-2xl font-bold text-dark mb-4">Шаг 2 из 3</h3>
            <label className="block text-sm font-medium text-gray-700 mb-2">Трафик в месяц (примерно)</label>
            <select 
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
          name="traffic"
          id="step2-input"
            >
          <option value="">Выберите диапазон</option>
          <option value="1000-5000">1000-5000 посетителей</option>
          <option value="5000-15000">5000-15000 посетителей</option>
          <option value="15000-30000">15000-30000 посетителей</option>
          <option value="30000+">30000+ посетителей</option>
            </select>
            <div className="flex space-x-2 mt-4">
          <button 
            type="button"
            onclick="prevStep()"
            className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
          >
            ← Назад
          </button>
          <button 
            type="button"
            onclick="nextStep()"
            className="flex-1 bg-accent-400 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Далее →
          </button>
            </div>
          </div>

          {/* Шаг 3 */}
          <div id="step-3" className="step-content hidden">
            <h3 className="text-2xl font-bold text-dark mb-4">Шаг 3 из 3</h3>
            <label className="block text-sm font-medium text-gray-700 mb-2">Telegram для связи</label>
            <input 
          type="text" 
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
          placeholder="@username"
          name="telegram"
          id="step3-input"
            />
            <div className="flex space-x-2 mt-4">
          <button 
            type="button"
            onclick="prevStep()"
            className="w-full flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
          >
            ← Назад
          </button>
          <button 
            type="submit"
            className="flex-1 bg-success-400 text-white py-3 rounded-lg font-semibold hover:bg-success-600 transition-colors"
          >
            <i className="fas fa-video mr-2"></i>
            Получить разбор
          </button>
            </div>
          </div>
        </form>
          </div>

          {/* Что происходит после заявки */}
          <div className="mt-12 grid md:grid-cols-4 gap-6 text-white">
        <div className="text-center p-4 bg-white rounded-2xl shadow-md">
          <div className="w-12 h-12 bg-accent-700 rounded-full flex items-center justify-center mx-auto mb-3">
            <i className="fas fa-search"></i>
          </div>
          <div className="text-sm text-black">Анализируем воронку (1 день)</div>
        </div>
        <div className="text-center p-4 bg-white rounded-2xl shadow-md">
          <div className="w-12 h-12 bg-accent-700 rounded-full flex items-center justify-center mx-auto mb-3">
            <i className="fas fa-video"></i>
          </div>
          <div className="text-sm text-black">Записываем персональное видео (5-7 минут)</div>
        </div>
        <div className="text-center p-4 bg-white rounded-2xl shadow-md">
          <div className="w-12 h-12 bg-accent-700 rounded-full flex items-center justify-center mx-auto mb-3">
            <i className="fas fa-chart-line"></i>
          </div>
          <div className="text-sm text-black">Показываем 10+ точек роста</div>
        </div>
        <div className="text-center p-4 bg-white rounded-2xl shadow-md">
          <div className="w-12 h-12 bg-success-500 rounded-full flex items-center justify-center mx-auto mb-3">
            <i className="fas fa-handshake"></i>
          </div>
          <div className="text-sm text-black">Без навязывания и продаж</div>
        </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <i className="fas fa-chart-line text-2xl text-accent"></i>
            <span className="text-2xl font-bold">ConvertEDU</span>
          </div>
          <p className="text-gray-400 mb-6">
            Специализированное агентство по воронкам для EdTech
          </p>
          <div className="text-sm text-gray-500">
            © 2024 ConvertEDU. Превращаем посетителей в учеников.
          </div>
        </div>
      </footer>

      {/* Sticky CTA Button для мобильных и десктопа */}
      <div id="sticky-cta" className="fixed bottom-4 right-4 z-40">
        <button 
          className="bg-gradient-to-r from-accent-500 to-success-400 text-white px-6 py-4 rounded-full shadow-2xl hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 font-bold text-lg lg:px-8"
          onclick="document.getElementById('audit-modal').classList.remove('hidden')"
        >
          <span className="hidden sm:inline">🚀 Бесплатный аудит за 1 день</span>
          <span className="sm:hidden">🚀 Аудит</span>
        </button>
        
        {/* Дополнительная информация для десктопа */}
        <div className="hidden lg:block absolute bottom-20 right-4 bg-white p-3 rounded-lg shadow-lg text-xs text-gray-600 max-w-xs">
          <div className="text-accent font-semibold mb-1">✓ Видео-разбор воронки</div>
          <div>✓ 10+ точек роста</div>
          <div>✓ Без навязывания</div>
        </div>
      </div>

      {/* Модальное окно для офферов */}
      <div id="offer-modal" className="hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl">
          <div className="flex justify-between items-center mb-6">
            <h3 id="offer-modal-title" className="text-2xl font-bold text-dark">Обсудить проект</h3>
            <button onclick="document.getElementById('offer-modal').classList.add('hidden')" className="text-gray-400 hover:text-gray-600">
              <i className="fas fa-times text-xl"></i>
            </button>
          </div>

          <div id="offer-modal-content">
            {/* Контент будет динамически заполняться */}
          </div>
        </div>
      </div>

      {/* JavaScript для интерактивности */}
      <script dangerouslySetInnerHTML={{__html: `
        // Переменные для отслеживания состояния
        let currentStep = 1;
        let countersAnimated = false;

        // Функция анимации счетчиков
        function animateCounter(element, target, duration = 2000) {
          const start = parseInt(element.textContent) || 0;
          const increment = (target - start) / (duration / 16);
          let current = start;
          
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              element.textContent = target;
              clearInterval(timer);
            } else {
              element.textContent = Math.floor(current);
            }
          }, 16);
        }
        
        function animatePercentage(element, targetText, duration = 2000) {
          let current = 0;
          const target = parseInt(targetText.match(/\d+/)[0]) || 0;
          const increment = target / (duration / 16);
          
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              element.textContent = targetText;
              clearInterval(timer);
            } else {
              if (targetText.includes('-')) {
                element.textContent = Math.floor(current) + '-' + (Math.floor(current) + 4) + '%';
              } else if (targetText.includes('дней')) {
                element.textContent = Math.floor(current) + ' дней';
              } else if (targetText.includes('%')) {
                element.textContent = Math.floor(current) + '%';
              } else {
                element.textContent = Math.floor(current) + '+';
              }
            }
          }, 16);
        }
        
        // Функция запуска анимации счетчиков при скролле
        function checkCountersVisibility() {
          if (countersAnimated) return;
          
          const counters = document.querySelectorAll('.counter');
          const windowHeight = window.innerHeight;
          
          counters.forEach(counter => {
            const rect = counter.getBoundingClientRect();
            if (rect.top < windowHeight && rect.bottom > 0) {
              countersAnimated = true;
              
              // Анимируем каждый счетчик в зависимости от его содержимого
              const text = counter.textContent.trim();
              
              if (text.includes('8-12%')) {
                animatePercentage(counter, '8-12%', 2000);
              } else if (text.includes('5 дней')) {
                animatePercentage(counter, '5 дней', 1500);
              } else if (text.includes('200+')) {
                animatePercentage(counter, '200+', 2500);
              } else if (text.includes('400%')) {
                animatePercentage(counter, '400%', 3000);
              }
            }
          });
        }

        function calculateLoss() {
          const traffic = parseInt(document.getElementById('traffic-input').value) || 0;
          const price = parseInt(document.getElementById('price-input').value) || 0;
          
          if (traffic && price) {
            const currentConversion = 0.02;
            const potentialConversion = 0.09;
            
            const currentSales = Math.round(traffic * currentConversion);
            const potentialSales = Math.round(traffic * potentialConversion);
            
            const loss = (potentialSales - currentSales) * price;
            
            document.getElementById('loss-amount').textContent = 
              new Intl.NumberFormat('ru-RU').format(loss) + ' ₽';
          }
        }
        
        function updateCalculator() {
          const traffic = parseInt(document.getElementById('traffic-slider').value) || 10000;
          const conversion = parseFloat(document.getElementById('conversion-slider').value) || 2.0;
          const price = parseInt(document.getElementById('price-select').value) || 25000;
          
          // Отслеживание использования калькулятора
          if (typeof trackEvent === 'function') {
            trackEvent('calculator_use', 'engagement', 'loss_calculator', monthlyLoss);
          }
          
          // Обновляем отображение слайдеров
          document.getElementById('traffic-display').textContent = (traffic/1000) + 'K';
          document.getElementById('conversion-display').textContent = conversion.toFixed(1) + '%';
          
          // Расчет потерь
          const currentSales = Math.round(traffic * (conversion / 100));
          const potentialSales = Math.round(traffic * 0.10); // 10% - наша конверсия
          const monthlyLoss = (potentialSales - currentSales) * price;
          
          // Обновляем значения
          document.getElementById('current-sales').textContent = currentSales;
          document.getElementById('potential-sales').textContent = potentialSales;
          document.getElementById('monthly-loss').textContent = 
            new Intl.NumberFormat('ru-RU').format(monthlyLoss) + ' ₽';
        }
        
        function calculateResults() {
          const niche = parseFloat(document.getElementById('niche-select').value) || 1.0;
          const price = parseInt(document.getElementById('result-price-slider').value) || 50000;
          const conversion = parseFloat(document.getElementById('result-conversion-slider').value) || 2.5;
          const budget = parseInt(document.getElementById('result-budget-slider').value) || 300000;
          
          // Обновляем отображение слайдеров
          document.getElementById('result-price-display').textContent = (price/1000) + 'K ₽';
          document.getElementById('result-conversion-display').textContent = conversion.toFixed(1) + '%';
          document.getElementById('result-budget-display').textContent = (budget/1000) + 'K ₽';
          
          // Расчет трафика из бюджета (предполагаем CPC 100 руб)
          const avgCPC = 100;
          const traffic = Math.round(budget / avgCPC);
          
          // Текущие показатели
          const currentSales = Math.round(traffic * (conversion / 100));
          const currentRevenue = currentSales * price;
          
          // Наши показатели (9-11% с учетом ниши)
          const ourConversion = (9.5 + (niche - 1) * 5); // Базовая конверсия с учетом ниши
          const newSales = Math.round(traffic * (ourConversion / 100));
          const newRevenue = newSales * price;
          
          // Дополнительные показатели
          const additionalSales = newSales - currentSales;
          const additionalRevenue = newRevenue - currentRevenue;
          const roi = Math.round((additionalRevenue / 149000) * 100); // ROI от инвестиций в воронку
          
          // Обновляем результаты
          document.getElementById('new-conversion').textContent = 
            Math.floor(ourConversion) + '-' + Math.ceil(ourConversion + 1) + '%';
          document.getElementById('additional-sales').textContent = '+' + additionalSales;
          document.getElementById('additional-revenue').textContent = 
            new Intl.NumberFormat('ru-RU').format(additionalRevenue) + ' ₽';
          document.getElementById('roi-result').textContent = roi + '%';
        }
        
        function toggleProblem(element) {
          const checkbox = element.querySelector('input[type="checkbox"]');
          checkbox.checked = !checkbox.checked;
          
          // Проверяем количество отмеченных пунктов
          const checkedProblems = document.querySelectorAll('.problem-item input:checked').length;
          const resultBlock = document.getElementById('problem-result');
          
          if (checkedProblems > 0) {
            resultBlock.classList.remove('hidden');
          } else {
            resultBlock.classList.add('hidden');
          }
        }
        
        function toggleFAQ(element) {
          const content = element.querySelector('.hidden');
          const icon = element.querySelector('i');
          
          if (content.classList.contains('hidden')) {
            content.classList.remove('hidden');
            icon.classList.add('rotate-180');
            element.classList.add('active');
          } else {
            content.classList.add('hidden');
            icon.classList.remove('rotate-180');
            element.classList.remove('active');
          }
        }
        
        function openOfferModal(type) {
          const modal = document.getElementById('offer-modal');
          const title = document.getElementById('offer-modal-title');
          const content = document.getElementById('offer-modal-content');
          
          if (type === 'performance') {
            title.textContent = 'Performance-модель';
            content.innerHTML = \`
              <div class="space-y-4">
                <p class="text-gray-600">
                  Минимальные риски для вас - платите только за результат!
                </p>
                <div class="bg-lightgray p-4 rounded-xl">
                  <div class="font-bold text-dark">Что входит:</div>
                  <ul class="text-sm text-gray-600 mt-2 space-y-1">
                    <li>• Аудит и стратегия (бесплатно)</li>
                    <li>• Создание воронки за 5 дней</li>
                    <li>• Первые 100 учеников бесплатно</li>
                    <li>• Постоянная оптимизация</li>
                  </ul>
                </div>
                <form onsubmit="submitOffer(event, 'performance')" class="space-y-4">
                  <input type="text" name="name" placeholder="Ваше имя" required class="w-full px-4 py-3 border rounded-lg">
                  <input type="text" name="telegram" placeholder="Telegram для связи" required class="w-full px-4 py-3 border rounded-lg">
                  <button type="submit" class="w-full bg-accent-400 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold">
                    Обсудить детали
                  </button>
                </form>
              </div>
            \`;
          } else {
            title.textContent = 'Классическая модель';
            content.innerHTML = \`
              <div class="space-y-4">
                <p class="text-gray-600">
                  Полный комплекс работ с гарантией сроков и результата.
                </p>
                <div class="bg-lightgray p-4 rounded-xl">
                  <div class="font-bold text-dark">Что входит:</div>
                  <ul class="text-sm text-gray-600 mt-2 space-y-1">
                    <li>• Полный аудит и стратегия</li>
                    <li>• Создание воронки за 5 дней</li>
                    <li>• Все правки включены</li>
                    <li>• Месяц техподдержки</li>
                    <li>• Передача исходников</li>
                  </ul>
                </div>
                <form onsubmit="submitOffer(event, 'classic')" class="space-y-4">
                  <input type="text" name="name" placeholder="Ваше имя" required class="w-full px-4 py-3 border rounded-lg">
                  <input type="text" name="telegram" placeholder="Telegram для связи" required class="w-full px-4 py-3 border rounded-lg">
                  <button type="submit" class="w-full bg-gray-700 text-white py-3 rounded-lg font-semibold">
                    Заказать воронку
                  </button>
                </form>
              </div>
            \`;
          }
          
          modal.classList.remove('hidden');
        }
        
        function nextStep() {
          if (currentStep === 1) {
            const website = document.getElementById('step1-input').value;
            if (!website) return;
            
            document.getElementById('step-1').classList.add('hidden');
            document.getElementById('step-2').classList.remove('hidden');
            updateProgress(2);
            currentStep = 2;
          } else if (currentStep === 2) {
            const traffic = document.getElementById('step2-input').value;
            if (!traffic) return;
            
            document.getElementById('step-2').classList.add('hidden');
            document.getElementById('step-3').classList.remove('hidden');
            updateProgress(3);
            currentStep = 3;
          }
        }
        
        function prevStep() {
          if (currentStep === 2) {
            document.getElementById('step-2').classList.add('hidden');
            document.getElementById('step-1').classList.remove('hidden');
            updateProgress(1);
            currentStep = 1;
          } else if (currentStep === 3) {
            document.getElementById('step-3').classList.add('hidden');
            document.getElementById('step-2').classList.remove('hidden');
            updateProgress(2);
            currentStep = 2;
          }
        }
        
        function updateProgress(step) {
          const dots = document.querySelectorAll('#step-progress .w-3');
          dots.forEach((dot, index) => {
            if (index < step) {
              dot.classList.remove('bg-gray-300');
              dot.classList.add('bg-accent');
            } else {
              dot.classList.remove('bg-accent');
              dot.classList.add('bg-gray-300');
            }
          });
        }
        
        function submitOffer(event, type) {
          event.preventDefault();
          const formData = new FormData(event.target);
          const data = Object.fromEntries(formData);
          data.offer_type = type;
          
          // Отслеживание события выбора оффера
          if (typeof trackEvent === 'function') {
            trackEvent('form_submit', 'lead_generation', 'offer_' + type, 1);
          }
          
          console.log('Offer request:', data);
          alert('Спасибо! Мы свяжемся с вами в течение 2 часов для обсуждения деталей.');
          document.getElementById('offer-modal').classList.add('hidden');
        }
        
        function scrollToCalculator() {
          document.getElementById('calculator').scrollIntoView({ behavior: 'smooth' });
        }
        
        function submitAudit(event) {
          event.preventDefault();
          const formData = new FormData(event.target);
          const data = Object.fromEntries(formData);
          
          // Отслеживание события заявки на аудит
          if (typeof trackEvent === 'function') {
            trackEvent('form_submit', 'lead_generation', 'audit_request', 1);
          }
          
          console.log('Audit request:', data);
          alert('Спасибо! Мы свяжемся с вами в течение 24 часов для передачи видео-разбора.');
          document.getElementById('audit-modal').classList.add('hidden');
        }
        
        // Обработка прогрессивной формы
        document.addEventListener('DOMContentLoaded', function() {
          // Инициализация калькуляторов
          document.getElementById('traffic-slider').value = 10000;
          document.getElementById('conversion-slider').value = 2.0;
          updateCalculator();
          calculateResults();
          
          // Обработчик скролла для анимации счетчиков
          window.addEventListener('scroll', checkCountersVisibility);
          // Проверяем сразу при загрузке
          setTimeout(checkCountersVisibility, 500);
          
          // Обработка прогрессивной формы
          const progressiveForm = document.getElementById('progressive-form');
          if (progressiveForm) {
            progressiveForm.addEventListener('submit', function(e) {
              e.preventDefault();
              const formData = new FormData(e.target);
              const data = Object.fromEntries(formData);
              
              console.log('Progressive form data:', data);
              alert('Спасибо! Мы получили ваши данные и свяжемся в течение 24 часов.');
              
              // Сброс формы
              currentStep = 1;
              document.getElementById('step-1').classList.remove('hidden');
              document.getElementById('step-2').classList.add('hidden');
              document.getElementById('step-3').classList.add('hidden');
              updateProgress(1);
              e.target.reset();
            });
          }
          
          // Плавная прокрутка для навигации
          document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
              e.preventDefault();
              const target = document.querySelector(this.getAttribute('href'));
              if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
              }
            });
          });
        });
        
        // Exit-intent popup (показывается при попытке покинуть страницу)
        let exitIntentShown = false;
        document.addEventListener('mouseleave', function(e) {
          if (!exitIntentShown && e.clientY <= 0) {
            exitIntentShown = true;
            setTimeout(() => {
              if (confirm('Подождите! Получить чек-лист "50 точек роста конверсии" бесплатно?')) {
                document.getElementById('audit-modal').classList.remove('hidden');
              }
            }, 500);
          }
        });
        
        // Виджет активности (имитация)
        function updateActivityWidget() {
          const activities = [
            'Последний аудит заказан: 2 часа назад из Москвы',
            'Сейчас смотрят: 8 человек из Санкт-Петербурга',
            'Воронка запущена: 15 минут назад для школы IT',
            'Результат получен: +340% конверсии в Екатеринбурге'
          ];
          
          const widget = document.createElement('div');
          widget.className = 'fixed bottom-4 left-4 bg-white p-3 rounded-lg shadow-lg text-sm max-w-xs z-40';
          widget.innerHTML = \`
            <div class="flex items-center space-x-2">
              <div class="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span class="text-gray-700">\${activities[Math.floor(Math.random() * activities.length)]}</span>
            </div>
          \`;
          
          document.body.appendChild(widget);
          
          setTimeout(() => {
            widget.remove();
          }, 5000);
        }
        
        // Показываем виджет каждые 30 секунд
        setInterval(updateActivityWidget, 30000);
        
        // Показываем первый виджет через 10 секунд после загрузки
        setTimeout(updateActivityWidget, 10000);
      `}} />
    </div>
  )
})

export default app
