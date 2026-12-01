// Edit this file to change personal details, headline, About text, education and languages.
// AZ/RU strings marked TODO(review) are drafts and need a native check.
import type { Localized } from '../i18n/locales';

export const profile = {
  name: 'Fuad Mammadov',
  title: {
    en: 'Software Engineer',
    az: 'Proqram Mühəndisi',
    ru: 'Инженер-программист',
  } satisfies Localized,
  headline: {
    en: 'Software Engineer | Python · Java · TypeScript · PostgreSQL | Test-Driven Development, QA Automation & DevOps | Open to remote roles',
    az: 'Proqram Mühəndisi | Python · Java · TypeScript · PostgreSQL | Test-Driven Development (TDD), QA avtomatlaşdırması və DevOps | Uzaqdan iş təkliflərinə açığam',
    ru: 'Инженер-программист | Python · Java · TypeScript · PostgreSQL | Разработка через тестирование (TDD), автоматизация QA и DevOps | Открыт к удалённой работе',
  } satisfies Localized,
  location: {
    en: 'Ganja, Azerbaijan',
    az: 'Gəncə, Azərbaycan', // TODO(review)
    ru: 'Гянджа, Азербайджан', // TODO(review)
  } satisfies Localized,
  timezone: 'UTC+4',
  availability: {
    en: 'Open to remote roles, full-time or contract — software development, QA and test automation, or DevOps',
    // TODO(review)
    az: 'Uzaqdan iş təkliflərinə açığam, tam ştat və ya müqavilə əsasında — proqram təminatının hazırlanması, QA və test avtomatlaşdırması və ya DevOps',
    // TODO(review)
    ru: 'Открыт к удалённой работе, полная занятость или контракт — разработка, QA и автоматизация тестирования или DevOps',
  } satisfies Localized,
  email: 'fuad.mammadov.2810@gmail.com',
  linkedin: 'https://www.linkedin.com/in/fuadmammadov000/',
  github: 'https://github.com/nullshii',
  about: {
    en: [
      'I build software that people can rely on, and I test it the same way.',
      "At Shahdag Mountain Resort, I built the finance team's reporting tools from the ground up. I wrote them test-first: the backend started in Java and Spring Boot with JUnit and later moved to Python and FastAPI with PyTest, while the frontend uses Vue, TypeScript and Jest. The daily reporting pipeline now saves the team about 40 hours of manual work every week.",
      'Before that, I spent 5 years in IT support, keeping workstations, Linux file servers and backups running for a network of print shops. It taught me to reproduce a problem before fixing it, and to explain the fix clearly.',
      'Outside work, I contribute to open-source projects in Rust, build Discord and Telegram bots for clients, and practise networking (VLANs, RIP, EIGRP) in Cisco Packet Tracer. One of my Telegram bots, a multiplayer snake game, has reached 854 players.',
      'Technologies I work with: Python, Java, TypeScript, PostgreSQL, Docker, CI/CD and Linux.',
      "I'm currently studying Computer Science at Azerbaijan Technology University and I'm open to remote roles in software development, QA and test automation, or DevOps. Feel free to reach out.",
    ],
    az: [
      'Etibar edilə bilən proqram təminatı yaradıram və onu eyni ciddiyyətlə test edirəm.',
      'Shahdag Mountain Resort-da maliyyə komandası üçün hesabat alətlərini sıfırdan qurdum. Onları test-first (TDD) yanaşması ilə yazdım: backend əvvəlcə Java və Spring Boot (JUnit) ilə yazıldı, sonra Python və FastAPI-yə (PyTest) köçürüldü; frontend isə Vue, TypeScript və Jest ilə hazırlanıb. Gündəlik hesabat sistemi indi komandaya həftədə təxminən 40 saatlıq əl işinə qənaət edir.',
      'Bundan əvvəl 5 il IT dəstəyində çalışaraq çap mərkəzləri şəbəkəsində iş stansiyalarının, Linux fayl serverlərinin və ehtiyat nüsxələrin işini təmin etdim. Bu iş mənə problemi düzəltməzdən əvvəl onu təkrarlamağı və həlli aydın izah etməyi öyrətdi.',
      'İşdən kənar Rust dilində açıq mənbəli layihələrə töhfə verirəm, müştərilər üçün Discord və Telegram botları hazırlayıram və Cisco Packet Tracer-də şəbəkə (VLAN, RIP, EIGRP) üzrə təcrübə edirəm. Telegram botlarımdan biri, çoxoyunçulu "ilan" oyunu, 854 oyunçuya çatıb.',
      'İşlədiyim texnologiyalar: Python, Java, TypeScript, PostgreSQL, Docker, CI/CD və Linux.',
      'Hazırda Azərbaycan Texnologiya Universitetində Kompüter elmləri ixtisası üzrə təhsil alıram və proqram təminatının hazırlanması, QA və test avtomatlaşdırması və ya DevOps sahələrində uzaqdan iş təkliflərinə açığam. Mənə yazmaqdan çəkinməyin.',
    ],
    ru: [
      'Я создаю надёжное программное обеспечение и так же тщательно его тестирую.',
      'В Shahdag Mountain Resort я с нуля разработал инструменты отчётности для финансового отдела. Писал их через тестирование (TDD): бэкенд сначала на Java и Spring Boot с JUnit, затем перенёс на Python и FastAPI с PyTest; фронтенд — на Vue, TypeScript и Jest. Ежедневный пайплайн отчётности теперь экономит команде около 40 часов ручной работы в неделю.',
      'До этого 5 лет работал в IT-поддержке: обеспечивал работу рабочих станций, файловых серверов на Linux и резервного копирования в сети типографий. Это научило меня воспроизводить проблему, прежде чем её исправлять, и понятно объяснять решение.',
      'Вне работы участвую в open-source проектах на Rust, делаю Discord- и Telegram-ботов для клиентов и практикую сетевые технологии (VLAN, RIP, EIGRP) в Cisco Packet Tracer. Один из моих Telegram-ботов, многопользовательская игра «Змейка», собрал 854 игрока.',
      'Мой стек: Python, Java, TypeScript, PostgreSQL, Docker, CI/CD и Linux.',
      'Сейчас изучаю Computer Science в Азербайджанском технологическом университете и открыт к удалённой работе в разработке, QA и автоматизации тестирования или DevOps. Пишите!',
    ],
  } satisfies Localized<string[]>,
  education: [
    {
      degree: {
        en: "Bachelor's, Computer Science",
        az: 'Bakalavr, Kompüter elmləri', // TODO(review)
        ru: 'Бакалавриат, Computer Science', // TODO(review)
      } satisfies Localized,
      school: {
        en: 'Azerbaijan Technology University',
        az: 'Azərbaycan Texnologiya Universiteti',
        ru: 'Азербайджанский технологический университет',
      } satisfies Localized,
      start: 2024,
      end: null as number | null,
    },
  ],
  languages: [
    {
      name: { en: 'Azerbaijani', az: 'Azərbaycan dili', ru: 'Азербайджанский' } satisfies Localized,
      level: { en: 'native', az: 'ana dili', ru: 'родной' } satisfies Localized,
    },
    {
      name: { en: 'English', az: 'İngilis dili', ru: 'Английский' } satisfies Localized,
      level: { en: 'fluent', az: 'sərbəst', ru: 'свободно' } satisfies Localized,
    },
    {
      name: { en: 'Russian', az: 'Rus dili', ru: 'Русский' } satisfies Localized,
      level: { en: 'fluent', az: 'sərbəst', ru: 'свободно' } satisfies Localized,
    },
  ],
};

export type Profile = typeof profile;
