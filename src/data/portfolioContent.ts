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
    scrollCue: string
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
    screenshotAlt: string
    description: string
    challengeLabel: string
    challenge: string
    approachLabel: string
    approach: string
    architectureLabel: string
    architecture: { title: string; text: string }[]
    stackLabel: string
    stack: string[]
    action: string
  }
  lab: {
    eyebrow: string
    title: string
    description: string
    demo: {
      boardTitle: string
      dragHint: string
      tasks: string[]
      moveUp: string
      moveDown: string
      failLabel: string
      resetLabel: string
      requestTitle: string
      tableTitle: string
      idle: string
      pending: string
      /** Placeholders: {task}, {key}, {rows}. */
      saved: string
      failed: string
    }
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
      scrollCue: 'ГОРТАЙ ДАЛІ',
      visualLayers: ['UI', 'API', 'ДАНІ'],
      visualTags: ['REACT', 'LARAVEL / NODE.JS', 'POSTGRESQL'],
    },
    about: {
      eyebrow: '01 / ПІДХІД ТА ІНСТРУМЕНТИ',
      title: 'ПОВНИЙ ЦИКЛ. ЖОДНИХ СЛІПИХ ЗОН.',
      description:
        'Веду функцію цілком: від таблиці в базі до останнього стану інтерфейсу. Кожен пункт нижче можна перевірити на цьому сайті або в коді Delox.',
      capabilities: [
        {
          title: 'Fullstack архітектура',
          description:
            'Схему бази, API і стан клієнта проєктую як одну систему. У Delox перенесена картка проходить шлях від Zustand до транзакції Laravel, а решта команди одразу бачить зміну через WebSocket.',
          number: '01',
          tags: ['Laravel', 'PostgreSQL', 'WebSocket'],
        },
        {
          title: 'UI/UX інженерія',
          description:
            'Продумую не лише основний екран, а й помилки, фокус клавіатури та режим без анімацій. Меню цього сайту й демо нижче працюють без миші.',
          number: '02',
          tags: ['React', 'Figma', 'A11y'],
        },
        {
          title: 'Продуктова якість',
          description:
            'Готуюся до збоїв заздалегідь. Якщо запит у Delox не вдався, дошка повертається до попереднього стану, а цей сайт читається навіть без WebGL.',
          number: '03',
          tags: ['TypeScript', 'Error handling', 'Performance'],
        },
      ],
      stackLabel: 'ІНСТРУМЕНТАРІЙ',
      stack: ['PHP (Laravel)', 'JavaScript', 'TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Figma', 'Docker', 'WordPress'],
    },
    caseStudy: {
      eyebrow: '02 / ГОЛОВНИЙ КЕЙС',
      title: 'DELOX — РОБОЧИЙ ПРОСТІР ДЛЯ КОМАНДИ',
      summary: 'Від хаотичних списків — до прозорого потоку роботи.',
      screenshotAlt:
        'Дошка проєкту в Delox: колонки Backlog, In Progress, In Review і Done з картками задач, пріоритетами, строками та виконавцями',
      description:
        'Delox — kanban-простір для команд, що працює в реальному часі: проєкти, задачі, коментарі, чат, сповіщення та історія дій, англійською й українською.',
      challengeLabel: 'ЗАДАЧА',
      challenge:
        'Зробити командну роботу видимою: хто відповідає за задачу, що блокує рух і де команда втрачає контекст.',
      approachLabel: 'РІШЕННЯ',
      approach:
        'Розділити простір на проєкти, дошки й картки зі статусами, виконавцями та строками, а ключові дії залишити поруч із контентом.',
      architectureLabel: 'АРХІТЕКТУРНИЙ ФОКУС',
      architecture: [
        {
          title: 'Порядок в одному рядку',
          text: 'Колонки й задачі зберігають рядкові ключі позицій замість цілих чисел. Для перенесеної картки обчислюється ключ між сусідами, тож решту списку ніколи не перенумеровують.',
        },
        {
          title: 'Безпечні одночасні переміщення',
          text: 'Клієнт надсилає ID сусідів, а не позиції. Сервер у транзакції блокує цільову колонку й задачу, а потім сам читає актуальні позиції.',
        },
        {
          title: 'Оптимістична дошка',
          text: 'Zustand одразу переміщує картку, а потім надсилає запит. Якщо він не вдався, дошка повертається до попереднього знімка й показує помилку.',
        },
        {
          title: 'Спільна робота наживо',
          text: 'Laravel Reverb транслює зміни дошки приватними каналами проєктів. Підписатися можуть лише учасники простору, а відправник не отримує власну подію.',
        },
        {
          title: 'Доступ за ролями',
          text: 'Laravel Policies захищають зміни на дошці: власники й адміністратори керують задачами, учасники можуть переглядати й коментувати.',
        },
      ],
      stackLabel: 'СТЕК',
      stack: ['Laravel 13', 'Octane', 'Reverb', 'PostgreSQL', 'Inertia', 'React', 'TypeScript', 'Zustand', 'dnd-kit', 'Tailwind CSS 4', 'Docker'],
      action: 'КОД DELOX НА GITHUB',
    },
    lab: {
      eyebrow: '03 / ІНТЕРАКТИВНИЙ МІКРОЛАБ',
      title: 'ПЕРЕМІСТИ КАРТКУ. ЗМІНИТЬСЯ ОДИН РЯДОК.',
      description:
        'Так працює порядок задач у Delox: новий ключ отримує лише переміщена картка. Алгоритм ключів перенесено з коду Delox, відповідь сервера тут імітується.',
      demo: {
        boardTitle: 'Дошка',
        dragHint: 'Перетягни або натисни стрілку',
        tasks: ['Створити Readme.md', 'Структура сторінки', 'Візуальний напрям', 'Описати аудиторії', 'Запустити сайт'],
        moveUp: 'Перемістити вище',
        moveDown: 'Перемістити нижче',
        failLabel: 'Сервер відхиляє запит',
        resetLabel: 'Скинути',
        requestTitle: 'Запит',
        tableTitle: 'Таблиця tasks у базі даних',
        idle: 'Перемісти будь-яку картку, щоб надіслати запит.',
        pending: 'Картка вже на новому місці. Чекаємо на відповідь сервера…',
        saved: 'Збережено. Змінено 1 рядок: {task} тепер має ключ {key}. З порядком на цілих числах змінилося б рядків: {rows}.',
        failed: 'Запит відхилено. Дошка повернулася до попереднього порядку, у базі нічого не змінилося.',
      },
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
      scrollCue: 'SCROLL TO EXPLORE',
      visualLayers: ['UI', 'API', 'DATA'],
      visualTags: ['REACT', 'LARAVEL / NODE.JS', 'POSTGRESQL'],
    },
    about: {
      eyebrow: '01 / APPROACH & TOOLKIT',
      title: 'END TO END. NO BLIND SPOTS.',
      description:
        'I take a feature all the way, from the database table to the last interface state. You can check every point below on this site or in the Delox code.',
      capabilities: [
        {
          title: 'Fullstack architecture',
          description:
            'I design the schema, the API and the client state as one system. In Delox, a dropped card goes from Zustand to a Laravel transaction, and the rest of the team sees it over WebSockets.',
          number: '01',
          tags: ['Laravel', 'PostgreSQL', 'WebSockets'],
        },
        {
          title: 'UI/UX engineering',
          description:
            'I design for errors, keyboard focus and reduced motion, not only for the main screen. The menu on this site and the demo below work without a mouse.',
          number: '02',
          tags: ['React', 'Figma', 'A11y'],
        },
        {
          title: 'Product quality',
          description:
            'I plan for failure up front. When a request fails in Delox, the board returns to its previous state, and this site stays readable even without WebGL.',
          number: '03',
          tags: ['TypeScript', 'Error handling', 'Performance'],
        },
      ],
      stackLabel: 'TOOLKIT',
      stack: ['PHP (Laravel)', 'JavaScript', 'TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Figma', 'Docker', 'WordPress'],
    },
    caseStudy: {
      eyebrow: '02 / FLAGSHIP CASE STUDY',
      title: 'DELOX — A WORKSPACE FOR TEAMS',
      summary: 'From scattered lists to a visible flow of work.',
      screenshotAlt:
        'A project board in Delox: Backlog, In Progress, In Review and Done columns with task cards, priorities, due dates and assignees',
      description:
        'Delox is a real-time Kanban workspace for teams: projects, tasks, comments, chat, notifications and activity history, in English and Ukrainian.',
      challengeLabel: 'CHALLENGE',
      challenge:
        'Make team work visible: who owns a task, what is blocking progress, and where the team is losing context.',
      approachLabel: 'APPROACH',
      approach:
        'Organize work into projects, boards and cards with statuses, assignees and due dates, and keep key actions close to the content.',
      architectureLabel: 'ARCHITECTURE FOCUS',
      architecture: [
        {
          title: 'One-row reordering',
          text: 'Columns and tasks store sortable string positions instead of integer order. Dropping a card computes a key between its neighbours, so the rest of the list is never renumbered.',
        },
        {
          title: 'Safe concurrent moves',
          text: 'The client sends neighbour IDs, not positions. The server locks the target column and the task in a transaction, then reads the current positions itself.',
        },
        {
          title: 'Optimistic board',
          text: 'Zustand moves the card immediately, then sends the request. If it fails, the board returns to its previous snapshot and shows an error.',
        },
        {
          title: 'Live collaboration',
          text: 'Laravel Reverb broadcasts board changes over private project channels. Only workspace members can subscribe, and the sender is excluded from their own event.',
        },
        {
          title: 'Role-based access',
          text: 'Laravel Policies guard board changes: owners and admins manage tasks, members can view and comment.',
        },
      ],
      stackLabel: 'STACK',
      stack: ['Laravel 13', 'Octane', 'Reverb', 'PostgreSQL', 'Inertia', 'React', 'TypeScript', 'Zustand', 'dnd-kit', 'Tailwind CSS 4', 'Docker'],
      action: 'VIEW CODE ON GITHUB',
    },
    lab: {
      eyebrow: '03 / INTERACTIVE MICRO-LAB',
      title: 'MOVE A CARD. ONE ROW CHANGES.',
      description:
        'This is how task order works in Delox: only the moved card gets a new key. The key algorithm is ported from the Delox code, the server response here is simulated.',
      demo: {
        boardTitle: 'Board',
        dragHint: 'Drag a card or press an arrow',
        tasks: ['Create Readme.md', 'Draft page structure', 'Align visual direction', 'Describe audiences', 'Launch the site'],
        moveUp: 'Move up',
        moveDown: 'Move down',
        failLabel: 'Server rejects the request',
        resetLabel: 'Reset',
        requestTitle: 'Request',
        tableTitle: 'The tasks table in the database',
        idle: 'Move any card to send a request.',
        pending: 'The card has already moved. Waiting for the server…',
        saved: 'Saved. 1 row changed: {task} now has the key {key}. Integer order would have changed {rows} rows.',
        failed: 'Request rejected. The board returned to its previous order, and the database did not change.',
      },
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
