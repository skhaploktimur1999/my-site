import React, { useEffect, useRef, useState } from "react";
import {
  Scale,
  ShieldCheck,
  FileText,
  Clock,
  Star,
  Check,
  ChevronDown,
  Menu,
  X,
  Github,
  Twitter,
  Linkedin,
  Instagram,
  Gavel,
  Mail,
} from "lucide-react";

type Feature = {
  icon: React.ElementType;
  title: string;
  description: string;
};

type Stat = {
  label: string;
  value: number;
  suffix?: string;
};

type Step = {
  title: string;
  description: string;
};

type Testimonial = {
  name: string;
  role: string;
  rating: number;
  quote: string;
};

type Plan = {
  name: string;
  priceMonthly: number;
  highlight?: boolean;
  description: string;
  features: string[];
};

type FaqItem = {
  question: string;
  answer: string;
};

type UseInViewOptions = {
  threshold?: number;
  rootMargin?: string;
};

const useInView = <T extends HTMLElement>(
  options: UseInViewOptions = {}
) => {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: options.threshold ?? 0.15,
        rootMargin: options.rootMargin ?? "0px 0px -20% 0px",
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [options.threshold, options.rootMargin]);

  return { ref, inView } as const;
};

type StatCounterProps = {
  value: number;
  suffix?: string;
  duration?: number;
  start?: boolean;
};

const StatCounter: React.FC<StatCounterProps> = ({
  value,
  suffix,
  duration = 2000,
  start,
}) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    let frameId: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const current = Math.floor(progress * value);
      setDisplayValue(current);
      if (progress < 1) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    frameId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [value, duration, start]);

  const formatNumber = (num: number) => {
    if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
    if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <span>
      {formatNumber(displayValue)}
      {suffix}
    </span>
  );
};

const features: Feature[] = [
  {
    icon: ShieldCheck,
    title: "Полная правовая защита",
    description:
      "Комплексное сопровождение бизнеса и частных лиц на всех этапах — от консультации до суда.",
  },
  {
    icon: Scale,
    title: "Прозрачная стратегия",
    description:
      "Пошаговый план действий с понятными сроками, рисками и стоимостью на каждом этапе.",
  },
  {
    icon: FileText,
    title: "Идеальные документы",
    description:
      "Договоры, претензии, иски и корпоративные документы, которые выдерживают любые проверки.",
  },
  {
    icon: Clock,
    title: "Работаем в сжатые сроки",
    description:
      "Оперативные консультации и быстрый старт по делу, когда время — ключевой фактор.",
  },
];

const stats: Stat[] = [
  { label: "Успешных дел", value: 1200, suffix: "+" },
  { label: "Довольных клиентов", value: 350, suffix: "+" },
  { label: "Лет практики", value: 12, suffix: "+" },
  { label: "Спора выиграно", value: 94, suffix: "%" },
];

const steps: Step[] = [
  {
    title: "Диагностика ситуации",
    description:
      "Разбираем вашу задачу, анализируем риски и собираем необходимые документы.",
  },
  {
    title: "Стратегия и план",
    description:
      "Формируем юридическую позицию, сценарии развития событий и бюджет.",
  },
  {
    title: "Реализация и результат",
    description:
      "Представляем ваши интересы, сопровождаем сделки и контролируем исполнение.",
  },
];

const testimonials: Testimonial[] = [
  {
    name: "Алексей К.",
    role: "Основатель IT‑стартапа",
    rating: 5,
    quote:
      "Выстроили для нас юридическую структуру компании, инвестсделку и защитили интеллектуальную собственность. Работают как in‑house департамент.",
  },
  {
    name: "Мария П.",
    role: "Финансовый директор",
    rating: 5,
    quote:
      "Грамотно провели сложный налоговый спор. Сэкономили компании миллионы и полностью сняли претензии.",
  },
  {
    name: "Игорь С.",
    role: "Собственник девелоперской компании",
    rating: 5,
    quote:
      "Сопровождение сделок с недвижимостью стало предсказуемым и безопасным. Чёткие сроки, понятная коммуникация.",
  },
];

const plans: Plan[] = [
  {
    name: "Базовый",
    priceMonthly: 19000,
    description: "Для частных запросов и разовых консультаций.",
    features: [
      "Онлайн‑консультации по вашему запросу",
      "Подготовка базовых документов",
      "Первичный правовой аудит ситуации",
    ],
  },
  {
    name: "Pro",
    priceMonthly: 39000,
    highlight: true,
    description: "Для бизнеса, которому нужен стабильный юротдел.",
    features: [
      "Закреплённый персональный юрист",
      "Ежемесячный пакет часов",
      "Сопровождение сделок и переговоров",
      "Подготовка и согласование договоров",
    ],
  },
  {
    name: "Enterprise",
    priceMonthly: 79000,
    description: "Для крупного бизнеса и сложных проектов.",
    features: [
      "Полное юридическое сопровождение компании",
      "Судебное представительство",
      "Структурирование сделок и холдингов",
      "Срочный приоритетный ответ 24/7",
    ],
  },
];

const faqs: FaqItem[] = [
  {
    question: "Сколько стоит первая консультация?",
    answer:
      "Первая стратегическая сессия до 30 минут — бесплатно. На ней мы оцениваем задачу, риски и формат работы.",
  },
  {
    question: "Как быстро вы подключаетесь к делу?",
    answer:
      "В большинстве случаев мы начинаем работу в течение 24 часов после подписания договора и получения документов.",
  },
  {
    question: "Работаете ли вы с клиентами из других городов?",
    answer:
      "Да, мы сопровождаем клиентов по всей стране и за рубежом. Консультации и согласование документов — онлайн.",
  },
  {
    question: "Можно ли подключить сопровождение только на один проект?",
    answer:
      "Да, у нас есть проектные тарифы и фиксированные пакеты на сопровождение отдельных сделок или споров.",
  },
  {
    question: "Какой формат оплаты вы используете?",
    answer:
      "Фиксированная стоимость, почасовая оплата или абонентское обслуживание — подбираем модель под вашу задачу.",
  },
  {
    question: "Чем вы отличаетесь от штатного юриста?",
    answer:
      "Вы получаете команду узкоспециализированных экспертов по цене одного сотрудника без HR‑рисков и простоев.",
  },
];

const LandingPage: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [billingPeriod, setBillingPeriod] = useState<"month" | "year">("month");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const { ref: heroRef, inView: heroInView } = useInView<HTMLElement>({
    threshold: 0.3,
  });
  const { ref: featuresRef, inView: featuresInView } = useInView<HTMLElement>();
  const { ref: statsRef, inView: statsInView } = useInView<HTMLElement>();
  const { ref: stepsRef, inView: stepsInView } = useInView<HTMLElement>();
  const { ref: testimonialsRef, inView: testimonialsInView } =
    useInView<HTMLElement>();
  const { ref: pricingRef, inView: pricingInView } = useInView<HTMLElement>();
  const { ref: faqRef, inView: faqInView } = useInView<HTMLElement>();
  const { ref: ctaRef, inView: ctaInView } = useInView<HTMLElement>();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setMobileOpen(false);
    }
  };

  const toggleBilling = () => {
    setBillingPeriod((prev) => (prev === "month" ? "year" : "month"));
  };

  const billingMultiplier = billingPeriod === "month" ? 1 : 10; // 2 месяца в подарок

  const handleFaqToggle = (index: number) => {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="min-h-screen bg-[#05050b] text-slate-50 relative overflow-hidden">
      <style>
        {`
        :root {
          --bg-primary: #05050b;
          --accent-from: #38bdf8;
          --accent-to: #22c55e;
          --card-bg: rgba(15, 23, 42, 0.8);
          --border-color: rgba(148, 163, 184, 0.22);
        }

        body {
          background-color: var(--bg-primary);
        }

        .gradient-text {
          background-image: linear-gradient(120deg, var(--accent-from), var(--accent-to));
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .gradient-border {
          border-image: linear-gradient(120deg, var(--accent-from), var(--accent-to)) 1;
        }

        .btn-primary {
          background-image: linear-gradient(120deg, var(--accent-from), var(--accent-to));
          color: white;
          box-shadow: 0 0 40px rgba(56, 189, 248, 0.4);
        }

        .btn-primary:hover {
          transform: scale(1.05) translateY(-1px);
          box-shadow: 0 0 60px rgba(56, 189, 248, 0.7);
        }

        .btn-ghost {
          background-color: rgba(15, 23, 42, 0.65);
          border: 1px solid rgba(148, 163, 184, 0.5);
        }

        .btn-ghost:hover {
          transform: scale(1.05) translateY(-1px);
          box-shadow: 0 0 40px rgba(148, 163, 184, 0.35);
          border-color: rgba(226, 232, 240, 0.8);
        }

        .card-glass {
          background: radial-gradient(circle at top left, rgba(56, 189, 248, 0.15), transparent 55%), 
                      radial-gradient(circle at bottom right, rgba(34, 197, 94, 0.15), transparent 55%), 
                      rgba(15, 23, 42, 0.85);
          border: 1px solid rgba(148, 163, 184, 0.35);
          backdrop-filter: blur(18px);
        }

        .card-hover {
          transition: transform 260ms ease, box-shadow 260ms ease, border-color 260ms ease, background 260ms ease;
        }

        .card-hover:hover {
          transform: translateY(-4px) scale(1.03);
          box-shadow: 0 30px 80px rgba(15, 23, 42, 0.85);
          border-color: rgba(56, 189, 248, 0.8);
        }

        .fade-section {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 600ms cubic-bezier(0.22, 0.61, 0.36, 1), transform 600ms cubic-bezier(0.22, 0.61, 0.36, 1);
        }

        .fade-section.in-view {
          opacity: 1;
          transform: translateY(0);
        }

        .fade-in-up {
          animation: fadeInUp 700ms cubic-bezier(0.22, 0.61, 0.36, 1) forwards;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(32px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .blob {
          position: absolute;
          border-radius: 999px;
          filter: blur(24px);
          opacity: 0.7;
          mix-blend-mode: lighten;
          animation: blobFloat 18s ease-in-out infinite alternate;
        }

        .blob--secondary {
          animation-duration: 24s;
        }

        @keyframes blobFloat {
          0% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          50% {
            transform: translate3d(40px, -80px, 0) scale(1.15);
          }
          100% {
            transform: translate3d(-40px, 40px, 0) scale(1.05);
          }
        }

        .particle-grid {
          position: absolute;
          inset: 0;
          opacity: 0.12;
          background-image: radial-gradient(circle at 1px 1px, rgba(148, 163, 184, 0.35) 1px, transparent 0);
          background-size: 26px 26px;
          mask-image: radial-gradient(circle at top, transparent 0, black 55%);
        }

        .navbar-solid {
          background: radial-gradient(circle at top left, rgba(56, 189, 248, 0.24), transparent 55%),
                      radial-gradient(circle at bottom right, rgba(34, 197, 94, 0.18), transparent 55%),
                      rgba(15, 23, 42, 0.92);
          backdrop-filter: blur(22px);
          border-bottom: 1px solid rgba(148, 163, 184, 0.35);
        }

        .drawer-enter {
          transform: translateY(-8px);
          opacity: 0;
        }

        .drawer-enter-active {
          transform: translateY(0);
          opacity: 1;
        }

        .accordion-content {
          overflow: hidden;
          transition: max-height 260ms ease, opacity 260ms ease, transform 260ms ease;
        }

        .accordion-content.open {
          opacity: 1;
          transform: translateY(0);
        }

        .accordion-content.closed {
          opacity: 0;
          transform: translateY(-4px);
        }

        .faq-chevron {
          transition: transform 220ms ease;
        }

        .faq-chevron.open {
          transform: rotate(180deg);
        }

        .input-focus-glow:focus {
          box-shadow: 0 0 0 1px rgba(56, 189, 248, 0.8), 0 0 30px rgba(56, 189, 248, 0.65);
          border-color: rgba(56, 189, 248, 0.9);
        }
      `}
      </style>

      <div
        aria-hidden="true"
        className="blob w-[420px] h-[420px] bg-gradient-to-tr from-sky-500/70 via-emerald-400/60 to-cyan-400/40 -top-40 -left-32"
      />
      <div
        aria-hidden="true"
        className="blob blob--secondary w-[520px] h-[520px] bg-gradient-to-br from-emerald-500/70 via-sky-400/60 to-teal-400/40 top-1/3 -right-40"
      />
      <div aria-hidden="true" className="particle-grid" />

      {/* Navbar */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled ? "navbar-solid" : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 sm:h-20 items-center justify-between">
            <button
              onClick={() => scrollToSection("hero")}
              className="flex items-center gap-2 text-slate-100 hover:text-white transition-colors"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-sky-500 to-emerald-400 text-slate-950 shadow-lg shadow-sky-500/40">
                <Gavel className="h-5 w-5" />
              </span>
              <div className="flex flex-col items-start leading-tight">
                <span className="text-sm font-medium tracking-[0.18em] uppercase text-sky-300">
                  Первое правило
                </span>
                <span className="text-sm sm:text-base font-semibold">
                  Юридическая защита бизнеса
                </span>
              </div>
            </button>

            <nav className="hidden md:flex items-center gap-8 text-sm">
              {[
                { id: "features", label: "Преимущества" },
                { id: "process", label: "Как мы работаем" },
                { id: "pricing", label: "Тарифы" },
                { id: "testimonials", label: "Отзывы" },
                { id: "faq", label: "FAQ" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-slate-300 hover:text-white transition-colors relative group"
                >
                  <span>{item.label}</span>
                  <span className="pointer-events-none absolute inset-x-0 -bottom-1 h-px bg-gradient-to-r from-transparent via-sky-500/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <button
                onClick={() => scrollToSection("cta")}
                className="hidden sm:inline-flex btn-primary rounded-full px-4 py-2 text-sm font-semibold shadow-lg transition-transform duration-200 hover:-translate-y-[1px]"
              >
                Записаться на консультацию
              </button>

              <button
                className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-700/70 bg-slate-950/50 text-slate-100 hover:border-slate-500 hover:bg-slate-900/80 transition-all"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label="Toggle navigation"
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          {mobileOpen && (
            <div className="md:hidden pb-6 origin-top animate-[fadeInUp_260ms_ease-out_forwards]">
              <div className="mt-2 rounded-2xl border border-slate-700/70 bg-slate-950/90 backdrop-blur-xl px-4 py-3 space-y-1">
                {[
                  { id: "features", label: "Преимущества" },
                  { id: "process", label: "Как мы работаем" },
                  { id: "pricing", label: "Тарифы" },
                  { id: "testimonials", label: "Отзывы" },
                  { id: "faq", label: "FAQ" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="block w-full text-left px-2 py-2 rounded-lg text-sm text-slate-200 hover:bg-slate-800/70 transition-colors"
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  onClick={() => scrollToSection("cta")}
                  className="mt-2 w-full btn-primary rounded-xl px-4 py-2.5 text-sm font-semibold flex items-center justify-center gap-2"
                >
                  <Mail className="h-4 w-4" />
                  <span>Записаться на консультацию</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      <main className="relative pt-24 sm:pt-28 md:pt-32 pb-20">
        {/* Hero */}
        <section
          id="hero"
          ref={heroRef}
          className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 md:pt-20 pb-16 sm:pb-24 md:pb-28 flex flex-col md:flex-row items-center gap-10 md:gap-14"
        >
          <div className="absolute inset-x-0 -top-24 mx-auto h-64 max-w-4xl rounded-full bg-gradient-to-r from-sky-500/10 via-emerald-500/6 to-transparent blur-3xl" />

          <div className="relative z-10 w-full md:w-1/2 space-y-7 sm:space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-[11px] sm:text-xs font-medium text-sky-200/90 fade-in-up">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-sky-500/90 text-slate-950">
                <ShieldCheck className="h-3 w-3" />
              </span>
              Премиальная юридическая защита бизнеса и собственников
            </div>

            <div
              className={`space-y-5 sm:space-y-6 ${
                heroInView ? "fade-in-up" : ""
              }`}
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.4rem] font-semibold tracking-tight leading-tight">
                <span className="block text-slate-100">
                  Ваш{" "}
                  <span className="gradient-text">
                    личный юридический щит
                  </span>
                </span>
                <span className="mt-1 block text-slate-300/90 text-2xl sm:text-3xl md:text-[2.1rem]">
                  Защищаем бизнес, капитал и репутацию.
                </span>
              </h1>

              <p className="max-w-xl text-sm sm:text-base md:text-[0.98rem] text-slate-300/85">
                Команда узкоспециализированных юристов с опытом более 12 лет в
                бизнес‑спорах, сделках и налоговой практике. Мы говорим на
                языке предпринимателей и превращаем сложные юридические задачи в
                понятные решения.
              </p>
            </div>

            <div
              className={`flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 ${
                heroInView ? "fade-in-up" : ""
              }`}
              style={{ animationDelay: "80ms" }}
            >
              <button className="btn-primary inline-flex items-center justify-center rounded-full px-6 sm:px-7 py-2.5 sm:py-3 text-sm sm:text-[0.95rem] font-semibold tracking-tight transition-transform">
                <span>Получить стратегическую сессию</span>
              </button>
              <button className="btn-ghost inline-flex items-center justify-center rounded-full px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-[0.95rem] font-medium text-slate-100/90">
                Смотреть кейсы
              </button>
            </div>

            <div
              className={`flex flex-wrap items-center gap-4 text-xs sm:text-[0.78rem] text-slate-300/75 ${
                heroInView ? "fade-in-up" : ""
              }`}
              style={{ animationDelay: "140ms" }}
            >
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {["АК", "МП", "ИС"].map((initials, idx) => (
                    <div
                      key={initials}
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-full border border-slate-900 text-[0.7rem] font-semibold ${
                        idx === 0
                          ? "bg-gradient-to-tr from-sky-500 to-emerald-400 text-slate-950"
                          : idx === 1
                          ? "bg-sky-900/70 text-sky-100"
                          : "bg-emerald-900/70 text-emerald-100"
                      }`}
                    >
                      {initials}
                    </div>
                  ))}
                </div>
                <div className="leading-tight">
                  <div className="flex items-center gap-1 text-[0.7rem] uppercase tracking-[0.16em] text-slate-400">
                    Доволен результатом
                    <Star className="h-3 w-3 text-amber-400 fill-amber-400/80" />
                    5.0
                  </div>
                  <div className="text-[0.75rem] text-slate-300/85">
                    Более 350 предпринимателей по всей стране
                  </div>
                </div>
              </div>
              <div className="h-8 w-px bg-gradient-to-b from-transparent via-slate-600/60 to-transparent hidden sm:block" />
              <div className="flex flex-col gap-0.5">
                <span className="text-[0.72rem] uppercase tracking-[0.2em] text-sky-300">
                  Гарантия прозрачности
                </span>
                <span className="text-[0.78rem] text-slate-300/80">
                  Фиксированная стоимость и понятный договор без скрытых пунктов
                </span>
              </div>
            </div>
          </div>

          <div
            className={`relative z-10 w-full md:w-1/2 fade-section ${
              heroInView ? "in-view" : ""
            }`}
          >
            <div className="relative rounded-3xl border border-slate-700/70 bg-slate-900/80 px-5 sm:px-6 py-5 sm:py-6 shadow-2xl shadow-black/60 backdrop-blur-2xl">
              <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-tr from-sky-500/40 via-emerald-500/30 to-transparent opacity-60 blur-xl -z-10" />
              <div className="flex items-center justify-between gap-4 mb-5">
                <div>
                  <div className="text-[0.72rem] uppercase tracking-[0.22em] text-slate-400 mb-1">
                    Панель риска
                  </div>
                  <div className="text-lg sm:text-xl font-semibold text-slate-100">
                    Диагностика правовых рисков
                  </div>
                </div>
                <div className="inline-flex items-center gap-1 rounded-full bg-slate-900/80 px-3 py-1 border border-slate-600/70">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[0.7rem] text-slate-200">
                    Онлайн‑мониторинг
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-5">
                <div className="card-glass rounded-2xl p-3 card-hover">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[0.68rem] uppercase tracking-[0.16em] text-slate-400">
                      Споры
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[0.7rem] text-emerald-300 border border-emerald-500/40">
                      <ShieldCheck className="h-3 w-3" />
                      Контроль
                    </span>
                  </div>
                  <div className="text-2xl font-semibold text-slate-50 mb-1">
                    94%
                  </div>
                  <div className="text-[0.75rem] text-slate-300/80">
                    выигранных судебных споров за прошлый год
                  </div>
                </div>

                <div className="card-glass rounded-2xl p-3 card-hover">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[0.68rem] uppercase tracking-[0.16em] text-slate-400">
                      Сделки
                    </span>
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/50">
                      <Scale className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="text-2xl font-semibold text-slate-50 mb-1">
                    234
                  </div>
                  <div className="text-[0.75rem] text-slate-300/80">
                    кейсов с критическими юридическими ошибками
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 text-[0.7rem] text-slate-200/80">
                <div className="rounded-xl border border-slate-600/70 bg-slate-900/70 px-2.5 py-2 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="uppercase tracking-[0.18em] text-slate-400">
                      Налоги
                    </span>
                    <span className="h-1.5 w-6 rounded-full bg-gradient-to-r from-emerald-400 to-sky-400" />
                  </div>
                  <p className="text-[0.72rem] text-slate-300/85">
                    Оценка налоговых рисков и моделирование проверок.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-600/70 bg-slate-900/70 px-2.5 py-2 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="uppercase tracking-[0.18em] text-slate-400">
                      Договоры
                    </span>
                    <span className="h-1.5 w-6 rounded-full bg-gradient-to-r from-sky-400 to-emerald-400" />
                  </div>
                  <p className="text-[0.72rem] text-slate-300/85">
                    Конструктор договоров с учётом вашей практики.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-600/70 bg-slate-900/70 px-2.5 py-2 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="uppercase tracking-[0.18em] text-slate-400">
                      Команда
                    </span>
                    <span className="h-1.5 w-6 rounded-full bg-gradient-to-r from-emerald-400 to-sky-500" />
                  </div>
                  <p className="text-[0.72rem] text-slate-300/85">
                    Внутренние регламенты и защита персонала.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section
          id="features"
          ref={featuresRef}
          className={`relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 md:py-16 fade-section ${
            featuresInView ? "in-view" : ""
          }`}
        >
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-300/80">
                Почему с нами надёжно
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-[1.9rem] font-semibold tracking-tight text-slate-50">
                Архитекторы{" "}
                <span className="gradient-text">юридической безопасности</span>{" "}
                вашего бизнеса
              </h2>
              <p className="max-w-2xl text-sm sm:text-[0.95rem] text-slate-300/85">
                Мы соединяем глубину юридической экспертизы с современным
                сервисом. Вы всегда понимаете, что происходит, зачем и к какому
                результату мы идём.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="card-glass card-hover rounded-2xl p-4 sm:p-5 flex flex-col justify-between"
                  style={{
                    transitionDelay: `${index * 80}ms`,
                  }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-sky-500/90 to-emerald-400/90 text-slate-950 shadow-lg shadow-sky-500/50">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-[0.7rem] uppercase tracking-[0.16em] text-slate-400">
                      0{index + 1}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-sm sm:text-[0.98rem] font-semibold text-slate-50">
                      {feature.title}
                    </h3>
                    <p className="text-xs sm:text-[0.84rem] text-slate-300/85">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Stats */}
        <section
          ref={statsRef}
          className={`relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 md:py-16 fade-section ${
            statsInView ? "in-view" : ""
          }`}
        >
          <div className="absolute inset-x-0 -top-8 h-[1px] bg-gradient-to-r from-transparent via-sky-500/60 to-transparent opacity-60" />
          <div className="absolute inset-x-0 -bottom-8 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/60 to-transparent opacity-60" />

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-300/80">
                Цифры, за которыми — кейсы
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-50">
                Практика, а не теория
              </h2>
            </div>
            <p className="max-w-xl text-sm sm:text-[0.95rem] text-slate-300/85">
              Мы не обещаем невозможного. Только чёткие юридические стратегии и
              реальные показатели, которые можно проверить.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="card-glass rounded-2xl px-4 py-4 sm:px-5 sm:py-5 card-hover"
                style={{ transitionDelay: `${index * 90}ms` }}
              >
                <div className="text-[0.7rem] uppercase tracking-[0.18em] text-slate-400 mb-2">
                  {stat.label}
                </div>
                <div className="text-2xl sm:text-3xl font-semibold text-slate-50 mb-1 flex items-baseline gap-1">
                  <StatCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    start={statsInView}
                  />
                </div>
                <div className="h-1 w-12 rounded-full bg-gradient-to-r from-sky-500 to-emerald-400" />
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section
          id="process"
          ref={stepsRef}
          className={`relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 md:py-16 fade-section ${
            stepsInView ? "in-view" : ""
          }`}
        >
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 mb-10">
            <div className="space-y-3 md:max-w-md">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-300/80">
                Как мы работаем
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-[1.9rem] font-semibold tracking-tight text-slate-50">
                Три шага к{" "}
                <span className="gradient-text">юридической безопасности</span>
              </h2>
              <p className="text-sm sm:text-[0.95rem] text-slate-300/85">
                Без сложных формулировок и затянутых процессов. Чёткая
                структура работы, где каждый шаг понятен вам так же, как и нам.
              </p>
            </div>
            <div className="md:text-right text-sm sm:text-[0.95rem] text-slate-300/80 md:max-w-sm">
              Уже на первой сессии вы получите карту юридических рисков и
              конкретные шаги, что делать дальше. Даже если не продолжите
              работу с нами, у вас останется понятный план.
            </div>
          </div>

          <div className="relative">
            <div className="hidden md:block absolute inset-y-6 left-0 right-0 mx-10">
              <div className="h-px bg-gradient-to-r from-transparent via-sky-500/60 to-transparent" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 relative z-10">
              {steps.map((step, index) => (
                <div
                  key={step.title}
                  className="card-glass rounded-2xl p-5 sm:p-6 flex flex-col gap-3 card-hover"
                  style={{ transitionDelay: `${index * 90}ms` }}
                >
                  <div className="inline-flex items-center gap-2 mb-1">
                    <div className="h-7 w-7 rounded-full bg-gradient-to-tr from-sky-500 to-emerald-400 text-slate-950 flex items-center justify-center text-xs font-bold">
                      0{index + 1}
                    </div>
                    <span className="text-[0.7rem] uppercase tracking-[0.18em] text-slate-400">
                      Шаг
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-[1rem] font-semibold text-slate-50">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-[0.88rem] text-slate-300/85">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section
          id="testimonials"
          ref={testimonialsRef}
          className={`relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 md:py-16 fade-section ${
            testimonialsInView ? "in-view" : ""
          }`}
        >
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-300/80">
                Отзывы клиентов
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-50">
                Дела, которыми{" "}
                <span className="gradient-text">мы гордимся</span>
              </h2>
            </div>
            <p className="max-w-lg text-sm sm:text-[0.95rem] text-slate-300/85">
              Конфиденциальность — наш приоритет, поэтому мы делимся только
              теми кейсами, где клиенты дали согласие на публикацию.
            </p>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:overflow-visible md:grid md:grid-cols-3 md:gap-5">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.name}
                className="min-w-[260px] md:min-w-0 card-glass rounded-2xl p-5 sm:p-6 card-hover flex flex-col justify-between"
                style={{ transitionDelay: `${index * 90}ms` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold text-slate-950 ${
                      index === 0
                        ? "bg-gradient-to-tr from-sky-500 to-emerald-400"
                        : index === 1
                        ? "bg-gradient-to-tr from-sky-400 to-blue-500"
                        : "bg-gradient-to-tr from-emerald-500 to-cyan-400"
                    }`}
                  >
                    {testimonial.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-50">
                      {testimonial.name}
                    </div>
                    <div className="text-[0.78rem] text-slate-300/85">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3.5 w-3.5 ${
                        i < testimonial.rating
                          ? "text-amber-400 fill-amber-400"
                          : "text-slate-600"
                      }`}
                    />
                  ))}
                  <span className="ml-1 text-[0.78rem] text-slate-300/80">
                    5.0 / 5
                  </span>
                </div>
                <p className="text-xs sm:text-[0.9rem] text-slate-200/90 mb-3">
                  “{testimonial.quote}”
                </p>
                <div className="mt-auto text-[0.75rem] text-slate-400/80">
                  Конфиденциальность соблюдена. Имена и детали дел могут быть
                  изменены.
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section
          id="pricing"
          ref={pricingRef}
          className={`relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 md:py-16 fade-section ${
            pricingInView ? "in-view" : ""
          }`}
        >
          <div className="flex flex-col items-center text-center mb-10 gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-300/80">
              Тарифы
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-[1.9rem] font-semibold tracking-tight text-slate-50">
              Прозрачные{" "}
              <span className="gradient-text">юридические решения</span> без
              сюрпризов
            </h2>
            <p className="max-w-2xl text-sm sm:text-[0.95rem] text-slate-300/85">
              Выберите формат, который подходит вашему этапу: от точечной
              консультации до полноценного юридического департамента.
            </p>

            <div className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/80 px-2 py-1 text-xs sm:text-[0.8rem] mt-2">
              <button
                onClick={toggleBilling}
                className={`relative rounded-full px-3 py-1 transition-all ${
                  billingPeriod === "month"
                    ? "bg-gradient-to-r from-sky-500 to-emerald-400 text-slate-950 shadow-md shadow-sky-500/40"
                    : "text-slate-300"
                }`}
              >
                Месяц
              </button>
              <button
                onClick={toggleBilling}
                className={`relative rounded-full px-3 py-1 transition-all flex items-center gap-1 ${
                  billingPeriod === "year"
                    ? "bg-gradient-to-r from-sky-500 to-emerald-400 text-slate-950 shadow-md shadow-sky-500/40"
                    : "text-slate-300"
                }`}
              >
                Год
                <span className="ml-0.5 rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[0.65rem] text-emerald-300 border border-emerald-500/40">
                  2 мес. в подарок
                </span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
            {plans.map((plan, index) => {
              const price =
                billingPeriod === "month"
                  ? plan.priceMonthly
                  : plan.priceMonthly * billingMultiplier;
              const isHighlight = plan.highlight;
              return (
                <div
                  key={plan.name}
                  className={`relative rounded-2xl p-[1px] ${
                    isHighlight
                      ? "bg-gradient-to-br from-sky-500/70 via-emerald-400/70 to-transparent shadow-[0_0_45px_rgba(56,189,248,0.6)]"
                      : "bg-slate-800/60"
                  }`}
                  style={{ transitionDelay: `${index * 90}ms` }}
                >
                  <div
                    className={`h-full rounded-2xl card-glass card-hover p-5 sm:p-6 flex flex-col ${
                      isHighlight ? "scale-[1.02]" : ""
                    }`}
                  >
                    {isHighlight && (
                      <div className="absolute -top-3 right-4 inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 border border-emerald-400/60 text-[0.7rem] font-semibold text-emerald-200 backdrop-blur-md">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Популярный
                      </div>
                    )}
                    <div className="mb-4">
                      <h3 className="text-sm sm:text-[1.02rem] font-semibold text-slate-50">
                        {plan.name}
                      </h3>
                      <p className="mt-1 text-xs sm:text-[0.85rem] text-slate-300/85">
                        {plan.description}
                      </p>
                    </div>
                    <div className="mb-5 flex items-baseline gap-1">
                      <span className="text-2xl sm:text-3xl font-semibold text-slate-50">
                        {price.toLocaleString("ru-RU")}
                      </span>
                      <span className="text-xs sm:text-[0.8rem] text-slate-400">
                        ₽ / {billingPeriod === "month" ? "мес" : "год"}
                      </span>
                    </div>
                    <ul className="space-y-2.5 mb-5 text-xs sm:text-[0.86rem] text-slate-200/90">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <span className="mt-[2px] inline-flex h-4.5 w-4.5 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/50">
                            <Check className="h-3 w-3" />
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      className={`mt-auto inline-flex items-center justify-center rounded-full px-4 py-2.5 text-xs sm:text-[0.9rem] font-semibold transition-transform ${
                        isHighlight
                          ? "btn-primary w-full"
                          : "btn-ghost w-full"
                      }`}
                    >
                      Обсудить подключение
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          ref={faqRef}
          className={`relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 md:py-16 fade-section ${
            faqInView ? "in-view" : ""
          }`}
        >
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 mb-8">
            <div className="md:max-w-sm space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-300/80">
                FAQ
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-50">
                Частые вопросы{" "}
                <span className="gradient-text">о работе с нами</span>
              </h2>
              <p className="text-sm sm:text-[0.95rem] text-slate-300/85">
                Если вы не нашли ответ — просто оставьте контакты в форме ниже,
                и мы вернёмся с персональной консультацией.
              </p>
            </div>
            <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-4">
              {faqs.map((faq, index) => {
                const open = openFaqIndex === index;
                return (
                  <div
                    key={faq.question}
                    className="card-glass rounded-2xl p-4 sm:p-5 card-hover"
                    style={{ transitionDelay: `${index * 60}ms` }}
                  >
                    <button
                      className="w-full flex items-center justify-between gap-3 text-left"
                      onClick={() => handleFaqToggle(index)}
                    >
                      <h3 className="text-xs sm:text-[0.9rem] font-semibold text-slate-50">
                        {faq.question}
                      </h3>
                      <span
                        className={`faq-chevron inline-flex h-6 w-6 items-center justify-center rounded-full border border-slate-600/70 bg-slate-900/70 text-slate-200 ${
                          open ? "open" : ""
                        }`}
                      >
                        <ChevronDown className="h-3.5 w-3.5" />
                      </span>
                    </button>
                    <div
                      className={`accordion-content ${
                        open ? "open mt-2" : "closed"
                      }`}
                      style={{ maxHeight: open ? "220px" : "0px" }}
                    >
                      <p className="text-[0.8rem] sm:text-[0.86rem] text-slate-300/85">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section
          id="cta"
          ref={ctaRef}
          className={`relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 fade-section ${
            ctaInView ? "in-view" : ""
          }`}
        >
          <div className="relative overflow-hidden rounded-3xl border border-sky-500/40 bg-gradient-to-r from-sky-500/50 via-emerald-500/50 to-sky-400/50 px-5 sm:px-8 md:px-10 py-8 sm:py-10 shadow-[0_40px_100px_rgba(15,23,42,0.9)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(15,23,42,0.45),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(15,23,42,0.7),_transparent_55%)]" />
            <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-3 max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-900/70">
                  Настало время защитить бизнес
                </p>
                <h2 className="text-2xl sm:text-[1.9rem] font-semibold tracking-tight text-slate-950">
                  Получите индивидуальный юридический план за 48 часов
                </h2>
                <p className="text-sm sm:text-[0.95rem] text-slate-900/80">
                  Оставьте свой email — мы свяжемся, зададим несколько
                  уточняющих вопросов и подготовим персональное предложение,
                  основанное на вашей ситуации.
                </p>
              </div>

              <div className="w-full md:w-[320px]">
                <form
                  className="space-y-3"
                  onSubmit={(e) => {
                    e.preventDefault();
                  }}
                >
                  <div className="flex flex-col gap-2 text-xs sm:text-[0.85rem] text-slate-900">
                    <label className="font-medium">
                      Рабочий email для связи
                    </label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <input
                        type="email"
                        required
                        placeholder="you@company.com"
                        className="input-focus-glow w-full rounded-full border border-slate-300/70 bg-white/90 py-2.5 pl-9 pr-3 text-xs sm:text-[0.9rem] text-slate-900 placeholder:text-slate-400 outline-none transition-all"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="btn-primary inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs sm:text-[0.9rem] font-semibold transition-transform"
                  >
                    Получить стратегическую сессию
                  </button>
                  <p className="text-[0.7rem] text-slate-900/75">
                    Нажимая кнопку, вы соглашаетесь с обработкой персональных
                    данных и политикой конфиденциальности.
                  </p>
                </form>
              </div>
            </div>

            <div className="pointer-events-none absolute -right-10 -bottom-10 h-40 w-40 rounded-full border border-white/30 bg-gradient-to-tr from-white/70 to-white/0 opacity-60 blur-xl" />
            <div className="pointer-events-none absolute -left-16 -top-12 h-40 w-40 rounded-full border border-white/25 bg-gradient-to-tr from-white/70 to-white/0 opacity-50 blur-xl" />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative border-t border-slate-800/80 bg-black/40 backdrop-blur-2xl">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 pb-8 border-b border-slate-800/80">
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-sky-500 to-emerald-400 text-slate-950 shadow-lg shadow-sky-500/40">
                  <Gavel className="h-5 w-5" />
                </span>
                <div className="flex flex-col leading-tight">
                  <span className="text-sm font-semibold text-slate-50">
                    Первое правило
                  </span>
                  <span className="text-[0.75rem] text-slate-400">
                    Юридический партнёр вашего бизнеса
                  </span>
                </div>
              </div>
              <p className="text-xs sm:text-[0.85rem] text-slate-400/90 max-w-sm">
                Мы превращаем юридические сложности в чёткие управленческие
                решения и берём на себя всю «тяжёлую» работу — от документов до
                суда.
              </p>
              <div className="flex items-center gap-3">
                <a
                  href="#"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/80 text-slate-200 hover:border-sky-500 hover:text-sky-300 transition-colors"
                  aria-label="Github"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/80 text-slate-200 hover:border-sky-500 hover:text-sky-300 transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/80 text-slate-200 hover:border-sky-500 hover:text-sky-300 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/80 text-slate-200 hover:border-sky-500 hover:text-sky-300 transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Услуги
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-[0.85rem] text-slate-300/85">
                <li>Корпоративное право</li>
                <li>Сопровождение сделок</li>
                <li>Судебные споры</li>
                <li>Налоговая практика</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Отрасли
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-[0.85rem] text-slate-300/85">
                <li>IT и стартапы</li>
                <li>Девелопмент и недвижимость</li>
                <li>Финансовый сектор</li>
                <li>Производство и логистика</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Компания
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-[0.85rem] text-slate-300/85">
                <li>О нас</li>
                <li>Кейсы</li>
                <li>Команда</li>
                <li>Карьера</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Контакты
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-[0.85rem] text-slate-300/85">
                <li>+7 (918) 777‑33‑66</li>
                <li>lawexpert_krd@mail.ru</li>
                <li>Краснодар, Постовая 61</li>
                <li>Политика конфиденциальности</li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[0.75rem] text-slate-500">
            <p>© {new Date().getFullYear()} ИП Багдасарян Эдгар. Все права защищены.</p>
            <p>Не является публичной офертой. Для уточнения условий свяжитесь с нами.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;