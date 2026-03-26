import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

const TEACHER_PASSWORD = 'результаты'

// Названия разделов для рекомендаций
const SECTION_NAMES: Record<string, string> = {
  internet: 'Интернет-мошенничество',
  phone: 'Телефонное мошенничество',
  media: 'Медиа-безопасность',
  gosservices: 'Госуслуги и банки',
  gambling: 'Азартные игры и ставки',
  personal: 'Личная безопасность'
}

// Названия игр для рекомендаций
const GAME_NAMES: Record<string, string> = {
  'phishing-clicker': 'Фишинг-кликер',
  'password-checker': 'Генератор паролей',
  'glass-account': 'Стеклянный аккаунт',
  'detective': 'Кибер-детектив',
  'visual-novel': 'Выбери свой путь',
  'hygiene-checklist': 'Чек-лист гигиены'
}

// Связь угроз с разделами
const THREAT_TO_SECTION: Record<string, string> = {
  phishing: 'internet',
  'social-engineering': 'internet',
  'gaming-scam': 'internet',
  'social-media': 'internet',
  'fake-bank': 'phone',
  'fake-police': 'phone',
  'sms-scam': 'phone',
  'call-spoofing': 'phone',
  'fake-news': 'media',
  deepfake: 'media',
  cyberbullying: 'media',
  'fake-gosuslugi': 'gosservices',
  'bank-fraud': 'gosservices',
  'online-casino': 'gambling',
  'sports-betting': 'gambling',
  ludomania: 'gambling',
  'skin-gambling': 'gambling',
  passwords: 'personal',
  'personal-data': 'personal',
  'money-safety': 'personal'
}

// Проверка пароля учителя и получение статистики класса
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { password, classId } = body
    
    if (password !== TEACHER_PASSWORD) {
      return NextResponse.json({ error: 'Неверный пароль' }, { status: 401 })
    }
    
    if (!classId) {
      return NextResponse.json({ error: 'Выберите класс' }, { status: 400 })
    }
    
    // Получаем статистику по классу
    const classProgress = await db.studentProgress.findMany({
      where: { classId },
      orderBy: { totalScore: 'desc' }
    })
    
    const totalStudents = classProgress.length
    const totalScore = classProgress.reduce((sum, p) => sum + p.totalScore, 0)
    const avgScore = totalStudents > 0 ? Math.round(totalScore / totalStudents) : 0
    
    // Анализ угроз по разделам
    const sectionReadCounts: Record<string, { read: number; total: number }> = {
      internet: { read: 0, total: 4 },
      phone: { read: 0, total: 4 },
      media: { read: 0, total: 3 },
      gosservices: { read: 0, total: 2 },
      gambling: { read: 0, total: 4 },
      personal: { read: 0, total: 3 }
    }
    
    const allReadThreats = classProgress.map(p => p.readThreats.split(',').filter(Boolean))
    const allCompletedScenarios = classProgress.map(p => p.completedScenarios.split(',').filter(Boolean))
    const allCompletedQuizzes = classProgress.map(p => p.completedQuizzes.split(',').filter(Boolean))
    const allCompletedGames = classProgress.map(p => {
      try {
        return JSON.parse(p.completedGames || '{}')
      } catch {
        return {}
      }
    })
    
    // Подсчет прочитанных угроз по разделам
    for (const threats of allReadThreats) {
      for (const t of threats) {
        const section = THREAT_TO_SECTION[t]
        if (section && sectionReadCounts[section]) {
          sectionReadCounts[section].read++
        }
      }
    }
    
    // Подсчет результатов по сценариям (практическим заданиям)
    const scenarioCounts: Record<string, { completed: number; total: number }> = {}
    for (const scenarios of allCompletedScenarios) {
      for (const s of scenarios) {
        if (!scenarioCounts[s]) scenarioCounts[s] = { completed: 0, total: totalStudents }
        scenarioCounts[s].completed++
      }
    }
    
    // Подсчет результатов по тестам
    const quizCounts: Record<string, { completed: number; total: number }> = {}
    for (const quizzes of allCompletedQuizzes) {
      for (const q of quizzes) {
        if (!quizCounts[q]) quizCounts[q] = { completed: 0, total: totalStudents }
        quizCounts[q].completed++
      }
    }
    
    // Подсчет баллов по играм
    const gameScores: Record<string, number[]> = {}
    for (const games of allCompletedGames) {
      for (const [gameId, score] of Object.entries(games)) {
        if (!gameScores[gameId]) gameScores[gameId] = []
        gameScores[gameId].push(score as number)
      }
    }
    
    // Средние баллы по играм
    const avgGameScores: Record<string, number> = {}
    for (const [gameId, scores] of Object.entries(gameScores)) {
      const avg = scores.reduce((a, b) => a + b, 0) / scores.length
      avgGameScores[gameId] = Math.round(avg)
    }
    
    // Определение слабых тем
    const weakAreas: string[] = []
    const strongAreas: string[] = []
    
    // Анализ по разделам
    for (const [sectionId, counts] of Object.entries(sectionReadCounts)) {
      const completionRate = counts.total > 0 ? counts.read / (counts.total * totalStudents) : 0
      if (completionRate < 0.3 && totalStudents > 0) {
        weakAreas.push(sectionId)
      } else if (completionRate > 0.7) {
        strongAreas.push(sectionId)
      }
    }
    
    // Анализ по играм
    for (const [gameId, avg] of Object.entries(avgGameScores)) {
      if (avg < 30) {
        weakAreas.push(`game-${gameId}`)
      }
    }
    
    // ===== ГЕНЕРАЦИЯ РЕКОМЕНДАЦИЙ =====
    const recommendations: { topic: string; reason: string; priority: 'high' | 'medium' | 'low' }[] = []
    const classHourTopics: { topic: string; description: string; reason: string }[] = []
    const risks: { risk: string; level: 'high' | 'medium' | 'low'; description: string }[] = []
    
    // 1. Рекомендации на основе слабых разделов
    for (const area of weakAreas) {
      if (area.startsWith('game-')) {
        const gameId = area.replace('game-', '')
        if (GAME_NAMES[gameId]) {
          recommendations.push({
            topic: `Тренажёр "${GAME_NAMES[gameId]}"`,
            reason: `Средний балл: ${avgGameScores[gameId] || 0}. Ученики испытывают трудности с этим материалом.`,
            priority: 'high'
          })
        }
      } else if (SECTION_NAMES[area]) {
        recommendations.push({
          topic: SECTION_NAMES[area],
          reason: `Менее 30% учеников изучили материалы раздела "${SECTION_NAMES[area]}".`,
          priority: 'high'
        })
      }
    }
    
    // 2. Рекомендации на основе игр
    if (avgGameScores['phishing-clicker'] !== undefined && avgGameScores['phishing-clicker'] < 50) {
      classHourTopics.push({
        topic: 'Как распознать фишинг и мошенничество в интернете',
        description: 'Практический классный час с разбором реальных примеров фишинговых сообщений и сайтов.',
        reason: `Средний балл в игре "Фишинг-кликер": ${avgGameScores['phishing-clicker']}`
      })
      
      risks.push({
        risk: 'Риск стать жертвой фишинга',
        level: avgGameScores['phishing-clicker'] < 30 ? 'high' : 'medium',
        description: 'Ученики плохо распознают фишинговые сообщения и могут ввести данные на поддельных сайтах.'
      })
    }
    
    if (avgGameScores['password-checker'] !== undefined && avgGameScores['password-checker'] < 30) {
      recommendations.push({
        topic: 'Пароли и безопасность аккаунтов',
        reason: 'Низкие баллы в генераторе паролей. Рекомендуется урок о создании надёжных паролей.',
        priority: 'high'
      })
      
      risks.push({
        risk: 'Риск взлома аккаунтов',
        level: 'high',
        description: 'Ученики используют слабые пароли, их аккаунты могут быть взломаны.'
      })
    }
    
    // 3. Рекомендации на основе раздела азартных игр
    const gamblingReadRate = sectionReadCounts.gambling.read / (sectionReadCounts.gambling.total * totalStudents || 1)
    if (gamblingReadRate < 0.5 && totalStudents > 0) {
      classHourTopics.push({
        topic: 'Азартные игры и лудомания: риски и последствия',
        description: 'Разговор о последствиях игровой зависимости, признаках лудомании, где искать помощь.',
        reason: `Только ${Math.round(gamblingReadRate * 100)}% учеников изучили раздел об азартных играх`
      })
      
      risks.push({
        risk: 'Риск развития лудомании',
        level: gamblingReadRate < 0.3 ? 'high' : 'medium',
        description: 'Ученики не информированы о рисках азартных игр и признаках зависимости.'
      })
    }
    
    // 4. Рекомендации по финальному испытанию
    const finalCompletedCount = classProgress.filter(p => p.finalChallengeCompleted).length
    if (finalCompletedCount < totalStudents * 0.5 && totalStudents > 0) {
      recommendations.push({
        topic: 'Финальное испытание',
        reason: `Только ${finalCompletedCount} из ${totalStudents} учеников прошли финальное испытание.`,
        priority: 'medium'
      })
    }
    
    // 5. Риски на основе раздела телефонного мошенничества
    const phoneReadRate = sectionReadCounts.phone.read / (sectionReadCounts.phone.total * totalStudents || 1)
    if (phoneReadRate < 0.5 && totalStudents > 0) {
      risks.push({
        risk: 'Риск телефонного мошенничества',
        level: phoneReadRate < 0.3 ? 'high' : 'medium',
        description: 'Ученики могут ответить на мошеннические звонки от "банков" или "полиции".'
      })
    }
    
    // 6. Риски на основе медиа-безопасности
    const mediaReadRate = sectionReadCounts.media.read / (sectionReadCounts.media.total * totalStudents || 1)
    if (mediaReadRate < 0.5 && totalStudents > 0) {
      risks.push({
        risk: 'Риск распространения дезинформации',
        level: mediaReadRate < 0.3 ? 'high' : 'medium',
        description: 'Ученики могут делиться непроверенной информацией и участвовать в травле.'
      })
      
      classHourTopics.push({
        topic: 'Медиаграмотность: как отличить правду от фейка',
        description: 'Практикум по проверке информации, разбор примеров фейковых новостей.',
        reason: `Только ${Math.round(mediaReadRate * 100)}% учеников изучили раздел о медиа-безопасности`
      })
    }
    
    // 7. Общая рекомендация, если нет конкретных
    if (recommendations.length === 0 && classHourTopics.length === 0) {
      classHourTopics.push({
        topic: 'Цифровая безопасность: комплексный классный час',
        description: 'Повторение основных правил цифровой гигиены и безопасности.',
        reason: 'Класс хорошо освоил базовый материал, рекомендуется закрепление'
      })
    }
    
    // ===== СТАТИСТИКА ПО РАЗДЕЛАМ =====
    const sectionStats: Record<string, { 
      threatsRead: number; 
      threatsTotal: number; 
      scenariosCompleted: number; 
      quizzesPassed: number;
      completionRate: number;
    }> = {}
    
    for (const [sectionId, counts] of Object.entries(sectionReadCounts)) {
      const sectionScenarios = Object.entries(scenarioCounts)
        .filter(([id]) => id.startsWith(sectionId))
        .reduce((sum, [, c]) => sum + c.completed, 0)
      const sectionQuizzes = Object.entries(quizCounts)
        .filter(([id]) => id.startsWith(sectionId) || id.startsWith('q_' + sectionId.substring(0, 1)))
        .reduce((sum, [, c]) => sum + c.completed, 0)
      
      const totalPossible = counts.total * totalStudents
      const completionRate = totalPossible > 0 ? counts.read / totalPossible : 0
      
      sectionStats[sectionId] = {
        threatsRead: counts.read,
        threatsTotal: counts.total * totalStudents,
        scenariosCompleted: sectionScenarios,
        quizzesPassed: sectionQuizzes,
        completionRate: Math.round(completionRate * 100)
      }
    }
    
    // Список учеников
    const students = classProgress.map(p => ({
      studentId: p.studentId,
      studentName: p.studentName || 'Аноним',
      totalScore: p.totalScore,
      finalChallengeCompleted: p.finalChallengeCompleted,
      lastActiveAt: p.lastActiveAt
    }))
    
    return NextResponse.json({
      success: true,
      classStats: {
        classId,
        totalStudents,
        avgScore,
        finalCompletedCount
      },
      sectionStats,
      avgGameScores,
      weakAreas,
      strongAreas,
      recommendations,
      classHourTopics,
      risks,
      students
    })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
