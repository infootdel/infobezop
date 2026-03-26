// Система достижений
export interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  requirement: string
  reward: number
  category: 'learning' | 'games' | 'streak' | 'special'
  unlocked?: boolean
}

export const ACHIEVEMENTS: Achievement[] = [
  // Обучающие достижения
  {
    id: 'first-steps',
    name: 'Первые шаги',
    description: 'Изучи первую угрозу',
    icon: '👶',
    requirement: 'read_threats_1',
    reward: 10,
    category: 'learning'
  },
  {
    id: 'knowledge-seeker',
    name: 'Искатель знаний',
    description: 'Изучи 10 угроз',
    icon: '📚',
    requirement: 'read_threats_10',
    reward: 30,
    category: 'learning'
  },
  {
    id: 'expert-reader',
    name: 'Эксперт-читатель',
    description: 'Изучи все угрози во всех разделах',
    icon: '🎓',
    requirement: 'read_all_threats',
    reward: 100,
    category: 'learning'
  },
  {
    id: 'section-master-internet',
    name: 'Мастер интернета',
    description: 'Полностью пройди раздел "Интернет-мошенничество"',
    icon: '🌐',
    requirement: 'complete_section_internet',
    reward: 50,
    category: 'learning'
  },
  {
    id: 'section-master-phone',
    name: 'Мастер телефона',
    description: 'Полностью пройди раздел "Телефонное мошенничество"',
    icon: '📞',
    requirement: 'complete_section_phone',
    reward: 50,
    category: 'learning'
  },
  {
    id: 'section-master-media',
    name: 'Мастер медиа',
    description: 'Полностью пройди раздел "Медиа-безопасность"',
    icon: '📰',
    requirement: 'complete_section_media',
    reward: 50,
    category: 'learning'
  },
  {
    id: 'section-master-all',
    name: 'Энциклопедист',
    description: 'Полностью пройди все разделы пособия',
    icon: '🏆',
    requirement: 'complete_all_sections',
    reward: 200,
    category: 'learning'
  },
  
  // Игровые достижения
  {
    id: 'phishing-hunter',
    name: 'Охотник за фишингом',
    description: 'Правильно определи 10 фишинговых сообщений',
    icon: '🎣',
    requirement: 'phishing_correct_10',
    reward: 30,
    category: 'games'
  },
  {
    id: 'phishing-master',
    name: 'Мастер антифишинга',
    description: 'Достигни 90%+ точности в фишинг-кликере',
    icon: '🎯',
    requirement: 'phishing_accuracy_90',
    reward: 50,
    category: 'games'
  },
  {
    id: 'password-guru',
    name: 'Гуру паролей',
    description: 'Создай пароль со стойкостью 100%',
    icon: '🔐',
    requirement: 'password_strength_100',
    reward: 30,
    category: 'games'
  },
  {
    id: 'detective-first',
    name: 'Юный детектив',
    description: 'Реши первое дело правильно',
    icon: '🕵️',
    requirement: 'detective_case_1',
    reward: 30,
    category: 'games'
  },
  {
    id: 'detective-master',
    name: 'Шерлок Холмс',
    description: 'Реши все дела правильно',
    icon: '🔍',
    requirement: 'detective_all_cases',
    reward: 100,
    category: 'games'
  },
  {
    id: 'story-survivor-good',
    name: 'Мудрый выбор',
    description: 'Получи 3 хороших финала в "Выбери свой путь"',
    icon: '✨',
    requirement: 'good_endings_3',
    reward: 50,
    category: 'games'
  },
  {
    id: 'hygiene-complete',
    name: 'Чистый цифровой профиль',
    description: 'Выполни все пункты чек-листа гигиены',
    icon: '✅',
    requirement: 'hygiene_all',
    reward: 50,
    category: 'games'
  },
  {
    id: 'final-champion',
    name: 'Чемпион финала',
    description: 'Пройди финальное испытание на 100%',
    icon: '🥇',
    requirement: 'final_perfect',
    reward: 150,
    category: 'games'
  },
  
  // Серия активности
  {
    id: 'streak-3',
    name: 'Три дня подряд',
    description: 'Пользуйся пособием 3 дня подряд',
    icon: '🔥',
    requirement: 'streak_3',
    reward: 20,
    category: 'streak'
  },
  {
    id: 'streak-7',
    name: 'Неделя обучения',
    description: 'Пользуйся пособием 7 дней подряд',
    icon: '⚡',
    requirement: 'streak_7',
    reward: 50,
    category: 'streak'
  },
  {
    id: 'streak-30',
    name: 'Месяц дисциплины',
    description: 'Пользуйся пособием 30 дней подряд',
    icon: '🌟',
    requirement: 'streak_30',
    reward: 200,
    category: 'streak'
  },
  
  // Специальные достижения
  {
    id: 'first-game',
    name: 'Игрок',
    description: 'Сыграй в первый тренажёр',
    icon: '🎮',
    requirement: 'first_game',
    reward: 10,
    category: 'special'
  },
  {
    id: 'all-games',
    name: 'Коллекционер',
    description: 'Сыграй во все тренажёры хотя бы раз',
    icon: '🎁',
    requirement: 'play_all_games',
    reward: 100,
    category: 'special'
  },
  {
    id: 'score-500',
    name: 'Полтысячи',
    description: 'Набери 500 очков',
    icon: '💰',
    requirement: 'score_500',
    reward: 50,
    category: 'special'
  },
  {
    id: 'score-1000',
    name: 'Тысячник',
    description: 'Набери 1000 очков',
    icon: '💎',
    requirement: 'score_1000',
    reward: 100,
    category: 'special'
  },
  {
    id: 'perfect-student',
    name: 'Идеальный ученик',
    description: 'Получи все сертификаты',
    icon: '👑',
    requirement: 'all_certificates',
    reward: 300,
    category: 'special'
  }
]

// Ежедневные задания
export interface DailyTask {
  id: string
  name: string
  description: string
  reward: number
  type: 'read' | 'game' | 'quiz' | 'practice'
  target: number
  progress: number
  completed: boolean
}

export const DAILY_TASKS_TEMPLATES: Omit<DailyTask, 'progress' | 'completed'>[] = [
  {
    id: 'daily-read',
    name: 'Учёба дня',
    description: 'Изучи 2 новые угрозы',
    reward: 15,
    type: 'read',
    target: 2
  },
  {
    id: 'daily-game',
    name: 'Тренировка дня',
    description: 'Пройди 1 тренажёр',
    reward: 20,
    type: 'game',
    target: 1
  },
  {
    id: 'daily-quiz',
    name: 'Проверка знаний',
    description: 'Пройди 1 тест',
    reward: 15,
    type: 'quiz',
    target: 1
  },
  {
    id: 'daily-practice',
    name: 'Практика дня',
    description: 'Выполни 1 практическое задание',
    reward: 15,
    type: 'practice',
    target: 1
  },
  {
    id: 'daily-score',
    name: 'Очки дня',
    description: 'Набери 50 очков за день',
    reward: 25,
    type: 'game',
    target: 50
  }
]

// Функция проверки достижений
export function checkAchievements(progress: {
  readThreats: string[]
  completedScenarios: string[]
  completedQuizzes: string[]
  completedGames: Record<string, number>
  totalScore: number
  certificates: string[]
  novelEndings: string[]
  finalChallengeCompleted: boolean
  streak: number
  dailyActivity: string[]
}): Achievement[] {
  const unlocked: Achievement[] = []
  
  for (const achievement of ACHIEVEMENTS) {
    const req = achievement.requirement
    
    // Проверяем различные типы требований
    if (req === 'read_threats_1' && progress.readThreats.length >= 1) {
      unlocked.push(achievement)
    }
    if (req === 'read_threats_10' && progress.readThreats.length >= 10) {
      unlocked.push(achievement)
    }
    if (req === 'read_all_threats' && progress.readThreats.length >= 20) { // Примерное кол-во
      unlocked.push(achievement)
    }
    if (req === 'complete_all_sections' && progress.completedScenarios.length >= 10 && progress.completedQuizzes.length >= 10) {
      unlocked.push(achievement)
    }
    if (req === 'first_game' && Object.keys(progress.completedGames).length >= 1) {
      unlocked.push(achievement)
    }
    if (req === 'play_all_games' && Object.keys(progress.completedGames).length >= 6) {
      unlocked.push(achievement)
    }
    if (req === 'score_500' && progress.totalScore >= 500) {
      unlocked.push(achievement)
    }
    if (req === 'score_1000' && progress.totalScore >= 1000) {
      unlocked.push(achievement)
    }
    if (req === 'streak_3' && progress.streak >= 3) {
      unlocked.push(achievement)
    }
    if (req === 'streak_7' && progress.streak >= 7) {
      unlocked.push(achievement)
    }
    if (req === 'streak_30' && progress.streak >= 30) {
      unlocked.push(achievement)
    }
    if (req === 'all_certificates' && progress.certificates.length >= 8) {
      unlocked.push(achievement)
    }
    if (req === 'final_perfect' && progress.finalChallengeCompleted) {
      unlocked.push(achievement)
    }
    if (req === 'good_endings_3' && progress.novelEndings.filter(e => e.includes('good')).length >= 3) {
      unlocked.push(achievement)
    }
    if (req === 'hygiene_all' && progress.certificates.includes('hygiene-expert')) {
      unlocked.push(achievement)
    }
  }
  
  return unlocked
}
