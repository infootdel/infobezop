// Данные для геймификации и мини-игр

// Система рангов
export const RANKS = [
  { id: 'script-kiddie', name: 'Script Kiddie', title: 'Новичок', minScore: 0, icon: '👶', color: 'from-gray-400 to-gray-500' },
  { id: 'junior-analyst', name: 'Junior Analyst', title: 'Юный аналитик', minScore: 50, icon: '🔍', color: 'from-green-400 to-green-500' },
  { id: 'cyber-scout', name: 'Cyber Scout', title: 'Кибер-разведчик', minScore: 150, icon: '🛡️', color: 'from-blue-400 to-blue-500' },
  { id: 'white-hat', name: 'White Hat', title: 'Белый хакер', minScore: 300, icon: '🎩', color: 'from-purple-400 to-purple-500' },
  { id: 'security-expert', name: 'Security Expert', title: 'Эксперт безопасности', minScore: 500, icon: '🔐', color: 'from-amber-400 to-amber-500' },
  { id: 'cyber-ninja', name: 'Cyber Ninja', title: 'Кибер-ниндзя', minScore: 750, icon: '🥷', color: 'from-rose-400 to-rose-500' },
  { id: 'architect', name: 'Security Architect', title: 'Архитектор безопасности', minScore: 1000, icon: '🏆', color: 'from-yellow-400 to-orange-500' }
]

// Сертификаты навыков
export const CERTIFICATES = [
  { id: 'phishing-hunter', name: 'Охотник за фишингом', description: 'Успешно выявил 10 фишинговых сообщений', icon: '🎣' },
  { id: 'password-master', name: 'Мастер паролей', description: 'Создал 5 надёжных паролей', icon: '🔑' },
  { id: '2fa-champion', name: 'Чемпион 2FA', description: 'Прошёл модуль двухфакторной аутентификации', icon: '📱' },
  { id: 'social-engineering-detector', name: 'Детектив социнженерии', description: 'Распознал 5 попыток манипуляции', icon: '🕵️' },
  { id: 'privacy-guardian', name: 'Страж приватности', description: 'Настроил приватность профиля', icon: '🔒' },
  { id: 'detective', name: 'Кибер-детектив', description: 'Провёл 3 расследования инцидентов', icon: '🔎' },
  { id: 'story-survivor', name: 'Выживший', description: 'Прошёл все сценарии визуальной новеллы', icon: '🎮' },
  { id: 'hygiene-expert', name: 'Эксперт цифровой гигиены', description: 'Выполнил все пункты чек-листа', icon: '✅' }
]

// Данные для игры "Фишинг-кликер"
export const PHISHING_MESSAGES = [
  // Фишинговые сообщения
  {
    id: 'ph1',
    type: 'phishing',
    text: '🎮 Steam: Ваш аккаунт будет заблокирован! Перейдите по ссылке steam-verify.com для подтверждения',
    hint: 'Домен steam-verify.com — подделка. Настоящий — store.steampowered.com',
    difficulty: 1
  },
  {
    id: 'ph2',
    type: 'phishing',
    text: '📧 ВКонтакте: Вашу страницу взломали! Срочно перейдите vkontakte-secure.ru для восстановления',
    hint: 'Официальный домен ВК — vk.com, а не vkontakte-secure.ru',
    difficulty: 1
  },
  {
    id: 'ph3',
    type: 'phishing',
    text: '💰 Вы выиграли 100 000₽! Для получения переведите 500₽ за доставку на карту 4276-XXXX-XXXX-1234',
    hint: 'Настоящие выигрыши не требуют предоплаты!',
    difficulty: 1
  },
  {
    id: 'ph4',
    type: 'phishing',
    text: '🏦 Сбербанк: Подозрительная транзакция 50 000₽. Для отмены назовите код из SMS по телефону +7-999-XXX-XX-XX',
    hint: 'Банки никогда не звонят и не просят коды!',
    difficulty: 2
  },
  {
    id: 'ph5',
    type: 'phishing',
    text: '🎁 Roblox: Вы получили бесплатные Robux! Авторизуйтесь на roblox-free-gift.com',
    hint: 'Бесплатных Robux не существует, а домен — подделка',
    difficulty: 1
  },
  {
    id: 'ph6',
    type: 'phishing',
    text: '📱 Мама (с незнакомого номера): Сынок, я в больнице, срочно переведи 5000₽ на этот номер!',
    hint: 'Незнакомый номер + срочная просьба о деньгах = мошенники',
    difficulty: 2
  },
  {
    id: 'ph7',
    type: 'phishing',
    text: '🏛️ Госуслуги: Вам начислена выплата 15 000₽. Получить: gosuslugi-vyplata2025.ru',
    hint: 'Официальный сайт — gosuslugi.ru, без дополнительных слов',
    difficulty: 1
  },
  {
    id: 'ph8',
    type: 'phishing',
    text: '👮 МВД России: Вы обвиняетесь в мошенничестве. Оплатите штраф 30 000₽ чтобы избежать суда',
    hint: 'Полиция не звонит и не требует оплату штрафов по телефону',
    difficulty: 3
  },
  {
    id: 'ph9',
    type: 'phishing',
    text: '🎰 Казино: Бонус 500% на первый депозит! Играй и выигрывай! Регистрация без смс',
    hint: 'Онлайн-казино в РФ запрещены, это мошенники',
    difficulty: 2
  },
  {
    id: 'ph10',
    type: 'phishing',
    text: '📦 Почта России: Ваша посылка задержана. Оплатите 200₽ за хранение: pochta-dostavka.ru',
    hint: 'Настоящий сайт — pochta.ru, оплата хранения — мошенничество',
    difficulty: 2
  },
  {
    id: 'ph11',
    type: 'phishing',
    text: '🎮 CS2: Ваш скин Dragon Lore был продан! Заберите 50 000₽: cs2-withdraw.ru',
    hint: 'Официальный вывод только через Steam, сторонние сайты — мошенничество',
    difficulty: 2
  },
  {
    id: 'ph12',
    type: 'phishing',
    text: '📱 Telegram: Ваш аккаунт будет удалён через 24 часа! Подтвердите: telegram-verify.net',
    hint: 'Telegram никогда не просит перейти по внешним ссылкам',
    difficulty: 2
  },
  // Легитимные сообщения
  {
    id: 'le1',
    type: 'legitimate',
    text: '📚 School: Напоминание — завтра родительское собрание в 18:00, кабинет 305',
    hint: 'Обычное школьное уведомление без подозрительных элементов',
    difficulty: 1
  },
  {
    id: 'le2',
    type: 'legitimate',
    text: '🎮 Steam: Ваша игра The Witcher 3 установлена. Приятной игры!',
    hint: 'Стандартное уведомление от платформы, нет запроса данных',
    difficulty: 1
  },
  {
    id: 'le3',
    type: 'legitimate',
    text: '📱 Мама: Купи по дороге хлеб, пожалуйста. Деньги на столе',
    hint: 'Обычное сообщение от мамы с её номера',
    difficulty: 1
  },
  {
    id: 'le4',
    type: 'legitimate',
    text: '📧 Одноклассники: Ваш друг Иван отметил вас на фото',
    hint: 'Стандартное уведомление соцсети, нет внешних ссылок',
    difficulty: 1
  },
  {
    id: 'le5',
    type: 'legitimate',
    text: '🏦 Сбербанк (через приложение): Код 4829 для входа в Сбербанк Онлайн',
    hint: 'Вы сами запросили код через официальное приложение',
    difficulty: 2
  },
  {
    id: 'le6',
    type: 'legitimate',
    text: '🏛️ Госуслуги: Ваша запись к врачу подтверждена на 15:00, поликлиника №5',
    hint: 'Стандартное уведомление от официального сервиса',
    difficulty: 1
  },
  {
    id: 'le7',
    type: 'legitimate',
    text: '🎮 PlayStation: Ваша подписка PS Plus продлена. Следующее списание 15.02.2026',
    hint: 'Обычное уведомление о подписке, нет запроса действий',
    difficulty: 1
  },
  {
    id: 'le8',
    type: 'legitimate',
    text: '📦 Ozon: Ваш заказ доставлен. Спасибо за покупку! Оцените товар.',
    hint: 'Уведомление от реального маркетплейса',
    difficulty: 1
  },
  {
    id: 'le9',
    type: 'legitimate',
    text: '📧 Яндекс: Ваша почта будет заблокирована через 30 дней из-за неактивности. Войдите на passport.yandex.ru',
    hint: 'Официальный домен Яндекса, предупреждение о неактивности — реально',
    difficulty: 2
  },
  {
    id: 'le10',
    type: 'legitimate',
    text: '📱 Папа: Буду в 19:00, встретишь?',
    hint: 'Обычное семейное сообщение',
    difficulty: 1
  },
  {
    id: 'le11',
    type: 'legitimate',
    text: '📚 Библиотека: Книга "Гарри Поттер" доступна для выдачи до 20 февраля',
    hint: 'Стандартное библиотечное уведомление',
    difficulty: 1
  },
  {
    id: 'le12',
    type: 'legitimate',
    text: '🎮 Nintendo: Ваша игра Zelda обновлена до версии 1.2.0',
    hint: 'Обычное уведомление об обновлении игры',
    difficulty: 1
  }
]

// Данные для "Симулятора детектива"
export const DETECTIVE_CASES = [
  {
    id: 'case1',
    title: 'Пропавший аккаунт',
    difficulty: 'easy',
    description: 'Ученица 8 класса Мария обнаружила, что её аккаунт ВКонтакте взломан. Со страницы рассылается спам с рекламой "лёгкого заработка".',
    backstory: 'Мария использовала одинаковый пароль для ВК, почты и нескольких игр. Недавно она участвовала в "розыгрыше скинов" на неизвестном сайте.',
    evidence: [
      {
        type: 'screenshot',
        title: 'Страница "розыгрыша"',
        content: 'Сайт: vk-gift-skins.ru (фейк ВК для авторизации)',
        analysis: 'Сайт mimics ВКонтакте, но домен не vk.com — это фишинг!'
      },
      {
        type: 'log',
        title: 'Логи входа ВК',
        content: 'Вход: 14:32, IP: 185.xxx.xxx.xxx (другой город)\nУстройство: неизвестное',
        analysis: 'Вход с нового устройства из другого города — явный взлом'
      },
      {
        type: 'password',
        title: 'Пароль Марии',
        content: 'masha2010 (дата рождения)',
        analysis: 'Пароль — дата рождения! Легко угадать по профилю'
      }
    ],
    correctAnswer: ['phishing-site', 'weak-password', 'reused-password'],
    solution: 'Мария ввела пароль на фишинговом сайте vk-gift-skins.ru. Пароль был слабым (дата рождения) и использовался везде. Мошенники получили доступ ко всем её аккаунтам.'
  },
  {
    id: 'case2',
    title: 'Загадочное списание',
    difficulty: 'medium',
    description: 'У школьника Артёма с карты списалось 25 000₽. Он не совершал покупок, карта всегда при нём.',
    backstory: 'Артём часто играет в мобильные игры и покупает скины. Недавно скачал "бесплатную версию" игры с форума.',
    evidence: [
      {
        type: 'screenshot',
        title: 'Скачанный APK',
        content: 'Файл: Game_Pro_Cracked_v2.apk\nРазмер: 45 МБ\nИсточник: форум warez-games.ru',
        analysis: 'Взломанная игра с неизвестного форума — почти 100% содержит вредонос'
      },
      {
        type: 'log',
        title: 'Правила приложения',
        content: 'Разрешения: интернет, чтение SMS, доступ к файлам, оверлей поверх окон',
        analysis: 'Зачем игре читать SMS и показывать поверх окон? Это шпион!'
      },
      {
        type: 'screenshot',
        title: 'Окно "обновления"',
        content: 'Всплывающее окно: "Обновите Google Play" с полями для ввода данных карты',
        analysis: 'Фейковое окно поверх игры для кражи данных карты'
      }
    ],
    correctAnswer: ['malicious-app', 'excessive-permissions', 'fake-overlay'],
    solution: 'Артём скачал взломанную игру, которая содержала троян. Приложение запросило лишние права (SMS, оверлей), а затем показало фейковое окно "обновления Google Play" для кражи данных карты.'
  }
]

// Данные для визуальной новеллы
export const VISUAL_NOVEL_SCENES = [
  {
    id: 'scene1',
    title: 'Флешка в коридоре',
    situation: 'Ты идёшь по школьному коридору и находишь на полу флешку. На ней написано "Конфиденциально". Что ты сделаешь?',
    image: '🔌',
    choices: [
      {
        id: 'a',
        text: 'Вставлю в свой компьютер — интересно, что внутри',
        nextScene: 'scene1_bad',
        consequence: 'danger'
      },
      {
        id: 'b',
        text: 'Отнесу учителю информатики или охране',
        nextScene: 'scene1_good',
        consequence: 'safe'
      },
      {
        id: 'c',
        text: 'Выброшу в мусорку',
        nextScene: 'scene1_neutral',
        consequence: 'neutral'
      }
    ]
  },
  {
    id: 'scene4',
    title: 'Скидка 99%',
    situation: 'Ты видишь рекламу в ВК: "CS2 за 49₽ вместо 2000₽! Осталось 3 ключа!" Ссылка ведёт на steam-gift2025.ru. Что делать?',
    image: '🎮',
    choices: [
      {
        id: 'a',
        text: 'Куплю — выгодно!',
        nextScene: 'scene4_bad',
        consequence: 'danger'
      },
      {
        id: 'b',
        text: 'Проверю на официальном сайте Steam',
        nextScene: 'scene4_good',
        consequence: 'safe'
      },
      {
        id: 'c',
        text: 'Пошлю ссылку другу',
        nextScene: 'scene4_neutral',
        consequence: 'neutral'
      }
    ]
  },
  {
    id: 'scene4_bad',
    title: '💥 Данные украдены!',
    situation: 'Это был фишинговый сайт! Введённые данные карты украли, со счёта списано 15 000₽. И никакой игры ты не получил...',
    image: '💸',
    isEnding: true,
    endingType: 'bad',
    lesson: 'Проверяйте адрес сайта! Настоящий Steam — store.steampowered.com. Скидки 99% не бывает!'
  },
  {
    id: 'scene4_good',
    title: '✅ Бдительность спасла деньги!',
    situation: 'На официальном сайте Steam такой акции нет. Ты понял, что это мошенники и сохранил свои деньги!',
    image: '🛡️',
    isEnding: true,
    endingType: 'good',
    lesson: 'Всегда проверяйте акции на официальных сайтах. Если скидка кажется нереальной — это мошенничество!'
  },
  {
    id: 'scene4_neutral',
    title: '😐 Друг может пострадать',
    situation: 'Ты скинул ссылку другу. Он перешёл и ввёл данные карты... Теперь он потерял деньги, а ты чувствуешь вину.',
    image: '😔',
    isEnding: true,
    endingType: 'neutral',
    lesson: 'Не пересылайте подозрительные ссылки друзьям — так вы подставляете их под удар!'
  },
  {
    id: 'scene5',
    title: 'Админ Roblox пишет',
    situation: 'Тебе в личку пишет "Администратор Roblox": "Твой аккаунт заблокируют за нарушение! Дай пароль для разблокировки."',
    image: '🎮',
    choices: [
      {
        id: 'a',
        text: 'Дам пароль — не хочу потерять аккаунт',
        nextScene: 'scene5_bad',
        consequence: 'danger'
      },
      {
        id: 'b',
        text: 'Не дам — настоящие админы не пишут в личку',
        nextScene: 'scene5_good',
        consequence: 'safe'
      },
      {
        id: 'c',
        text: 'Спрошу его какие-то доказательства',
        nextScene: 'scene5_neutral',
        consequence: 'neutral'
      }
    ]
  },
  {
    id: 'scene5_bad',
    title: '💥 Аккаунт украден!',
    situation: 'Это был мошенник! Он получил твой пароль, сменил его и теперь владеет твоим аккаунтом. Все скины и Robux потеряны...',
    image: '😱',
    isEnding: true,
    endingType: 'bad',
    lesson: 'Настоящие администраторы НИКОГДА не пишут в личку и не просят пароли! Это 100% мошенники!'
  },
  {
    id: 'scene5_good',
    title: '✅ Правильно!',
    situation: 'Ты знаешь главное правило: админы игр никогда не пишут в личку и не просят пароли. Мошенник остался ни с чем!',
    image: '🛡️',
    isEnding: true,
    endingType: 'good',
    lesson: 'Запомни: настоящие администраторы任何 игры НИКОГДА не будут писать тебе в личку и просить пароль!'
  },
  {
    id: 'scene5_neutral',
    title: '😐 Потраченное время',
    situation: 'Мошенник начал присылать фейковые скриншоты "панели администратора". Ты потратил 20 минут на переписку, пока не понял обман.',
    image: '⏰',
    isEnding: true,
    endingType: 'neutral',
    lesson: 'Не трать время на общение с мошенниками. Просто заблокируй и игнорируй!'
  },
  {
    id: 'scene1_bad',
    title: '💥 Критическая ошибка!',
    situation: 'На флешке был вирус-шифровальщик! Он заразил твой компьютер и начал распространяться по школьной сети. Все файлы зашифрованы. Администрация в шоке, родители в ярости...',
    image: '💀',
    isEnding: true,
    endingType: 'bad',
    lesson: 'Никогда не вставляйте найденные флешки в компьютер! На них может быть вредоносное ПО, которое активируется автоматически.'
  },
  {
    id: 'scene1_good',
    title: '✅ Правильное решение!',
    situation: 'Учитель информатики поблагодарил тебя. Оказалось, это была проверка безопасности или чья-то утеря. Ты проявил ответственность и обезопасил себя и школу.',
    image: '🏆',
    isEnding: true,
    endingType: 'good',
    lesson: 'Найденные носители информации нужно передавать специалистам. Это защищает от вирусов и помогает вернуть владельцу.'
  },
  {
    id: 'scene1_neutral',
    title: '😐 Нейтральный исход',
    situation: 'Флешка отправилась на свалку. Ты избежал опасности, но кто-то мог потерять важные данные. Лучше было передать находку взрослым.',
    image: '🤷',
    isEnding: true,
    endingType: 'neutral',
    lesson: 'Лучше не рисковать, но правильнее — передать найденное ответственным людям.'
  },
  {
    id: 'scene2',
    title: 'Звонок "из банка"',
    situation: 'Тебе звонят с номера 900. Голос говорит: "Здравствуйте, это служба безопасности Сбербанка. По вашей карте подозрительная транзакция на 40 000₽. Для отмены назовите три цифры с оборота карты."',
    image: '📞',
    choices: [
      {
        id: 'a',
        text: 'Назову цифры — не хочу терять деньги',
        nextScene: 'scene2_bad',
        consequence: 'danger'
      },
      {
        id: 'b',
        text: 'Положу трубку и перезвоню в банк сам',
        nextScene: 'scene2_good',
        consequence: 'safe'
      },
      {
        id: 'c',
        text: 'Начну задавать вопросы и требовать документы',
        nextScene: 'scene2_risk',
        consequence: 'risky'
      }
    ]
  },
  {
    id: 'scene2_bad',
    title: '💥 Вы потеряли деньги!',
    situation: 'Это были мошенники! Номер был подделан, а полученные данные карты использованы для кражи всех денег со счёта. Родители в шоке, деньги вернуть очень сложно...',
    image: '💸',
    isEnding: true,
    endingType: 'bad',
    lesson: 'Банки НИКОГДА не звонят и не просят данные карты. Номер на экране может быть подделан!'
  },
  {
    id: 'scene2_good',
    title: '✅ Отличная бдительность!',
    situation: 'Ты позвонил в банк по официальному номеру. Оператор подтвердил: никаких подозрительных операций не было. Ты только что остановил мошенников!',
    image: '🛡️',
    isEnding: true,
    endingType: 'good',
    lesson: 'При любых сомнительных звонках — кладите трубку и перезванивайте по официальному номеру!'
  },
  {
    id: 'scene2_risk',
    title: '⚠️ Рискованный выбор',
    situation: 'Мошенник начал давить: "Вы что, не понимаете? Срочно назовите цифры или деньги спишут!" Ты потратил время, стресс нарастал. В итоге ты всё равно положил трубку, но нервы потратил.',
    image: '😰',
    isEnding: true,
    endingType: 'neutral',
    lesson: 'Не тратьте время на разговоры с мошенниками. Просто положите трубку.'
  },
  {
    id: 'scene3',
    title: 'Незнакомец просит телефон',
    situation: 'Ты в парке. К тебе подходит незнакомый мужчина: "Мальчик/Девочка, у меня сел телефон, можно с твоего позвонить? Очень срочно, жена в больнице."',
    image: '👨',
    choices: [
      {
        id: 'a',
        text: 'Дам телефон, человек в беде',
        nextScene: 'scene3_bad',
        consequence: 'danger'
      },
      {
        id: 'b',
        text: 'Откажу и отойду',
        nextScene: 'scene3_good',
        consequence: 'safe'
      },
      {
        id: 'c',
        text: 'Предложу позвонить самому, спросив номер',
        nextScene: 'scene3_neutral',
        consequence: 'neutral'
      }
    ]
  },
  {
    id: 'scene3_bad',
    title: '💥 Телефон украден!',
    situation: 'Незнакомец схватил телефон и убежал! В телефоне — твои аккаунты, фото, контакты, возможно доступ к картам родителей. Полиция ищет, но шансы малы...',
    image: '😱',
    isEnding: true,
    endingType: 'bad',
    lesson: 'Никогда не отдавай телефон незнакомцам! Это классическая схема кражи.'
  },
  {
    id: 'scene3_good',
    title: '✅ Безопасность превыше всего!',
    situation: 'Ты отказал и отошёл. Может человек и правда нуждался в помощи, но твоя безопасность важнее. Если хочешь помочь — предложи позвонить самому.',
    image: '🛡️',
    isEnding: true,
    endingType: 'good',
    lesson: 'Твой телефон — это твои данные и безопасность. Не передавай его незнакомцам.'
  },
  {
    id: 'scene3_neutral',
    title: '🤔 Разумный компромисс',
    situation: 'Ты набрал номер сам и включил громкую связь. Трубку не взяли. Незнакомец ушёл. Возможно, это была попытка кражи, а ты её предотвратил!',
    image: '📞',
    isEnding: true,
    endingType: 'good',
    lesson: 'Если хочешь помочь — позвони сам, не отдавая телефон. Это и вежливо, и безопасно.'
  }
]

// Данные для чек-листа цифровой гигиены
export const HYGIENE_CHECKLIST = [
  {
    category: 'Пароли',
    icon: '🔑',
    items: [
      { id: 'p1', text: 'У всех важных аккаунтов разные пароли', tip: 'Используй менеджер паролей' },
      { id: 'p2', text: 'Пароли длиннее 12 символов', tip: 'Используй фразы-пароли' },
      { id: 'p3', text: 'Пароли не содержат личную информацию', tip: 'Никаких дат рождения и имён' }
    ]
  },
  {
    category: 'Двухфакторная аутентификация',
    icon: '📱',
    items: [
      { id: '2fa1', text: '2FA включена на электронной почте', tip: 'Самый важный аккаунт!' },
      { id: '2fa2', text: '2FA включена в соцсетях', tip: 'ВК, Telegram, Instagram' },
      { id: '2fa3', text: '2FA включена в банковских приложениях', tip: 'Обязательно!' }
    ]
  },
  {
    category: 'Приватность',
    icon: '🔒',
    items: [
      { id: 'pr1', text: 'Профиль в соцсетях закрыт от незнакомцев', tip: 'Только друзья видят посты' },
      { id: 'pr2', text: 'Не указываю точный адрес и школу', tip: 'Город — максимум' },
      { id: 'pr3', text: 'Не публикую фото документов', tip: 'Никогда!' },
      { id: 'pr4', text: 'Геолокация отключена на фото', tip: 'Проверь настройки камеры' }
    ]
  },
  {
    category: 'Финансовая безопасность',
    icon: '💳',
    items: [
      { id: 'f1', text: 'Не сохраняю данные карты на сайтах', tip: 'Вводи каждый раз' },
      { id: 'f2', text: 'Включены уведомления о транзакциях', tip: 'Сразу увидишь кражу' },
      { id: 'f3', text: 'Использую виртуальные карты для онлайн-покупок', tip: 'Безопаснее' }
    ]
  },
  {
    category: 'Устройства',
    icon: '💻',
    items: [
      { id: 'd1', text: 'Установлен антивирус', tip: 'И регулярно обновляется' },
      { id: 'd2', text: 'Блокировка экрана паролем/биометрией', tip: 'Обязательно!' },
      { id: 'd3', text: 'Не скачиваю программы с неизвестных сайтов', tip: 'Только официальные источники' }
    ]
  }
]

// Данные для "Стеклянного аккаунта"
export const PROFILE_FIELDS = [
  { id: 'name', label: 'Имя и фамилия', value: 'Иван Иванов', visibility: 'public', risk: 'low', tip: 'Можно оставить, это нормально' },
  { id: 'birthdate', label: 'Дата рождения', value: '15.05.2010', visibility: 'friends', risk: 'medium', tip: 'Лучше скрыть точную дату — это часть паролей' },
  { id: 'phone', label: 'Номер телефона', value: '+7-999-123-45-67', visibility: 'public', risk: 'high', tip: 'Срочно скройте! По номеру находят адрес и аккаунты' },
  { id: 'school', label: 'Школа', value: 'МБОУ СОШ №5 г. Челябинск', visibility: 'public', risk: 'high', tip: 'Не указывайте точную школу — это небезопасно' },
  { id: 'address', label: 'Домашний адрес', value: 'ул. Ленина, д. 10', visibility: 'public', risk: 'critical', tip: 'КРИТИЧНО! Немедленно удалите!' },
  { id: 'photos', label: 'Фотографии', value: '150 фото', visibility: 'public', risk: 'medium', tip: 'Закройте от незнакомцев' },
  { id: 'friends', label: 'Список друзей', value: '234 друга', visibility: 'friends', risk: 'low', tip: 'Друзья — ок, но не publicly' },
  { id: 'groups', label: 'Группы и сообщества', value: '45 групп', visibility: 'public', risk: 'low', tip: 'Выдают интересы, но не критично' }
]

// Данные для тренажёра "Проверь ссылку"
export const URL_CHECKER_DATA = {
  safePatterns: [
    { pattern: 'gosuslugi.ru', name: 'Госуслуги', tip: 'Официальный сайт госуслуг' },
    { pattern: 'sberbank.ru', name: 'Сбербанк', tip: 'Официальный сайт Сбербанка' },
    { pattern: 'vk.com', name: 'ВКонтакте', tip: 'Официальный сайт ВК' },
    { pattern: 'store.steampowered.com', name: 'Steam', tip: 'Официальный магазин Steam' },
    { pattern: 'telegram.org', name: 'Telegram', tip: 'Официальный сайт Telegram' },
    { pattern: 'ozon.ru', name: 'Ozon', tip: 'Официальный маркетплейс' },
    { pattern: 'wildberries.ru', name: 'Wildberries', tip: 'Официальный маркетплейс' }
  ],
  phishingIndicators: [
    { id: 'wrong-domain', name: 'Поддельный домен', description: 'Домен отличается от оригинала', examples: ['vk-auth.ru', 'sberbank-verify.com', 'gosuslugi-vyplata.ru'] },
    { id: 'extra-words', name: 'Лишние слова в домене', description: 'К официальному названию добавлены слова', examples: ['steam-gift.com', 'telegram-verify.net', 'vk-security.ru'] },
    { id: 'hyphenated', name: 'Дефисы в домене', description: 'Много дефисов — признак подделки', examples: ['go-uslugi.ru', 'sber-bank-online.ru'] },
    { id: 'numbers', name: 'Цифры в домене', description: 'Цифры вместо букв или случайно', examples: ['vk2024.ru', 'sberbank1.ru', 'gosuslugi24.ru'] },
    { id: 'suspicious-tld', name: 'Подозрительная зона', description: 'Необычная доменная зона для российского сервиса', examples: ['.xyz', '.top', '.club', '.win'] },
    { id: 'http', name: 'Нет HTTPS', description: 'Сайт без шифрования (нет замка)', examples: ['http://'] },
    { id: 'url-shortener', name: 'Сокращатель ссылок', description: 'Ссылка скрыта через сокращатель', examples: ['bit.ly', 'tinyurl.com', 'clck.ru'] }
  ],
  testUrls: [
    { url: 'https://gosuslugi.ru/services', safe: true, tip: 'Официальный сайт Госуслуг' },
    { url: 'https://gosuslugi-vyplata2025.ru/bonus', safe: false, tip: 'Поддельный сайт! Лишние слова в домене', indicators: ['extra-words'] },
    { url: 'https://vk.com/restore', safe: true, tip: 'Официальный сайт ВКонтакте' },
    { url: 'https://vkontakte-secure.ru/auth', safe: false, tip: 'Поддельный сайт! Домен не vk.com', indicators: ['wrong-domain'] },
    { url: 'https://store.steampowered.com/app/123', safe: true, tip: 'Официальный магазин Steam' },
    { url: 'https://steam-gift2025.ru/free', safe: false, tip: 'Поддельный сайт! Лишние слова', indicators: ['extra-words', 'wrong-domain'] },
    { url: 'https://sberbank.ru/person', safe: true, tip: 'Официальный сайт Сбербанка' },
    { url: 'https://sber-bank-verify.com/confirm', safe: false, tip: 'Поддельный сайт! Дефисы и лишние слова', indicators: ['hyphenated', 'extra-words', 'wrong-domain'] },
    { url: 'http://bank-ozon.ru/promo', safe: false, tip: 'Подозрительный сайт! Нет HTTPS и странный домен', indicators: ['http', 'wrong-domain'] },
    { url: 'https://bit.ly/3xY7zKp', safe: false, tip: 'Сокращённая ссылка — неизвестно куда ведёт!', indicators: ['url-shortener'] },
    { url: 'https://telegram.org/blog', safe: true, tip: 'Официальный блог Telegram' },
    { url: 'https://telegram-verify.net/check', safe: false, tip: 'Поддельный сайт! Telegram не просит проверку', indicators: ['extra-words', 'wrong-domain'] },
    { url: 'https://wildberries.ru/catalog', safe: true, tip: 'Официальный сайт Wildberries' },
    { url: 'https://wildberries-promo.win/gift', safe: false, tip: 'Поддельный сайт! Подозрительная зона .win', indicators: ['suspicious-tld', 'extra-words'] },
    { url: 'https://vk2024.ru/login', safe: false, tip: 'Поддельный сайт! Цифры в домене', indicators: ['numbers', 'wrong-domain'] }
  ]
}

// Время взлома пароля
export function calculateCrackTime(password: string): { time: string; strength: number; color: string } {
  if (!password) return { time: 'мгновенно', strength: 0, color: 'bg-red-500' }
  
  let combinations = 1
  
  // Базовый расчёт
  const hasLower = /[a-zа-я]/.test(password)
  const hasUpper = /[A-ZА-Я]/.test(password)
  const hasDigits = /[0-9]/.test(password)
  const hasSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)
  
  let charset = 0
  if (hasLower) charset += 33 + 26 // русские + английские строчные
  if (hasUpper) charset += 33 + 26 // заглавные
  if (hasDigits) charset += 10
  if (hasSpecial) charset += 32
  
  if (charset === 0) charset = 26
  
  combinations = Math.pow(charset, password.length)
  
  // Предполагаем 10 млрд попыток в секунду (современный хакер)
  const seconds = combinations / 10000000000
  
  let time: string
  let strength: number
  let color: string
  
  if (seconds < 1) {
    time = 'мгновенно'
    strength = 0
    color = 'bg-red-500'
  } else if (seconds < 60) {
    time = `${Math.round(seconds)} секунд`
    strength = 10
    color = 'bg-red-400'
  } else if (seconds < 3600) {
    time = `${Math.round(seconds / 60)} минут`
    strength = 20
    color = 'bg-orange-500'
  } else if (seconds < 86400) {
    time = `${Math.round(seconds / 3600)} часов`
    strength = 30
    color = 'bg-orange-400'
  } else if (seconds < 2592000) {
    time = `${Math.round(seconds / 86400)} дней`
    strength = 40
    color = 'bg-yellow-500'
  } else if (seconds < 31536000) {
    time = `${Math.round(seconds / 2592000)} месяцев`
    strength = 50
    color = 'bg-yellow-400'
  } else if (seconds < 3153600000) {
    time = `${Math.round(seconds / 31536000)} лет`
    strength = 70
    color = 'bg-lime-500'
  } else if (seconds < 3153600000000) {
    time = `${Math.round(seconds / 3153600000)} тысяч лет`
    strength = 85
    color = 'bg-green-500'
  } else {
    time = 'миллиарды лет'
    strength = 100
    color = 'bg-green-400'
  }
  
  // Проверка на словарные пароли
  const commonPasswords = ['password', '123456', 'qwerty', 'admin', 'letmein', 'welcome', 'password123', 'qwerty123']
  if (commonPasswords.includes(password.toLowerCase())) {
    time = 'мгновенно (в словаре)'
    strength = 0
    color = 'bg-red-500'
  }
  
  return { time, strength, color }
}
