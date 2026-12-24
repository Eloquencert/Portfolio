export type Language = 'UA' | 'EN'

export interface Capability {
  title: string
  description: string
  number: string
  tags: string[]
}

export interface PortfolioContent {
  name: string
  meta: {
    title: string
    description: string
  }
  navigation: {
    homeLabel: string
    skipToContent: string
    marquee: string
    about: string
    work: string
    lab: string
    contact: string
    availability: string
    languageLabel: string
    start: string
    menuLabel: string
    mainNavLabel: string
    railLabel: string
  }
  hero: {
    eyebrow: string
    headline: string[]
    description: string
    primaryAction: string
    secondaryAction: string
    location: string
    visualLabel: string
    visualCaption: string
    visualLayers: string[]
    visualTags: string[]
  }
  about: {
    eyebrow: string
    title: string
    description: string
    capabilities: Capability[]
    stackLabel: string
    stack: string[]
  }
  caseStudy: {
    eyebrow: string
    title: string
    summary: string
    description: string
    challengeLabel: string
    challenge: string
    approachLabel: string
    approach: string
    features: string[]
    metrics: { value: string; label: string }[]
    stackLabel: string
    stack: string[]
    previewLabel: string
    previewTitle: string
    previewColumns: string[]
    previewTasks: string[]
    featuresLabel: string
    taskPrefix: string
    normalPriority: string
    highPriority: string
    shippedLabel: string
    action: string
  }
  lab: {
    eyebrow: string
    title: string
    description: string
    controlLabel: string
    intensityLabel: string
    waveSpeedLabel: string
    rgbShiftLabel: string
    rangeEnds: {
      intensityLow: string
      intensityHigh: string
      speedLow: string
      speedHigh: string
      rgbLow: string
      rgbHigh: string
    }
    motionLabel: string
    previewLabel: string
    previewTitle: string
    previewBody: string
    status: string
    enabled: string
    paused: string
    interactionLabel: string
    activeResponseLabel: string
    frameRate: string
  }
  contact: {
    eyebrow: string
    title: string
    description: string
    action: string
    availability: string
    footerNote: string
    backToTop: string
  }
}

export const portfolioContent: Record<Language, PortfolioContent> = {
  UA: {
    name: 'Даниіл Жуковський',
    meta: {
      title: 'Даниіл Жуковський — Fullstack Engineer',
      description:
        'Даниіл Жуковський, fullstack-розробник: цифрові продукти від архітектури даних і API до інтерфейсу. Кейс Delox — kanban-простір для команд.',
    },
    navigation: {
      homeLabel: 'На головну',
      skipToContent: 'До основного вмісту',
      marquee: 'НЕЗАЛЕЖНЕ МИСЛЕННЯ / ПРОДУКТОВА ІНЖЕНЕРІЯ / DELOX /',
      about: 'Компетенції',
      work: 'Кейс',
      lab: 'Мікролаб',
      contact: 'Контакт',
      availability: 'ВІДКРИТИЙ ДО ПРОЄКТІВ',
      languageLabel: 'UA / EN',
      start: 'Початок',
      menuLabel: 'Меню',
      mainNavLabel: 'Основна навігація',
      railLabel: 'Розділи сторінки',
    },
    hero: {
      eyebrow: 'FULLSTACK ENGINEER · PRODUCT-MINDED',
      headline: ['ІДЕЯ.', 'СИСТЕМА.', 'ПРОДУКТ.'],
      description:
        'Проєктую та розробляю цифрові продукти — від архітектури даних і API до виразного, швидкого інтерфейсу.',
      primaryAction: 'Переглянути Delox',
      secondaryAction: 'Обговорити проєкт',
      location: 'ПРАЦЮЮ ВІДДАЛЕНО · УКРАЇНА',
      visualLabel: 'Три шари продукту: інтерфейс, API і дані',
      visualCaption: 'ОДИН ПРОДУКТ, ТРИ ШАРИ',
      visualLayers: ['UI', 'API', 'ДАНІ'],
      visualTags: ['REACT', 'LARAVEL / NODE.JS', 'POSTGRESQL'],
    },
    about: {
      eyebrow: '01 / ПІДХІД ТА ІНСТРУМЕНТИ',
      title: 'ПОВНИЙ ЦИКЛ. ЖОДНИХ СЛІПИХ ЗОН.',
      description:
        'Поєдную інженерну дисципліну з уважністю до досвіду користувача. Рішення починаються з потреб продукту, а не з модного стеку.',
      capabilities: [
        {
          title: 'Fullstack архітектура',
          description:
            'Моделюю домен, API та дані так, щоб функціональність залишалась зрозумілою і могла зростати разом із продуктом.',
          number: '01',
          tags: ['TypeScript', 'Node.js', 'API'],
        },
        {
          title: 'UI/UX інженерія',
          description:
            'Перетворюю сценарії користувачів на доступні інтерфейси, послідовні дизайн-системи та чіткі стани взаємодії.',
          number: '02',
          tags: ['React', 'Design systems', 'A11y'],
        },
        {
          title: 'Продуктова якість',
          description:
            'Оптимізую швидкодію, типобезпеку та підтримуваність, щоб команда могла впевнено постачати зміни.',
          number: '03',
          tags: ['Performance', 'Testing', 'DX'],
        },
      ],
      stackLabel: 'ІНСТРУМЕНТАРІЙ',
      stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Figma', 'GSAP'],
    },
    caseStudy: {
      eyebrow: '02 / FLAGSHIP CASE STUDY',
      title: 'DELOX — РОБОЧИЙ ПРОСТІР ДЛЯ КОМАНДИ',
      summary: 'Від хаотичних списків — до прозорого потоку роботи.',
      description:
        'Delox — концепт командного робочого простору з kanban-дошкою, проєктами та ролями. Я сфокусувався на наскрізному сценарії: зрозуміла структура даних, швидкі взаємодії та інтерфейс, який не заважає роботі.',
      challengeLabel: 'ЗАДАЧА',
      challenge:
        'Зробити складну командну роботу видимою: хто відповідає за задачу, що блокує рух і де команда втрачає контекст.',
      approachLabel: 'РІШЕННЯ',
      approach:
        'Розділити простір на проєкти, дошки й картки з чіткими статусами, власниками та строками; ключові дії залишити поруч із контентом.',
      features: [
        'Kanban-потік із перетягуванням карток між статусами',
        'Проєктні простори, учасники та контроль доступу за ролями',
        'Деталі задачі: виконавець, пріоритет, строк і контекст',
        'Адаптивний інтерфейс для широкого екрана й мобільних пристроїв',
      ],
      metrics: [
        { value: '01', label: 'ЄДИНИЙ РОБОЧИЙ ПРОСТІР' },
        { value: '04', label: 'СТАНИ ЗАДАЧІ' },
        { value: '03', label: 'РІВНІ КОНТЕКСТУ' },
      ],
      stackLabel: 'АРХІТЕКТУРНИЙ ФОКУС',
      stack: ['React', 'TypeScript', 'REST API', 'PostgreSQL', 'RBAC', 'Responsive UI'],
      previewLabel: 'DELOX / ПРОЄКТНИЙ ПРОСТІР',
      previewTitle: 'Маркетинг сайту',
      previewColumns: ['ДО ВИКОНАННЯ', 'У РОБОТІ', 'ГОТОВО'],
      previewTasks: ['Підготувати структуру сторінки', 'Узгодити візуальний напрям', 'Описати аудиторії'],
      featuresLabel: 'КЛЮЧОВІ МОЖЛИВОСТІ',
      taskPrefix: 'ЗАДАЧА',
      normalPriority: 'ЗВИЧАЙНИЙ',
      highPriority: 'ВИСОКИЙ',
      shippedLabel: 'ВИКОНАНО',
      action: 'КОД DELOX НА GITHUB',
    },
    lab: {
      eyebrow: '03 / INTERACTIVE MICRO-LAB',
      title: 'ІНТЕРФЕЙС — ЦЕ ТАКОЖ ІНСТРУМЕНТ.',
      description:
        'Невелике поле для експериментів із рухом і реакцією інтерфейсу. Зміни параметри — побачиш, як мікровзаємодія впливає на відчуття продукту.',
      controlLabel: 'ПАРАМЕТРИ ВЗАЄМОДІЇ',
      intensityLabel: 'ДИСТОРСІЯ',
      waveSpeedLabel: 'ШВИДКІСТЬ ХВИЛІ',
      rgbShiftLabel: 'ЗСУВ RGB',
      rangeEnds: {
        intensityLow: 'ЛЕГКО',
        intensityHigh: 'ВИРАЗНО',
        speedLow: 'ПОВІЛЬНО',
        speedHigh: 'ШВИДКО',
        rgbLow: 'НЕМАЄ',
        rgbHigh: 'СИЛЬНО',
      },
      motionLabel: 'РУХ',
      previewLabel: 'LIVE PREVIEW / 001',
      previewTitle: 'Менше тертя. Більше потоку.',
      previewBody: 'Спробуй керувати ефектом — інтерфейс реагує на твої налаштування.',
      status: 'СИСТЕМА ГОТОВА',
      enabled: 'УВІМКНЕНО',
      paused: 'ПАУЗА',
      interactionLabel: 'ВЗАЄМОДІЯ',
      activeResponseLabel: 'РЕАКЦІЯ НА НАВЕДЕННЯ / АКТИВНА',
      frameRate: '60 КАДРІВ/С',
    },
    contact: {
      eyebrow: '04 / НАСТУПНИЙ КРОК',
      title: 'Є ЗАДАЧА, ЯКУ ВАРТО РОЗІБРАТИ?',
      description:
        'Відкритий до співпраці над продуктами, де важливі сильна інженерія, продуманий UX і уважність до деталей.',
      action: 'НАПИСАТИ ПРО ПРОЄКТ',
      availability: 'ВІДПОВІДАЮ НА ЗАПИТИ ПРО СПІВПРАЦЮ',
      footerNote: 'СПРОЄКТОВАНО ТА ЗІБРАНО З УВАГОЮ ДО ДЕТАЛЕЙ.',
      backToTop: 'НАГОРУ ↑',
    },
  },
  EN: {
    name: 'Danyil Zhukovskyi',
    meta: {
      title: 'Danyil Zhukovskyi — Fullstack Engineer',
      description:
        'Danyil Zhukovskyi, fullstack engineer: digital products from data architecture and APIs to the interface. Case study: Delox, a Kanban workspace for teams.',
    },
    navigation: {
      homeLabel: 'Back to home',
      skipToContent: 'Skip to content',
      marquee: 'INDEPENDENT THINKING / PRODUCT ENGINEERING / DELOX /',
      about: 'Capabilities',
      work: 'Case study',
      lab: 'Micro-lab',
      contact: 'Contact',
      availability: 'OPEN TO PROJECTS',
      languageLabel: 'EN / UA',
      start: 'Start',
      menuLabel: 'Menu',
      mainNavLabel: 'Main navigation',
      railLabel: 'Page sections',
    },
    hero: {
      eyebrow: 'FULLSTACK ENGINEER · PRODUCT-MINDED',
      headline: ['IDEA.', 'SYSTEM.', 'PRODUCT.'],
      description:
        'I design and build digital products — from data architecture and APIs to expressive, high-performance interfaces.',
      primaryAction: 'Explore Delox',
      secondaryAction: 'Discuss a project',
      location: 'WORKING REMOTELY · UKRAINE',
      visualLabel: 'Three layers of a product: interface, API and data',
      visualCaption: 'ONE PRODUCT, THREE LAYERS',
      visualLayers: ['UI', 'API', 'DATA'],
      visualTags: ['REACT', 'LARAVEL / NODE.JS', 'POSTGRESQL'],
    },
    about: {
      eyebrow: '01 / APPROACH & TOOLKIT',
      title: 'END TO END. NO BLIND SPOTS.',
      description:
        'I pair engineering discipline with care for the user experience. Solutions start with product needs, not a fashionable stack.',
      capabilities: [
        {
          title: 'Fullstack architecture',
          description:
            'I model domains, APIs, and data so functionality stays understandable and can grow with the product.',
          number: '01',
          tags: ['TypeScript', 'Node.js', 'API'],
        },
        {
          title: 'UI/UX engineering',
          description:
            'I turn user journeys into accessible interfaces, consistent design systems, and clear interaction states.',
          number: '02',
          tags: ['React', 'Design systems', 'A11y'],
        },
        {
          title: 'Product quality',
          description:
            'I optimize performance, type safety, and maintainability so teams can ship changes with confidence.',
          number: '03',
          tags: ['Performance', 'Testing', 'DX'],
        },
      ],
      stackLabel: 'TOOLKIT',
      stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Figma', 'GSAP'],
    },
    caseStudy: {
      eyebrow: '02 / FLAGSHIP CASE STUDY',
      title: 'DELOX — A WORKSPACE FOR TEAMS',
      summary: 'From scattered lists to a visible flow of work.',
      description:
        'Delox is a team workspace concept built around kanban boards, projects, and roles. I focused on the end-to-end workflow: coherent data structures, fast interactions, and an interface that stays out of the team’s way.',
      challengeLabel: 'CHALLENGE',
      challenge:
        'Make complex team work visible: who owns a task, what is blocking progress, and where the team is losing context.',
      approachLabel: 'APPROACH',
      approach:
        'Organize work into projects, boards, and cards with clear statuses, owners, and due dates; keep key actions close to the content.',
      features: [
        'Kanban flow with cards moved between workflow states',
        'Project spaces, team members, and role-based access',
        'Task details for owner, priority, due date, and context',
        'Responsive interface for desktop and mobile workflows',
      ],
      metrics: [
        { value: '01', label: 'SHARED WORKSPACE' },
        { value: '04', label: 'TASK STATES' },
        { value: '03', label: 'LAYERS OF CONTEXT' },
      ],
      stackLabel: 'ARCHITECTURE FOCUS',
      stack: ['React', 'TypeScript', 'REST API', 'PostgreSQL', 'RBAC', 'Responsive UI'],
      previewLabel: 'DELOX / PROJECT SPACE',
      previewTitle: 'Website marketing',
      previewColumns: ['TO DO', 'IN PROGRESS', 'DONE'],
      previewTasks: ['Draft page structure', 'Align visual direction', 'Describe audiences'],
      featuresLabel: 'CORE CAPABILITIES',
      taskPrefix: 'TASK',
      normalPriority: 'NORMAL',
      highPriority: 'HIGH',
      shippedLabel: 'SHIPPED',
      action: 'VIEW DELOX CODE ON GITHUB',
    },
    lab: {
      eyebrow: '03 / INTERACTIVE MICRO-LAB',
      title: 'AN INTERFACE IS A TOOL, TOO.',
      description:
        'A small playground for motion and interface response. Adjust the controls to see how a micro-interaction changes the feel of a product.',
      controlLabel: 'INTERACTION PARAMETERS',
      intensityLabel: 'DISTORTION',
      waveSpeedLabel: 'WAVE SPEED',
      rgbShiftLabel: 'RGB SHIFT',
      rangeEnds: {
        intensityLow: 'SUBTLE',
        intensityHigh: 'EXPRESSIVE',
        speedLow: 'SLOW',
        speedHigh: 'FAST',
        rgbLow: 'NONE',
        rgbHigh: 'STRONG',
      },
      motionLabel: 'MOTION',
      previewLabel: 'LIVE PREVIEW / 001',
      previewTitle: 'Less friction. More flow.',
      previewBody: 'Try adjusting the effect — the interface responds to your settings.',
      status: 'SYSTEM READY',
      enabled: 'ENABLED',
      paused: 'PAUSED',
      interactionLabel: 'INTERACTION',
      activeResponseLabel: 'HOVER RESPONSE / ACTIVE',
      frameRate: '60 FPS',
    },
    contact: {
      eyebrow: '04 / NEXT STEP',
      title: 'HAVE A PROBLEM WORTH SOLVING?',
      description:
        'I’m open to collaborating on products where strong engineering, thoughtful UX, and attention to detail matter.',
      action: 'START A CONVERSATION',
      availability: 'AVAILABLE FOR COLLABORATION INQUIRIES',
      footerNote: 'DESIGNED AND BUILT WITH ATTENTION TO DETAIL.',
      backToTop: 'BACK TO TOP ↑',
    },
  },
}
