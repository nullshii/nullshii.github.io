// Edit this file to change the Experience timeline. Newest role first.
// AZ/RU strings are drafts — TODO(review).
import type { Localized } from '../i18n/locales';

export interface Role {
  id: string;
  role: Localized;
  company?: string;
  companyNote?: Localized;
  start: number;
  /** `null` means the role is ongoing. */
  end: number | null;
  stack: string[];
  bullets: Localized<string[]>;
}

export const experience: Role[] = [
  {
    id: 'shahdag',
    role: { en: 'Software Engineer', az: 'Proqram Mühəndisi', ru: 'Инженер-программист' },
    company: 'Shahdag Mountain Resort',
    start: 2025,
    end: 2025,
    stack: [
      'Python',
      'FastAPI',
      'Java',
      'Spring Boot',
      'PostgreSQL',
      'Vue',
      'TypeScript',
      'Tailwind CSS',
      'Docker',
    ],
    bullets: {
      en: [
        'Designed and maintained high-availability PostgreSQL schemas for resort-wide financial auditing.',
        'Built a unified data schema combining 3 data sources from third-party accounting tools, reconciling inconsistencies between them.',
        'Built a daily reporting pipeline that automated aggregation and visualization, saving the finance team ~40 hours of manual work per week.',
        'Built Finance Reports, an internal tool automating finance tasks across three hotel services (Shahdag, Gaya, Zirve), deployed with Docker Compose.',
        'Developed it test-first (TDD): backend first in Java/Spring Boot with JUnit, then migrated to Python/FastAPI with PyTest; frontend in Vue, TypeScript and Tailwind with Jest; end-to-end tests with Playwright and Selenium covering full user workflows.',
      ],
      az: [
        'Kurort üzrə maliyyə auditi üçün yüksək əlçatanlıqlı PostgreSQL sxemlərini layihələndirdim və onlara dəstək verdim.',
        'Üçüncü tərəf mühasibat alətlərindən gələn 3 məlumat mənbəyini birləşdirən vahid məlumat sxemi qurdum və onlar arasındakı uyğunsuzluqları aradan qaldırdım.',
        'Məlumatların toplanmasını və vizuallaşdırılmasını avtomatlaşdıran gündəlik hesabat sistemi qurdum; bu, maliyyə komandasına həftədə təxminən 40 saatlıq əl işinə qənaət edir.',
        'Üç otel xidməti (Shahdag, Gaya, Zirve) üzrə maliyyə tapşırıqlarını avtomatlaşdıran daxili alət — Finance Reports-u hazırladım və Docker Compose ilə yerləşdirdim.',
        'Onu test-first (TDD) yanaşması ilə hazırladım: backend əvvəlcə Java/Spring Boot və JUnit ilə yazıldı, sonra Python/FastAPI və PyTest-ə köçürüldü; frontend Vue, TypeScript, Tailwind və Jest ilə; tam istifadəçi ssenarilərini əhatə edən end-to-end testlər Playwright və Selenium ilə.',
      ],
      ru: [
        'Спроектировал и поддерживал отказоустойчивые схемы PostgreSQL для финансового аудита всего курорта.',
        'Создал единую схему данных, объединяющую 3 источника из сторонних бухгалтерских систем, и устранил расхождения между ними.',
        'Построил ежедневный пайплайн отчётности, автоматизировавший агрегацию и визуализацию данных, — он экономит финансовому отделу около 40 часов ручной работы в неделю.',
        'Разработал Finance Reports — внутренний инструмент, автоматизирующий финансовые задачи трёх отелей (Shahdag, Gaya, Zirve); развёрнут через Docker Compose.',
        'Разрабатывал через тестирование (TDD): бэкенд сначала на Java/Spring Boot с JUnit, затем перенёс на Python/FastAPI с PyTest; фронтенд — Vue, TypeScript и Tailwind с Jest; сквозные тесты на Playwright и Selenium покрывают полные пользовательские сценарии.',
      ],
    },
  },
  {
    id: 'freelance',
    role: {
      en: 'Open-Source & Freelance Developer',
      az: 'Açıq mənbə və frilans proqramçı',
      ru: 'Open-source и фриланс-разработчик',
    },
    start: 2023,
    end: null,
    stack: [],
    bullets: {
      en: [
        'Open-source projects (see Projects) and freelance Discord/Telegram bots that automate server tasks; worked directly with clients on requirements and added features as needs changed.',
      ],
      az: [
        'Açıq mənbəli layihələr (bax: Layihələr) və server tapşırıqlarını avtomatlaşdıran frilans Discord/Telegram botları; tələbləri birbaşa müştərilərlə müəyyənləşdirdim və ehtiyaclar dəyişdikcə yeni funksiyalar əlavə etdim.',
      ],
      ru: [
        'Open-source проекты (см. «Проекты») и фриланс-боты для Discord/Telegram, автоматизирующие задачи на серверах; напрямую согласовывал требования с клиентами и добавлял функции по мере изменения потребностей.',
      ],
    },
  },
  {
    id: 'grand-graphics',
    role: { en: 'IT Specialist', az: 'İT mütəxəssisi', ru: 'IT-специалист' },
    company: 'Grand Graphics',
    companyNote: { en: 'print shop network', az: 'çap mərkəzləri şəbəkəsi', ru: 'сеть типографий' },
    start: 2019,
    end: 2024,
    stack: ['Windows', 'Linux', 'SMB', 'CCTV', 'Backups'],
    bullets: {
      en: [
        'First-line support for Windows workstations, a Linux SMB file server, CCTV surveillance and local backup storage.',
        'Diagnosed hardware, software and network issues, reproducing problems before fixing them.',
        'Designed banners, covers, certificates and business cards to client specifications.',
        'Operated and maintained printing and photocopy equipment.',
      ],
      az: [
        'Windows iş stansiyaları, Linux SMB fayl serveri, CCTV müşahidə sistemi və lokal ehtiyat nüsxə saxlancı üçün birinci xətt dəstəyi.',
        'Aparat, proqram və şəbəkə problemlərini diaqnostika etdim, düzəltməzdən əvvəl problemi təkrarladım.',
        'Müştəri tələblərinə uyğun bannerlər, üz qabıqları, sertifikatlar və vizit kartları dizayn etdim.',
        'Çap və surətçıxarma avadanlığını idarə etdim və ona texniki qulluq göstərdim.',
      ],
      ru: [
        'Первая линия поддержки: рабочие станции Windows, файловый сервер Linux SMB, видеонаблюдение (CCTV) и локальное хранилище резервных копий.',
        'Диагностировал аппаратные, программные и сетевые проблемы, воспроизводя их перед исправлением.',
        'Разрабатывал дизайн баннеров, обложек, сертификатов и визиток по требованиям клиентов.',
        'Обслуживал печатное и копировальное оборудование.',
      ],
    },
  },
];
