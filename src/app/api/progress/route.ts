import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// Получить прогресс ученика
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const studentId = searchParams.get('studentId')
  
  if (!studentId) {
    return NextResponse.json({ error: 'studentId required' }, { status: 400 })
  }
  
  const progress = await db.studentProgress.findUnique({
    where: { studentId }
  })
  
  return NextResponse.json({ progress })
}

// Сохранить прогресс ученика
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      studentId, 
      studentName,
      classId, 
      totalScore,
      completedScenarios,
      completedQuizzes,
      readThreats,
      certificates,
      completedGames,
      hygieneItems,
      novelEndings,
      finalChallengeCompleted,
      finalChallengeScore
    } = body
    
    if (!studentId || !classId) {
      return NextResponse.json({ error: 'studentId and classId required' }, { status: 400 })
    }
    
    const progress = await db.studentProgress.upsert({
      where: { studentId },
      update: {
        studentName,
        classId,
        totalScore: totalScore ?? 0,
        completedScenarios: completedScenarios ?? '',
        completedQuizzes: completedQuizzes ?? '',
        readThreats: readThreats ?? '',
        certificates: certificates ?? '',
        completedGames: completedGames ?? '',
        hygieneItems: hygieneItems ?? '',
        novelEndings: novelEndings ?? '',
        finalChallengeCompleted: finalChallengeCompleted ?? false,
        finalChallengeScore: finalChallengeScore ?? 0,
        lastActiveAt: new Date()
      },
      create: {
        studentId,
        studentName,
        classId,
        totalScore: totalScore ?? 0,
        completedScenarios: completedScenarios ?? '',
        completedQuizzes: completedQuizzes ?? '',
        readThreats: readThreats ?? '',
        certificates: certificates ?? '',
        completedGames: completedGames ?? '',
        hygieneItems: hygieneItems ?? '',
        novelEndings: novelEndings ?? '',
        finalChallengeCompleted: finalChallengeCompleted ?? false,
        finalChallengeScore: finalChallengeScore ?? 0
      }
    })
    
    // Логируем активность
    await db.activityLog.create({
      data: {
        studentId,
        classId,
        action: 'update_progress',
        details: JSON.stringify({ totalScore }),
        score: totalScore ?? 0
      }
    })
    
    return NextResponse.json({ success: true, progress })
  } catch {
    return NextResponse.json({ error: 'Failed to save progress' }, { status: 500 })
  }
}
