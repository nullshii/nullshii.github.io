// Edit this file to change project cards. `featured: true` projects render as large cards first.
// AZ/RU strings are drafts — TODO(review).
import type { Localized } from '../i18n/locales';

export type ProjectLinkKind = 'source' | 'telegram';

export interface ProjectLink {
  kind: ProjectLinkKind;
  href: string;
}

export interface Project {
  id: string;
  title: string;
  featured: boolean;
  /** Short context line, e.g. company or role on the project. */
  context?: Localized;
  summary: Localized;
  details?: Localized;
  /** Highlighted outcomes. Only facts listed in the brief. */
  metrics?: Localized[];
  tags: string[];
  links: ProjectLink[];
  closedSource?: boolean;
  /** Render the architecture diagram instead of a screenshot placeholder. */
  diagram?: boolean;
  /** Path under /public. Leave undefined until a real screenshot is approved. */
  screenshot?: string;
}

export const projects: Project[] = [
  {
    id: 'finance-reports',
    title: 'Finance Reports',
    featured: true,
    closedSource: true,
    diagram: true,
    context: {
      en: 'Shahdag Mountain Resort · internal tool',
      az: 'Shahdag Mountain Resort · daxili alət',
      ru: 'Shahdag Mountain Resort · внутренний инструмент',
    },
    summary: {
      en: 'Automation tool for the finance department across three hotel services (Shahdag, Gaya, Zirve).',
      az: 'Üç otel xidməti (Shahdag, Gaya, Zirve) üzrə maliyyə şöbəsi üçün avtomatlaşdırma aləti.',
      ru: 'Инструмент автоматизации для финансового отдела трёх отелей (Shahdag, Gaya, Zirve).',
    },
    details: {
      en: 'Built test-first (TDD). Backend: Java/Spring Boot with JUnit, migrated to Python/FastAPI with PyTest. Frontend: Vue, TypeScript and Tailwind with Jest. End-to-end tests with Playwright and Selenium. Deployed with Docker Compose. Internal company tool — no code or data can be shown, so here is the architecture.',
      az: 'Test-first (TDD) yanaşması ilə hazırlanıb. Backend: Java/Spring Boot və JUnit, sonra Python/FastAPI və PyTest-ə köçürülüb. Frontend: Vue, TypeScript, Tailwind və Jest. End-to-end testlər: Playwright və Selenium. Docker Compose ilə yerləşdirilib. Şirkətdaxili alətdir — kod və məlumat göstərilə bilməz, ona görə burada arxitektura verilib.',
      ru: 'Разработан через тестирование (TDD). Бэкенд: Java/Spring Boot с JUnit, затем перенесён на Python/FastAPI с PyTest. Фронтенд: Vue, TypeScript и Tailwind с Jest. Сквозные тесты: Playwright и Selenium. Развёрнут через Docker Compose. Это внутренний инструмент компании — код и данные показать нельзя, поэтому здесь только архитектура.',
    },
    metrics: [
      {
        en: '~40 h/week of manual reporting saved',
        az: 'həftədə ~40 saat əl işinə qənaət',
        ru: '~40 ч/нед. ручной отчётности сэкономлено',
      },
    ],
    tags: [
      'Python',
      'FastAPI',
      'PyTest',
      'Java',
      'Spring Boot',
      'JUnit',
      'PostgreSQL',
      'Vue',
      'TypeScript',
      'Tailwind CSS',
      'Jest',
      'Playwright',
      'Selenium',
      'Docker Compose',
    ],
    links: [],
  },
  {
    id: 'heartrate-osc',
    title: 'Heartrate OSC',
    featured: true,
    context: { en: 'Co-developer', az: 'Həmmüəllif', ru: 'Соразработчик' },
    summary: {
      en: 'Sends Bluetooth heart rate and HRV metrics (RMSSD, SDNN, pNN50) to VRChat over OSC, with artifact filtering and signal-quality rating.',
      az: 'Bluetooth ürək döyüntüsü və HRV göstəricilərini (RMSSD, SDNN, pNN50) OSC vasitəsilə VRChat-a göndərir; artefakt filtrasiyası və siqnal keyfiyyəti qiymətləndirməsi ilə.',
      ru: 'Передаёт пульс и метрики HRV (RMSSD, SDNN, pNN50) с Bluetooth-датчика в VRChat по OSC, с фильтрацией артефактов и оценкой качества сигнала.',
    },
    details: {
      en: 'Auto-discovers VRChat via OSCQuery/mDNS with fallbacks; desktop, terminal, CLI and headless front-ends; SteamVR dashboard tab; cross-platform releases via GitHub Actions.',
      az: 'VRChat-ı OSCQuery/mDNS vasitəsilə avtomatik tapır (ehtiyat variantlarla); desktop, terminal, CLI və headless interfeyslər; SteamVR dashboard tabı; GitHub Actions ilə kross-platforma buraxılışlar.',
      ru: 'Автоматически находит VRChat через OSCQuery/mDNS с резервными вариантами; интерфейсы для рабочего стола, терминала, CLI и headless-режима; вкладка в панели SteamVR; кроссплатформенные релизы через GitHub Actions.',
    },
    tags: ['Rust', 'OSC', 'OSCQuery', 'mDNS', 'Bluetooth', 'GitHub Actions'],
    links: [{ kind: 'source', href: 'https://github.com/AmigoFPS/heartrateVRC' }],
  },
  {
    id: 'shake-snake-bot',
    title: 'ShakeSnakeBot',
    featured: true,
    summary: {
      en: 'Telegram multiplayer snake game: every minute, players vote and the bot plays the winning move.',
      az: 'Telegram-da çoxoyunçulu ilan oyunu: hər dəqiqə oyunçular səs verir və bot qalib gələn hərəkəti edir.',
      ru: 'Многопользовательская «Змейка» в Telegram: каждую минуту игроки голосуют, и бот делает выбранный ход.',
    },
    details: {
      en: 'Scheduled jobs (cron) and database migrations.',
      az: 'Planlaşdırılmış tapşırıqlar (cron) və verilənlər bazası miqrasiyaları.',
      ru: 'Задачи по расписанию (cron) и миграции базы данных.',
    },
    metrics: [
      { en: '854 players total', az: 'cəmi 854 oyunçu', ru: 'всего 854 игрока' },
      {
        en: '217 concurrent at peak',
        az: 'pikdə eyni vaxtda 217 oyunçu',
        ru: '217 одновременно на пике',
      },
    ],
    tags: ['PHP', 'Laravel', 'Telegram', 'Cron'],
    links: [
      { kind: 'source', href: 'https://github.com/nullshii/ShakeSnakeBot' },
      { kind: 'telegram', href: 'https://t.me/shake_snake_bot' },
    ],
  },
  {
    id: 'alvr',
    title: 'ALVR contribution',
    featured: false,
    summary: {
      en: 'Fork of the open-source VR streaming project; added headset screenshot forwarding to the streamer and fixed the microphone input preset for voice.',
      az: 'Açıq mənbəli VR yayım layihəsinin fork-u; qulaqlıqdan ekran görüntülərinin streamer-ə ötürülməsini əlavə etdim və səs üçün mikrofon giriş presetini düzəltdim.',
      ru: 'Форк open-source проекта для VR-стриминга: добавил пересылку скриншотов с гарнитуры на стример и исправил пресет микрофонного входа для голоса.',
    },
    tags: ['Rust'],
    links: [{ kind: 'source', href: 'https://github.com/nullshii/ALVR' }],
  },
  {
    id: 'vrc-osc-translator',
    title: 'vrc-osc-translator',
    featured: false,
    summary: {
      en: 'Offline speech recognition with Vosk, sent to VRChat over OSC.',
      az: 'Vosk ilə oflayn nitq tanıma; nəticə OSC vasitəsilə VRChat-a göndərilir.',
      ru: 'Офлайн-распознавание речи на Vosk с отправкой текста в VRChat по OSC.',
    },
    tags: ['Python', 'Vosk', 'OSC'],
    links: [{ kind: 'source', href: 'https://github.com/nullshii/vrc-osc-translator' }],
  },
  {
    id: 'dayz-server-configurator',
    title: 'DayZ Server Configurator',
    featured: false,
    summary: {
      en: 'All-in-one tool for easy and reliable configuration of DayZ servers — no more fiddling with config files.',
      az: 'DayZ serverlərinin asan və etibarlı konfiqurasiyası üçün hamısı bir yerdə alət — artıq fayllarla əlləşməyə ehtiyac yoxdur.',
      ru: 'Универсальный инструмент для простой и надёжной настройки серверов DayZ — больше не нужно возиться с файлами конфигурации.',
    },
    tags: ['C#'],
    links: [{ kind: 'source', href: 'https://github.com/nullshii/DayZ-Server-Configurator' }],
  },
  {
    id: 'comfyui-queue-notification',
    title: 'ComfyUI-QueueNotification',
    featured: false,
    summary: {
      en: 'ComfyUI extension that plays a sound when the generation queue finishes.',
      az: 'Generasiya növbəsi bitdikdə səs siqnalı verən ComfyUI genişlənməsi.',
      ru: 'Расширение ComfyUI, которое воспроизводит звук, когда очередь генерации завершена.',
    },
    tags: ['JavaScript', 'ComfyUI'],
    links: [{ kind: 'source', href: 'https://github.com/nullshii/ComfyUI-QueueNotification' }],
  },
  {
    id: 'space-dungeon',
    title: 'SpaceDungeon',
    featured: false,
    summary: {
      en: '2D top-down roguelike shooter. Hobby project.',
      az: '2D yuxarıdan görünüşlü roguelike atıcı oyun. Hobbi layihəsi.',
      ru: '2D-шутер в жанре roguelike с видом сверху. Хобби-проект.',
    },
    tags: ['C#', 'Unity'],
    links: [{ kind: 'source', href: 'https://github.com/nullshii/SpaceDungeon' }],
  },
];

/** Featured projects first, keeping the authored order inside each group. */
export function orderProjects(list: readonly Project[]): Project[] {
  return [...list.filter((p) => p.featured), ...list.filter((p) => !p.featured)];
}
