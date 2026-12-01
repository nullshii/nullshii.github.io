// Edit this file to change the Skills section. No ratings, by design.
// A skill is either a plain string (same in every language) or a localized record.
// AZ/RU strings are drafts — TODO(review).
import type { Localized } from '../i18n/locales';

export type Skill = string | Localized;

export interface SkillGroup {
  id: string;
  label: Localized;
  items: Skill[];
}

export const skills: SkillGroup[] = [
  {
    id: 'programming',
    label: { en: 'Programming', az: 'Proqramlaşdırma dilləri', ru: 'Языки программирования' },
    items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'C#', 'Go', 'Rust', 'PHP'],
  },
  {
    id: 'frameworks',
    label: { en: 'Frameworks', az: 'Freymvorklar', ru: 'Фреймворки' },
    items: ['Spring Boot', 'FastAPI', 'Laravel', 'React', 'Vue.js', 'Next.js', 'Nuxt', 'Tailwind CSS'],
  },
  {
    id: 'databases',
    label: { en: 'Databases', az: 'Verilənlər bazaları', ru: 'Базы данных' },
    items: [
      'PostgreSQL',
      {
        en: 'SQL for data verification',
        az: 'Məlumatların yoxlanması üçün SQL',
        ru: 'SQL для проверки данных',
      },
      { en: 'Schema design', az: 'Sxem dizaynı', ru: 'Проектирование схем' },
    ],
  },
  {
    id: 'testing',
    label: { en: 'Testing', az: 'Testləşdirmə', ru: 'Тестирование' },
    items: [
      'TDD',
      { en: 'Functional testing', az: 'Funksional testləşdirmə', ru: 'Функциональное тестирование' },
      { en: 'Regression testing', az: 'Reqressiya testləşdirməsi', ru: 'Регрессионное тестирование' },
      { en: 'API testing', az: 'API testləşdirməsi', ru: 'Тестирование API' },
      {
        en: 'Data validation testing',
        az: 'Məlumatların validasiyası testləri',
        ru: 'Тестирование валидации данных',
      },
      {
        en: 'Unit and end-to-end testing',
        az: 'Unit və end-to-end testləşdirmə',
        ru: 'Модульное и сквозное тестирование',
      },
      'PyTest',
      'Jest',
      'NUnit',
      'JUnit',
      {
        en: 'Test design: boundary values, equivalence partitioning',
        az: 'Test dizaynı: sərhəd dəyərləri, ekvivalent bölgü',
        ru: 'Тест-дизайн: граничные значения, классы эквивалентности',
      },
      {
        en: 'Test cases, bug reports, bug life cycle',
        az: 'Test ssenariləri, baq hesabatları, baqın həyat dövrü',
        ru: 'Тест-кейсы, баг-репорты, жизненный цикл бага',
      },
      'SDLC / STLC',
      { en: 'Root cause analysis', az: 'Kök səbəb təhlili', ru: 'Анализ первопричин' },
    ],
  },
  {
    id: 'devops',
    label: { en: 'DevOps & Linux', az: 'DevOps və Linux', ru: 'DevOps и Linux' },
    items: [
      'Docker',
      'Docker Compose',
      'CI/CD (GitHub Actions)',
      { en: 'Build toolchains', az: 'Build alətləri', ru: 'Инструменты сборки' },
      { en: 'Linux administration', az: 'Linux administrasiyası', ru: 'Администрирование Linux' },
      { en: 'System maintenance', az: 'Sistem baxımı', ru: 'Обслуживание систем' },
    ],
  },
  {
    id: 'networking',
    label: { en: 'Networking', az: 'Şəbəkələr', ru: 'Сети' },
    items: [
      'VLANs',
      { en: 'Static routing', az: 'Statik marşrutlaşdırma', ru: 'Статическая маршрутизация' },
      'RIP',
      'EIGRP',
      { en: 'Router configuration', az: 'Router konfiqurasiyası', ru: 'Настройка маршрутизаторов' },
      { en: 'IP phone setup', az: 'IP telefonların quraşdırılması', ru: 'Настройка IP-телефонии' },
      'Cisco Packet Tracer',
    ],
  },
  {
    id: 'tools',
    label: { en: 'Environments & tools', az: 'Mühitlər və alətlər', ru: 'Среды и инструменты' },
    items: [
      'Windows',
      'Linux',
      { en: 'SMB file servers', az: 'SMB fayl serverləri', ru: 'Файловые серверы SMB' },
      { en: 'Backup systems', az: 'Ehtiyat nüsxə sistemləri', ru: 'Системы резервного копирования' },
      'Git',
    ],
  },
];
