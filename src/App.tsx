import { useState, useEffect, useRef } from 'react';
import { Brain, Shield, LineChart, Target, Menu, X, ChevronDown, AlertTriangle, CheckCircle, Info, MessageCircle, Award, Globe, TrendingUp, Zap, Lock } from 'lucide-react';

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [introStep, setIntroStep] = useState(0);
  const [activeSection, setActiveSection] = useState('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [metaHybridResult, setMetaHybridResult] = useState<any>(null);
  const [metaHybridLoading, setMetaHybridLoading] = useState(false);
  const [caracalResult, setCaracalResult] = useState<any>(null);
  const [caracalLoading, setCaracalLoading] = useState(false);
  const [simulationResult, setSimulationResult] = useState<any>(null);
  const [strategyAudience, setStrategyAudience] = useState('ceo');
  const [strategyResult, setStrategyResult] = useState<any>(null);
  const [showRiskAlert, setShowRiskAlert] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [visitedSections, setVisitedSections] = useState<Set<string>>(new Set());
  const [showAchievement, setShowAchievement] = useState<string | null>(null);
  const [keystrokeBuffer, setKeystrokeBuffer] = useState('');
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  const [processedCount, setProcessedCount] = useState(1247);

  const [temperature, setTemperature] = useState(175);
  const [pressure, setPressure] = useState(3.0);
  const [time, setTime] = useState(45);
  const [catalyst, setCatalyst] = useState(0.8);
  const [optimizationGoal, setOptimizationGoal] = useState('quality');

  const sectionsRef = useRef<{ [key: string]: HTMLElement | null }>({});
  const [countdownTime, setCountdownTime] = useState({ days: 13, hours: 8, minutes: 42, seconds: 17 });

  useEffect(() => {
    const timer = setTimeout(() => {
      setIntroStep(1);
    }, 500);

    const timer2 = setTimeout(() => {
      setIntroStep(2);
    }, 1500);

    const timer3 = setTimeout(() => {
      setIntroStep(3);
    }, 2500);

    const timer4 = setTimeout(() => {
      setIntroStep(4);
    }, 3500);

    const timer5 = setTimeout(() => {
      setShowIntro(false);
    }, 5000);

    return () => {
      clearTimeout(timer);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(timer5);
    };
  }, []);

  useEffect(() => {
    const countdownInterval = setInterval(() => {
      setCountdownTime(prev => {
        let { days, hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) {
          seconds = 59;
          minutes--;
          if (minutes < 0) {
            minutes = 59;
            hours--;
            if (hours < 0) {
              hours = 23;
              days--;
            }
          }
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(countdownInterval);
  }, []);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      const newBuffer = (keystrokeBuffer + e.key).slice(-9);
      setKeystrokeBuffer(newBuffer);

      if (newBuffer.toLowerCase() === 'cognitive') {
        setShowEasterEgg(true);
        setTimeout(() => setShowEasterEgg(false), 3000);
      }
    };

    window.addEventListener('keypress', handleKeyPress);
    return () => window.removeEventListener('keypress', handleKeyPress);
  }, [keystrokeBuffer]);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.3,
      rootMargin: '-100px 0px -100px 0px'
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);

          if (!visitedSections.has(entry.target.id)) {
            setVisitedSections(prev => new Set([...prev, entry.target.id]));

            const achievementNames: { [key: string]: string } = {
              'overview': 'Исследователь платформы',
              'meta-hybrid': 'Мастер когнитивного анализа',
              'caracalpoint': 'Эксперт трассируемости',
              'simulation': 'Специалист по оптимизации',
              'strategy': 'Стратегический визионер'
            };

            if (achievementNames[entry.target.id]) {
              setShowAchievement(achievementNames[entry.target.id]);
              setTimeout(() => setShowAchievement(null), 4000);
            }
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    Object.values(sectionsRef.current).forEach(section => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, [visitedSections]);

  const scrollToSection = (sectionId: string) => {
    const element = sectionsRef.current[sectionId];
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenuOpen(false);
    }
  };

  const skipIntro = () => {
    setShowIntro(false);
  };

  const runMetaHybridAnalysis = () => {
    setMetaHybridLoading(true);
    setProcessedCount(prev => prev + 1);
    setTimeout(() => {
      setMetaHybridResult({
        summary: 'Обнаружено превышение целевой температуры на 12°C (187°C вместо 175°C). Изменение вязкости на 28-й минуте указывает на преждевременную полимеризацию. Цвет темнее стандарта подтверждает термическую деградацию части продукта.',
        anomalies: [
          { level: 'high', text: 'Превышение температуры: 187°C при целевой 175°C — критический параметр для полимеризации' },
          { level: 'medium', text: 'Изменение вязкости на 28-й минуте — раньше ожидаемого (норма: 35-40 мин)' },
          { level: 'medium', text: 'Потемнение цвета указывает на частичную термодеградацию' }
        ],
        risks: [
          { level: 'Высокий', description: 'Риск снижения долговечности продукта на 15-20% из-за термодеградации' },
          { level: 'Средний', description: 'Возможное несоответствие спецификации цвета для визуальных применений' }
        ],
        recommendations: [
          'Калибровать температурный контур реактора — приоритет 1',
          'Снизить начальную температуру нагрева до 140°C для более плавного разогрева',
          'Увеличить скорость мешалки до 320 об/мин для равномерного распределения тепла',
          'Провести контроль качества УФ-стабилизатора (возможна неоптимальная концентрация)'
        ]
      });
      setMetaHybridLoading(false);
    }, 2000);
  };

  const runCaracalAudit = () => {
    setCaracalLoading(true);
    setProcessedCount(prev => prev + 1);
    setTimeout(() => {
      setCaracalResult({
        steps: [
          { title: 'Входные данные', status: 'verified', confidence: 95, note: 'Все параметры в допустимых диапазонах' },
          { title: 'Формула Q = mcΔT', status: 'verified', confidence: 100, note: 'Стандартная термодинамическая формула' },
          { title: 'Расчёт Q = 157,500 кДж', status: 'verified', confidence: 100, note: 'Арифметика проверена' },
          { title: 'Время = 52.5 мин', status: 'warning', confidence: 75, note: 'Не учтены теплопотери. Реальное время может быть на 10-15% больше.' },
          { title: 'Рекомендация охлаждения при 170°C', status: 'verified', confidence: 88, note: 'Соответствует практике предотвращения перегрева' }
        ],
        overall: {
          reliability: 87,
          risks: 1,
          recommendation: 'Добавить коэффициент потерь 1.12-1.15',
          status: 'УСЛОВНО ОДОБРЕНО'
        }
      });
      setCaracalLoading(false);
    }, 1800);
  };

  const runSimulation = () => {
    setProcessedCount(prev => prev + 1);
    setTimeout(() => {
      setSimulationResult({
        scenarios: [
          {
            name: 'Безопасный',
            color: 'green',
            temp: 165,
            pressure: 2.8,
            time: 55,
            quality: 92,
            energy: -15,
            risk: 'НИЗКИЙ'
          },
          {
            name: 'Оптимальный',
            color: 'gold',
            temp: 172,
            pressure: 3.0,
            time: 48,
            quality: 96,
            energy: -8,
            risk: 'СРЕДНИЙ'
          },
          {
            name: 'Агрессивный',
            color: 'orange',
            temp: 182,
            pressure: 3.3,
            time: 38,
            quality: 98,
            energy: 5,
            risk: 'ПОВЫШЕННЫЙ'
          }
        ],
        recommendation: "Сценарий 'Оптимальный' обеспечивает лучший баланс качества (96%) и энергоэффективности (-8%) при приемлемом уровне риска."
      });
    }, 1500);
  };

  const generateStrategyReport = () => {
    setProcessedCount(prev => prev + 1);
    setStrategyResult({ audience: strategyAudience });
  };

  if (showIntro) {
    return (
      <div className="fixed inset-0 bg-black-deep z-[100] flex items-center justify-center overflow-hidden">
        <div className="intro-particles"></div>

        <div className="text-center relative z-10">
          {introStep >= 1 && (
            <div className="intro-delta mb-8">
              <div className="text-9xl text-gold-primary animate-pulse-slow">Δ</div>
            </div>
          )}

          {introStep >= 2 && (
            <h1 className="text-6xl font-serif text-gold-primary mb-4 animate-fade-in">
              LOCUS ÁUREA
            </h1>
          )}

          {introStep >= 3 && (
            <div className="animate-fade-in">
              <p className="text-silver typing-text mb-6">
                {introStep === 3 ? 'Инициализация когнитивного ядра...' : 'Система готова'}
              </p>
              {introStep >= 4 && (
                <div className="w-64 h-2 bg-black-hover rounded-full mx-auto overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-gold-dark via-gold-primary to-gold-light loading-bar"></div>
                </div>
              )}
            </div>
          )}
        </div>

        <button
          onClick={skipIntro}
          className="fixed bottom-8 right-8 text-silver-muted text-sm hover:text-gold-primary transition-colors"
        >
          Пропустить →
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black-deep text-silver-light">
      {showEasterEgg && (
        <div className="fixed inset-0 z-[200] pointer-events-none flex items-center justify-center">
          <div className="easter-egg-flash"></div>
          <div className="bg-black-surface/95 border-2 border-gold-primary p-8 rounded-lg text-center animate-fade-in shadow-gold">
            <p className="text-2xl text-gold-primary mb-2">Вы нашли секрет.</p>
            <p className="text-silver mb-2">Когнитивный интеллект — это будущее.</p>
            <p className="text-gold-light">Добро пожаловать в Locus Áurea.</p>
          </div>
        </div>
      )}

      {showAchievement && (
        <div className="fixed top-4 right-4 z-50 bg-black-surface border border-gold-primary rounded-lg p-4 shadow-gold animate-slide-in-right">
          <div className="flex items-center gap-3">
            <Award className="w-6 h-6 text-gold-primary" />
            <div>
              <p className="text-gold-primary font-semibold">Достижение разблокировано!</p>
              <p className="text-sm text-silver">{showAchievement}</p>
              <div className="mt-2 w-full bg-black-hover rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-gold-dark to-gold-primary h-full rounded-full transition-all"
                  style={{ width: `${(visitedSections.size / 5) * 100}%` }}
                ></div>
              </div>
              <p className="text-xs text-silver-muted mt-1">{visitedSections.size}/5 модулей</p>
            </div>
          </div>
        </div>
      )}

      <div className="fixed top-4 right-4 z-40 bg-black-surface/80 backdrop-blur-xl border border-gold-primary/30 rounded-lg p-4 shadow-lg">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          <span className="text-silver-light font-semibold text-sm">СИСТЕМА АКТИВНА</span>
        </div>
        <div className="space-y-2 text-xs">
          <div>
            <div className="flex justify-between text-silver-muted mb-1">
              <span>Когнитивное ядро:</span>
              <span>84%</span>
            </div>
            <div className="w-full bg-black-hover rounded-full h-1.5">
              <div className="bg-gold-primary h-full rounded-full" style={{ width: '84%' }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-silver-muted mb-1">
              <span>Нейросеть:</span>
              <span>100%</span>
            </div>
            <div className="w-full bg-black-hover rounded-full h-1.5">
              <div className="bg-success h-full rounded-full" style={{ width: '100%' }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-silver-muted mb-1">
              <span>Трассируемость:</span>
              <span>89%</span>
            </div>
            <div className="w-full bg-black-hover rounded-full h-1.5">
              <div className="bg-gold-primary h-full rounded-full" style={{ width: '89%' }}></div>
            </div>
          </div>
        </div>
        <div className="mt-3 pt-3 border-t border-silver-muted/20 space-y-1 text-xs">
          <p className="text-silver">Обработано: <span className="text-gold-primary font-mono">{processedCount.toLocaleString()}</span></p>
          <p className="text-silver">Точность: <span className="text-success font-semibold">97.3%</span></p>
        </div>
      </div>

      {!showChat && (
        <button
          onClick={() => setShowChat(true)}
          className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-gold-primary rounded-full flex items-center justify-center shadow-gold hover:bg-gold-light transition-all hover:scale-110"
        >
          <MessageCircle className="w-6 h-6 text-black-deep" />
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-danger rounded-full animate-pulse"></div>
        </button>
      )}

      {showChat && (
        <div className="fixed bottom-6 right-6 z-40 w-96 bg-black-surface border border-gold-primary/30 rounded-lg shadow-gold animate-fade-in">
          <div className="p-4 border-b border-gold-primary/30 flex justify-between items-center">
            <h3 className="text-gold-primary font-semibold">Когнитивный ассистент</h3>
            <button onClick={() => setShowChat(false)} className="text-silver hover:text-gold-primary">
              <X size={20} />
            </button>
          </div>
          <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
            <div className="bg-black-card p-3 rounded-lg">
              <p className="text-sm text-silver mb-3">
                Здравствуйте! Я могу ответить на вопросы о платформе Locus Áurea.
              </p>
              <div className="space-y-2">
                <button className="w-full text-left text-xs text-silver-light hover:text-gold-primary p-2 bg-black-hover rounded transition-colors">
                  • Как интегрировать с нашей ERP?
                </button>
                <button className="w-full text-left text-xs text-silver-light hover:text-gold-primary p-2 bg-black-hover rounded transition-colors">
                  • Какова стоимость внедрения?
                </button>
                <button className="w-full text-left text-xs text-silver-light hover:text-gold-primary p-2 bg-black-hover rounded transition-colors">
                  • Сколько времени занимает обучение?
                </button>
              </div>
            </div>
          </div>
          <div className="p-4 border-t border-gold-primary/30">
            <input
              type="text"
              placeholder="Введите ваш вопрос..."
              className="w-full p-2 bg-black-card border border-silver-muted/20 rounded text-sm text-silver-light focus:border-gold-primary focus:outline-none"
            />
          </div>
        </div>
      )}

      <nav className={`fixed left-0 top-0 h-full w-72 bg-black-surface border-r border-silver-muted/20 z-50 transition-transform duration-300 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="flex flex-col h-full p-6">
          <button
            className="lg:hidden absolute top-4 right-4 text-silver hover:text-gold-primary"
            onClick={() => setMobileMenuOpen(false)}
          >
            <X size={24} />
          </button>

          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-gold-primary text-2xl">◆</span>
              <h1 className="text-2xl font-serif text-gold-primary">LOCUS ÁUREA</h1>
            </div>
            <p className="text-sm text-silver">Cognitive Intelligence</p>
          </div>

          <div className="mb-6">
            <div className="neural-network">
              <svg width="240" height="120" className="neural-viz">
                {[...Array(5)].map((_, i) => (
                  <g key={`layer1-${i}`}>
                    <circle
                      cx="40"
                      cy={20 + i * 20}
                      r="4"
                      className="neural-node"
                      style={{ animationDelay: `${i * 0.3}s` }}
                    />
                  </g>
                ))}
                {[...Array(4)].map((_, i) => (
                  <g key={`layer2-${i}`}>
                    <circle
                      cx="120"
                      cy={30 + i * 20}
                      r="4"
                      className="neural-node"
                      style={{ animationDelay: `${i * 0.4}s` }}
                    />
                  </g>
                ))}
                {[...Array(3)].map((_, i) => (
                  <g key={`layer3-${i}`}>
                    <circle
                      cx="200"
                      cy={40 + i * 20}
                      r="4"
                      className="neural-node"
                      style={{ animationDelay: `${i * 0.5}s` }}
                    />
                  </g>
                ))}

                {[...Array(5)].map((_, i) =>
                  [...Array(4)].map((_, j) => (
                    <line
                      key={`conn1-${i}-${j}`}
                      x1="40"
                      y1={20 + i * 20}
                      x2="120"
                      y2={30 + j * 20}
                      className="neural-connection"
                      style={{ animationDelay: `${(i + j) * 0.2}s` }}
                    />
                  ))
                )}
                {[...Array(4)].map((_, i) =>
                  [...Array(3)].map((_, j) => (
                    <line
                      key={`conn2-${i}-${j}`}
                      x1="120"
                      y1={30 + i * 20}
                      x2="200"
                      y2={40 + j * 20}
                      className="neural-connection"
                      style={{ animationDelay: `${(i + j) * 0.3}s` }}
                    />
                  ))
                )}
              </svg>
            </div>
          </div>

          <div className="h-px bg-gradient-to-r from-gold-dark via-gold-primary to-gold-light mb-6"></div>

          <div className="flex-1 space-y-2">
            {[
              { id: 'overview', label: 'Обзор платформы' },
              { id: 'meta-hybrid', label: 'META-HYBRID Δ' },
              { id: 'caracalpoint', label: 'CaracalPoint' },
              { id: 'simulation', label: 'Симуляция процессов' },
              { id: 'strategy', label: 'Стратегический анализ' }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-300 border-l-2 ${
                  activeSection === item.id
                    ? 'border-gold-primary text-gold-primary bg-gold-glow'
                    : 'border-transparent text-silver hover:border-gold-primary/50 hover:text-gold-light hover:bg-black-hover'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-auto space-y-4">
            <div className="h-px bg-gradient-to-r from-gold-dark via-gold-primary to-gold-light"></div>

            <div className="p-4 bg-black-card rounded-lg border border-gold-primary/30">
              <p className="text-gold-primary font-medium mb-1">Petrohim-Servis</p>
              <p className="text-xs text-silver">Демонстрация 2025</p>
            </div>

            <div className="text-xs text-silver-muted text-center">
              <p className="mb-1">© Locus Áurea</p>
              <p>Д. Эльвира • М. Ощепкова</p>
            </div>
          </div>
        </div>
      </nav>

      <button
        className="lg:hidden fixed top-4 left-4 z-40 p-2 bg-black-surface rounded-lg border border-gold-primary/30 text-gold-primary"
        onClick={() => setMobileMenuOpen(true)}
      >
        <Menu size={24} />
      </button>

      <main className="lg:ml-72">
        <div className="welcome-banner">
          <div className="max-w-6xl mx-auto p-4 text-center">
            <p className="text-silver-light">
              Добро пожаловать, <span className="text-gold-primary font-semibold">АО МИПГУ «Петрохим-Сервис»</span>
            </p>
            <p className="text-sm text-silver-muted">
              Демонстрация подготовлена специально для вашей команды • 30 ноября 2025 г.
            </p>
          </div>
        </div>

        <section
          id="overview"
          ref={el => sectionsRef.current['overview'] = el}
          className="min-h-screen flex flex-col items-center justify-center p-8 relative overflow-hidden"
        >
          <div className="molecule-3d"></div>
          <div className="absolute inset-0 pointer-events-none">
            <div className="particles"></div>
          </div>

          <div className="text-center mb-16 relative z-10 animate-fade-in">
            <div className="mb-6">
              <h1 className="text-6xl md:text-7xl font-serif text-gold-primary mb-4 animate-shimmer">
                LOCUS ÁUREA
              </h1>
              <div className="text-5xl text-gold-primary mb-4 animate-pulse-slow">Δ</div>
              <p className="text-2xl text-silver-light mb-2">Платформа Когнитивного Интеллекта</p>
              <p className="text-lg text-silver">Расширенный интеллект для промышленности</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl w-full mb-16 relative z-10">
            {[
              {
                id: 'meta-hybrid',
                icon: Brain,
                title: 'META-HYBRID Δ',
                subtitle: 'Когнитивный анализ',
                description: 'Анализ технических данных как опытный инженер'
              },
              {
                id: 'caracalpoint',
                icon: Shield,
                title: 'CaracalPoint',
                subtitle: 'Аудит и трассируемость',
                description: 'Верификация моделей и контроль решений ИИ'
              },
              {
                id: 'simulation',
                icon: LineChart,
                title: 'Симуляция',
                subtitle: 'Оптимизация процессов',
                description: 'Моделирование сценариев и предсказание результатов'
              },
              {
                id: 'strategy',
                icon: Target,
                title: 'Стратегия',
                subtitle: 'Интеллект для руководства',
                description: 'Перевод данных в бизнес-решения'
              }
            ].map((card, idx) => (
              <button
                key={card.id}
                onClick={() => scrollToSection(card.id)}
                className="group p-6 bg-black-card border border-silver-muted/20 rounded-xl hover:border-gold-primary/50 hover:-translate-y-2 hover:shadow-gold transition-all duration-300"
                style={{ animationDelay: `${idx * 150}ms` }}
              >
                <card.icon className="w-12 h-12 text-gold-primary mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-semibold text-gold-primary mb-2">{card.title}</h3>
                <p className="text-sm text-silver mb-3">{card.subtitle}</p>
                <p className="text-xs text-silver-muted">{card.description}</p>
              </button>
            ))}
          </div>

          <div className="max-w-4xl w-full mb-16 relative z-10">
            <div className="hologram-card">
              <div className="flex items-start gap-6 p-6">
                <div className="hologram-avatar">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-gold-primary/20 to-gold-dark/20 border-2 border-gold-primary/50 flex items-center justify-center relative">
                    <div className="hologram-scanline"></div>
                    <div className="text-4xl">👤</div>
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-silver-light italic mb-4">
                    "Эта система изменила наш подход к техническому анализу. Экономия времени на 60%, точность выросла до 97%."
                  </p>
                  <p className="text-silver text-sm">— Технический директор,</p>
                  <p className="text-silver-muted text-sm">Крупное химическое предприятие</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center text-silver-muted relative z-10">
            <p className="mb-2">Прокрутите вниз для изучения каждого модуля</p>
            <ChevronDown className="w-6 h-6 mx-auto animate-bounce" />
          </div>
        </section>

        <section
          id="meta-hybrid"
          ref={el => sectionsRef.current['meta-hybrid'] = el}
          className="min-h-screen p-8 py-20 relative"
        >
          <div className="data-rain"></div>

          <div className="max-w-6xl mx-auto relative z-10">
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-3">
                <Brain className="w-10 h-10 text-gold-primary" />
                <h2 className="text-5xl font-serif text-gold-primary">META-HYBRID Δ</h2>
              </div>
              <p className="text-2xl text-silver mb-2">Когнитивный Технический Анализ</p>
              <span className="inline-block px-3 py-1 bg-gold-glow border border-gold-primary/30 rounded-full text-xs text-gold-primary">
                Патент Locus Áurea
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="p-6 bg-black-card border border-silver-muted/20 rounded-lg">
                <h3 className="text-gold-primary font-semibold mb-3">Что делает</h3>
                <p className="text-sm text-silver">Читает технические отчёты как опытный инженер. Выявляет аномалии, паттерны, скрытые зависимости.</p>
              </div>
              <div className="p-6 bg-black-card border border-silver-muted/20 rounded-lg">
                <h3 className="text-gold-primary font-semibold mb-3">Как создан</h3>
                <p className="text-sm text-silver">Основан на докторском исследовании когнитивных процессов экспертов. 4 года разработки. Патент META-HYBRID Δ.</p>
              </div>
              <div className="p-6 bg-black-card border border-silver-muted/20 rounded-lg">
                <h3 className="text-gold-primary font-semibold mb-3">Почему работает</h3>
                <p className="text-sm text-silver">Имитирует человеческое мышление + усиливает его ИИ. Каждый вывод объясним и привязан к данным.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-xl text-gold-primary font-semibold">Технический отчёт</h3>
                <textarea
                  className="w-full h-96 p-4 bg-black-card border border-silver-muted/20 rounded-lg text-sm font-mono text-silver-light focus:border-gold-primary focus:outline-none resize-none"
                  defaultValue={`ОТЧЁТ ХИМИЧЕСКОГО АНАЛИЗА - Партия 2025-0347
Процесс: Смешивание полимеров со стабилизаторами
Дата: 28.11.2025 | Оператор: Инж. Петров А.В.

ПАРАМЕТРЫ:
- Температура: 145°C → 187°C (цель: 175°C) ⚠
- Давление: 3.2 бар (номинал: 3.0 бар)
- Время реакции: 42 мин
- Скорость мешалки: 280 об/мин

СОСТАВ:
- Полимер: 78.5% | УФ-стабилизатор: 4.2%
- Пластификатор: 12.8% | Катализатор: 0.8%

НАБЛЮДЕНИЯ:
- Изменение вязкости на 28-й минуте
- Цвет темнее стандарта
- pH: 6.8 ✓

КАЧЕСТВО:
- Прочность: 45 МПа ✓ | Удлинение: 320% ✓`}
                />
                <button
                  onClick={runMetaHybridAnalysis}
                  disabled={metaHybridLoading}
                  className="w-full py-3 bg-gold-primary text-black-deep font-semibold rounded-lg hover:bg-gold-light transition-colors disabled:opacity-50"
                >
                  {metaHybridLoading ? 'Анализ...' : 'Анализировать с META-HYBRID Δ'}
                </button>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl text-gold-primary font-semibold">Результаты анализа</h3>
                <div className="h-96 p-4 bg-black-card border border-silver-muted/20 rounded-lg overflow-y-auto">
                  {!metaHybridResult ? (
                    <div className="h-full flex items-center justify-center text-silver-muted text-sm">
                      Запустите анализ для получения результатов
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-gold-primary font-semibold mb-2 flex items-center gap-2">
                          <Info size={16} /> Резюме
                        </h4>
                        <p className="text-sm text-silver">{metaHybridResult.summary}</p>
                      </div>

                      <div>
                        <h4 className="text-gold-primary font-semibold mb-2 flex items-center gap-2">
                          <AlertTriangle size={16} /> Аномалии и паттерны
                        </h4>
                        <div className="space-y-2">
                          {metaHybridResult.anomalies.map((anomaly: any, idx: number) => (
                            <div key={idx} className={`text-xs p-2 rounded border ${
                              anomaly.level === 'high' ? 'bg-danger/10 border-danger/30 text-danger' :
                              'bg-warning/10 border-warning/30 text-warning'
                            }`}>
                              {anomaly.text}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-gold-primary font-semibold mb-2">Оценка рисков</h4>
                        <div className="space-y-2">
                          {metaHybridResult.risks.map((risk: any, idx: number) => (
                            <div key={idx} className="text-xs">
                              <span className={`font-semibold ${
                                risk.level === 'Высокий' ? 'text-danger' : 'text-warning'
                              }`}>{risk.level}:</span>
                              <span className="text-silver ml-2">{risk.description}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-gold-primary font-semibold mb-2 flex items-center gap-2">
                          <CheckCircle size={16} /> Рекомендации
                        </h4>
                        <ul className="space-y-1">
                          {metaHybridResult.recommendations.map((rec: string, idx: number) => (
                            <li key={idx} className="text-xs text-silver flex items-start gap-2">
                              <span className="text-gold-primary">•</span>
                              <span>{rec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="caracalpoint"
          ref={el => sectionsRef.current['caracalpoint'] = el}
          className="min-h-screen p-8 py-20 bg-black-surface/30"
        >
          <div className="max-w-6xl mx-auto">
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-3">
                <Shield className="w-10 h-10 text-gold-primary" />
                <h2 className="text-5xl font-serif text-gold-primary">CaracalPoint</h2>
              </div>
              <p className="text-2xl text-silver mb-2">Промышленный Аудит и Трассируемость ИИ</p>
              <span className="inline-block px-3 py-1 bg-gold-glow border border-gold-primary/30 rounded-full text-xs text-gold-primary">
                Система верификации
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="p-6 bg-danger/10 border border-danger/30 rounded-lg">
                <h3 className="text-danger font-semibold mb-3">Проблема</h3>
                <p className="text-sm text-silver">Обычный ИИ — это чёрный ящик. Вы не знаете, почему он принял решение. В промышленности это неприемлемо.</p>
              </div>
              <div className="p-6 bg-success/10 border border-success/30 rounded-lg">
                <h3 className="text-success font-semibold mb-3">Решение</h3>
                <p className="text-sm text-silver">CaracalPoint записывает каждый шаг рассуждения ИИ. Полная прозрачность. Полный аудит. Полное соответствие нормативам.</p>
              </div>
            </div>

            <div className="mb-8">
              <button
                onClick={() => setShowRiskAlert(true)}
                className="px-6 py-3 bg-danger/20 border border-danger/50 text-danger font-semibold rounded-lg hover:bg-danger/30 transition-colors"
              >
                Симуляция обнаружения риска
              </button>
            </div>

            {showRiskAlert && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black-deep/90 animate-fade-in">
                <div className="risk-alert-flash"></div>
                <div className="max-w-2xl w-full mx-4 bg-black-surface border-2 border-danger rounded-lg p-8 shadow-2xl animate-slide-in">
                  <div className="flex items-center gap-3 mb-6">
                    <AlertTriangle className="w-10 h-10 text-danger animate-pulse" />
                    <h3 className="text-3xl text-danger font-bold">КРИТИЧЕСКИЙ РИСК ОБНАРУЖЕН</h3>
                  </div>

                  <div className="space-y-4 mb-6">
                    <p className="text-silver-light">
                      CaracalPoint перехватил аномалию в модели расчёта
                    </p>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-silver-muted">Тип:</span>
                        <p className="text-silver-light">Несоответствие физическим законам</p>
                      </div>
                      <div>
                        <span className="text-silver-muted">Локация:</span>
                        <p className="text-silver-light">Расчёт теплового баланса, строка 7</p>
                      </div>
                    </div>

                    <div>
                      <span className="text-silver-muted text-sm">Уровень риска:</span>
                      <div className="w-full bg-black-hover rounded-full h-3 mt-2">
                        <div className="bg-danger h-full rounded-full animate-pulse" style={{ width: '95%' }}></div>
                      </div>
                      <p className="text-danger font-semibold mt-1">КРИТИЧЕСКИЙ (95%)</p>
                    </div>

                    <div className="bg-danger/10 border border-danger/30 rounded-lg p-4">
                      <h4 className="text-danger font-semibold mb-2">Потенциальные последствия:</h4>
                      <ul className="space-y-1 text-sm text-silver">
                        <li>• Перегрев реактора</li>
                        <li>• Возможная аварийная остановка</li>
                        <li>• Финансовые потери: до 2.5 млн ₽</li>
                      </ul>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button className="flex-1 py-3 bg-gold-primary text-black-deep font-semibold rounded-lg hover:bg-gold-light transition-colors">
                      Показать детали
                    </button>
                    <button
                      onClick={() => setShowRiskAlert(false)}
                      className="flex-1 py-3 bg-black-card border border-silver-muted/20 text-silver-light font-semibold rounded-lg hover:bg-black-hover transition-colors"
                    >
                      Закрыть
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-xl text-gold-primary font-semibold">Модель для аудита</h3>
                <textarea
                  className="w-full h-80 p-4 bg-black-card border border-silver-muted/20 rounded-lg text-sm font-mono text-silver-light focus:border-gold-primary focus:outline-none resize-none"
                  defaultValue={`РАСЧЁТ ТЕПЛОВОГО БАЛАНСА РЕАКТОРА

Входные параметры:
- Масса реагента: 500 кг
- Теплоёмкость: 2.1 кДж/(кг·К)
- Начальная температура: 25°C
- Целевая температура: 175°C
- Мощность нагрева: 50 кВт

Расчёт:
Q = m × c × ΔT
Q = 500 × 2.1 × (175-25) = 157,500 кДж

Время нагрева: t = Q / P = 157,500 / 50 = 3,150 сек = 52.5 мин

Вывод: Требуется 52.5 минуты для достижения целевой температуры.

Рекомендация системы: Начать охлаждение при достижении 170°C для предотвращения перегрева.`}
                />
                <button
                  onClick={runCaracalAudit}
                  disabled={caracalLoading}
                  className="w-full py-3 bg-gold-primary text-black-deep font-semibold rounded-lg hover:bg-gold-light transition-colors disabled:opacity-50"
                >
                  {caracalLoading ? 'Аудит...' : 'Запустить аудит CaracalPoint'}
                </button>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl text-gold-primary font-semibold">Результаты аудита</h3>
                <div className="h-80 p-4 bg-black-card border border-silver-muted/20 rounded-lg overflow-y-auto">
                  {!caracalResult ? (
                    <div className="h-full flex items-center justify-center text-silver-muted text-sm">
                      Запустите аудит для получения результатов
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {caracalResult.steps.map((step: any, idx: number) => (
                        <div key={idx} className="border-l-2 border-gold-primary/30 pl-4">
                          <div className="flex items-start justify-between mb-1">
                            <h4 className="text-sm font-semibold text-silver-light">{step.title}</h4>
                            <span className={`text-xs px-2 py-0.5 rounded ${
                              step.status === 'verified' ? 'bg-success/20 text-success' :
                              'bg-warning/20 text-warning'
                            }`}>
                              {step.status === 'verified' ? '✓ Верно' : '⚠ Внимание'}
                            </span>
                          </div>
                          <p className="text-xs text-silver-muted mb-1">Уверенность: {step.confidence}%</p>
                          <p className="text-xs text-silver">{step.note}</p>
                        </div>
                      ))}

                      <div className="mt-6 p-4 bg-black-hover border border-gold-primary/30 rounded-lg">
                        <h4 className="text-gold-primary font-semibold mb-3">ИТОГ АУДИТА CaracalPoint</h4>
                        <div className="space-y-2 text-sm">
                          <p className="text-silver">Общая надёжность модели: <span className="text-gold-primary font-semibold">{caracalResult.overall.reliability}%</span></p>
                          <p className="text-silver">Выявленные риски: <span className="text-warning font-semibold">{caracalResult.overall.risks}</span></p>
                          <p className="text-silver">Рекомендация: <span className="text-silver-light">{caracalResult.overall.recommendation}</span></p>
                          <p className="text-silver">Статус: <span className="text-success font-semibold">{caracalResult.overall.status}</span></p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="simulation"
          ref={el => sectionsRef.current['simulation'] = el}
          className="min-h-screen p-8 py-20"
        >
          <div className="max-w-6xl mx-auto">
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-3">
                <LineChart className="w-10 h-10 text-gold-primary" />
                <h2 className="text-5xl font-serif text-gold-primary">Симуляция и Оптимизация</h2>
              </div>
              <p className="text-2xl text-silver mb-2">Генеративный ИИ для моделирования сценариев</p>
              <span className="inline-block px-3 py-1 bg-gold-glow border border-gold-primary/30 rounded-full text-xs text-gold-primary">
                Интеллектуальная Экстендида
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="p-6 bg-black-card border border-silver-muted/20 rounded-lg">
                <h3 className="text-gold-primary font-semibold mb-3">Что если...?</h3>
                <p className="text-sm text-silver">Моделируйте изменения параметров до их внедрения. Увидьте результат прежде чем рисковать.</p>
              </div>
              <div className="p-6 bg-black-card border border-silver-muted/20 rounded-lg">
                <h3 className="text-gold-primary font-semibold mb-3">Многофакторный анализ</h3>
                <p className="text-sm text-silver">Система учитывает взаимосвязи между десятками переменных одновременно.</p>
              </div>
              <div className="p-6 bg-black-card border border-silver-muted/20 rounded-lg">
                <h3 className="text-gold-primary font-semibold mb-3">Оптимизация</h3>
                <p className="text-sm text-silver">Автоматический поиск оптимальных параметров для ваших целей: качество, энергия, безопасность.</p>
              </div>
            </div>

            <div className="p-8 bg-black-card border border-silver-muted/20 rounded-lg mb-8">
              <h3 className="text-xl text-gold-primary font-semibold mb-6">Параметры симуляции</h3>

              <div className="space-y-6 mb-8">
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm text-silver">Температура (°C)</label>
                    <span className="text-gold-primary font-mono">{temperature}</span>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max="300"
                    value={temperature}
                    onChange={(e) => setTemperature(Number(e.target.value))}
                    className="w-full accent-gold-primary"
                  />
                  <div className="flex justify-between text-xs text-silver-muted mt-1">
                    <span>100</span>
                    <span>300</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm text-silver">Давление (бар)</label>
                    <span className="text-gold-primary font-mono">{pressure.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    step="0.1"
                    value={pressure}
                    onChange={(e) => setPressure(Number(e.target.value))}
                    className="w-full accent-gold-primary"
                  />
                  <div className="flex justify-between text-xs text-silver-muted mt-1">
                    <span>1.0</span>
                    <span>10.0</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm text-silver">Время реакции (мин)</label>
                    <span className="text-gold-primary font-mono">{time}</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="120"
                    value={time}
                    onChange={(e) => setTime(Number(e.target.value))}
                    className="w-full accent-gold-primary"
                  />
                  <div className="flex justify-between text-xs text-silver-muted mt-1">
                    <span>10</span>
                    <span>120</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm text-silver">Концентрация катализатора (%)</label>
                    <span className="text-gold-primary font-mono">{catalyst.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="2.0"
                    step="0.1"
                    value={catalyst}
                    onChange={(e) => setCatalyst(Number(e.target.value))}
                    className="w-full accent-gold-primary"
                  />
                  <div className="flex justify-between text-xs text-silver-muted mt-1">
                    <span>0.1</span>
                    <span>2.0</span>
                  </div>
                </div>

                <div>
                  <label className="text-sm text-silver mb-3 block">Цель оптимизации:</label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm text-silver cursor-pointer">
                      <input
                        type="radio"
                        name="goal"
                        value="quality"
                        checked={optimizationGoal === 'quality'}
                        onChange={(e) => setOptimizationGoal(e.target.value)}
                        className="accent-gold-primary"
                      />
                      Максимум качества
                    </label>
                    <label className="flex items-center gap-2 text-sm text-silver cursor-pointer">
                      <input
                        type="radio"
                        name="goal"
                        value="energy"
                        checked={optimizationGoal === 'energy'}
                        onChange={(e) => setOptimizationGoal(e.target.value)}
                        className="accent-gold-primary"
                      />
                      Минимум энергии
                    </label>
                    <label className="flex items-center gap-2 text-sm text-silver cursor-pointer">
                      <input
                        type="radio"
                        name="goal"
                        value="safety"
                        checked={optimizationGoal === 'safety'}
                        onChange={(e) => setOptimizationGoal(e.target.value)}
                        className="accent-gold-primary"
                      />
                      Баланс безопасности
                    </label>
                  </div>
                </div>
              </div>

              <button
                onClick={runSimulation}
                className="w-full py-3 bg-gold-primary text-black-deep font-semibold rounded-lg hover:bg-gold-light transition-colors"
              >
                Запустить симуляцию
              </button>
            </div>

            {simulationResult && (
              <div className="space-y-6">
                <h3 className="text-xl text-gold-primary font-semibold">Результаты симуляции</h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {simulationResult.scenarios.map((scenario: any) => (
                    <div
                      key={scenario.name}
                      className={`p-6 bg-black-card rounded-lg border-2 ${
                        scenario.color === 'gold' ? 'border-gold-primary shadow-gold' :
                        scenario.color === 'green' ? 'border-success' :
                        'border-warning'
                      }`}
                    >
                      <h4 className={`text-lg font-semibold mb-4 ${
                        scenario.color === 'gold' ? 'text-gold-primary' :
                        scenario.color === 'green' ? 'text-success' :
                        'text-warning'
                      }`}>
                        {scenario.name}
                      </h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-silver">Температура:</span>
                          <span className="text-silver-light font-mono">{scenario.temp}°C</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-silver">Давление:</span>
                          <span className="text-silver-light font-mono">{scenario.pressure} бар</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-silver">Время:</span>
                          <span className="text-silver-light font-mono">{scenario.time} мин</span>
                        </div>
                        <div className="h-px bg-silver-muted/20 my-3"></div>
                        <div className="flex justify-between">
                          <span className="text-silver">Качество:</span>
                          <span className="text-success font-semibold">{scenario.quality}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-silver">Энергия:</span>
                          <span className={scenario.energy < 0 ? 'text-success' : 'text-warning'}>
                            {scenario.energy > 0 ? '+' : ''}{scenario.energy}%
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-silver">Риск:</span>
                          <span className={`font-semibold ${
                            scenario.risk === 'НИЗКИЙ' ? 'text-success' :
                            scenario.risk === 'СРЕДНИЙ' ? 'text-warning' :
                            'text-danger'
                          }`}>{scenario.risk}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-6 bg-gold-glow border border-gold-primary/30 rounded-lg">
                  <h4 className="text-gold-primary font-semibold mb-2">Рекомендация системы</h4>
                  <p className="text-silver text-sm">{simulationResult.recommendation}</p>
                </div>
              </div>
            )}
          </div>
        </section>

        <section
          id="strategy"
          ref={el => sectionsRef.current['strategy'] = el}
          className="min-h-screen p-8 py-20 bg-black-surface/30"
        >
          <div className="max-w-6xl mx-auto">
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-3">
                <Target className="w-10 h-10 text-gold-primary" />
                <h2 className="text-5xl font-serif text-gold-primary">Стратегический Анализ</h2>
              </div>
              <p className="text-2xl text-silver mb-2">Когнитивный перевод для руководства</p>
              <span className="inline-block px-3 py-1 bg-gold-glow border border-gold-primary/30 rounded-full text-xs text-gold-primary">
                Интеллект для принятия решений
              </span>
            </div>

            <div className="p-6 bg-black-card border border-silver-muted/20 rounded-lg mb-8">
              <h3 className="text-gold-primary font-semibold mb-4">От технических данных к бизнес-решениям</h3>
              <p className="text-sm text-silver">Руководители не должны разбираться в технических деталях. META-HYBRID Δ переводит сложные данные в понятные бизнес-выводы.</p>
            </div>

            <div className="mb-8">
              <label className="text-sm text-silver mb-3 block">Целевая аудитория:</label>
              <select
                value={strategyAudience}
                onChange={(e) => setStrategyAudience(e.target.value)}
                className="w-full p-3 bg-black-card border border-silver-muted/20 rounded-lg text-silver focus:border-gold-primary focus:outline-none"
              >
                <option value="ceo">Для генерального директора</option>
                <option value="cto">Для технического директора</option>
                <option value="operations">Для операционного отдела</option>
                <option value="investors">Для инвесторов</option>
              </select>
            </div>

            <button
              onClick={generateStrategyReport}
              className="w-full py-3 bg-gold-primary text-black-deep font-semibold rounded-lg hover:bg-gold-light transition-colors mb-8"
            >
              Сформировать отчёт
            </button>

            {strategyResult && (
              <div className="p-8 bg-black-card border border-gold-primary/30 rounded-lg">
                {strategyResult.audience === 'ceo' && (
                  <div className="space-y-6">
                    <h3 className="text-2xl text-gold-primary font-semibold">КРАТКИЙ ОТЧЁТ ДЛЯ РУКОВОДСТВА</h3>

                    <div>
                      <h4 className="text-silver-light font-semibold mb-3 flex items-center gap-2">
                        <LineChart size={18} className="text-gold-primary" />
                        КЛЮЧЕВЫЕ ПОКАЗАТЕЛИ
                      </h4>
                      <ul className="space-y-2 text-sm text-silver">
                        <li>• Эффективность производства: <span className="text-success font-semibold">94%</span> <span className="text-success text-xs">(↑2% к прошлому месяцу)</span></li>
                        <li>• Качество продукции: <span className="text-silver-light">в пределах нормы</span></li>
                        <li>• Энергозатраты: <span className="text-warning">превышение на 8%</span></li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-warning font-semibold mb-3 flex items-center gap-2">
                        <AlertTriangle size={18} />
                        ТРЕБУЕТ ВНИМАНИЯ
                      </h4>
                      <ul className="space-y-2 text-sm text-silver">
                        <li>• Температурный режим реактора нестабилен</li>
                        <li>• Потенциальный риск для следующих 5 партий</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-silver-light font-semibold mb-3">💰 ФИНАНСОВОЕ ВЛИЯНИЕ</h4>
                      <ul className="space-y-2 text-sm text-silver">
                        <li>• Текущие потери: <span className="text-danger font-semibold">~120,000 ₽/месяц</span> (энергия)</li>
                        <li>• Риск брака: <span className="text-danger font-semibold">до 500,000 ₽</span> при игнорировании</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-success font-semibold mb-3 flex items-center gap-2">
                        <CheckCircle size={18} />
                        РЕКОМЕНДУЕМЫЕ ДЕЙСТВИЯ
                      </h4>
                      <ol className="space-y-2 text-sm text-silver">
                        <li>1. Калибровка системы охлаждения <span className="text-silver-muted">(срок: 1 неделя)</span></li>
                        <li>2. Пересмотр параметров рецептуры <span className="text-silver-muted">(срок: 2 недели)</span></li>
                      </ol>
                    </div>

                    <div className="pt-4 border-t border-gold-primary/30">
                      <p className="text-gold-primary font-semibold">ROI от внедрения рекомендаций: 340% за квартал</p>
                    </div>
                  </div>
                )}

                {strategyResult.audience === 'cto' && (
                  <div className="space-y-6">
                    <h3 className="text-2xl text-gold-primary font-semibold">ТЕХНИЧЕСКИЙ ОТЧЁТ</h3>

                    <div>
                      <h4 className="text-silver-light font-semibold mb-3">Выявленные проблемы</h4>
                      <ul className="space-y-2 text-sm text-silver">
                        <li>• Превышение температуры на 12°C (187°C вместо 175°C) в реакторе №3</li>
                        <li>• Нестабильность PID-контроллера охлаждающего контура</li>
                        <li>• Несоответствие фактического времени реакции (42 мин) расчётному (35-40 мин)</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-silver-light font-semibold mb-3">Рекомендации по оборудованию</h4>
                      <ul className="space-y-2 text-sm text-silver">
                        <li>• Заменить термопару в зоне максимального нагрева</li>
                        <li>• Перенастроить PID-коэффициенты: Kp=2.5, Ki=0.8, Kd=0.3</li>
                        <li>• Увеличить производительность циркуляционного насоса на 15%</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-silver-light font-semibold mb-3">План действий</h4>
                      <ol className="space-y-2 text-sm text-silver">
                        <li>1. Немедленно: Снизить целевую температуру до 170°C как временная мера</li>
                        <li>2. В течение недели: Провести калибровку и замену термопары</li>
                        <li>3. В течение 2 недель: Оптимизировать параметры процесса с помощью симуляции</li>
                      </ol>
                    </div>
                  </div>
                )}

                {strategyResult.audience === 'operations' && (
                  <div className="space-y-6">
                    <h3 className="text-2xl text-gold-primary font-semibold">ОПЕРАЦИОННЫЕ ИНСТРУКЦИИ</h3>

                    <div className="p-4 bg-warning/10 border border-warning/30 rounded-lg">
                      <h4 className="text-warning font-semibold mb-2">⚠ СРОЧНЫЕ МЕРЫ</h4>
                      <p className="text-sm text-silver">До устранения проблемы с температурой следуйте модифицированной процедуре:</p>
                    </div>

                    <div>
                      <h4 className="text-silver-light font-semibold mb-3">Чек-лист для операторов</h4>
                      <ul className="space-y-2 text-sm text-silver">
                        <li className="flex items-start gap-2">
                          <input type="checkbox" className="mt-1 accent-gold-primary" />
                          <span>Установить начальную температуру 140°C (вместо 145°C)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <input type="checkbox" className="mt-1 accent-gold-primary" />
                          <span>Увеличить скорость мешалки до 320 об/мин</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <input type="checkbox" className="mt-1 accent-gold-primary" />
                          <span>Контролировать температуру каждые 5 минут (вместо 10)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <input type="checkbox" className="mt-1 accent-gold-primary" />
                          <span>Начать охлаждение при достижении 170°C</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <input type="checkbox" className="mt-1 accent-gold-primary" />
                          <span>Документировать любые отклонения в журнале</span>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-silver-light font-semibold mb-3">При возникновении проблем</h4>
                      <p className="text-sm text-silver mb-2">Немедленно связаться с:</p>
                      <ul className="space-y-1 text-sm text-silver">
                        <li>• Сменный инженер: доб. 234</li>
                        <li>• Технический директор: доб. 101</li>
                      </ul>
                    </div>
                  </div>
                )}

                {strategyResult.audience === 'investors' && (
                  <div className="space-y-6">
                    <h3 className="text-2xl text-gold-primary font-semibold">ИНВЕСТИЦИОННЫЙ ОБЗОР</h3>

                    <div>
                      <h4 className="text-silver-light font-semibold mb-3">Операционная эффективность</h4>
                      <ul className="space-y-2 text-sm text-silver">
                        <li>• Рост производительности: <span className="text-success font-semibold">+2% м/м</span></li>
                        <li>• Качество продукции: <span className="text-success font-semibold">стабильное соответствие стандартам</span></li>
                        <li>• Выявлена возможность оптимизации энергозатрат на <span className="text-gold-primary font-semibold">8%</span></li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-silver-light font-semibold mb-3">Финансовый потенциал</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-black-hover rounded-lg">
                          <p className="text-xs text-silver-muted mb-1">Текущие потери</p>
                          <p className="text-xl text-danger font-semibold">120 тыс. ₽/мес</p>
                        </div>
                        <div className="p-4 bg-black-hover rounded-lg">
                          <p className="text-xs text-silver-muted mb-1">Потенциальная экономия</p>
                          <p className="text-xl text-success font-semibold">1.44 млн ₽/год</p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-silver-light font-semibold mb-3">Инвестиции в оптимизацию</h4>
                      <ul className="space-y-2 text-sm text-silver">
                        <li>• Требуемые капитальные вложения: <span className="text-silver-light font-semibold">420,000 ₽</span></li>
                        <li>• Срок окупаемости: <span className="text-gold-primary font-semibold">4 месяца</span></li>
                        <li>• ROI (12 месяцев): <span className="text-success font-semibold">340%</span></li>
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-gold-primary/30">
                      <p className="text-gold-primary font-semibold">Рекомендация: Одобрить инвестиции в модернизацию процесса</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        <section className="py-20 px-8 bg-black-surface/50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-serif text-gold-primary mb-3">Скоро в экосистеме Locus Áurea</h2>
              <p className="text-silver">Инновации в разработке</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: 'Модуль предиктивного обслуживания', date: 'Q1 2026', icon: Zap },
                { title: 'Интеграция с роботизированными системами', date: 'Q2 2026', icon: TrendingUp },
                { title: 'Автономный агент оптимизации', date: 'Q3 2026', icon: Brain }
              ].map((item, idx) => (
                <div key={idx} className="roadmap-card p-6 bg-black-card border border-silver-muted/20 rounded-lg relative overflow-hidden">
                  <div className="roadmap-blur"></div>
                  <div className="relative z-10">
                    <Lock className="w-8 h-8 text-gold-primary mb-4" />
                    <item.icon className="w-6 h-6 text-silver-muted mb-3" />
                    <h3 className="text-silver-light font-semibold mb-2">{item.title}</h3>
                    <span className="text-xs text-gold-primary font-mono">{item.date}</span>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-center text-silver mt-8">
              Станьте партнёром и получите ранний доступ
            </p>
          </div>
        </section>

        <section className="py-20 px-8">
          <div className="max-w-4xl mx-auto text-center">
            <Globe className="w-16 h-16 text-gold-primary mx-auto mb-6 animate-pulse-slow" />

            <h2 className="text-4xl font-serif text-gold-primary mb-6">
              ГОТОВЫ ТРАНСФОРМИРОВАТЬ ВАШ БИЗНЕС?
            </h2>

            <p className="text-xl text-silver-light mb-8">
              Специальное предложение для Петрохим-Сервис
            </p>

            <div className="bg-black-surface border-2 border-gold-primary rounded-xl p-8 mb-8 shadow-gold">
              <h3 className="text-2xl text-gold-primary font-semibold mb-4">ПИЛОТНЫЙ ПРОЕКТ</h3>
              <p className="text-3xl text-gold-light font-bold mb-6">со скидкой 40%</p>

              <p className="text-silver mb-4">Осталось времени:</p>
              <div className="flex justify-center gap-4 text-center mb-6">
                <div className="countdown-box">
                  <div className="text-3xl font-mono text-gold-primary">{countdownTime.days.toString().padStart(2, '0')}</div>
                  <div className="text-xs text-silver-muted">дней</div>
                </div>
                <div className="countdown-separator">:</div>
                <div className="countdown-box">
                  <div className="text-3xl font-mono text-gold-primary">{countdownTime.hours.toString().padStart(2, '0')}</div>
                  <div className="text-xs text-silver-muted">часов</div>
                </div>
                <div className="countdown-separator">:</div>
                <div className="countdown-box">
                  <div className="text-3xl font-mono text-gold-primary">{countdownTime.minutes.toString().padStart(2, '0')}</div>
                  <div className="text-xs text-silver-muted">минут</div>
                </div>
                <div className="countdown-separator">:</div>
                <div className="countdown-box">
                  <div className="text-3xl font-mono text-gold-primary">{countdownTime.seconds.toString().padStart(2, '0')}</div>
                  <div className="text-xs text-silver-muted">секунд</div>
                </div>
              </div>

              <button className="px-8 py-4 bg-gold-primary text-black-deep text-lg font-bold rounded-lg hover:bg-gold-light transition-all hover:scale-105 shadow-gold">
                ЗАПРОСИТЬ КОММЕРЧЕСКОЕ ПРЕДЛОЖЕНИЕ
              </button>

              <p className="text-silver-muted text-sm mt-4">
                или свяжитесь: <a href="mailto:demo@locusaurea.com" className="text-gold-primary hover:text-gold-light">demo@locusaurea.com</a>
              </p>
            </div>
          </div>
        </section>

        {visitedSections.size === 5 && (
          <div className="max-w-4xl mx-auto px-8 py-12 text-center">
            <div className="bg-gradient-to-r from-gold-dark via-gold-primary to-gold-light p-1 rounded-xl">
              <div className="bg-black-surface p-8 rounded-lg">
                <Award className="w-16 h-16 text-gold-primary mx-auto mb-4" />
                <h3 className="text-3xl text-gold-primary font-bold mb-4">ПОЛНОЕ ОСВОЕНИЕ ПЛАТФОРМЫ!</h3>
                <p className="text-silver-light mb-6">Вы изучили все возможности Locus Áurea</p>
                <button className="px-6 py-3 bg-gold-primary text-black-deep font-semibold rounded-lg hover:bg-gold-light transition-colors">
                  Скачать презентацию PDF
                </button>
              </div>
            </div>
          </div>
        )}

        <footer className="py-12 px-8 bg-black-surface border-t border-silver-muted/20">
          <div className="max-w-6xl mx-auto text-center space-y-6">
            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-gold-primary text-3xl">◆</span>
                <h2 className="text-3xl font-serif text-gold-primary">LOCUS ÁUREA</h2>
                <span className="text-gold-primary text-2xl">Δ</span>
              </div>
              <p className="text-silver">Экосистема Расширенного Интеллекта</p>
            </div>

            <div className="space-y-2 text-sm text-silver-muted">
              <p>Создано: <span className="text-silver">Диего Эльвира Васкес • Мария Ощепкова</span></p>
              <p>Докторская программа в области Расширенного Интеллекта</p>
              <p className="text-gold-primary">9 патентов интеллектуальной собственности</p>
            </div>

            <div className="text-xs text-silver-muted">
              <p className="mb-2">Расширенный интеллект • Генеративный ИИ • Когнитивные архитектуры • Промышленная трассируемость</p>
            </div>

            <div className="pt-6 border-t border-silver-muted/20 text-xs text-silver-muted">
              <p>© 2025 Locus Áurea. Все права защищены.</p>
              <p>Демонстрация подготовлена для АО МИПГУ «Петрохим-Сервис»</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
