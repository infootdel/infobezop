import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

const ADMIN_PASSWORD = '16062404'

// Проверка пароля админа и получение статистики
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { password } = body
    
    if (password !== ADMIN_PASSWORD) {
      return NextResponse.json({ error: 'Неверный пароль' }, { status: 401 })
    }
    
    // Получаем всю статистику
    const allProgress = await db.studentProgress.findMany({
      orderBy: { totalScore: 'desc' }
    })
    
    // Группируем по классам
    const classStats: Record<string, { count: number; totalScore: number; completed: number }> = {}
    
    for (const p of allProgress) {
      if (!classStats[p.classId]) {
        classStats[p.classId] = { count: 0, totalScore: 0, completed: 0 }
      }
      classStats[p.classId].count++
      classStats[p.classId].totalScore += p.totalScore
      if (p.totalScore > 50) classStats[p.classId].completed++
    }
    
    // Топ учеников
    const topStudents = allProgress.slice(0, 10).map(p => ({
      studentId: p.studentId,
      studentName: p.studentName || 'Аноним',
      classId: p.classId,
      totalScore: p.totalScore,
      finalChallengeCompleted: p.finalChallengeCompleted
    }))
    
    // Общая статистика
    const totalStudents = allProgress.length
    const totalScore = allProgress.reduce((sum, p) => sum + p.totalScore, 0)
    const avgScore = totalStudents > 0 ? Math.round(totalScore / totalStudents) : 0
    const completedFinal = allProgress.filter(p => p.finalChallengeCompleted).length
    
    return NextResponse.json({
      success: true,
      stats: {
        totalStudents,
        avgScore,
        completedFinal,
        classStats,
        topStudents
      }
    })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
