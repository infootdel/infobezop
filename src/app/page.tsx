'use client'

import { useState, useEffect, useCallback, useRef, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import {
  Globe, Phone, Newspaper, Landmark, Shield, ChevronRight, ChevronLeft,
  AlertTriangle, CheckCircle2, XCircle, Lightbulb, ShieldAlert, BookOpen,
  Gamepad2, Users, Fish, Share2, CreditCard, Scale, MessageSquare, PhoneCall,
  Video, MessageCircleWarning, Wallet, HandCoins, Key,
  UserCheck, Footprints, PiggyBank, Award, Target, Sparkles,
  TrendingUp, TrendingDown, Info, Heart, Dices, Trophy, AlertCircle, Eye,
  Play, Clock, Zap, Lock, Fingerprint, Bug, Search, MessageSquareText,
  RefreshCw, Home, BarChart3, X, Check, ArrowRight, Settings, AlertOctagon,
  Menu, LogIn, LogOut, User, Database, FileSearch, GraduationCap, BookMarked,
  ClipboardList, ChevronDown, Flame, ShieldCheck, AlertCircle as AlertCircleIcon,
  Star, PartyPopper, Calendar, Download, ExternalLink, AlertDot,
  Link as LinkIcon
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Separator } from '@/components/ui/separator'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import { THREATS_DATA, SCENARIOS_DATA, QUIZZES_DATA, STATISTICS } from '@/lib/guide-data'
import {
  RANKS, CERTIFICATES, PHISHING_MESSAGES, DETECTIVE_CASES,
  VISUAL_NOVEL_SCENES, HYGIENE_CHECKLIST, PROFILE_FIELDS,
  calculateCrackTime, URL_CHECKER_DATA
} from '@/lib/games-data'
import { ACHIEVEMENTS, DAILY_TASKS_TEMPLATES, checkAchievements } from '@/lib/achievements'

// Функция запуска конфетти
function fireConfetti() {
  const count = 200
  const defaults = {
    origin: { y: 0.7 },
    zIndex: 9999
  }

  function fire(particleRatio: number, opts: confetti.Options) {
    confetti({
      ...defaults,
      ...opts,
      particleCount: Math.floor(count * particleRatio)
    })
  }

  fire(0.25, {
    spread: 26,
    startVelocity: 55,
    colors: ['#FFD700', '#FFA500', '#FF6347']
  })
  fire(0.2, {
    spread: 60,
    colors: ['#00CED1', '#20B2AA', '#3CB371']
  })
  fire(0.35, {
    spread: 100,
    decay: 0.91,
    scalar: 0.8,
    colors: ['#9370DB', '#8A2BE2', '#4B0082']
  })
  fire(0.1, {
    spread: 120,
    startVelocity: 25,
    decay: 0.92,
    scalar: 1.2,
    colors: ['#FF69B4', '#FF1493', '#C71585']
  })
  fire(0.1, {
    spread: 120,
    startVelocity: 45,
    colors: ['#FFD700', '#FFA500', '#FF4500']
  })
}

// Типы
type SectionId = 'internet' | 'phone' | 'media' | 'gosservices' | 'gambling' | 'personal'
type GameId = 'phishing-clicker' | 'password-checker' | 'glass-account' | 'detective' | 'visual-novel' | 'hygiene-checklist' | 'final-challenge' | 'url-checker'
type ViewType = 'main' | 'section' | 'game' | 'admin' | 'teacher' | 'login-admin' | 'login-teacher'

interface UserProgress {
  completedScenarios: string[]
  completedQuizzes: string[]
  readThreats: string[]
  totalScore: number
  certificates: string[]
  completedGames: Record<string, number>
  hygieneItems: string[]
  novelEndings: string[]
  finalChallengeCompleted: boolean
  finalChallengeScore: number
  achievements: string[]
  dailyTasks: { id: string; progress: number; completed: boolean; date: string }[]
  streak: number
  lastActiveDate: string
}

// Список классов
const CLASSES = [
  '1а', '1б', '1в', '2а', '2б', '3а', '3б', '3в', '4а', '4б', '4в',
  '5а', '5б', '5в', '6а', '6б', '7а', '7б', '7в', '8а', '8б', '8в',
  '9а', '9б', '9в', '9г', '9д', '10а', '10б', '11а'
]

// Иконки для секций
const sectionIcons: Record<SectionId, React.ElementType> = {
  internet: Globe,
  phone: Phone,
  media: Newspaper,
  gosservices: Landmark,
  gambling: Dices,
  personal: Shield
}

const threatIcons: Record<string, React.ElementType> = {
  phishing: Fish,
  'social-engineering': Users,
  'gaming-scam': Gamepad2,
  'social-media': Share2,
  'fake-bank': CreditCard,
  'fake-police': Scale,
  'sms-scam': MessageSquare,
  'call-spoofing': PhoneCall,
  'fake-news': Newspaper,
  deepfake: Video,
  cyberbullying: MessageCircleWarning,
  'fake-gosuslugi': Landmark,
  'bank-fraud': Wallet,
  'subsidy-fraud': HandCoins,
  'online-casino': Dices,
  'sports-betting': Trophy,
  ludomania: AlertTriangle,
  'skin-gambling': Gamepad2,
  passwords: Key,
  'personal-data': UserCheck,
  'digital-footprint': Footprints,
  'money-safety': PiggyBank
}

// Секции пособия
const SECTIONS = [
  { id: 'internet' as SectionId, title: 'Интернет-мошенничество', icon: Globe, description: 'Фишинг, скам, соцсети, игры', color: 'from-red-500 to-orange-500', bgLight: 'bg-red-50', borderColor: 'border-red-200', accentColor: 'text-red-600', emoji: '🌐' },
  { id: 'phone' as SectionId, title: 'Телефонное мошенничество', icon: Phone, description: 'Звонки, SMS, подмена номера', color: 'from-blue-500 to-cyan-500', bgLight: 'bg-blue-50', borderColor: 'border-blue-200', accentColor: 'text-blue-600', emoji: '📞' },
  { id: 'media' as SectionId, title: 'Медиа-безопасность', icon: Newspaper, description: 'Фейки, дипфейки, травля', color: 'from-purple-500 to-pink-500', bgLight: 'bg-purple-50', borderColor: 'border-purple-200', accentColor: 'text-purple-600', emoji: '📰' },
  { id: 'gosservices' as SectionId, title: 'Госуслуги и банки', icon: Landmark, description: 'Поддельные сайты, пособия', color: 'from-green-500 to-emerald-500', bgLight: 'bg-green-50', borderColor: 'border-green-200', accentColor: 'text-green-600', emoji: '🏛️' },
  { id: 'gambling' as SectionId, title: 'Азартные игры и ставки', icon: Dices, description: 'Казино, ставки, зависимость', color: 'from-rose-500 to-red-600', bgLight: 'bg-rose-50', borderColor: 'border-rose-200', accentColor: 'text-rose-600', emoji: '🎰' },
  { id: 'personal' as SectionId, title: 'Личная безопасность', icon: Shield, description: 'Пароли, данные, цифровой след', color: 'from-teal-500 to-cyan-500', bgLight: 'bg-teal-50', borderColor: 'border-teal-200', accentColor: 'text-teal-600', emoji: '🛡️' }
]

// Мини-игры
const MINI_GAMES = [
  { id: 'phishing-clicker' as GameId, title: 'Фишинг-кликер', description: 'Найди мошенников за 30 секунд', icon: MessageSquareText, emoji: '🎣', color: 'from-red-400 to-orange-400', duration: 30 },
  { id: 'url-checker' as GameId, title: 'Проверь ссылку', description: 'Научись отличать фишинг', icon: LinkIcon, emoji: '🔗', color: 'from-indigo-400 to-violet-400' },
  { id: 'password-checker' as GameId, title: 'Генератор паролей', description: 'Проверь стойкость пароля', icon: Key, emoji: '🔐', color: 'from-blue-400 to-cyan-400' },
  { id: 'glass-account' as GameId, title: 'Стеклянный аккаунт', description: 'Узнай, что видят мошенники', icon: Eye, emoji: '🔍', color: 'from-purple-400 to-pink-400' },
  { id: 'detective' as GameId, title: 'Кибер-детектив', description: 'Расследуй инциденты', icon: Search, emoji: '🕵️', color: 'from-amber-400 to-yellow-400' },
  { id: 'visual-novel' as GameId, title: 'Выбери свой путь', description: 'Симулятор реальных ситуаций', icon: Play, emoji: '🎮', color: 'from-green-400 to-emerald-400' },
  { id: 'hygiene-checklist' as GameId, title: 'Чек-лист гигиены', description: 'Проверь свою защиту', icon: Check, emoji: '✅', color: 'from-teal-400 to-cyan-400' }
]

// ===== ДАННЫЕ ДЛЯ ФИНАЛЬНОГО ИСПЫТАНИЯ =====
const FINAL_CHALLENGE_EVIDENCE = [
  {
    id: 'e1',
    title: '📋 Логи доступа к электронному журналу',
    content: `10.02 09:15:22 – Вход: user=ivanov_teacher, IP=192.168.1.45
10.02 09:17:45 – Просмотр: класс 9А, предмет математика
10.02 09:20:10 – Вход: user=petrova_student, IP=192.168.1.67
10.02 09:22:33 – Просмотр: свои оценки (9А)
10.02 13:05:17 – Вход: user=smirnov_teacher, IP=192.168.1.52
10.02 13:07:02 – Экспорт в Excel: все оценки 9А
10.02 13:10:11 – Выход
10.02 14:30:44 – Вход: user=ivanov_teacher, IP=192.168.1.89 (другой IP)
10.02 14:32:21 – Смена пароля для ученика sidorov`,
    analysis: 'Время экспорта данных совпадает с временем входа учителя Смирнова. IP-адрес 192.168.1.52 использовался только им в это время.'
  },
  {
    id: 'e2',
    title: '💬 Переписка в школьном чате (фрагмент)',
    content: `[10.02 12:15] smirnov_teacher: Коллеги, кто знает, как выгрузить оценки в Excel? Нужно для отчета.
[10.02 12:18] ivanov_teacher: Там в разделе "Отчеты" есть кнопка "Экспорт". Только осторожно, доступ к личным данным.
[10.02 12:20] smirnov_teacher: Спасибо, сделаю после обеда.`,
    analysis: 'Смирнов интересовался экспортом данных за час до утечки. Иванов предупреждал об осторожности.'
  },
  {
    id: 'e3',
    title: '📄 Скриншот файла, опубликованного в Telegram',
    content: `Файл: 9A_оценки.xlsx
Содержит: ФИО, оценки, даты рождения, телефоны родителей.
В свойствах файла: автор – "Smirnov P.A.", дата создания – 10.02, 13:07.`,
    analysis: 'Имя автора файла "Smirnov P.A." прямо указывает на Смирнова П.А. (учителя). Дата и время совпадают с логами экспорта.'
  },
  {
    id: 'e4',
    title: '👥 Результаты опроса учеников',
    content: `Ученик Петров: "Я видел, как учитель Смирнов после уроков копировал что-то на флешку."

Ученица Сидорова: "Мой пароль от журнала узнал Иванов, он менял его, я не могла войти."`,
    analysis: 'Свидетельские показания подтверждают действия Смирнова. Также выявлено нарушение Ивановым — смена пароля ученика.'
  },
  {
    id: 'e5',
    title: '📜 Политика безопасности школы (выдержка)',
    content: `• Запрещено выгружать персональные данные учеников на внешние носители.
• Учителя не должны знать пароли учеников.
• Каждый вход в журнал логируется.`,
    analysis: 'Оба нарушения: экспорт данных и смена пароля учителем — прямо запрещены политикой школы.'
  }
]

const FINAL_CHALLENGE_QUESTIONS = [
  {
    id: 'q1',
    question: 'Кто, скорее всего, совершил утечку данных?',
    options: [
      { id: 'a', text: 'Иванов' },
      { id: 'b', text: 'Смирнов' },
      { id: 'c', text: 'Петрова (ученица)' },
      { id: 'd', text: 'Неизвестный хакер' }
    ],
    correct: 'b',
    explanation: 'Смирнов экспортировал данные (логи + свойства файла), интересовался экспортом в чате, его видели с флешкой. Все улики указывают на него.'
  },
  {
    id: 'q2',
    question: 'Какое действие прямо нарушило политику безопасности школы?',
    options: [
      { id: 'a', text: 'Вход в журнал с другого IP-адреса' },
      { id: 'b', text: 'Экспорт данных в Excel' },
      { id: 'c', text: 'Смена пароля ученика учителем' },
      { id: 'd', text: 'Просмотр своих оценок учеником' }
    ],
    correct: 'c',
    explanation: 'Политика прямо запрещает учителям знать пароли учеников. Смена пароля Ивановым — грубое нарушение.'
  },
  {
    id: 'q3',
    question: 'Какая улика указывает на то, что данные были скопированы именно во время работы учителя Смирнова?',
    options: [
      { id: 'a', text: 'Логи с IP-адресом 192.168.1.52' },
      { id: 'b', text: 'Свойства файла с именем "Smirnov P.A."' },
      { id: 'c', text: 'Сообщение в чате про экспорт' },
      { id: 'd', text: 'Все перечисленное' }
    ],
    correct: 'd',
    explanation: 'Все три улики взаимосвязаны: IP в логах, автор файла, сообщение в чате — всё указывает на Смирнова в одно и то же время.'
  },
  {
    id: 'q4',
    question: 'Почему учитель Иванов подозрителен?',
    options: [
      { id: 'a', text: 'Он заходил в журнал дважды с разных IP' },
      { id: 'b', text: 'Он менял пароль ученицы' },
      { id: 'c', text: 'Он давал инструкцию по экспорту' },
      { id: 'd', text: 'Он не имеет отношения к 9А' }
    ],
    correct: 'b',
    explanation: 'Смена пароля ученика учителем — нарушение политики безопасности. Однако это не связано с утечкой данных.'
  },
  {
    id: 'q5',
    question: 'Какую дополнительную меру безопасности стоило бы внедрить, чтобы предотвратить утечку?',
    options: [
      { id: 'a', text: 'Запретить экспорт данных вообще' },
      { id: 'b', text: 'Уведомлять администратора при массовой выгрузке данных' },
      { id: 'c', text: 'Отключить логирование' },
      { id: 'd', text: 'Разрешить менять пароли только ученикам' }
    ],
    correct: 'b',
    explanation: 'Уведомление администратора о массовой выгрузке позволило бы оперативно выявить и остановить утечку.'
  }
]

// ===== КОМПОНЕНТЫ =====

// Компонент визуальной статистики
function StatsCard({ value, label, icon: Icon, color = 'primary' }: {
  value: string
  label: string
  icon: React.ElementType
  color?: string
}) {
  return (
    <div className={cn(
      "relative overflow-hidden rounded-xl p-3 bg-gradient-to-br",
      color === 'red' && "from-red-100 to-red-50 border border-red-200",
      color === 'amber' && "from-amber-100 to-amber-50 border border-amber-200",
      color === 'blue' && "from-blue-100 to-blue-50 border border-blue-200",
      color === 'green' && "from-green-100 to-green-50 border border-green-200",
      color === 'rose' && "from-rose-100 to-rose-50 border border-rose-200"
    )}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xl font-bold">{value}</p>
          <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
        </div>
        <div className={cn(
          "w-8 h-8 rounded-lg flex items-center justify-center",
          color === 'red' && "bg-red-200",
          color === 'amber' && "bg-amber-200",
          color === 'blue' && "bg-blue-200",
          color === 'green' && "bg-green-200",
          color === 'rose' && "bg-rose-200"
        )}>
          <Icon className={cn(
            "w-4 h-4",
            color === 'red' && "text-red-600",
            color === 'amber' && "text-amber-600",
            color === 'blue' && "text-blue-600",
            color === 'green' && "text-green-600",
            color === 'rose' && "text-rose-600"
          )} />
        </div>
      </div>
    </div>
  )
}

// Компонент ранга
function RankDisplay({ score }: { score: number }) {
  const currentRank = [...RANKS].reverse().find(r => score >= r.minScore) || RANKS[0]
  const nextRank = RANKS.find(r => r.minScore > score)
  const progress = nextRank ? ((score - currentRank.minScore) / (nextRank.minScore - currentRank.minScore)) * 100 : 100

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2">
          <BarChart3 className="w-5 h-5" />
          Твой ранг
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className={cn(
          "flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r text-white",
          currentRank.color
        )}>
          <span className="text-4xl">{currentRank.icon}</span>
          <div>
            <div className="font-bold text-lg">{currentRank.title}</div>
            <div className="text-sm opacity-80">{currentRank.name}</div>
          </div>
        </div>
        
        {nextRank && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>До {nextRank.title}</span>
              <span className="font-medium">{nextRank.minScore - score} очков</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}
        
        <div className="text-center">
          <div className="text-3xl font-bold text-primary">{score}</div>
          <div className="text-xs text-muted-foreground">очков опыта</div>
        </div>
      </CardContent>
    </Card>
  )
}

// Компонент сертификатов
function CertificatesPanel({ certificates }: { certificates: string[] }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2">
          <Award className="w-5 h-5" />
          Сертификаты ({certificates.length}/{CERTIFICATES.length})
        </CardTitle>
        <Progress value={(certificates.length / CERTIFICATES.length) * 100} className="h-1.5" />
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-4 gap-2">
          {CERTIFICATES.map((cert) => {
            const unlocked = certificates.includes(cert.id) || 
              certificates.includes(`${cert.id.replace('-hunter', '-master').replace('-master', '-hunter')}-master`)
            // Проверяем разные варианты ID сертификатов
            const isEarned = unlocked || 
              certificates.some(c => c.includes(cert.id.split('-')[0]))
            
            return (
              <TooltipProvider key={cert.id}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className={cn(
                      "aspect-square rounded-xl flex items-center justify-center text-xl transition-all relative",
                      isEarned
                        ? "bg-gradient-to-br from-amber-400 to-amber-500 shadow-lg shadow-amber-200/50 ring-2 ring-amber-300"
                        : "bg-gray-100 text-gray-400 border-2 border-dashed border-gray-300"
                    )}>
                      <span className={isEarned ? "animate-pulse" : "opacity-50 grayscale"}>
                        {cert.icon}
                      </span>
                      {isEarned && (
                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                          <Check className="w-2.5 h-2.5 text-white" />
                        </div>
                      )}
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                    <div className="text-center">
                      <div className="font-semibold">{cert.name}</div>
                      <div className="text-xs text-muted-foreground">{cert.description}</div>
                      {!isEarned && <div className="text-xs text-amber-600 mt-1">🔒 Не получен</div>}
                      {isEarned && <div className="text-xs text-green-600 mt-1">✅ Получен!</div>}
                    </div>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )
          })}
        </div>
        {certificates.length === 0 && (
          <p className="text-xs text-muted-foreground text-center mt-3">
            Проходите тренажёры, чтобы заработать сертификаты! 🏆
          </p>
        )}
      </CardContent>
    </Card>
  )
}

// Компонент достижений
function AchievementsPanel({ achievements }: { achievements: string[] }) {
  const [showAll, setShowAll] = useState(false)
  const displayAchievements = showAll ? ACHIEVEMENTS : ACHIEVEMENTS.slice(0, 6)
  
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-500" />
          Достижения ({achievements.length}/{ACHIEVEMENTS.length})
        </CardTitle>
        <Progress value={(achievements.length / ACHIEVEMENTS.length) * 100} className="h-1.5" />
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-2">
          {displayAchievements.map((achievement) => {
            const isEarned = achievements.includes(achievement.id)
            return (
              <TooltipProvider key={achievement.id}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className={cn(
                      "p-2 rounded-xl text-center transition-all",
                      isEarned
                        ? "bg-gradient-to-br from-amber-100 to-yellow-100 border-2 border-amber-300 shadow-sm"
                        : "bg-gray-50 border-2 border-dashed border-gray-200 opacity-60"
                    )}>
                      <div className="text-2xl mb-1">{isEarned ? achievement.icon : '🔒'}</div>
                      <div className="text-xs font-medium truncate">{achievement.name}</div>
                      {isEarned && (
                        <div className="text-[10px] text-green-600 font-medium">+{achievement.reward}⚡</div>
                      )}
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                    <div className="text-center max-w-48">
                      <div className="font-semibold">{achievement.icon} {achievement.name}</div>
                      <div className="text-xs text-muted-foreground mt-1">{achievement.description}</div>
                      <div className="text-xs mt-2">
                        {isEarned 
                          ? <span className="text-green-600">✅ Получено! +{achievement.reward} очков</span>
                          : <span className="text-amber-600">🔒 Награда: {achievement.reward} очков</span>
                        }
                      </div>
                    </div>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )
          })}
        </div>
        {ACHIEVEMENTS.length > 6 && (
          <Button 
            variant="ghost" 
            size="sm" 
            className="w-full mt-2 text-xs"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? 'Показать меньше' : `Показать все (${ACHIEVEMENTS.length})`}
          </Button>
        )}
      </CardContent>
    </Card>
  )
}

// Компонент ежедневных заданий
function DailyTasksPanel({ 
  tasks, 
  onTaskProgress 
}: { 
  tasks: { id: string; progress: number; completed: boolean; date: string }[]
  onTaskProgress?: (taskId: string) => void
}) {
  const today = new Date().toISOString().split('T')[0]
  const safeTasks = tasks || []
  
  // Мемоизируем результаты фильтрации
  const todayTasks = useMemo(() => 
    safeTasks.filter(t => t.date === today),
    [safeTasks, today]
  )
  
  // Мемоизируем displayTasks
  const displayTasks = useMemo(() => 
    todayTasks.length > 0 
      ? todayTasks 
      : DAILY_TASKS_TEMPLATES.map(t => ({ ...t, progress: 0, completed: false, date: today })),
    [todayTasks, today]
  )
  
  const completedCount = displayTasks.filter(t => t.completed).length
  
  return (
    <Card className="border-green-200">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2">
          <Calendar className="w-5 h-5 text-green-500" />
          Задания дня
          <Badge variant="secondary" className="ml-auto">{completedCount}/{displayTasks.length}</Badge>
        </CardTitle>
        <Progress value={(completedCount / displayTasks.length) * 100} className="h-1.5" />
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {displayTasks.map((task) => {
            const template = DAILY_TASKS_TEMPLATES.find(t => t.id === task.id)
            if (!template) return null
            
            return (
              <div 
                key={task.id}
                className={cn(
                  "p-3 rounded-lg border transition-all",
                  task.completed 
                    ? "bg-green-50 border-green-200" 
                    : "bg-white border-gray-200"
                )}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {task.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
                    )}
                    <div>
                      <div className={cn(
                        "text-sm font-medium",
                        task.completed && "text-green-700"
                      )}>
                        {template.name}
                      </div>
                      <div className="text-xs text-muted-foreground">{template.description}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-amber-600">+{template.reward}⚡</div>
                    {!task.completed && (
                      <div className="text-xs text-muted-foreground">{task.progress}/{template.target}</div>
                    )}
                  </div>
                </div>
                {!task.completed && task.progress > 0 && (
                  <Progress 
                    value={(task.progress / template.target) * 100} 
                    className="h-1 mt-2" 
                  />
                )}
              </div>
            )
          })}
        </div>
        {completedCount === displayTasks.length && (
          <div className="mt-3 p-3 bg-green-100 rounded-lg text-center">
            <PartyPopper className="w-5 h-5 text-green-600 mx-auto mb-1" />
            <div className="text-sm font-medium text-green-700">Все задания выполнены!</div>
            <div className="text-xs text-green-600">Приходи завтра за новыми заданиями 🌟</div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// ===== ФИНАЛЬНОЕ ИСПЫТАНИЕ =====
function FinalChallenge({ onComplete }: { onComplete: (score: number) => void }) {
  const [openEvidence, setOpenEvidence] = useState<string[]>([])
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [showResults, setShowResults] = useState(false)
  const [correctCount, setCorrectCount] = useState(0)
  const [showFlag, setShowFlag] = useState(false)

  const toggleEvidence = (id: string) => {
    setOpenEvidence(prev => 
      prev.includes(id) ? prev.filter(e => e !== id) : [...prev, id]
    )
  }

  const handleAnswer = (questionId: string, answerId: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answerId }))
  }

  const checkAnswers = () => {
    let correct = 0
    for (const q of FINAL_CHALLENGE_QUESTIONS) {
      if (answers[q.id] === q.correct) correct++
    }
    setCorrectCount(correct)
    setShowResults(true)
    if (correct === FINAL_CHALLENGE_QUESTIONS.length) {
      setShowFlag(true)
    }
  }

  const allAnswered = FINAL_CHALLENGE_QUESTIONS.every(q => answers[q.id])

  return (
    <Card className="overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-violet-600 to-purple-600 text-white">
        <CardTitle className="flex items-center gap-2 text-xl">
          <span className="text-2xl">🕵️</span>
          Финальное испытание от разработчика
        </CardTitle>
        <CardDescription className="text-white/90 text-base">
          «Расследование: утечка данных в школе»
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6 space-y-6">
        {/* Легенда */}
        <div className="p-4 bg-violet-50 rounded-xl border border-violet-200">
          <h3 className="font-semibold text-violet-800 mb-2">📋 Легенда</h3>
          <p className="text-sm text-violet-700">
            В школе «Цифра» произошла утечка: в открытый Telegram-канал попали оценки и личные данные учеников. 
            Администрация подозревает, что виноват кто-то из учителей или учеников. Вам, как эксперту по 
            информационной безопасности, передали материалы расследования.
          </p>
          <p className="text-sm font-medium text-violet-800 mt-2">
            Ваша задача — изучить улики, найти виновного и ответить на вопросы. Задание засчитывается, если все ответы верны.
          </p>
        </div>

        {/* Улики */}
        <div>
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <FileSearch className="w-5 h-5 text-violet-600" />
            Улики (нажмите для раскрытия)
          </h3>
          <div className="space-y-2">
            {FINAL_CHALLENGE_EVIDENCE.map((evidence) => (
              <Collapsible key={evidence.id} open={openEvidence.includes(evidence.id)} onOpenChange={() => toggleEvidence(evidence.id)}>
                <CollapsibleTrigger asChild>
                  <button className="w-full text-left p-3 bg-white border rounded-lg hover:bg-violet-50 transition-colors flex items-center justify-between">
                    <span className="font-medium">{evidence.title}</span>
                    <ChevronRight className={cn("w-5 h-5 transition-transform", openEvidence.includes(evidence.id) && "rotate-90")} />
                  </button>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <div className="mt-2 p-4 bg-gray-50 rounded-lg border text-sm font-mono whitespace-pre-wrap">
                    {evidence.content}
                  </div>
                  {showResults && (
                    <div className="mt-2 p-3 bg-violet-100 rounded-lg text-sm text-violet-800">
                      🔍 <strong>Анализ:</strong> {evidence.analysis}
                    </div>
                  )}
                </CollapsibleContent>
              </Collapsible>
            ))}
          </div>
        </div>

        {/* Вопросы */}
        <div>
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-violet-600" />
            Вопросы
          </h3>
          <div className="space-y-4">
            {FINAL_CHALLENGE_QUESTIONS.map((q, idx) => (
              <div key={q.id} className="p-4 bg-white border rounded-xl">
                <p className="font-medium mb-3">{idx + 1}. {q.question}</p>
                <RadioGroup value={answers[q.id] || ''} onValueChange={(v) => handleAnswer(q.id, v)}>
                  {q.options.map((opt) => (
                    <div key={opt.id} className="flex items-center space-x-2 p-2 rounded hover:bg-gray-50">
                      <RadioGroupItem value={opt.id} id={`${q.id}-${opt.id}`} />
                      <Label htmlFor={`${q.id}-${opt.id}`} className="cursor-pointer">
                        {opt.text}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
                {showResults && (
                  <div className={cn(
                    "mt-3 p-3 rounded-lg text-sm",
                    answers[q.id] === q.correct 
                      ? "bg-green-50 text-green-700 border border-green-200"
                      : "bg-red-50 text-red-700 border border-red-200"
                  )}>
                    {answers[q.id] === q.correct ? '✅ Правильно!' : '❌ Неправильно'}
                    <p className="mt-1">{q.explanation}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Результаты */}
        {showResults && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            {showFlag ? (
              <Alert className="bg-green-50 border-green-200">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <AlertTitle className="text-green-700 text-lg">🎉 Поздравляем! Задание выполнено!</AlertTitle>
                <AlertDescription className="text-green-600">
                  <p className="mt-2">Вы правильно ответили на все вопросы!</p>
                  <div className="mt-4 p-4 bg-green-100 rounded-lg font-mono text-center">
                    <p className="text-sm text-green-600 mb-1">Флаг:</p>
                    <p className="text-2xl font-bold text-green-800">flag{'{'}careless_teacher{'}'}</p>
                  </div>
                </AlertDescription>
              </Alert>
            ) : (
              <Alert className="bg-amber-50 border-amber-200">
                <AlertCircle className="w-5 h-5 text-amber-600" />
                <AlertTitle className="text-amber-700">Результат: {correctCount}/{FINAL_CHALLENGE_QUESTIONS.length}</AlertTitle>
                <AlertDescription className="text-amber-600">
                  Для выполнения задания необходимо ответить правильно на все вопросы. Попробуйте ещё раз!
                </AlertDescription>
              </Alert>
            )}
          </motion.div>
        )}

        {/* Кнопки */}
        <div className="flex gap-3">
          {!showResults ? (
            <Button 
              className="flex-1" 
              disabled={!allAnswered}
              onClick={checkAnswers}
            >
              Проверить ответы
            </Button>
          ) : showFlag ? (
            <Button 
              className="flex-1 bg-green-600 hover:bg-green-700"
              onClick={() => onComplete(100)}
            >
              🏆 Получить награду (100 очков)
            </Button>
          ) : (
            <Button 
              variant="outline"
              className="flex-1"
              onClick={() => {
                setShowResults(false)
                setAnswers({})
                setCorrectCount(0)
                setShowFlag(false)
              }}
            >
              Попробовать снова
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

// ===== МИНИ-ИГРЫ =====

// Фишинг-кликер
function PhishingClickerGame({ onComplete }: { onComplete: (score: number) => void }) {
  const [messages, setMessages] = useState<typeof PHISHING_MESSAGES>([])
  const [score, setScore] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  const [correctKeeps, setCorrectKeeps] = useState(0) // Правильно оставленные
  const [timeLeft, setTimeLeft] = useState(30)
  const [gameState, setGameState] = useState<'ready' | 'playing' | 'ended'>('ready')
  const [feedback, setFeedback] = useState<{ show: boolean; correct: boolean; hint: string; action: string }>({ show: false, correct: true, hint: '', action: '' })
  const scoreRef = useRef(0)
  const mistakesRef = useRef(0)
  const hasEndedRef = useRef(false)

  useEffect(() => {
    scoreRef.current = score
    mistakesRef.current = mistakes
  }, [score, mistakes])

  const startGame = useCallback(() => {
    const shuffled = [...PHISHING_MESSAGES].sort(() => Math.random() - 0.5).slice(0, 15)
    setMessages(shuffled)
    setScore(0)
    setMistakes(0)
    setCorrectKeeps(0)
    setTimeLeft(30)
    setGameState('playing')
    hasEndedRef.current = false
    scoreRef.current = 0
    mistakesRef.current = 0
  }, [])

  useEffect(() => {
    if (gameState !== 'playing') return
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1 && !hasEndedRef.current) {
          hasEndedRef.current = true
          const calculated = Math.max(0, scoreRef.current * 10 - mistakesRef.current * 20)
          setGameState('ended')
          onComplete(calculated)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    
    return () => clearInterval(timer)
  }, [gameState, onComplete])

  const handleMessage = (message: typeof PHISHING_MESSAGES[0], action: 'delete' | 'keep') => {
    const isPhishing = message.type === 'phishing'
    const correctAction = isPhishing ? 'delete' : 'keep'
    const isCorrect = action === correctAction

    if (isCorrect) {
      setScore(s => s + 1)
      if (action === 'keep') {
        setCorrectKeeps(k => k + 1)
      }
    } else {
      setMistakes(m => m + 1)
    }

    setFeedback({ 
      show: true, 
      correct: isCorrect, 
      hint: message.hint,
      action: action === 'delete' ? '🗑️ Удалено' : '✅ Оставлено'
    })
    setTimeout(() => setFeedback({ show: false, correct: true, hint: '', action: '' }), 1500)

    setMessages(msgs => msgs.filter(m => m.id !== message.id))
  }

  const totalProcessed = score + mistakes
  const successRate = totalProcessed > 0 ? Math.round((score / totalProcessed) * 100) : 0

  if (gameState === 'ready') {
    return (
      <Card className="overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-red-500 to-orange-500 text-white">
          <CardTitle className="flex items-center gap-2">
            <span className="text-2xl">🎣</span>
            Фишинг-кликер
          </CardTitle>
          <CardDescription className="text-white/80">
            За 30 секунд удали все мошеннические сообщения и оставь настоящие!
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
              <p className="text-sm font-medium text-amber-800 mb-2">Правила:</p>
              <p className="text-sm text-amber-700">
                🗑️ <strong>Удалить</strong> — если это мошенничество<br/>
                ✅ <strong>Оставить</strong> — если сообщение настоящее
              </p>
            </div>
            <Button size="lg" onClick={startGame} className="gap-2">
              <Play className="w-5 h-5" /> Начать игру
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (gameState === 'ended') {
    const finalScore = Math.max(0, score * 10 - mistakes * 20)
    const resultMessage = successRate >= 90 ? '🏆 Отлично!' : successRate >= 70 ? '👍 Хорошо!' : successRate >= 50 ? '😐 Неплохо' : '😢 Попробуй ещё раз'
    
    return (
      <Card className="overflow-hidden">
        <CardHeader className={cn(
          "text-white",
          successRate >= 70 ? "bg-gradient-to-r from-green-500 to-emerald-500" :
          successRate >= 50 ? "bg-gradient-to-r from-amber-500 to-yellow-500" :
          "bg-gradient-to-r from-red-500 to-rose-500"
        )}>
          <CardTitle className="text-center text-2xl">{resultMessage}</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <div className="text-5xl font-bold text-primary">{finalScore}</div>
            <div className="text-muted-foreground">очков</div>
            
            <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto">
              <div className="p-3 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{score}</div>
                <div className="text-xs text-green-600">правильно</div>
              </div>
              <div className="p-3 bg-red-50 rounded-lg">
                <div className="text-2xl font-bold text-red-600">{mistakes}</div>
                <div className="text-xs text-red-600">ошибок</div>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{correctKeeps}</div>
                <div className="text-xs text-blue-600">оставлено</div>
              </div>
            </div>

            <div className="p-4 bg-gray-50 rounded-xl">
              <div className="text-sm text-muted-foreground mb-2">Точность определения</div>
              <Progress value={successRate} className="h-3" />
              <div className="text-lg font-bold mt-1">{successRate}%</div>
            </div>

            {successRate >= 70 ? (
              <Alert className="bg-green-50 border-green-200">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <AlertTitle className="text-green-700">Ты отлично разбираешься в мошенничестве!</AlertTitle>
                <AlertDescription className="text-green-600">
                  Так держать! Ты умеешь отличать настоящие сообщения от поддельных.
                </AlertDescription>
              </Alert>
            ) : successRate >= 50 ? (
              <Alert className="bg-amber-50 border-amber-200">
                <Lightbulb className="w-4 h-4 text-amber-600" />
                <AlertTitle className="text-amber-700">Неплохо, но есть куда расти!</AlertTitle>
                <AlertDescription className="text-amber-600">
                  Обрати внимание на домены сайтов и срочные просьбы о деньгах.
                </AlertDescription>
              </Alert>
            ) : (
              <Alert className="bg-red-50 border-red-200">
                <AlertCircle className="w-4 h-4 text-red-600" />
                <AlertTitle className="text-red-700">Нужно больше практики!</AlertTitle>
                <AlertDescription className="text-red-600">
                  Изучи разделы пособия о фишинге и мошенничестве, потом попробуй снова.
                </AlertDescription>
              </Alert>
            )}

            <Button onClick={startGame} className="gap-2">
              <RefreshCw className="w-4 h-4" /> Играть снова
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  const currentMessage = messages[0]

  return (
    <Card className="overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-red-500 to-orange-500 text-white pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">🎣 Фишинг-кликер</CardTitle>
          <div className="flex items-center gap-3">
            <Badge variant="secondary" className="bg-white/20 text-white">
              <Clock className="w-3 h-3 mr-1" /> {timeLeft}с
            </Badge>
            <Badge variant="secondary" className="bg-white/20 text-white">
              ✅ {score}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        {currentMessage ? (
          <div className="space-y-4">
            <div className="p-4 bg-muted rounded-xl border min-h-[100px]">
              <p className="text-sm leading-relaxed">{currentMessage.text}</p>
            </div>

            <AnimatePresence>
              {feedback.show && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={cn(
                    "p-3 rounded-lg text-sm",
                    feedback.correct ? "bg-green-100 text-green-700 border border-green-200" : "bg-red-100 text-red-700 border border-red-200"
                  )}
                >
                  <div className="font-medium">{feedback.action} — {feedback.correct ? '✅ Правильно!' : '❌ Неправильно'}</div>
                  <p className="mt-1 text-xs">{feedback.hint}</p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                className="h-16 border-red-200 hover:bg-red-50 hover:border-red-300"
                onClick={() => handleMessage(currentMessage, 'delete')}
              >
                🗑️ Удалить
              </Button>
              <Button
                variant="outline"
                className="h-16 border-green-200 hover:bg-green-50 hover:border-green-300"
                onClick={() => handleMessage(currentMessage, 'keep')}
              >
                ✅ Оставить
              </Button>
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="text-4xl mb-4">🎉</div>
            <p className="text-lg font-medium">Все сообщения обработаны!</p>
            <p className="text-muted-foreground">Ожидайте окончания таймера...</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// Генератор паролей
function PasswordChecker({ onComplete }: { onComplete: (score: number) => void }) {
  const [password, setPassword] = useState('')
  const crackResult = useMemo(() => {
    if (password) {
      return calculateCrackTime(password)
    }
    return { time: '', strength: 0, color: 'bg-red-500' }
  }, [password])
  const showAnalysis = password.length > 0

  const generatePassword = () => {
    const words = ['Кот', 'Собака', 'Солнце', 'Луна', 'Звезда', 'Дом', 'Дерево', 'Река', 'Море', 'Гора']
    const symbols = ['!', '@', '#', '$', '%', '&', '*']
    const word1 = words[Math.floor(Math.random() * words.length)]
    const word2 = words[Math.floor(Math.random() * words.length)]
    const num = Math.floor(Math.random() * 900) + 100
    const symbol = symbols[Math.floor(Math.random() * symbols.length)]
    setPassword(`${word1}${word2}${num}${symbol}`)
  }

  const checkComplete = (strength: number) => {
    if (strength >= 70) {
      onComplete(50)
    } else if (strength >= 40) {
      onComplete(25)
    }
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
        <CardTitle className="flex items-center gap-2">
          <span className="text-2xl">🔐</span>
          Генератор паролей
        </CardTitle>
        <CardDescription className="text-white/80">
          Проверь, насколько быстро взломают твой пароль
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6 space-y-4">
        <div className="space-y-2">
          <Input
            type="text"
            placeholder="Введите пароль для проверки..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-12 text-lg"
          />
          
          {showAnalysis && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Стойкость пароля</span>
                  <span className="font-medium">{crackResult.strength}%</span>
                </div>
                <Progress value={crackResult.strength} className="h-3" />
              </div>
              
              <div className={cn(
                "p-4 rounded-xl text-center",
                crackResult.strength >= 70 ? "bg-green-50 border border-green-200" :
                crackResult.strength >= 40 ? "bg-yellow-50 border border-yellow-200" :
                "bg-red-50 border border-red-200"
              )}>
                <div className="text-xs text-muted-foreground mb-1">Время взлома перебором</div>
                <div className={cn(
                  "text-2xl font-bold",
                  crackResult.strength >= 70 ? "text-green-600" :
                  crackResult.strength >= 40 ? "text-yellow-600" :
                  "text-red-600"
                )}>
                  {crackResult.time}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className={cn("p-2 rounded-lg", /[a-zа-я]/.test(password) ? "bg-green-100 text-green-700" : "bg-gray-100")}>
                  {/[a-zа-я]/.test(password) ? '✓' : '○'} Строчные буквы
                </div>
                <div className={cn("p-2 rounded-lg", /[A-ZА-Я]/.test(password) ? "bg-green-100 text-green-700" : "bg-gray-100")}>
                  {/[A-ZА-Я]/.test(password) ? '✓' : '○'} Заглавные буквы
                </div>
                <div className={cn("p-2 rounded-lg", /[0-9]/.test(password) ? "bg-green-100 text-green-700" : "bg-gray-100")}>
                  {/[0-9]/.test(password) ? '✓' : '○'} Цифры
                </div>
                <div className={cn("p-2 rounded-lg", /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password) ? "bg-green-100 text-green-700" : "bg-gray-100")}>
                  {/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password) ? '✓' : '○'} Спецсимволы
                </div>
              </div>
            </motion.div>
          )}
        </div>

        <div className="flex gap-2">
          <Button variant="outline" className="flex-1" onClick={generatePassword}>
            🎲 Сгенерировать
          </Button>
          {crackResult.strength >= 70 && (
            <Button onClick={() => checkComplete(crackResult.strength)}>
              Получить награду
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

// Стеклянный аккаунт
function GlassAccountGame({ onComplete }: { onComplete: (score: number) => void }) {
  const [selectedField, setSelectedField] = useState<typeof PROFILE_FIELDS[0] | null>(null)
  const [viewedFields, setViewedFields] = useState<string[]>([])

  const riskLevels = {
    low: { color: 'bg-green-100 border-green-300 text-green-700', label: 'Низкий риск', icon: '✅' },
    medium: { color: 'bg-yellow-100 border-yellow-300 text-yellow-700', label: 'Средний риск', icon: '⚠️' },
    high: { color: 'bg-orange-100 border-orange-300 text-orange-700', label: 'Высокий риск', icon: '🔶' },
    critical: { color: 'bg-red-100 border-red-300 text-red-700', label: 'Критический риск!', icon: '🚨' }
  }

  const overallRisk = PROFILE_FIELDS.filter(f => f.visibility === 'public' && (f.risk === 'high' || f.risk === 'critical')).length > 0

  const handleFieldClick = (field: typeof PROFILE_FIELDS[0]) => {
    setSelectedField(field)
    if (!viewedFields.includes(field.id)) {
      setViewedFields([...viewedFields, field.id])
    }
  }

  const allViewed = viewedFields.length >= PROFILE_FIELDS.length

  return (
    <Card className="overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
        <CardTitle className="flex items-center gap-2">
          <span className="text-2xl">🔍</span>
          Стеклянный аккаунт
        </CardTitle>
        <CardDescription className="text-white/80">
          Узнай, что видят мошенники в твоём профиле
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6 space-y-4">
        {/* Инструкция */}
        <div className="p-3 bg-purple-50 rounded-lg border border-purple-200 text-sm text-purple-700">
          👆 Нажми на каждое поле, чтобы увидеть анализ риска
          <Badge variant="secondary" className="ml-2">{viewedFields.length}/{PROFILE_FIELDS.length}</Badge>
        </div>

        {/* Выбранное поле - показываем ВЫШЕ списка для удобства */}
        {selectedField && (
          <motion.div
            key={selectedField.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={cn(
              "p-4 rounded-xl border",
              riskLevels[selectedField.risk as keyof typeof riskLevels].color
            )}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-xl">{riskLevels[selectedField.risk as keyof typeof riskLevels].icon}</span>
                <span className="font-semibold">
                  {selectedField.label}
                </span>
              </div>
              <Badge variant="outline" className="text-xs">
                {selectedField.visibility === 'public' ? '👁️ Все видят' : '👥 Только друзья'}
              </Badge>
            </div>
            <div className="text-lg font-medium mb-2">{selectedField.value}</div>
            <div className="font-medium mb-1">{riskLevels[selectedField.risk as keyof typeof riskLevels].label}</div>
            <p className="text-sm">{selectedField.tip}</p>
          </motion.div>
        )}

        {/* Список полей */}
        <div className="p-4 bg-gradient-to-r from-gray-100 to-gray-50 rounded-xl border">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-white text-lg">
              👤
            </div>
            <div>
              <div className="font-semibold">Пример профиля</div>
              <div className="text-xs text-muted-foreground">Нажми на поле для анализа</div>
            </div>
          </div>

          <div className="space-y-2">
            {PROFILE_FIELDS.map((field) => (
              <button
                key={field.id}
                onClick={() => handleFieldClick(field)}
                className={cn(
                  "w-full text-left p-3 rounded-lg border transition-all flex items-center justify-between",
                  selectedField?.id === field.id ? "ring-2 ring-purple-400 bg-purple-50" : "",
                  viewedFields.includes(field.id) && selectedField?.id !== field.id ? "bg-green-50 border-green-200" : "",
                  field.visibility === 'public' && !viewedFields.includes(field.id) ? "bg-white" : "bg-gray-50"
                )}
              >
                <div>
                  <div className="text-xs text-muted-foreground">{field.label}</div>
                  <div className="text-sm font-medium truncate">{field.value}</div>
                </div>
                <div className="flex items-center gap-2">
                  {viewedFields.includes(field.id) ? (
                    <Check className="w-4 h-4 text-green-500" />
                  ) : (
                    <>
                      {field.visibility === 'public' && <Eye className="w-4 h-4 text-red-400" />}
                      {field.visibility === 'friends' && <Users className="w-4 h-4 text-yellow-400" />}
                    </>
                  )}
                  <span className="text-lg">{riskLevels[field.risk as keyof typeof riskLevels].icon}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {overallRisk && (
          <Alert className="bg-red-50 border-red-200">
            <AlertOctagon className="w-4 h-4 text-red-600" />
            <AlertTitle className="text-red-700">Внимание!</AlertTitle>
            <AlertDescription className="text-red-600">
              В профиле есть критические данные в открытом доступе. Мошенники могут использовать их!
            </AlertDescription>
          </Alert>
        )}

        {allViewed && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Alert className="bg-green-50 border-green-200">
              <CheckCircle2 className="w-4 h-4 text-green-600" />
              <AlertTitle className="text-green-700">Отлично!</AlertTitle>
              <AlertDescription className="text-green-600">
                Ты изучил все поля профиля. Теперь ты знаешь, какие данные опасно публиковать!
              </AlertDescription>
            </Alert>
          </motion.div>
        )}

        <Button className="w-full" onClick={() => onComplete(30)} disabled={!allViewed}>
          {allViewed ? 'Я понял(а) — получить награду +30 ⚡' : 'Изучи все поля профиля'}
        </Button>
      </CardContent>
    </Card>
  )
}

// Визуальная новелла
function VisualNovelGame({ onComplete, completedEndings }: { onComplete: (score: number, ending: string) => void; completedEndings: string[] }) {
  // Выбираем случайную стартовую сцену из доступных
  const startScenes = ['scene1', 'scene2', 'scene3', 'scene4', 'scene5']
  const [currentSceneId, setCurrentSceneId] = useState(() => 
    startScenes[Math.floor(Math.random() * startScenes.length)]
  )
  const [history, setHistory] = useState<string[]>([])
  const [rewardClaimed, setRewardClaimed] = useState(false)

  const currentScene = VISUAL_NOVEL_SCENES.find(s => s.id === currentSceneId)

  const handleChoice = (choice: { id: string; text: string; nextScene: string; consequence: string }) => {
    setHistory([...history, currentSceneId])
    setCurrentSceneId(choice.nextScene)
    setRewardClaimed(false)
  }

  const restart = () => {
    // Выбираем случайную новую сцену
    setCurrentSceneId(startScenes[Math.floor(Math.random() * startScenes.length)])
    setHistory([])
    setRewardClaimed(false)
  }

  if (!currentScene) return null

  const getEndingType = (): 'good' | 'bad' | 'neutral' => {
    if ('endingType' in currentScene && currentScene.endingType) {
      return currentScene.endingType
    }
    return 'neutral'
  }

  const getLesson = (): string | null => {
    if ('lesson' in currentScene && currentScene.lesson) {
      return currentScene.lesson
    }
    return null
  }

  const isEnding = 'isEnding' in currentScene && currentScene.isEnding
  const endingId = isEnding ? `${currentSceneId}-${getEndingType()}` : ''
  const alreadyCompleted = completedEndings.includes(endingId) || rewardClaimed

  return (
    <Card className="overflow-hidden">
      <CardHeader className={cn(
        "text-white",
        isEnding 
          ? getEndingType() === 'good' 
            ? "bg-gradient-to-r from-green-500 to-emerald-500"
            : getEndingType() === 'bad'
              ? "bg-gradient-to-r from-red-500 to-rose-500"
              : "bg-gradient-to-r from-yellow-500 to-amber-500"
          : "bg-gradient-to-r from-green-500 to-emerald-500"
      )}>
        <CardTitle className="flex items-center gap-2">
          <span className="text-2xl">{'image' in currentScene ? currentScene.image : '🎮'}</span>
          {currentScene.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6 space-y-4">
        <p className="text-muted-foreground leading-relaxed">{currentScene.situation}</p>

        {isEnding && getLesson() && (
          <div className={cn(
            "p-4 rounded-xl",
            getEndingType() === 'good' ? "bg-green-50 border border-green-200" :
            getEndingType() === 'bad' ? "bg-red-50 border border-red-200" :
            "bg-yellow-50 border border-yellow-200"
          )}>
            <div className="font-semibold mb-1">📚 Урок:</div>
            <p className="text-sm">{getLesson()}</p>
          </div>
        )}

        {!isEnding && 'choices' in currentScene && currentScene.choices ? (
          <div className="space-y-3">
            {currentScene.choices.map((choice) => (
              <Button
                key={choice.id}
                variant="outline"
                className={cn(
                  "w-full h-auto py-4 justify-start text-left whitespace-normal",
                  choice.consequence === 'safe' && "border-green-200 hover:bg-green-50",
                  choice.consequence === 'danger' && "border-red-200 hover:bg-red-50",
                  choice.consequence === 'risky' && "border-yellow-200 hover:bg-yellow-50"
                )}
                onClick={() => handleChoice(choice)}
              >
                {choice.consequence === 'safe' && '✅ '}
                {choice.consequence === 'danger' && '⚠️ '}
                {choice.consequence === 'risky' && '🤔 '}
                {choice.text}
              </Button>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {alreadyCompleted ? (
              <Alert className="bg-blue-50 border-blue-200">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
                <AlertTitle className="text-blue-700">Этот финал уже пройден</AlertTitle>
                <AlertDescription className="text-blue-600">
                  Попробуйте другие варианты для получения награды!
                </AlertDescription>
              </Alert>
            ) : (
              <Button className="w-full" onClick={() => {
                const endingType = getEndingType()
                setRewardClaimed(true)
                onComplete(endingType === 'good' ? 50 : endingType === 'neutral' ? 25 : 10, endingId)
              }}>
                Получить награду ({getEndingType() === 'good' ? 50 : getEndingType() === 'neutral' ? 25 : 10} ⚡)
              </Button>
            )}
            <Button variant="outline" className="w-full" onClick={restart}>
              <RefreshCw className="w-4 h-4 mr-2" /> Новая ситуация
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// Чек-лист цифровой гигиены
function HygieneChecklistGame({ checkedItems, onCheck, onComplete }: {
  checkedItems: string[]
  onCheck: (id: string) => void
  onComplete: (score: number) => void
}) {
  const totalItems = HYGIENE_CHECKLIST.reduce((acc, cat) => acc + cat.items.length, 0)
  const checkedCount = checkedItems.length
  const progress = Math.round((checkedCount / totalItems) * 100)

  return (
    <Card className="overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white">
        <CardTitle className="flex items-center gap-2">
          <span className="text-2xl">✅</span>
          Чек-лист цифровой гигиены
        </CardTitle>
        <CardDescription className="text-white/80">
          Проверь свою защиту: {checkedCount}/{totalItems} пунктов
        </CardDescription>
        <Progress value={progress} className="h-2 bg-white/20" />
      </CardHeader>
      <CardContent className="pt-6 space-y-6 max-h-96 overflow-y-auto">
        {HYGIENE_CHECKLIST.map((category) => (
          <div key={category.category}>
            <h4 className="font-semibold flex items-center gap-2 mb-3">
              <span className="text-lg">{category.icon}</span>
              {category.category}
            </h4>
            <div className="space-y-2">
              {category.items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onCheck(item.id)}
                  className={cn(
                    "w-full text-left p-3 rounded-lg border transition-all flex items-center gap-3",
                    checkedItems.includes(item.id)
                      ? "bg-green-50 border-green-200"
                      : "bg-white hover:bg-gray-50"
                  )}
                >
                  <div className={cn(
                    "w-6 h-6 rounded-md border-2 flex items-center justify-center shrink-0",
                    checkedItems.includes(item.id)
                      ? "bg-green-500 border-green-500 text-white"
                      : "border-gray-300"
                  )}>
                    {checkedItems.includes(item.id) && <Check className="w-4 h-4" />}
                  </div>
                  <div>
                    <div className="text-sm">{item.text}</div>
                    {checkedItems.includes(item.id) && item.tip && (
                      <div className="text-xs text-green-600 mt-0.5">💡 {item.tip}</div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}

        <Button className="w-full" onClick={() => onComplete(Math.round(progress / 5))}>
          Завершить проверку
        </Button>
      </CardContent>
    </Card>
  )
}

// Тренажёр "Проверь ссылку"
function URLCheckerGame({ onComplete }: { onComplete: (score: number) => void }) {
  const [currentUrlIndex, setCurrentUrlIndex] = useState(0)
  const [userAnswer, setUserAnswer] = useState<'safe' | 'unsafe' | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [answers, setAnswers] = useState<{url: string; correct: boolean; userAnswer: string}[]>([])
  const [gameState, setGameState] = useState<'ready' | 'playing' | 'ended'>('ready')

  const shuffledUrls = useMemo(() => 
    [...URL_CHECKER_DATA.testUrls].sort(() => Math.random() - 0.5).slice(0, 10),
  [])

  const startGame = () => {
    setCurrentUrlIndex(0)
    setScore(0)
    setAnswers([])
    setUserAnswer(null)
    setShowResult(false)
    setGameState('playing')
  }

  const handleAnswer = (answer: 'safe' | 'unsafe') => {
    const currentUrl = shuffledUrls[currentUrlIndex]
    const isCorrect = (answer === 'safe' && currentUrl.safe) || (answer === 'unsafe' && !currentUrl.safe)
    
    setUserAnswer(answer)
    setShowResult(true)
    
    if (isCorrect) {
      setScore(s => s + 10)
    }
    
    setAnswers(prev => [...prev, {
      url: currentUrl.url,
      correct: isCorrect,
      userAnswer: answer
    }])
  }

  const nextUrl = () => {
    if (currentUrlIndex >= shuffledUrls.length - 1) {
      setGameState('ended')
      onComplete(score)
    } else {
      setCurrentUrlIndex(i => i + 1)
      setUserAnswer(null)
      setShowResult(false)
    }
  }

  const currentUrl = shuffledUrls[currentUrlIndex]

  if (gameState === 'ready') {
    return (
      <Card className="overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-indigo-500 to-violet-500 text-white">
          <CardTitle className="flex items-center gap-2">
            <span className="text-2xl">🔗</span>
            Проверь ссылку
          </CardTitle>
          <CardDescription className="text-white/80">
            Научись определять фишинговые ссылки
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-200">
              <p className="text-sm font-medium text-indigo-800 mb-2">Правила:</p>
              <p className="text-sm text-indigo-700">
                🔗 Внимательно изучи URL<br/>
                ✅ Безопасно — если это официальный сайт<br/>
                ⚠️ Опасно — если это фишинг или подделка
              </p>
            </div>
            <p className="text-sm text-muted-foreground">
              Вам будет предложено 10 ссылок для анализа
            </p>
            <Button size="lg" onClick={startGame} className="gap-2">
              <Play className="w-5 h-5" /> Начать
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (gameState === 'ended') {
    const correctCount = answers.filter(a => a.correct).length
    const accuracy = Math.round((correctCount / answers.length) * 100)
    
    return (
      <Card className="overflow-hidden">
        <CardHeader className={cn(
          "text-white",
          accuracy >= 80 ? "bg-gradient-to-r from-green-500 to-emerald-500" :
          accuracy >= 60 ? "bg-gradient-to-r from-amber-500 to-yellow-500" :
          "bg-gradient-to-r from-red-500 to-rose-500"
        )}>
          <CardTitle className="text-center text-2xl">
            {accuracy >= 80 ? '🏆 Отлично!' : accuracy >= 60 ? '👍 Хорошо!' : '📚 Нужна практика'}
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <div className="text-5xl font-bold text-primary">{score}</div>
            <div className="text-muted-foreground">очков</div>
            
            <div className="grid grid-cols-2 gap-4 max-w-xs mx-auto">
              <div className="p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{correctCount}</div>
                <div className="text-xs text-green-600">правильно</div>
              </div>
              <div className="p-4 bg-red-50 rounded-lg">
                <div className="text-2xl font-bold text-red-600">{answers.length - correctCount}</div>
                <div className="text-xs text-red-600">ошибок</div>
              </div>
            </div>
            
            <div className="p-4 bg-gray-50 rounded-xl">
              <div className="text-sm text-muted-foreground mb-2">Точность</div>
              <Progress value={accuracy} className="h-3" />
              <div className="text-lg font-bold mt-1">{accuracy}%</div>
            </div>

            <Alert className="text-left">
              <Lightbulb className="w-4 h-4" />
              <AlertTitle>💡 Советы:</AlertTitle>
              <AlertDescription className="text-sm">
                • Проверяйте домен — он должен совпадать с официальным<br/>
                • Смотрите на HTTPS (замок в браузере)<br/>
                • Остерегайтесь сокращённых ссылок<br/>
                • Лишние слова и цифры — признак подделки
              </AlertDescription>
            </Alert>
            
            <Button onClick={startGame} className="gap-2">
              <RefreshCw className="w-4 h-4" /> Играть снова
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-indigo-500 to-violet-500 text-white pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <span className="text-xl">🔗</span>
            Проверь ссылку
          </CardTitle>
          <div className="flex items-center gap-3">
            <Badge variant="secondary" className="bg-white/20 text-white">
              {currentUrlIndex + 1}/{shuffledUrls.length}
            </Badge>
            <Badge variant="secondary" className="bg-white/20 text-white">
              ⚡ {score}
            </Badge>
          </div>
        </div>
        <Progress value={((currentUrlIndex + 1) / shuffledUrls.length) * 100} className="h-1 bg-white/20 mt-2" />
      </CardHeader>
      <CardContent className="pt-6 space-y-4">
        <div className="p-4 bg-muted rounded-xl border">
          <p className="text-xs text-muted-foreground mb-2">Анализируемая ссылка:</p>
          <p className="text-sm font-mono break-all bg-white p-3 rounded-lg border">{currentUrl?.url}</p>
        </div>

        {!showResult ? (
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              className="h-20 border-green-200 hover:bg-green-50 hover:border-green-300 flex-col"
              onClick={() => handleAnswer('safe')}
            >
              <CheckCircle2 className="w-6 h-6 text-green-500 mb-1" />
              <span className="text-sm">Безопасно</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 border-red-200 hover:bg-red-50 hover:border-red-300 flex-col"
              onClick={() => handleAnswer('unsafe')}
            >
              <AlertTriangle className="w-6 h-6 text-red-500 mb-1" />
              <span className="text-sm">Опасно</span>
            </Button>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <Alert className={cn(
              currentUrl?.safe === (userAnswer === 'safe')
                ? "bg-green-50 border-green-200"
                : "bg-red-50 border-red-200"
            )}>
              {currentUrl?.safe === (userAnswer === 'safe') ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <AlertTitle className="text-green-700">✅ Правильно!</AlertTitle>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 text-red-600" />
                  <AlertTitle className="text-red-700">❌ Неправильно</AlertTitle>
                </>
              )}
              <AlertDescription className={cn(
                currentUrl?.safe === (userAnswer === 'safe') ? "text-green-600" : "text-red-600"
              )}>
                {currentUrl?.tip}
              </AlertDescription>
            </Alert>
            
            <Button className="w-full" onClick={nextUrl}>
              {currentUrlIndex < shuffledUrls.length - 1 ? 'Следующая ссылка' : 'Показать результаты'}
            </Button>
          </motion.div>
        )}
      </CardContent>
    </Card>
  )
}

// Кибер-детектив - интерактивная версия
function DetectiveGame({ onComplete }: { onComplete: (score: number) => void }) {
  const [currentCase, setCurrentCase] = useState(0)
  const [viewedEvidence, setViewedEvidence] = useState<string[]>([])
  const [selectedOptions, setSelectedOptions] = useState<string[]>([])
  const [showHint, setShowHint] = useState(false)
  const [showResult, setShowResult] = useState(false)
  const [correctAnswers, setCorrectAnswers] = useState(0)
  const [seed, setSeed] = useState(0) // Для пересоздания перемешанных опций

  const caseData = DETECTIVE_CASES[currentCase]

  // Варианты ответов для выбора
  const conclusionOptions = useMemo(() => [
    { id: 'phishing-site', text: 'Пострадавший ввёл данные на фишинговом сайте' },
    { id: 'weak-password', text: 'Слабый пароль, который легко угадать' },
    { id: 'reused-password', text: 'Одинаковый пароль на всех сайтах' },
    { id: 'malicious-app', text: 'Установлено вредоносное приложение' },
    { id: 'excessive-permissions', text: 'Приложение запросило лишные права' },
    { id: 'fake-overlay', text: 'Фейковое окно для ввода данных карты' },
    { id: 'social-engineering', text: 'Манипуляция со стороны мошенников' },
    { id: 'data-leak', text: 'Утечка данных через публичный профиль' }
  ], [])

  // Перемешанные опции - пересоздаются при смене дела или сбросе
  const optionsShuffled = useMemo(() => {
    if (!caseData) return []
    const relevantOptions = conclusionOptions.filter(opt => 
      caseData.correctAnswer.includes(opt.id)
    )
    const wrongOptions = conclusionOptions.filter(opt => 
      !caseData.correctAnswer.includes(opt.id)
    ).slice(0, 3)
    return [...relevantOptions, ...wrongOptions].sort(() => Math.random() - 0.5)
  }, [caseData, conclusionOptions, seed])

  if (!caseData) return null

  const handleEvidenceView = (idx: number) => {
    const evidenceId = `${idx}`
    if (!viewedEvidence.includes(evidenceId)) {
      setViewedEvidence(prev => [...prev, evidenceId])
    }
  }

  const allEvidenceViewed = viewedEvidence.length >= caseData.evidence.length

  const handleConclusionSelect = (optionId: string) => {
    setSelectedOptions(prev => {
      if (prev.includes(optionId)) {
        return prev.filter(id => id !== optionId)
      }
      return [...prev, optionId]
    })
  }

  const checkConclusion = () => {
    const correct = caseData.correctAnswer.filter(ans => selectedOptions.includes(ans))
    setCorrectAnswers(correct.length)
    setShowResult(true)
  }

  const isCorrect = correctAnswers >= caseData.correctAnswer.length && 
    selectedOptions.length === caseData.correctAnswer.length
  
  // Проверяем, можно ли нажать кнопку проверки
  const canCheck = selectedOptions.length === caseData.correctAnswer.length && allEvidenceViewed

  return (
    <Card className="overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-amber-500 to-yellow-500 text-white">
        <CardTitle className="flex items-center gap-2">
          <span className="text-2xl">🕵️</span>
          Дело №{currentCase + 1}: {caseData.title}
        </CardTitle>
        <CardDescription className="text-white/80">
          Сложность: {caseData.difficulty === 'easy' ? '⭐' : caseData.difficulty === 'medium' ? '⭐⭐' : '⭐⭐⭐'}
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6 space-y-4">
        {/* Описание дела */}
        <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
          <h4 className="font-semibold text-amber-800 mb-2">📋 Обстоятельства дела</h4>
          <p className="text-sm text-amber-800">{caseData.description}</p>
          <p className="text-xs text-amber-600 mt-2 italic">{caseData.backstory}</p>
        </div>

        {/* Шаг 1: Изучение улик */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold flex items-center gap-2">
              <Search className="w-4 h-4" />
              Шаг 1: Изучи улики
            </h4>
            <Badge variant={allEvidenceViewed ? "default" : "secondary"}>
              {viewedEvidence.length}/{caseData.evidence.length}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">Нажми на каждую улику, чтобы увидеть анализ</p>
          
          {caseData.evidence.map((evidence, idx) => (
            <Collapsible 
              key={idx}
              open={viewedEvidence.includes(`${idx}`)}
              onOpenChange={() => handleEvidenceView(idx)}
            >
              <CollapsibleTrigger asChild>
                <button className={cn(
                  "w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between",
                  viewedEvidence.includes(`${idx}`)
                    ? "bg-green-50 border-green-300"
                    : "bg-white hover:bg-amber-50 border-amber-200"
                )}>
                  <div>
                    <div className="font-medium flex items-center gap-2">
                      {viewedEvidence.includes(`${idx}`) ? '✅' : '🔍'}
                      {evidence.title}
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">{evidence.content}</div>
                  </div>
                  <ChevronRight className={cn(
                    "w-5 h-5 transition-transform",
                    viewedEvidence.includes(`${idx}`) && "rotate-90"
                  )} />
                </button>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-4 bg-amber-100 rounded-b-xl border-x border-b border-amber-300"
                >
                  <div className="text-sm font-medium text-amber-800 mb-1">🧐 Анализ эксперта:</div>
                  <p className="text-sm text-amber-700">{evidence.analysis}</p>
                </motion.div>
              </CollapsibleContent>
            </Collapsible>
          ))}
        </div>

        {/* Шаг 2: Сделай вывод */}
        {!showResult && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold flex items-center gap-2">
                <Lightbulb className="w-4 h-4" />
                Шаг 2: Сделай вывод
              </h4>
              <Badge variant={selectedOptions.length === caseData.correctAnswer.length ? "default" : "secondary"}>
                Выбрано: {selectedOptions.length}/{caseData.correctAnswer.length}
              </Badge>
            </div>

            {!allEvidenceViewed ? (
              <Alert className="bg-blue-50 border-blue-200">
                <Info className="w-4 h-4 text-blue-600" />
                <AlertDescription className="text-blue-700">
                  🔍 Сначала изучи все улики выше! Нажми на каждую улику, чтобы раскрыть анализ.
                </AlertDescription>
              </Alert>
            ) : (
              <>
                <div className="p-3 bg-green-50 rounded-lg border border-green-200 text-sm text-green-700">
                  ✅ Все улики изучены! Теперь выбери <strong>{caseData.correctAnswer.length} причины</strong>, которые привели к проблеме.
                </div>
                
                <div className="grid gap-2">
                  {optionsShuffled.map((option) => {
                    const isSelected = selectedOptions.includes(option.id)
                    return (
                      <button
                        key={option.id}
                        onClick={() => handleConclusionSelect(option.id)}
                        className={cn(
                          "p-3 rounded-lg border text-left transition-all",
                          isSelected 
                            ? "bg-amber-100 border-amber-400 ring-2 ring-amber-300"
                            : "bg-white hover:bg-gray-50 border-gray-200"
                        )}
                      >
                        <div className="flex items-center gap-2">
                          <div className={cn(
                            "w-5 h-5 rounded border-2 flex items-center justify-center shrink-0",
                            isSelected ? "bg-amber-500 border-amber-500 text-white" : "border-gray-300"
                          )}>
                            {isSelected && <Check className="w-3 h-3" />}
                          </div>
                          <span className="text-sm">{option.text}</span>
                        </div>
                      </button>
                    )
                  })}
                </div>

                <Button 
                  className="w-full" 
                  disabled={!canCheck}
                  onClick={checkConclusion}
                >
                  {canCheck ? "🔍 Проверить мой выбор" : `Выбери ещё ${caseData.correctAnswer.length - selectedOptions.length} причин`}
                </Button>

                <Button variant="ghost" className="w-full text-sm" onClick={() => setShowHint(!showHint)}>
                  {showHint ? 'Скрыть подсказку' : '💡 Нужна подсказка?'}
                </Button>

                {showHint && (
                  <Alert className="bg-yellow-50 border-yellow-200">
                    <Lightbulb className="w-4 h-4 text-yellow-600" />
                    <AlertDescription className="text-yellow-700">
                      Внимательно прочитай анализ каждой улики. Что объединяет все улики? Какие действия пострадавшего привели к проблеме?
                    </AlertDescription>
                  </Alert>
                )}
              </>
            )}
          </div>
        )}

        {/* Результат */}
        {showResult && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <Alert className={isCorrect ? "bg-green-50 border-green-200" : "bg-amber-50 border-amber-200"}>
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <AlertTitle className="text-green-700">🎉 Отличная работа, детектив!</AlertTitle>
                  <AlertDescription className="text-green-600">
                    Ты правильно определил все причины происшествия!
                  </AlertDescription>
                </>
              ) : (
                <>
                  <AlertCircle className="w-5 h-5 text-amber-600" />
                  <AlertTitle className="text-amber-700">Правильные ответы: {correctAnswers}/{caseData.correctAnswer.length}</AlertTitle>
                  <AlertDescription className="text-amber-600">
                    Не все причины были найдены, но хорошая попытка!
                  </AlertDescription>
                </>
              )}
            </Alert>

            <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
              <h4 className="font-semibold text-blue-800 mb-2">📖 Полное решение:</h4>
              <p className="text-sm text-blue-700">{caseData.solution}</p>
            </div>

            <Button 
              className="w-full" 
              onClick={() => {
                const score = isCorrect ? 50 : Math.max(10, correctAnswers * 15)
                onComplete(score)
              }}
            >
              {isCorrect ? '🏆 Дело закрыто! +50 ⚡' : `Получить награду +${Math.max(10, correctAnswers * 15)} ⚡`}
            </Button>
          </motion.div>
        )}
      </CardContent>
    </Card>
  )
}

// ===== ОСНОВНЫЕ КОМПОНЕНТЫ =====

// Карточка секции
function SectionCard({ section, progress, onClick }: {
  section: typeof SECTIONS[0]
  progress: UserProgress
  onClick: () => void
}) {
  const threats = THREATS_DATA[section.id] || []
  const readCount = threats.filter(t => progress.readThreats.includes(t.id)).length
  const progressPercent = threats.length > 0 ? (readCount / threats.length) * 100 : 0

  return (
    <motion.div whileHover={{ scale: 1.02, y: -4 }} whileTap={{ scale: 0.98 }} onClick={onClick} className="cursor-pointer">
      <Card className={cn("relative overflow-hidden h-full transition-all hover:shadow-xl", section.bgLight, section.borderColor, "border-2")}>
        <CardHeader className="relative pb-1 p-3 md:p-4 md:pb-2">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-1.5 md:gap-2">
              <span className="text-xl md:text-2xl">{section.emoji}</span>
              <div className={cn("w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl flex items-center justify-center bg-gradient-to-br text-white shadow", section.color)}>
                <section.icon className="w-4 h-4 md:w-5 md:h-5" />
              </div>
            </div>
            {progressPercent === 100 && <Badge className="bg-green-500 text-white text-[10px] md:text-xs px-1.5 md:px-2">✓</Badge>}
          </div>
          <CardTitle className="text-sm md:text-base mt-1.5 md:mt-2 leading-tight">{section.title}</CardTitle>
        </CardHeader>
        <CardContent className="pb-2 p-3 md:p-4 pt-0">
          <Progress value={progressPercent} className="h-1 md:h-1.5" />
          <div className="text-[10px] md:text-xs text-muted-foreground mt-1">{readCount}/{threats.length}</div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

// Карточка мини-игры
function MiniGameCard({ game, completedScore, onClick }: {
  game: typeof MINI_GAMES[0] | typeof MINI_GAMES[0] & { id: 'final-challenge' }
  completedScore?: number
  onClick: () => void
}) {
  return (
    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={onClick} className="cursor-pointer">
      <Card className="overflow-hidden hover:shadow-lg transition-all">
        <div className={cn("h-1.5 md:h-2 bg-gradient-to-r", 'color' in game ? game.color : 'from-violet-400 to-purple-400')} />
        <CardContent className="p-3 md:p-4">
          <div className="flex items-center gap-2 md:gap-3">
            <span className="text-2xl md:text-3xl">{'emoji' in game ? game.emoji : '🕵️'}</span>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-sm md:text-base leading-tight">{game.title}</div>
              <div className="text-[10px] md:text-xs text-muted-foreground line-clamp-1">{game.description}</div>
            </div>
            {completedScore !== undefined && completedScore > 0 && (
              <Badge className="bg-amber-500 text-white text-[10px] md:text-xs px-1.5">{completedScore}⚡</Badge>
            )}
            <ChevronRight className="w-4 h-4 md:w-5 md:h-5 text-muted-foreground shrink-0" />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

// Карточка контактов Челябинска
function ChelyabinskContactsCard() {
  return (
    <Card className="border-primary/20">
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2">
          <span className="text-lg">📞</span>
          Контакты для Челябинска
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {/* Горячая линия - выделена отдельно */}
        <div className="p-3 bg-gradient-to-r from-red-50 to-orange-50 rounded-lg border-2 border-red-200">
          <div className="flex items-center gap-2 mb-2">
            <Phone className="w-5 h-5 text-red-500" />
            <span className="font-semibold text-red-700 text-sm">🚨 Горячая линия против мошенничества</span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <a 
                href="tel:*1593" 
                className="text-xl font-bold text-red-600 bg-red-100 px-3 py-1 rounded-lg font-mono hover:bg-red-200 transition-colors cursor-pointer inline-block"
              >
                *1593
              </a>
              <p className="text-xs text-red-600 mt-1">Бесплатно • Ежедневно 9:00-18:00</p>
            </div>
            <div className="text-right text-xs text-red-600">
              <p>Звони с мобильного</p>
              <p>если обманули</p>
            </div>
          </div>
        </div>

        {/* Телефон доверия */}
        <div className="flex items-center gap-3 p-2 bg-red-50 rounded-lg border border-red-200">
          <Heart className="w-4 h-4 text-red-500 shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="text-xs font-medium text-red-700">Телефон доверия</div>
            <div className="text-[10px] text-red-500">Круглосуточно</div>
          </div>
          <div className="text-right shrink-0">
            <a 
              href="tel:88002000122" 
              className="text-xs bg-red-100 px-2 py-0.5 rounded font-mono text-red-700 hover:bg-red-200 transition-colors"
            >
              8-800-2000-122
            </a>
            <div className="text-[10px] text-red-500 mt-0.5">
              или <a href="tel:124" className="hover:underline">124</a>
            </div>
          </div>
        </div>

        {/* Полиция */}
        <div className="flex items-center gap-3 p-2 bg-muted/50 rounded-lg">
          <Shield className="w-4 h-4 text-blue-500 shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="text-xs font-medium">Полиция</div>
            <div className="text-[10px] text-muted-foreground">Экстренно</div>
          </div>
          <div className="text-xs bg-primary/10 px-2 py-0.5 rounded font-mono shrink-0">
            <a href="tel:102" className="hover:underline">102</a>, <a href="tel:112" className="hover:underline">112</a>
          </div>
        </div>

        {/* ЦБ РФ */}
        <div className="flex items-center gap-3 p-2 bg-muted/50 rounded-lg">
          <Wallet className="w-4 h-4 text-green-500 shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="text-xs font-medium">ЦБ РФ (фишинг)</div>
            <div className="text-[10px] text-muted-foreground">Финансовое мошенничество</div>
          </div>
          <a 
            href="tel:88003003000" 
            className="text-xs bg-primary/10 px-2 py-0.5 rounded font-mono shrink-0 hover:bg-primary/20 transition-colors"
          >
            8-800-300-30-00
          </a>
        </div>

        {/* Прокуратура */}
        <div className="flex items-center gap-3 p-2 bg-muted/50 rounded-lg">
          <Scale className="w-4 h-4 text-amber-500 shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="text-xs font-medium">Прокуратура ЧО</div>
            <div className="text-[10px] text-muted-foreground">Защита прав</div>
          </div>
          <a 
            href="tel:+73512391133" 
            className="text-xs bg-primary/10 px-2 py-0.5 rounded font-mono shrink-0 hover:bg-primary/20 transition-colors"
          >
            (351) 239-11-33
          </a>
        </div>

        {/* Управление информационной безопасности */}
        <div className="mt-2 p-3 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-medium text-blue-700">Управление информационной безопасности</span>
          </div>
          <p className="text-xs text-blue-600">📍 ул. Советская, 65, Центральный район</p>
          <a 
            href="tel:+73512640711" 
            className="text-xs bg-blue-100 px-2 py-0.5 rounded font-mono text-blue-700 hover:bg-blue-200 transition-colors inline-block mt-1"
          >
            +7 (351) 264-07-11
          </a>
        </div>
      </CardContent>
    </Card>
  )
}

// ===== ПАНЕЛИ АДМИНА И УЧИТЕЛЯ =====

// Админ-панель
function AdminPanel({ onLogout }: { onLogout: () => void }) {
  const [stats, setStats] = useState<{
    totalStudents: number
    avgScore: number
    completedFinal: number
    classStats: Record<string, { count: number; totalScore: number; completed: number }>
    topStudents: Array<{ studentId: string; studentName: string; classId: string; totalScore: number; finalChallengeCompleted: boolean }>
  } | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/admin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: '16062404' })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setStats(data.stats)
        }
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-muted-foreground">Загрузка статистики...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Database className="w-6 h-6" />
          Панель администратора
        </h2>
        <Button variant="outline" onClick={onLogout}>
          <LogOut className="w-4 h-4 mr-2" /> Выйти
        </Button>
      </div>

      {/* Общая статистика */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="pt-6">
            <div className="text-3xl font-bold text-blue-600">{stats?.totalStudents || 0}</div>
            <div className="text-sm text-blue-600">Всего учеников</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="pt-6">
            <div className="text-3xl font-bold text-green-600">{stats?.avgScore || 0}</div>
            <div className="text-sm text-green-600">Средний балл</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-violet-50 to-violet-100 border-violet-200">
          <CardContent className="pt-6">
            <div className="text-3xl font-bold text-violet-600">{stats?.completedFinal || 0}</div>
            <div className="text-sm text-violet-600">Прошли финал</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200">
          <CardContent className="pt-6">
            <div className="text-3xl font-bold text-amber-600">{Object.keys(stats?.classStats || {}).length}</div>
            <div className="text-sm text-amber-600">Классов участвует</div>
          </CardContent>
        </Card>
      </div>

      {/* Статистика по классам */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5" />
            Статистика по классам
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2 max-h-80 overflow-y-auto">
            {Object.entries(stats?.classStats || {})
              .sort((a, b) => b[1].totalScore - a[1].totalScore)
              .map(([classId, data]) => (
                <div key={classId} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    <Badge variant="outline">{classId}</Badge>
                    <span className="text-sm">{data.count} учеников</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-muted-foreground">
                      Ср. балл: {data.count > 0 ? Math.round(data.totalScore / data.count) : 0}
                    </span>
                    <span className="text-sm font-medium text-green-600">{data.totalScore} ⚡</span>
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>

      {/* Топ учеников */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="w-5 h-5" />
            Топ-10 учеников
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {stats?.topStudents.map((student, idx) => (
              <div key={student.studentId} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center font-bold text-white",
                  idx === 0 ? "bg-amber-500" : idx === 1 ? "bg-gray-400" : idx === 2 ? "bg-amber-700" : "bg-primary"
                )}>
                  {idx + 1}
                </div>
                <div className="flex-1">
                  <div className="font-medium">{student.studentName}</div>
                  <div className="text-xs text-muted-foreground">Класс {student.classId}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold">{student.totalScore} ⚡</div>
                  {student.finalChallengeCompleted && (
                    <Badge className="bg-violet-500 text-white text-xs">Финал ✓</Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Панель учителя
function TeacherPanel({ classId, onLogout }: { classId: string; onLogout: () => void }) {
  const [data, setData] = useState<{
    classStats: { classId: string; totalStudents: number; avgScore: number; finalCompletedCount: number }
    sectionStats: Record<string, { threatsRead: number; threatsTotal: number; scenariosCompleted: number; quizzesPassed: number; completionRate: number }>
    avgGameScores: Record<string, number>
    weakAreas: string[]
    strongAreas: string[]
    recommendations: Array<{ topic: string; reason: string; priority: string }>
    classHourTopics: Array<{ topic: string; description: string; reason: string }>
    risks: Array<{ risk: string; level: string; description: string }>
    students: Array<{ studentId: string; studentName: string; totalScore: number; finalChallengeCompleted: boolean; lastActiveAt: string }>
  } | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/teacher', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: 'результаты', classId })
    })
      .then(res => res.json())
      .then(result => {
        if (result.success) {
          setData(result)
        }
        setLoading(false)
      })
  }, [classId])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-muted-foreground">Загрузка данных класса...</p>
        </div>
      </div>
    )
  }

  // Названия разделов
  const sectionNames: Record<string, string> = {
    internet: 'Интернет-мошенничество',
    phone: 'Телефонное мошенничество',
    media: 'Медиа-безопасность',
    gosservices: 'Госуслуги и банки',
    gambling: 'Азартные игры',
    personal: 'Личная безопасность'
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <GraduationCap className="w-6 h-6" />
          Класс {classId} — Результаты
        </h2>
        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => {
              if (!data) return
              
              // Генерация CSV отчёта
              const headers = ['Ученик', 'Очки', 'Финал пройден', 'Активность', 'Угроз изучено', 'Заданий', 'Тестов']
              const rows = data.students.map(s => [
                s.studentName,
                s.totalScore,
                s.finalChallengeCompleted ? 'Да' : 'Нет',
                new Date(s.lastActiveAt).toLocaleDateString('ru-RU'),
                Object.values(data.sectionStats).reduce((a, b) => a + b.threatsRead, 0),
                Object.values(data.sectionStats).reduce((a, b) => a + b.scenariosCompleted, 0),
                Object.values(data.sectionStats).reduce((a, b) => a + b.quizzesPassed, 0)
              ])
              
              const csv = [headers, ...rows].map(r => r.join(',')).join('\n')
              const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' })
              const url = URL.createObjectURL(blob)
              const a = document.createElement('a')
              a.href = url
              a.download = `отчет_класс_${classId}_${new Date().toISOString().split('T')[0]}.csv`
              a.click()
              URL.revokeObjectURL(url)
            }}
          >
            <Download className="w-4 h-4 mr-2" /> Экспорт CSV
          </Button>
          <Button variant="outline" onClick={onLogout}>
            <LogOut className="w-4 h-4 mr-2" /> Выйти
          </Button>
        </div>
      </div>

      {/* Краткая сводка для учителя */}
      <Card className="border-amber-200 bg-gradient-to-r from-amber-50 to-yellow-50">
        <CardContent className="pt-4">
          <div className="flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-amber-600 mt-0.5" />
            <div>
              <h4 className="font-semibold text-amber-800">💡 Краткая сводка</h4>
              <p className="text-sm text-amber-700 mt-1">
                В классе <strong>{data?.classStats.totalStudents || 0} учеников</strong> прошли обучение. 
                Средний балл: <strong>{data?.classStats.avgScore || 0}</strong>. 
                Финальное испытание прошли: <strong>{data?.classStats.finalCompletedCount || 0}</strong> человек.
                {data?.risks && data.risks.filter(r => r.level === 'high').length > 0 && (
                  <span className="text-red-600 font-medium"> ⚠️ Обратите внимание на выявленные риски!</span>
                )}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Общая статистика класса */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="pt-6">
            <div className="text-3xl font-bold text-blue-600">{data?.classStats.totalStudents || 0}</div>
            <div className="text-sm text-blue-600">Учеников участвует</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="pt-6">
            <div className="text-3xl font-bold text-green-600">{data?.classStats.avgScore || 0}</div>
            <div className="text-sm text-green-600">Средний балл</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-violet-50 to-violet-100 border-violet-200">
          <CardContent className="pt-6">
            <div className="text-3xl font-bold text-violet-600">{data?.classStats.finalCompletedCount || 0}</div>
            <div className="text-sm text-violet-600">Прошли финал</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-rose-50 to-rose-100 border-rose-200">
          <CardContent className="pt-6">
            <div className="text-3xl font-bold text-rose-600">{data?.risks?.filter(r => r.level === 'high').length || 0}</div>
            <div className="text-sm text-rose-600">Высоких рисков</div>
          </CardContent>
        </Card>
      </div>

      {/* Риски */}
      {data?.risks && data.risks.length > 0 && (
        <Card className="border-rose-200">
          <CardHeader className="bg-gradient-to-r from-rose-50 to-red-50 rounded-t-lg">
            <CardTitle className="flex items-center gap-2 text-rose-700">
              <AlertTriangle className="w-5 h-5" />
              ⚠️ Выявленные риски
            </CardTitle>
            <CardDescription>На что обратить особое внимание</CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="space-y-3">
              {data.risks.map((risk, idx) => (
                <div key={idx} className={cn(
                  "p-4 rounded-lg border-l-4",
                  risk.level === 'high' && "bg-red-50 border-red-500",
                  risk.level === 'medium' && "bg-amber-50 border-amber-500",
                  risk.level === 'low' && "bg-blue-50 border-blue-500"
                )}>
                  <div className="font-semibold">{risk.risk}</div>
                  <div className="text-sm text-muted-foreground mt-1">{risk.description}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Темы для классных часов */}
      {data?.classHourTopics && data.classHourTopics.length > 0 && (
        <Card className="border-green-200">
          <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-t-lg">
            <CardTitle className="flex items-center gap-2 text-green-700">
              <BookMarked className="w-5 h-5" />
              💡 Рекомендуемые темы классных часов
            </CardTitle>
            <CardDescription>На основе анализа пройденных материалов</CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="space-y-4">
              {data.classHourTopics.map((topic, idx) => (
                <div key={idx} className="p-4 bg-white rounded-lg border border-green-200 shadow-sm">
                  <div className="font-semibold text-lg text-green-800">{topic.topic}</div>
                  <p className="text-sm text-muted-foreground mt-2">{topic.description}</p>
                  <div className="mt-2 text-xs text-green-600 bg-green-50 px-2 py-1 rounded inline-block">
                    📊 {topic.reason}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Прогресс по разделам */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Прогресс по разделам
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Object.entries(data?.sectionStats || {}).map(([sectionId, stats]) => (
              <div key={sectionId} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium">{sectionNames[sectionId] || sectionId}</span>
                  <span className="text-sm text-muted-foreground">{stats.completionRate}%</span>
                </div>
                <Progress value={stats.completionRate} className="h-2" />
                <div className="flex gap-4 text-xs text-muted-foreground">
                  <span>📖 {stats.threatsRead}/{stats.threatsTotal} угроз</span>
                  <span>📋 {stats.scenariosCompleted} заданий</span>
                  <span>📝 {stats.quizzesPassed} тестов</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Средние баллы по тренажёрам */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Средние баллы по тренажёрам
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {Object.entries(data?.avgGameScores || {}).map(([gameId, avgScore]) => (
              <div key={gameId} className={cn(
                "p-4 rounded-lg border",
                avgScore < 30 ? "bg-red-50 border-red-200" :
                avgScore < 50 ? "bg-yellow-50 border-yellow-200" :
                "bg-green-50 border-green-200"
              )}>
                <div className="text-sm text-muted-foreground capitalize">{gameId.replace(/-/g, ' ')}</div>
                <div className={cn(
                  "text-3xl font-bold",
                  avgScore < 30 ? "text-red-600" :
                  avgScore < 50 ? "text-yellow-600" :
                  "text-green-600"
                )}>
                  {avgScore}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Рекомендации */}
      {data?.recommendations && data.recommendations.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lightbulb className="w-5 h-5" />
              Рекомендации
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {data.recommendations.map((rec, idx) => (
                <Alert key={idx} className={cn(
                  rec.priority === 'high' ? "bg-amber-50 border-amber-200" : "bg-blue-50 border-blue-200"
                )}>
                  <AlertCircle className={cn("w-4 h-4", rec.priority === 'high' ? "text-amber-600" : "text-blue-600")} />
                  <AlertTitle className={rec.priority === 'high' ? "text-amber-700" : "text-blue-700"}>{rec.topic}</AlertTitle>
                  <AlertDescription className={rec.priority === 'high' ? "text-amber-600" : "text-blue-600"}>{rec.reason}</AlertDescription>
                </Alert>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Список учеников */}
      <Card>
        <CardHeader>
          <CardTitle>Результаты учеников</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 max-h-80 overflow-y-auto">
            {data?.students.map((student) => (
              <div key={student.studentId} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <div className="font-medium">{student.studentName}</div>
                  <div className="text-xs text-muted-foreground">
                    Активность: {new Date(student.lastActiveAt).toLocaleDateString('ru-RU')}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {student.finalChallengeCompleted && (
                    <Badge className="bg-violet-500 text-white">Финал ✓</Badge>
                  )}
                  <div className="font-bold">{student.totalScore} ⚡</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// ===== КОМПОНЕНТ ПРОСМОТРА РАЗДЕЛА =====

function SectionView({ 
  sectionId, 
  progress, 
  onBack, 
  onReadThreat,
  onCompleteScenario,
  onCompleteQuiz
}: { 
  sectionId: SectionId
  progress: UserProgress
  onBack: () => void
  onReadThreat: (id: string) => void
  onCompleteScenario: (id: string) => void
  onCompleteQuiz: (id: string) => void
}) {
  const section = SECTIONS.find(s => s.id === sectionId)
  const threats = THREATS_DATA[sectionId] || []
  const scenarios = SCENARIOS_DATA[sectionId] || []
  const quizzes = QUIZZES_DATA[sectionId] || []
  const [selectedThreat, setSelectedThreat] = useState<string | null>(null)
  const [currentScenario, setCurrentScenario] = useState<number | null>(null)
  const [currentQuiz, setCurrentQuiz] = useState<number | null>(null)
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({})
  const [showQuizResults, setShowQuizResults] = useState(false)
  
  if (!section) return null

  const readCount = threats.filter(t => progress.readThreats.includes(t.id)).length
  const completedScenarios = scenarios.filter(s => progress.completedScenarios.includes(s.id)).length
  const completedQuizzes = quizzes.filter(q => progress.completedQuizzes.includes(q.id)).length
  
  const totalProgress = threats.length + scenarios.length + quizzes.length
  const completedProgress = readCount + completedScenarios + completedQuizzes
  const progressPercent = totalProgress > 0 ? (completedProgress / totalProgress) * 100 : 0
  
  // Проверяем, можно ли перейти к заданиям (изучены все угрозы)
  const canAccessTasks = readCount >= threats.length

  // Рендер практического задания
  const renderScenario = () => {
    if (currentScenario === null || !scenarios[currentScenario]) return null
    const scenario = scenarios[currentScenario]
    
    return (
      <Card className="border-amber-200 bg-gradient-to-r from-amber-50 to-yellow-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <span className="text-xl">📋</span>
            Практическое задание {currentScenario + 1}/{scenarios.length}
          </CardTitle>
          <CardDescription>{scenario.title}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm bg-white/50 p-4 rounded-lg border">{scenario.situation}</p>
          
          <div className="space-y-2">
            {scenario.choices.map((choice) => (
              <Button
                key={choice.id}
                variant={selectedChoice === choice.id ? "default" : "outline"}
                className={cn(
                  "w-full justify-start h-auto py-3 text-left whitespace-normal",
                  showResult && choice.isCorrect && "bg-green-500 text-white hover:bg-green-600",
                  showResult && selectedChoice === choice.id && !choice.isCorrect && "bg-red-500 text-white hover:bg-red-600"
                )}
                onClick={() => !showResult && setSelectedChoice(choice.id)}
                disabled={showResult}
              >
                {choice.text}
              </Button>
            ))}
          </div>
          
          {showResult && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              <Alert className={selectedChoice && scenario.choices.find(c => c.id === selectedChoice)?.isCorrect ? "bg-green-50 border-green-200" : "bg-amber-50 border-amber-200"}>
                <AlertTitle>{selectedChoice && scenario.choices.find(c => c.id === selectedChoice)?.isCorrect ? "✅ Правильно!" : "💡 Обратите внимание"}</AlertTitle>
                <AlertDescription>
                  {selectedChoice && scenario.choices.find(c => c.id === selectedChoice)?.feedback}
                </AlertDescription>
              </Alert>
              <p className="text-sm text-muted-foreground">{scenario.explanation}</p>
              <Button 
                className="w-full" 
                onClick={() => {
                  onCompleteScenario(scenario.id)
                  if (currentScenario < scenarios.length - 1) {
                    setCurrentScenario(currentScenario + 1)
                    setSelectedChoice(null)
                    setShowResult(false)
                  } else {
                    setCurrentScenario(null)
                  }
                }}
              >
                {currentScenario < scenarios.length - 1 ? "Следующее задание" : "Завершить задания"}
              </Button>
            </motion.div>
          )}
          
          {!showResult && selectedChoice && (
            <Button className="w-full" onClick={() => setShowResult(true)}>
              Проверить ответ
            </Button>
          )}
        </CardContent>
      </Card>
    )
  }
  
  // Рендер теста
  const renderQuiz = () => {
    if (currentQuiz === null || !quizzes[currentQuiz]) return null
    const quiz = quizzes[currentQuiz]
    
    return (
      <Card className="border-blue-200 bg-gradient-to-r from-blue-50 to-cyan-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <span className="text-xl">📝</span>
            Тест {currentQuiz + 1}/{quizzes.length}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="font-medium">{quiz.question}</p>
          
          <RadioGroup 
            value={quizAnswers[quiz.id]?.toString() || ''} 
            onValueChange={(v) => setQuizAnswers(prev => ({ ...prev, [quiz.id]: parseInt(v) }))}
          >
            {quiz.options.map((option, idx) => (
              <div 
                key={idx} 
                className={cn(
                  "flex items-center space-x-2 p-3 rounded-lg border transition-all",
                  showQuizResults && idx === quiz.correctAnswer && "bg-green-100 border-green-300",
                  showQuizResults && quizAnswers[quiz.id] === idx && idx !== quiz.correctAnswer && "bg-red-100 border-red-300"
                )}
              >
                <RadioGroupItem value={idx.toString()} id={`${quiz.id}-${idx}`} disabled={showQuizResults} />
                <Label htmlFor={`${quiz.id}-${idx}`} className="cursor-pointer flex-1">
                  {option}
                </Label>
              </div>
            ))}
          </RadioGroup>
          
          {showQuizResults && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              <Alert className={quizAnswers[quiz.id] === quiz.correctAnswer ? "bg-green-50 border-green-200" : "bg-amber-50 border-amber-200"}>
                <AlertTitle>{quizAnswers[quiz.id] === quiz.correctAnswer ? "✅ Правильно!" : "❌ Неправильно"}</AlertTitle>
                <AlertDescription>{quiz.explanation}</AlertDescription>
              </Alert>
              <Button 
                className="w-full" 
                onClick={() => {
                  if (quizAnswers[quiz.id] === quiz.correctAnswer) {
                    onCompleteQuiz(quiz.id)
                  }
                  if (currentQuiz < quizzes.length - 1) {
                    setCurrentQuiz(currentQuiz + 1)
                    setShowQuizResults(false)
                  } else {
                    setCurrentQuiz(null)
                    setShowQuizResults(false)
                  }
                }}
              >
                {currentQuiz < quizzes.length - 1 ? "Следующий вопрос" : "Завершить тест"}
              </Button>
            </motion.div>
          )}
          
          {!showQuizResults && quizAnswers[quiz.id] !== undefined && (
            <Button className="w-full" onClick={() => setShowQuizResults(true)}>
              Проверить ответ
            </Button>
          )}
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Заголовок раздела */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ChevronLeft className="w-4 h-4" /> Назад
        </Button>
      </div>

      <Card className={cn("overflow-hidden border-2", section.bgLight, section.borderColor)}>
        <CardHeader className={cn("text-white bg-gradient-to-r", section.color)}>
          <div className="flex items-center gap-3">
            <span className="text-4xl">{section.emoji}</span>
            <div>
              <CardTitle className="text-2xl">{section.title}</CardTitle>
              <CardDescription className="text-white/80">{section.description}</CardDescription>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm text-white/90 mb-2">
              <span>Общий прогресс</span>
              <span>{completedProgress}/{totalProgress}</span>
            </div>
            <Progress value={progressPercent} className="h-2 bg-white/20" />
            <div className="flex gap-4 mt-2 text-xs text-white/80">
              <span>📖 Изучено: {readCount}/{threats.length}</span>
              <span>📋 Заданий: {completedScenarios}/{scenarios.length}</span>
              <span>📝 Тестов: {completedQuizzes}/{quizzes.length}</span>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Если идёт выполнение задания или теста */}
      {currentScenario !== null && renderScenario()}
      {currentQuiz !== null && renderQuiz()}

      {/* Список угроз */}
      {currentScenario === null && currentQuiz === null && (
        <>
          <div className="grid gap-4">
            {threats.map((threat, index) => {
              const isRead = progress.readThreats.includes(threat.id)
              const isExpanded = selectedThreat === threat.id
              const ThreatIcon = threatIcons[threat.icon] || AlertTriangle

              return (
                <motion.div
                  key={threat.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className={cn(
                    "cursor-pointer transition-all hover:shadow-lg",
                    isRead ? "border-green-200 bg-green-50/50" : "border-border"
                  )}>
                    <Collapsible 
                      open={isExpanded} 
                      onOpenChange={(open) => {
                        setSelectedThreat(open ? threat.id : null)
                        if (!isRead) onReadThreat(threat.id)
                      }}
                    >
                      <CollapsibleTrigger asChild>
                        <CardHeader className="hover:bg-muted/50 transition-colors">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className={cn(
                                "w-12 h-12 rounded-xl flex items-center justify-center",
                                isRead ? "bg-green-100 text-green-600" : cn("bg-gradient-to-br text-white", section.color)
                              )}>
                                <ThreatIcon className="w-6 h-6" />
                              </div>
                              <div>
                                <CardTitle className="text-lg flex items-center gap-2">
                                  {threat.title}
                                  {isRead && <Badge className="bg-green-500 text-white text-xs">Изучено ✓</Badge>}
                                </CardTitle>
                                <CardDescription className="line-clamp-1">{threat.description}</CardDescription>
                              </div>
                            </div>
                            <ChevronRight className={cn(
                              "w-5 h-5 text-muted-foreground transition-transform",
                              isExpanded && "rotate-90"
                            )} />
                          </div>
                        </CardHeader>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <CardContent className="pt-0 space-y-4">
                          <Separator />
                          
                          {/* Примеры */}
                          <div>
                            <h4 className="font-semibold flex items-center gap-2 text-sm mb-2">
                              <AlertCircle className="w-4 h-4 text-amber-500" />
                              Примеры мошенничества
                            </h4>
                            <div className="space-y-1">
                              {threat.examples.map((ex, i) => (
                                <div key={i} className="text-sm p-2 bg-amber-50 rounded-lg border border-amber-100">
                                  {ex}
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Признаки */}
                          {threat.warningSigns && (
                            <div>
                              <h4 className="font-semibold flex items-center gap-2 text-sm mb-2">
                                <AlertTriangle className="w-4 h-4 text-red-500" />
                                Признаки мошенничества
                              </h4>
                              <div className="flex flex-wrap gap-2">
                                {threat.warningSigns.map((sign, i) => (
                                  <Badge key={i} variant="outline" className="bg-red-50 border-red-200 text-red-700">
                                    {sign}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Защита */}
                          {threat.protectionTips && (
                            <div>
                              <h4 className="font-semibold flex items-center gap-2 text-sm mb-2">
                                <Shield className="w-4 h-4 text-green-500" />
                                Как защититься
                              </h4>
                              <div className="space-y-1">
                                {threat.protectionTips.map((tip, i) => (
                                  <div key={i} className="text-sm p-2 bg-green-50 rounded-lg border border-green-100">
                                    {tip}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Что делать */}
                          {threat.whatToDo && (
                            <div>
                              <h4 className="font-semibold flex items-center gap-2 text-sm mb-2">
                                <Lightbulb className="w-4 h-4 text-blue-500" />
                                Что делать, если попались
                              </h4>
                              <div className="space-y-1">
                                {threat.whatToDo.map((action, i) => (
                                  <div key={i} className="text-sm p-2 bg-blue-50 rounded-lg border border-blue-100">
                                    {action}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Реальные случаи */}
                          {threat.realCases && threat.realCases.length > 0 && (
                            <Alert className="bg-red-50 border-red-200">
                              <AlertCircle className="w-4 h-4 text-red-600" />
                              <AlertTitle className="text-red-700">Реальные случаи</AlertTitle>
                              <AlertDescription className="text-red-600">
                                {threat.realCases.map((c, i) => (
                                  <div key={i} className="text-sm">{c}</div>
                                ))}
                              </AlertDescription>
                            </Alert>
                          )}

                          {/* Кнопка "Изучено" */}
                          {!isRead && (
                            <Button 
                              className="w-full bg-green-600 hover:bg-green-700"
                              onClick={() => onReadThreat(threat.id)}
                            >
                              <Check className="w-4 h-4 mr-2" />
                              Отметить как изученное +10 ⚡
                            </Button>
                          )}
                        </CardContent>
                      </CollapsibleContent>
                    </Collapsible>
                  </Card>
                </motion.div>
              )
            })}
          </div>

          {/* Практические задания */}
          {scenarios.length > 0 && (
            <Card className={cn(
              "transition-all",
              canAccessTasks ? "border-amber-200 bg-gradient-to-r from-amber-50 to-yellow-50" : "opacity-50"
            )}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-xl">📋</span>
                  Практические задания
                  {completedScenarios === scenarios.length && (
                    <Badge className="bg-green-500 text-white">Выполнено ✓</Badge>
                  )}
                </CardTitle>
                <CardDescription>
                  Закрепите знания на практике ({completedScenarios}/{scenarios.length} выполнено)
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!canAccessTasks ? (
                  <p className="text-sm text-muted-foreground">
                    🔒 Сначала изучите все угрозы выше, чтобы разблокировать задания
                  </p>
                ) : completedScenarios < scenarios.length ? (
                  <Button 
                    className="w-full gap-2 bg-amber-500 hover:bg-amber-600"
                    onClick={() => setCurrentScenario(0)}
                  >
                    <Play className="w-4 h-4" />
                    Начать задания
                  </Button>
                ) : (
                  <p className="text-sm text-green-600 font-medium">
                    ✅ Все задания выполнены! +{scenarios.length * 15} ⚡
                  </p>
                )}
              </CardContent>
            </Card>
          )}

          {/* Тесты */}
          {quizzes.length > 0 && (
            <Card className={cn(
              "transition-all",
              canAccessTasks ? "border-blue-200 bg-gradient-to-r from-blue-50 to-cyan-50" : "opacity-50"
            )}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-xl">📝</span>
                  Проверочный тест
                  {completedQuizzes === quizzes.length && (
                    <Badge className="bg-green-500 text-white">Пройден ✓</Badge>
                  )}
                </CardTitle>
                <CardDescription>
                  Проверьте свои знания ({completedQuizzes}/{quizzes.length} правильно)
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!canAccessTasks ? (
                  <p className="text-sm text-muted-foreground">
                    🔒 Сначала изучите все угрозы и выполните задания
                  </p>
                ) : completedQuizzes < quizzes.length ? (
                  <Button 
                    className="w-full gap-2 bg-blue-500 hover:bg-blue-600"
                    onClick={() => setCurrentQuiz(0)}
                  >
                    <BookOpen className="w-4 h-4" />
                    Начать тест
                  </Button>
                ) : (
                  <p className="text-sm text-green-600 font-medium">
                    ✅ Тест пройден! +{completedQuizzes * 10} ⚡
                  </p>
                )}
              </CardContent>
            </Card>
          )}

          {/* Кнопка завершения раздела */}
          {progressPercent === 100 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Alert className="bg-green-50 border-green-200">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <AlertTitle className="text-green-700">🎉 Раздел пройден!</AlertTitle>
                <AlertDescription className="text-green-600">
                  Вы изучили все материалы, выполнили задания и прошли тест. Переходите к следующему разделу!
                </AlertDescription>
              </Alert>
              <Button className="w-full mt-4 gap-2" onClick={onBack}>
                К следующему разделу <ArrowRight className="w-4 h-4" />
              </Button>
            </motion.div>
          )}
        </>
      )}
    </div>
  )
}

// ===== ГЛАВНЫЙ КОМПОНЕНТ =====

export default function SecurityGuide() {
  const [view, setView] = useState<ViewType>('main')
  const [currentSection, setCurrentSection] = useState<SectionId | null>(null)
  const [currentGame, setCurrentGame] = useState<GameId | null>(null)
  const [selectedClass, setSelectedClass] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('selected-class') || ''
    }
    return ''
  })
  const [studentId] = useState<string>(() => 
    typeof window !== 'undefined' ? localStorage.getItem('student-id') || `student-${Date.now()}-${Math.random().toString(36).slice(2, 9)}` : ''
  )
  const [progress, setProgress] = useState<UserProgress>(() => {
    const defaultProgress: UserProgress = { 
      completedScenarios: [], completedQuizzes: [], readThreats: [], totalScore: 0, 
      certificates: [], completedGames: {}, hygieneItems: [], novelEndings: [],
      finalChallengeCompleted: false, finalChallengeScore: 0,
      achievements: [], dailyTasks: [], streak: 0, lastActiveDate: ''
    }
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('security-guide-progress-v3')
      if (saved) {
        try { 
          const parsed = JSON.parse(saved)
          // Merge with defaults to ensure all fields exist
          return { ...defaultProgress, ...parsed, dailyTasks: parsed.dailyTasks || [] }
        }
        catch { console.error('Failed to load progress') }
      }
    }
    return defaultProgress
  })
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [loginPassword, setLoginPassword] = useState('')
  const [teacherClassSelect, setTeacherClassSelect] = useState('')
  const [loginError, setLoginError] = useState('')
  
  // Настройки доступности
  const [accessibilitySettings, setAccessibilitySettings] = useState<{
    largeText: boolean
    highContrast: boolean
    reducedMotion: boolean
  }>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('accessibility-settings')
      if (saved) {
        try { return JSON.parse(saved) }
        catch { console.error('Failed to load accessibility settings') }
      }
    }
    return { largeText: false, highContrast: false, reducedMotion: false }
  })
  
  // Сохранение настроек доступности
  useEffect(() => {
    localStorage.setItem('accessibility-settings', JSON.stringify(accessibilitySettings))
    
    // Применяем классы к документу
    const root = document.documentElement
    if (accessibilitySettings.largeText) {
      root.classList.add('large-text')
    } else {
      root.classList.remove('large-text')
    }
    if (accessibilitySettings.highContrast) {
      root.classList.add('high-contrast')
    } else {
      root.classList.remove('high-contrast')
    }
    if (accessibilitySettings.reducedMotion) {
      root.classList.add('reduced-motion')
    } else {
      root.classList.remove('reduced-motion')
    }
  }, [accessibilitySettings])
  
  const toggleAccessibility = (setting: 'largeText' | 'highContrast' | 'reducedMotion') => {
    setAccessibilitySettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }))
  }

  // Функция навигации с прокруткой вверх
  const navigateTo = (newView: ViewType) => {
    setView(newView)
  }

  // Прокрутка вверх при смене view (кроме возврата на главную)
  useEffect(() => {
    if (view === 'main') return // Не прокручиваем при возврате на главную
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [view])

  // Функция возврата на главную с прокруткой к следующему разделу
  const goBackToMain = (fromSection?: SectionId, fromGame?: GameId) => {
    setView('main')
    
    // Определяем куда скроллить
    setTimeout(() => {
      if (fromSection) {
        // Находим индекс текущего раздела
        const sectionIndex = SECTIONS.findIndex(s => s.id === fromSection)
        if (sectionIndex !== -1 && sectionIndex < SECTIONS.length - 1) {
          // Скроллим к следующему разделу
          const nextSection = SECTIONS[sectionIndex + 1]
          document.getElementById(`section-${nextSection.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        } else {
          // Это последний раздел - скроллим к тренажёрам
          document.getElementById('trainers')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      } else if (fromGame) {
        // Если это финальное испытание - скроллим в самый верх
        if (fromGame === 'final-challenge') {
          window.scrollTo({ top: 0, behavior: 'smooth' })
          return
        }
        
        // Находим индекс текущей игры
        const gameIndex = MINI_GAMES.findIndex(g => g.id === fromGame)
        if (gameIndex !== -1 && gameIndex < MINI_GAMES.length - 1) {
          // Скроллим к следующей игре
          const nextGame = MINI_GAMES[gameIndex + 1]
          document.getElementById(`game-${nextGame.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        } else {
          // Это последняя игра - скроллим к финальному испытанию
          document.getElementById('final')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }
    }, 100)
  }

  // Сохранение прогресса
  useEffect(() => {
    localStorage.setItem('security-guide-progress-v3', JSON.stringify(progress))
    localStorage.setItem('student-id', studentId)
    
    // Сохраняем на сервер если выбран класс
    if (selectedClass && studentId) {
      fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId,
          classId: selectedClass,
          totalScore: progress.totalScore,
          completedScenarios: progress.completedScenarios.join(','),
          completedQuizzes: progress.completedQuizzes.join(','),
          readThreats: progress.readThreats.join(','),
          certificates: progress.certificates.join(','),
          completedGames: JSON.stringify(progress.completedGames),
          hygieneItems: progress.hygieneItems.join(','),
          novelEndings: progress.novelEndings.join(','),
          finalChallengeCompleted: progress.finalChallengeCompleted,
          finalChallengeScore: progress.finalChallengeScore
        })
      }).catch(() => {})
    }
  }, [progress, selectedClass, studentId])

  // Сохранение выбранного класса
  useEffect(() => {
    if (selectedClass) {
      localStorage.setItem('selected-class', selectedClass)
    }
  }, [selectedClass])

  const updateProgress = (newProgress: Partial<UserProgress>) => {
    setProgress(prev => ({ ...prev, ...newProgress }))
  }

  // Обновление прогресса ежедневных заданий
  const updateDailyTaskProgress = (type: 'read' | 'game' | 'quiz' | 'practice', amount: number = 1) => {
    const today = new Date().toISOString().split('T')[0]
    
    setProgress(prev => {
      // Получаем или создаём задания на сегодня
      let dailyTasks = prev.dailyTasks || []
      let todayTasks = dailyTasks.filter(t => t.date === today)
      
      if (todayTasks.length === 0) {
        // Создаём задания на сегодня
        todayTasks = DAILY_TASKS_TEMPLATES.map(t => ({ 
          ...t, 
          progress: 0, 
          completed: false, 
          date: today 
        }))
        dailyTasks = [...dailyTasks, ...todayTasks]
      }
      
      // Обновляем прогресс соответствующих заданий
      const updatedTasks = dailyTasks.map(task => {
        if (task.date !== today || task.completed) return task
        
        const template = DAILY_TASKS_TEMPLATES.find(t => t.id === task.id)
        if (!template) return task
        
        // Проверяем соответствует ли тип задания
        if (template.type === type || (type === 'game' && task.id === 'daily-score')) {
          const newProgress = task.progress + amount
          const completed = newProgress >= template.target
          
          return {
            ...task,
            progress: Math.min(newProgress, template.target),
            completed
          }
        }
        
        return task
      })
      
      // Проверяем есть ли новые выполненные задания для начисления очков
      const newlyCompleted = updatedTasks.filter(t => 
        t.date === today && 
        t.completed && 
        !dailyTasks.find(old => old.id === t.id && old.completed)
      )
      
      const bonusPoints = newlyCompleted.reduce((sum, task) => {
        const template = DAILY_TASKS_TEMPLATES.find(t => t.id === task.id)
        return sum + (template?.reward || 0)
      }, 0)
      
      // Запускаем конфетти если выполнено новое задание
      if (newlyCompleted.length > 0) {
        setTimeout(() => fireConfetti(), 100)
      }
      
      return {
        ...prev,
        dailyTasks: updatedTasks,
        totalScore: prev.totalScore + bonusPoints
      }
    })
  }

  const handleGameComplete = (gameId: GameId, score: number) => {
    const newTotalScore = progress.totalScore + score
    updateProgress({
      totalScore: newTotalScore,
      completedGames: { ...progress.completedGames, [gameId]: (progress.completedGames[gameId] || 0) + score }
    })
    if (score > 0 && !progress.certificates.includes(`${gameId}-master`)) {
      updateProgress({ certificates: [...progress.certificates, `${gameId}-master`] })
    }
    // Запускаем конфетти при получении очков
    if (score > 0) {
      fireConfetti()
    }
    // Обновляем прогресс ежедневных заданий
    updateDailyTaskProgress('game', 1) // Пройден 1 тренажёр
    updateDailyTaskProgress('game', score) // Очки за день
    // Проверяем достижения
    checkAndAwardAchievements()
  }

  // Проверка и награждение достижениями
  const checkAndAwardAchievements = () => {
    const newAchievements = checkAchievements({
      readThreats: progress.readThreats,
      completedScenarios: progress.completedScenarios,
      completedQuizzes: progress.completedQuizzes,
      completedGames: progress.completedGames,
      totalScore: progress.totalScore,
      certificates: progress.certificates,
      novelEndings: progress.novelEndings,
      finalChallengeCompleted: progress.finalChallengeCompleted,
      streak: progress.streak,
      dailyActivity: progress.dailyTasks.filter(t => t.completed).map(t => t.date)
    })
    
    // Добавляем новые достижения
    const unlockedIds = newAchievements.map(a => a.id)
    const newUnlocked = unlockedIds.filter(id => !progress.achievements.includes(id))
    
    if (newUnlocked.length > 0) {
      updateProgress({ achievements: [...progress.achievements, ...newUnlocked] })
      // Добавляем очки за достижения
      const achievementPoints = newAchievements
        .filter(a => newUnlocked.includes(a.id))
        .reduce((sum, a) => sum + a.reward, 0)
      if (achievementPoints > 0) {
        updateProgress({ totalScore: progress.totalScore + achievementPoints })
      }
    }
  }

  const handleHygieneCheck = (id: string) => {
    if (progress.hygieneItems.includes(id)) {
      updateProgress({ hygieneItems: progress.hygieneItems.filter(i => i !== id) })
    } else {
      updateProgress({ hygieneItems: [...progress.hygieneItems, id] })
    }
  }

  const handleReadThreat = (threatId: string) => {
    if (!progress.readThreats.includes(threatId)) {
      updateProgress({ 
        readThreats: [...progress.readThreats, threatId],
        totalScore: progress.totalScore + 10
      })
      fireConfetti()
      // Обновляем прогресс ежедневных заданий (изучить угрозу)
      updateDailyTaskProgress('read', 1)
    }
  }

  const handleCompleteScenario = (scenarioId: string) => {
    if (!progress.completedScenarios.includes(scenarioId)) {
      updateProgress({ 
        completedScenarios: [...progress.completedScenarios, scenarioId],
        totalScore: progress.totalScore + 15
      })
      fireConfetti()
      // Обновляем прогресс ежедневных заданий (практическое задание)
      updateDailyTaskProgress('practice', 1)
    }
  }

  const handleCompleteQuiz = (quizId: string) => {
    if (!progress.completedQuizzes.includes(quizId)) {
      updateProgress({ 
        completedQuizzes: [...progress.completedQuizzes, quizId],
        totalScore: progress.totalScore + 10
      })
      fireConfetti()
      // Обновляем прогресс ежедневных заданий (тест)
      updateDailyTaskProgress('quiz', 1)
    }
  }

  const resetProgress = () => {
    if (confirm('Сбросить весь прогресс?')) {
      setProgress({ 
        completedScenarios: [], completedQuizzes: [], readThreats: [], totalScore: 0, 
        certificates: [], completedGames: {}, hygieneItems: [], novelEndings: [],
        finalChallengeCompleted: false, finalChallengeScore: 0,
        achievements: [], dailyTasks: [], streak: 0, lastActiveDate: ''
      })
    }
  }



  // Админ вход
  if (view === 'login-admin') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/30 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" /> Вход для администратора
            </CardTitle>
            <CardDescription>Введите пароль для доступа к панели управления</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="admin-password">Пароль</Label>
              <Input 
                id="admin-password" 
                type="password" 
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && loginPassword === '16062400') {
                    navigateTo('admin')
                  } else if (e.key === 'Enter') {
                    setLoginError('Неверный пароль')
                  }
                }}
              />
              {loginError && <p className="text-sm text-red-500">{loginError}</p>}
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => { navigateTo('main'); setLoginPassword(''); setLoginError('') }}>
                Отмена
              </Button>
              <Button onClick={() => {
                if (loginPassword === '16062404') {
                  navigateTo('admin')
                  setLoginPassword('')
                  setLoginError('')
                } else {
                  setLoginError('Неверный пароль')
                }
              }}>
                Войти
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Учитель вход
  if (view === 'login-teacher') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/30 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5" /> Вход для классного руководителя
            </CardTitle>
            <CardDescription>Выберите класс и введите пароль</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="teacher-class">Класс</Label>
              <select 
                id="teacher-class"
                value={teacherClassSelect}
                onChange={(e) => setTeacherClassSelect(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-input bg-background"
              >
                <option value="">Выберите класс...</option>
                {CLASSES.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="teacher-password">Пароль</Label>
              <Input 
                id="teacher-password" 
                type="password" 
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
              />
              {loginError && <p className="text-sm text-red-500">{loginError}</p>}
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => { navigateTo('main'); setLoginPassword(''); setTeacherClassSelect(''); setLoginError('') }}>
                Отмена
              </Button>
              <Button onClick={() => {
                if (loginPassword === 'результаты' && teacherClassSelect) {
                  navigateTo('teacher')
                  setLoginPassword('')
                  setLoginError('')
                } else if (!teacherClassSelect) {
                  setLoginError('Выберите класс')
                } else {
                  setLoginError('Неверный пароль')
                }
              }}>
                Войти
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Админ панель
  if (view === 'admin') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
        <header className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-3 px-6 sticky top-0 z-50 shadow-lg">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-1 flex-wrap">
              <Button variant="ghost" size="sm" onClick={() => navigateTo('main')} className="gap-1 text-white/80 hover:text-white hover:bg-white/10">
                <Home className="w-4 h-4" /> Главная
              </Button>
            </div>
          </div>
        </header>
        <main className="max-w-6xl mx-auto px-6 py-6">
          <AdminPanel onLogout={() => navigateTo('main')} />
        </main>
      </div>
    )
  }

  // Панель учителя
  if (view === 'teacher') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
        <header className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-3 px-6 sticky top-0 z-50 shadow-lg">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-1 flex-wrap">
              <Button variant="ghost" size="sm" onClick={() => navigateTo('main')} className="gap-1 text-white/80 hover:text-white hover:bg-white/10">
                <Home className="w-4 h-4" /> Главная
              </Button>
            </div>
          </div>
        </header>
        <main className="max-w-6xl mx-auto px-6 py-6">
          <TeacherPanel classId={teacherClassSelect} onLogout={() => { navigateTo('main'); setTeacherClassSelect('') }} />
        </main>
      </div>
    )
  }

  // Просмотр раздела
  if (view === 'section' && currentSection) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
        <header className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-3 px-6 sticky top-0 z-50 shadow-lg">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <Button variant="ghost" onClick={() => goBackToMain(currentSection)} className="text-white/80 hover:text-white hover:bg-white/10">
              <ChevronLeft className="w-4 h-4 mr-2" /> На главную
            </Button>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-300" />
              <span className="font-bold">{progress.totalScore}</span>
            </div>
          </div>
        </header>
        <main className="max-w-4xl mx-auto px-6 py-6">
          <SectionView 
            sectionId={currentSection} 
            progress={progress} 
            onBack={() => goBackToMain(currentSection)} 
            onReadThreat={handleReadThreat}
            onCompleteScenario={handleCompleteScenario}
            onCompleteQuiz={handleCompleteQuiz}
          />
        </main>
      </div>
    )
  }

  // Игра
  if (view === 'game' && currentGame) {
    const renderGame = () => {
      switch (currentGame) {
        case 'phishing-clicker':
          return <PhishingClickerGame onComplete={(s) => { handleGameComplete(currentGame, s); goBackToMain(undefined, currentGame) }} />
        case 'url-checker':
          return <URLCheckerGame onComplete={(s) => handleGameComplete(currentGame, s)} />
        case 'password-checker':
          return <PasswordChecker onComplete={(s) => handleGameComplete(currentGame, s)} />
        case 'glass-account':
          return <GlassAccountGame onComplete={(s) => handleGameComplete(currentGame, s)} />
        case 'visual-novel':
          return <VisualNovelGame completedEndings={progress.novelEndings} onComplete={(s, e) => { 
            if (!progress.novelEndings.includes(e)) {
              handleGameComplete(currentGame, s); 
              updateProgress({ novelEndings: [...progress.novelEndings, e] })
            }
          }} />
        case 'hygiene-checklist':
          return <HygieneChecklistGame checkedItems={progress.hygieneItems} onCheck={handleHygieneCheck} onComplete={(s) => { handleGameComplete(currentGame, s); goBackToMain(undefined, currentGame) }} />
        case 'detective':
          return <DetectiveGame onComplete={(s) => handleGameComplete(currentGame, s)} />
        case 'final-challenge':
          return <FinalChallenge onComplete={(s) => { 
            handleGameComplete(currentGame, s); 
            updateProgress({ finalChallengeCompleted: true, finalChallengeScore: s });
            goBackToMain(undefined, currentGame);
          }} />
        default:
          return null
      }
    }

    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
        <header className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-3 px-6 sticky top-0 z-50 shadow-lg">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <Button variant="ghost" onClick={() => goBackToMain(undefined, currentGame)} className="text-white/80 hover:text-white hover:bg-white/10">
              <ChevronLeft className="w-4 h-4 mr-2" /> На главную
            </Button>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-300" />
              <span className="font-bold">{progress.totalScore}</span>
            </div>
          </div>
        </header>
        <main className="max-w-4xl mx-auto px-6 py-6">
          {renderGame()}
        </main>
      </div>
    )
  }

  // Модальное окно выбора класса (обязательное)
  if (!selectedClass) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/30 flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-lg">
          <Card className="border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 shadow-xl">
            <CardHeader className="text-center pb-2">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-3xl mx-auto mb-3 shadow-lg">
                🛡️
              </div>
              <CardTitle className="text-2xl text-amber-800">Цифровая безопасность</CardTitle>
              <CardDescription className="text-amber-600">
                Интерактивное пособие для школьников
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center mb-4">
                <h3 className="font-semibold text-amber-700 flex items-center justify-center gap-2">
                  <GraduationCap className="w-5 h-5" />
                  Выберите ваш класс
                </h3>
                <p className="text-sm text-amber-600 mt-1">Это необходимо для сохранения прогресса</p>
              </div>
              <div className="grid grid-cols-5 sm:grid-cols-6 gap-2">
                {CLASSES.map(c => (
                  <Button 
                    key={c} 
                    variant="outline" 
                    size="sm"
                    onClick={() => setSelectedClass(c)}
                    className="hover:bg-amber-100 hover:border-amber-300 font-medium"
                  >
                    {c}
                  </Button>
                ))}
              </div>
            </CardContent>
            <CardFooter className="justify-center pt-0">
              <p className="text-xs text-muted-foreground">
                Челябинск • 2026 • Для образовательных целей
              </p>
            </CardFooter>
          </Card>
        </motion.div>
      </div>
    )
  }

  // Главная страница
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30 flex flex-col">
      {/* Sticky Header с улучшенным меню */}
      <header className="bg-gradient-to-r from-primary via-primary to-primary/80 text-primary-foreground sticky top-0 z-50 shadow-lg">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between px-4 py-2 md:py-3">
            {/* Логотип */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }} 
              animate={{ opacity: 1, x: 0 }} 
              className="flex items-center gap-2 md:gap-3 shrink-0"
            >
              <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-white/20 flex items-center justify-center text-lg md:text-xl">
                🛡️
              </div>
              <div className="hidden sm:block">
                <h1 className="text-base md:text-lg font-bold leading-tight">Цифровая безопасность</h1>
                <p className="text-primary-foreground/70 text-xs">Пособие для школьников</p>
              </div>
            </motion.div>

            {/* Десктопное меню (скрывается на мобильных) */}
            <nav className="hidden lg:flex items-center gap-1">
              {/* Разделы пособия - выпадающее меню */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="gap-1.5 text-white/90 hover:text-white hover:bg-white/10 data-[state=open]:bg-white/15">
                    <BookOpen className="w-4 h-4" />
                    Разделы
                    <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56">
                  {SECTIONS.map((section) => (
                    <DropdownMenuItem 
                      key={section.id}
                      onClick={() => document.getElementById('sections')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                      className="gap-3 cursor-pointer"
                    >
                      <span className="text-lg">{section.emoji}</span>
                      <span>{section.title}</span>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Тренажёры - выпадающее меню */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="gap-1.5 text-white/90 hover:text-white hover:bg-white/10 data-[state=open]:bg-white/15">
                    <Gamepad2 className="w-4 h-4" />
                    Тренажёры
                    <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56">
                  {MINI_GAMES.map((game) => (
                    <DropdownMenuItem 
                      key={game.id}
                      onClick={() => document.getElementById('trainers')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                      className="gap-3 cursor-pointer"
                    >
                      <span className="text-lg">{game.emoji}</span>
                      <div>
                        <div>{game.title}</div>
                        <div className="text-xs text-muted-foreground">{game.description}</div>
                      </div>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Финальное испытание - выделенная кнопка */}
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => document.getElementById('final')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                className="gap-1.5 text-white/90 hover:text-white hover:bg-white/10"
              >
                <Flame className="w-4 h-4 text-orange-300" />
                Финал
                {progress.finalChallengeCompleted && (
                  <Badge className="bg-green-500 text-white text-[10px] px-1.5 py-0 ml-1">✓</Badge>
                )}
              </Button>

              <Separator orientation="vertical" className="h-6 mx-2 bg-white/20" />

              {/* Настройки - скрытое админ меню */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="gap-1.5 text-white/70 hover:text-white hover:bg-white/10">
                    <Settings className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => navigateTo('login-admin')} className="gap-2 cursor-pointer">
                    <Shield className="w-4 h-4 text-primary" />
                    Админ-панель
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigateTo('login-teacher')} className="gap-2 cursor-pointer">
                    <GraduationCap className="w-4 h-4 text-primary" />
                    Панель учителя
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={resetProgress} className="gap-2 cursor-pointer text-red-600">
                    <RefreshCw className="w-4 h-4" />
                    Сбросить прогресс
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </nav>

            {/* Информация о пользователе и мобильное меню */}
            <div className="flex items-center gap-2 md:gap-3">
              {/* Класс */}
              <div className="flex items-center gap-1.5 bg-white/10 rounded-lg px-2.5 py-1.5">
                <GraduationCap className="w-4 h-4 text-white/60 hidden sm:block" />
                <span className="text-sm font-semibold">{selectedClass}</span>
              </div>
              
              {/* Очки */}
              <div className="flex items-center gap-1.5 bg-amber-500/20 rounded-lg px-2.5 py-1.5">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span className="text-sm font-bold">{progress.totalScore}</span>
              </div>

              {/* Мобильное меню */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="lg:hidden text-white/90 hover:text-white hover:bg-white/10">
                    <Menu className="w-5 h-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-80">
                  <SheetHeader>
                    <SheetTitle className="flex items-center gap-2">
                      <span className="text-xl">🛡️</span>
                      Меню
                    </SheetTitle>
                    <SheetDescription>
                      Навигация по интерактивному пособию
                    </SheetDescription>
                  </SheetHeader>
                  
                  <div className="mt-6 space-y-4">
                    {/* Разделы */}
                    <div>
                      <h3 className="text-sm font-semibold text-muted-foreground mb-2 px-2">Разделы пособия</h3>
                      <div className="space-y-1">
                        {SECTIONS.map((section) => (
                          <SheetClose key={section.id} asChild>
                            <Button
                              variant="ghost"
                              className="w-full justify-start gap-3 h-auto py-3"
                              onClick={() => document.getElementById('sections')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                            >
                              <span className="text-xl">{section.emoji}</span>
                              <div className="text-left">
                                <div className="font-medium">{section.title}</div>
                                <div className="text-xs text-muted-foreground">{section.description}</div>
                              </div>
                            </Button>
                          </SheetClose>
                        ))}
                      </div>
                    </div>

                    <Separator />

                    {/* Тренажёры */}
                    <div>
                      <h3 className="text-sm font-semibold text-muted-foreground mb-2 px-2">Тренажёры и симуляторы</h3>
                      <div className="space-y-1">
                        {MINI_GAMES.map((game) => (
                          <SheetClose key={game.id} asChild>
                            <Button
                              variant="ghost"
                              className="w-full justify-start gap-3"
                              onClick={() => document.getElementById('trainers')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                            >
                              <span className="text-lg">{game.emoji}</span>
                              <span>{game.title}</span>
                            </Button>
                          </SheetClose>
                        ))}
                      </div>
                    </div>

                    <Separator />

                    {/* Финальное испытание */}
                    <SheetClose asChild>
                      <Button
                        className="w-full gap-2 bg-gradient-to-r from-violet-500 to-purple-500 hover:from-violet-600 hover:to-purple-600"
                        onClick={() => document.getElementById('final')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                      >
                        <Flame className="w-5 h-5" />
                        Финальное испытание
                        {progress.finalChallengeCompleted && <Badge className="bg-green-500 text-white ml-2">✓ Пройдено</Badge>}
                      </Button>
                    </SheetClose>

                    <Separator />

                    {/* Администрирование */}
                    <div>
                      <h3 className="text-sm font-semibold text-muted-foreground mb-2 px-2">Администрирование</h3>
                      <div className="space-y-1">
                        <SheetClose asChild>
                          <Button variant="outline" className="w-full justify-start gap-2" onClick={() => navigateTo('login-admin')}>
                            <Shield className="w-4 h-4" />
                            Админ-панель
                          </Button>
                        </SheetClose>
                        <SheetClose asChild>
                          <Button variant="outline" className="w-full justify-start gap-2" onClick={() => navigateTo('login-teacher')}>
                            <GraduationCap className="w-4 h-4" />
                            Панель учителя
                          </Button>
                        </SheetClose>
                      </div>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto px-4 md:px-6 py-6 w-full">

        {/* Статистика */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <Card className="border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50">
            <CardHeader className="pb-2">
              <CardTitle className="text-amber-700 text-base flex items-center gap-2">
                <span>📊</span> Статистика мошенничества 2025
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                <StatsCard value="134 млрд ₽" label="ущерб по России" icon={AlertTriangle} color="red" />
                <StatsCard value="850 млн ₽" label="атаки на детей" icon={Target} color="red" />
                <StatsCard value="2,3 млрд ₽" label="ущерб в ЧО" icon={Info} color="amber" />
                <StatsCard value="в 1,5 раза" label="рост лудомании" icon={TrendingUp} color="rose" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3 space-y-6">
            {/* Разделы пособия - ПЕРВЫЕ! */}
            <div id="sections" className="scroll-mt-20">
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-primary" />
                Разделы пособия
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3">
                {SECTIONS.map((section) => (
                  <div key={section.id} id={`section-${section.id}`} className="scroll-mt-20">
                    <SectionCard section={section} progress={progress} onClick={() => { setCurrentSection(section.id); navigateTo('section') }} />
                  </div>
                ))}
              </div>
            </div>

            {/* Тренажёры и симуляторы - ПОСЛЕ РАЗДЕЛОВ! */}
            <div id="trainers" className="scroll-mt-20">
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <Gamepad2 className="w-5 h-5 text-primary" />
                Тренажёры и симуляторы
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3">
                {MINI_GAMES.map((game) => (
                  <div key={game.id} id={`game-${game.id}`} className="scroll-mt-20">
                    <MiniGameCard
                      game={game}
                      completedScore={progress.completedGames[game.id]}
                      onClick={() => { setCurrentGame(game.id); navigateTo('game') }}
                    />
                  </div>
                ))}
                {/* Финальное испытание - плитка */}
                <motion.div 
                  id="final" 
                  className="scroll-mt-20" 
                  initial={{ opacity: 0, y: 20 }} 
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.02 }} 
                  whileTap={{ scale: 0.98 }}
                  onClick={() => { setCurrentGame('final-challenge'); navigateTo('game') }}
                >
                  <Card className={cn(
                    "cursor-pointer overflow-hidden hover:shadow-lg transition-all h-full",
                    progress.finalChallengeCompleted 
                      ? "border-green-300 bg-gradient-to-br from-green-50 to-emerald-50"
                      : "border-violet-300 bg-gradient-to-br from-violet-50 to-purple-50"
                  )}>
                    <div className="h-1.5 md:h-2 bg-gradient-to-r from-violet-400 to-purple-400" />
                    <CardContent className="p-3 md:p-4">
                      <div className="flex items-center gap-2 md:gap-3">
                        <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-xl md:text-2xl text-white shadow shrink-0">
                          🕵️
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold text-sm md:text-base leading-tight">Финальное испытание</div>
                          <div className="text-[10px] md:text-xs text-muted-foreground line-clamp-1">Расследование утечки данных</div>
                        </div>
                        {progress.finalChallengeCompleted ? (
                          <Badge className="bg-green-500 text-white text-[10px] md:text-xs px-1.5">✓</Badge>
                        ) : (
                          <Badge variant="outline" className="border-violet-300 text-violet-600 text-[10px] px-1.5">+100</Badge>
                        )}
                        <ChevronRight className="w-4 h-4 md:w-5 md:h-5 text-muted-foreground shrink-0" />
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Сайдбар - реорганизован для мобильных */}
          <div className="space-y-4 md:space-y-6">
            {/* Ряд 1: Ранг + Сертификаты */}
            <div className="grid grid-cols-2 gap-2 md:gap-4">
              {/* Мини-ранг */}
              <Card className="overflow-hidden">
                <CardHeader className="pb-1 p-3 md:p-4">
                  <CardTitle className="text-sm md:text-lg flex items-center gap-1 md:gap-2">
                    <BarChart3 className="w-4 h-4 md:w-5 md:h-5" />
                    <span className="hidden md:inline">Твой ранг</span>
                    <span className="md:hidden">Ранг</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-3 md:p-4 pt-0">
                  {(() => {
                    const currentRank = [...RANKS].reverse().find(r => progress.totalScore >= r.minScore) || RANKS[0]
                    const nextRank = RANKS.find(r => r.minScore > progress.totalScore)
                    const rankProgress = nextRank ? ((progress.totalScore - currentRank.minScore) / (nextRank.minScore - currentRank.minScore)) * 100 : 100
                    return (
                      <>
                        <div className={cn(
                          "flex items-center gap-2 md:gap-3 p-2 md:p-3 rounded-xl bg-gradient-to-r text-white",
                          currentRank.color
                        )}>
                          <span className="text-2xl md:text-3xl">{currentRank.icon}</span>
                          <div className="min-w-0">
                            <div className="font-bold text-sm md:text-base truncate">{currentRank.title}</div>
                            <div className="text-[10px] md:text-sm opacity-80 hidden md:block">{currentRank.name}</div>
                          </div>
                        </div>
                        <div className="text-center mt-2">
                          <div className="text-xl md:text-2xl font-bold text-primary">{progress.totalScore}</div>
                          <div className="text-[10px] md:text-xs text-muted-foreground">очков</div>
                        </div>
                        {nextRank && (
                          <Progress value={rankProgress} className="h-1 md:h-1.5 mt-2" />
                        )}
                      </>
                    )
                  })()}
                </CardContent>
              </Card>

              {/* Мини-сертификаты */}
              <Card>
                <CardHeader className="pb-1 p-3 md:p-4">
                  <CardTitle className="text-sm md:text-lg flex items-center gap-1 md:gap-2">
                    <Award className="w-4 h-4 md:w-5 md:h-5" />
                    <span className="hidden md:inline">Сертификаты</span>
                    <span className="md:hidden">Серт.</span>
                  </CardTitle>
                  <Progress value={(progress.certificates.length / CERTIFICATES.length) * 100} className="h-1" />
                </CardHeader>
                <CardContent className="p-3 md:p-4 pt-0">
                  <div className="grid grid-cols-4 gap-1">
                    {CERTIFICATES.slice(0, 8).map((cert) => {
                      const isEarned = progress.certificates.includes(cert.id) || 
                        progress.certificates.some(c => c.includes(cert.id.split('-')[0]))
                      return (
                        <div key={cert.id} className={cn(
                          "aspect-square rounded-lg flex items-center justify-center text-sm md:text-lg",
                          isEarned
                            ? "bg-gradient-to-br from-amber-400 to-amber-500 shadow-sm"
                            : "bg-gray-100 text-gray-300 border border-dashed border-gray-200"
                        )}>
                          {isEarned ? cert.icon : '🔒'}
                        </div>
                      )
                    })}
                  </div>
                  <div className="text-[10px] md:text-xs text-muted-foreground text-center mt-2">
                    {progress.certificates.length}/{CERTIFICATES.length}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Ряд 2: Задания дня + Достижения */}
            <div className="grid grid-cols-2 gap-2 md:gap-4">
              {/* Мини-задания дня */}
              <Card className="border-green-200">
                <CardHeader className="pb-1 p-3 md:p-4">
                  <CardTitle className="text-sm md:text-lg flex items-center gap-1 md:gap-2">
                    <Calendar className="w-4 h-4 md:w-5 md:h-5 text-green-500" />
                    <span className="hidden md:inline">Задания дня</span>
                    <span className="md:hidden">Задания</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-3 md:p-4 pt-0">
                  {(() => {
                    const today = new Date().toISOString().split('T')[0]
                    const safeTasks = progress.dailyTasks || []
                    const todayTasks = safeTasks.filter(t => t.date === today)
                    const displayTasks = todayTasks.length > 0 
                      ? todayTasks 
                      : DAILY_TASKS_TEMPLATES.map(t => ({ ...t, progress: 0, completed: false, date: today }))
                    const completedCount = displayTasks.filter(t => t.completed).length
                    return (
                      <>
                        <div className="flex items-center justify-between mb-2">
                          <div className="text-2xl md:text-3xl font-bold text-green-600">{completedCount}</div>
                          <div className="text-xs text-muted-foreground">из {displayTasks.length}</div>
                        </div>
                        <Progress value={(completedCount / displayTasks.length) * 100} className="h-1.5" />
                        <div className="text-[10px] md:text-xs text-muted-foreground text-center mt-2">
                          {completedCount === displayTasks.length ? '✅ Все выполнены!' : 'Выполни сегодня'}
                        </div>
                      </>
                    )
                  })()}
                </CardContent>
              </Card>

              {/* Мини-достижения */}
              <Card>
                <CardHeader className="pb-1 p-3 md:p-4">
                  <CardTitle className="text-sm md:text-lg flex items-center gap-1 md:gap-2">
                    <Trophy className="w-4 h-4 md:w-5 md:h-5 text-amber-500" />
                    <span className="hidden md:inline">Достижения</span>
                    <span className="md:hidden">Достиж.</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-3 md:p-4 pt-0">
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-2xl md:text-3xl font-bold text-amber-600">{progress.achievements.length}</div>
                    <div className="text-xs text-muted-foreground">из {ACHIEVEMENTS.length}</div>
                  </div>
                  <Progress value={(progress.achievements.length / ACHIEVEMENTS.length) * 100} className="h-1.5" />
                  <div className="grid grid-cols-4 gap-1 mt-2">
                    {ACHIEVEMENTS.slice(0, 8).map((ach) => {
                      const isEarned = progress.achievements.includes(ach.id)
                      return (
                        <div key={ach.id} className={cn(
                          "aspect-square rounded-lg flex items-center justify-center text-sm",
                          isEarned ? "" : "opacity-40 grayscale"
                        )}>
                          {isEarned ? ach.icon : '🔒'}
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Контакты Челябинска */}
            <ChelyabinskContactsCard />
            
            {/* Настройки доступности */}
            <Card className="border-purple-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Eye className="w-5 h-5 text-purple-500" />
                  Доступность
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <button
                  onClick={() => toggleAccessibility('largeText')}
                  className={cn(
                    "w-full flex items-center justify-between p-3 rounded-lg border transition-all",
                    accessibilitySettings.largeText 
                      ? "bg-purple-100 border-purple-300" 
                      : "bg-gray-50 border-gray-200 hover:bg-gray-100"
                  )}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🔤</span>
                    <span className="text-sm">Крупный шрифт</span>
                  </div>
                  {accessibilitySettings.largeText && <Check className="w-4 h-4 text-purple-600" />}
                </button>
                
                <button
                  onClick={() => toggleAccessibility('highContrast')}
                  className={cn(
                    "w-full flex items-center justify-between p-3 rounded-lg border transition-all",
                    accessibilitySettings.highContrast 
                      ? "bg-purple-100 border-purple-300" 
                      : "bg-gray-50 border-gray-200 hover:bg-gray-100"
                  )}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">◐</span>
                    <span className="text-sm">Высокий контраст</span>
                  </div>
                  {accessibilitySettings.highContrast && <Check className="w-4 h-4 text-purple-600" />}
                </button>
                
                <button
                  onClick={() => toggleAccessibility('reducedMotion')}
                  className={cn(
                    "w-full flex items-center justify-between p-3 rounded-lg border transition-all",
                    accessibilitySettings.reducedMotion 
                      ? "bg-purple-100 border-purple-300" 
                      : "bg-gray-50 border-gray-200 hover:bg-gray-100"
                  )}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🎭</span>
                    <span className="text-sm">Уменьшить анимации</span>
                  </div>
                  {accessibilitySettings.reducedMotion && <Check className="w-4 h-4 text-purple-600" />}
                </button>
              </CardContent>
            </Card>
            
            {/* Сброс прогресса */}
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="sm" onClick={resetProgress} className="w-full text-muted-foreground">
                    <RefreshCw className="w-4 h-4 mr-2" /> Сбросить прогресс
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Удалить весь прогресс и начать заново</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>

        {/* Разработчик */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-6">
          <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
            <CardContent className="pt-4 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-xl">👩‍🏫</div>
                <div>
                  <h4 className="font-semibold text-sm">Разработчик пособия</h4>
                  <p className="text-xs text-muted-foreground">Помаркова Л.В., зам. директора по ИОП, МБОУ «Школа-интернат спортивного профиля г.Челябинска»</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </main>

      <footer className="bg-muted/50 border-t mt-auto py-4 px-4 md:px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-xl">🛡️</span>
            <span className="font-semibold">Цифровая безопасность</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <span>📍 Челябинск</span><span>•</span><span>2026</span><span>•</span><span>Для образовательных целей</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
