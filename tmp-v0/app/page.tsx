'use client'

import React from "react"

import { useState } from 'react'
import { Bell, Code2, Home, Layers, Plus, Search, Settings, Sparkles, User } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'

type View = 'dashboard' | 'explore' | 'create' | 'profile' | 'settings'
type Category = '스터디' | '프로젝트' | '공모전'

interface Project {
  id: number
  title: string
  category: Category
  aiInsight: string
  techStack: string[]
  matchPercentage: number
  description: string
}

const mockProjects: Project[] = [
  {
    id: 1,
    title: 'AI 기반 주식 분석 웹 서비스 팀원 모집',
    category: '프로젝트',
    aiInsight: 'Python 백엔드 개발자 2명 모집. 데이터 분석 경험 우대하며, 3개월 내 MVP 출시 목표입니다.',
    techStack: ['Django', 'React', 'Pandas'],
    matchPercentage: 95,
    description: '머신러닝 기반 주식 예측 알고리즘을 활용한 웹 서비스 개발',
  },
  {
    id: 2,
    title: '알고리즘 코딩 테스트 스터디',
    category: '스터디',
    aiInsight: '매주 화/목 저녁 온라인 모임. 백준/프로그래머스 문제 풀이 후 코드 리뷰 진행. 초급자 환영합니다.',
    techStack: ['Python', 'JavaScript'],
    matchPercentage: 88,
    description: '주 2회 알고리즘 문제 풀이 및 코드 리뷰',
  },
  {
    id: 3,
    title: '2024 대학생 앱 개발 공모전',
    category: '공모전',
    aiInsight: '모바일 앱 개발 경험 필수. 기획부터 개발까지 2개월 일정으로 진행되며, 우수팀 시드 투자 기회 제공.',
    techStack: ['React Native', 'Firebase', 'Node.js'],
    matchPercentage: 82,
    description: '혁신적인 모바일 앱 아이디어로 경쟁하는 공모전',
  },
  {
    id: 4,
    title: 'SaaS 스타트업 풀스택 개발자 구함',
    category: '프로젝트',
    aiInsight: 'Next.js와 PostgreSQL 경험 필수. 초기 스타트업으로 스톡옵션 제공하며, 빠른 성장 기회를 원하는 분 우대.',
    techStack: ['Next.js', 'TypeScript', 'PostgreSQL'],
    matchPercentage: 76,
    description: 'B2B SaaS 제품 개발을 위한 풀스택 개발자 채용',
  },
]

const getTechColor = (tech: string): string => {
  const colorMap: Record<string, string> = {
    React: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    'Node.js': 'bg-green-500/20 text-green-300 border-green-500/30',
    WebSocket: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    MongoDB: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    Python: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
    TensorFlow: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
    Jupyter: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    'Next.js': 'bg-slate-500/20 text-slate-300 border-slate-500/30',
    OpenAI: 'bg-teal-500/20 text-teal-300 border-teal-500/30',
    Tailwind: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
    Unity: 'bg-gray-500/20 text-gray-300 border-gray-500/30',
    'C#': 'bg-violet-500/20 text-violet-300 border-violet-500/30',
    Firebase: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
    Go: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
    PostgreSQL: 'bg-blue-400/20 text-blue-200 border-blue-400/30',
  }
  return colorMap[tech] || 'bg-gray-500/20 text-gray-300 border-gray-500/30'
}

const getCategoryColor = (category: Category): string => {
  const colorMap: Record<Category, string> = {
    '스터디': 'bg-blue-500/20 text-blue-300 border-blue-500/50',
    '프로젝트': 'bg-indigo-500/20 text-indigo-300 border-indigo-500/50',
    '공모전': 'bg-purple-500/20 text-purple-300 border-purple-500/50',
  }
  return colorMap[category]
}

export default function BuildHighPlatform() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [currentView, setCurrentView] = useState<View>('dashboard')
  const [activeNav, setActiveNav] = useState('대시보드 홈')
  const [searchQuery, setSearchQuery] = useState('')
  
  // Create project form state
  const [projectTitle, setProjectTitle] = useState('')
  const [projectCategory, setProjectCategory] = useState<Category>('프로젝트')
  const [projectDescription, setProjectDescription] = useState('')
  
  // User profile state
  const [userName, setUserName] = useState('김개발')
  const [userBio, setUserBio] = useState('풀스택 개발자 | React & Node.js 전문')
  const [userTechStack, setUserTechStack] = useState(['React', 'Node.js', 'TypeScript', 'PostgreSQL'])
  
  // Login form state
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')

  // Extract tech tags from description
  const extractedTags = projectDescription
    .match(/\b(React|Node\.js|Python|Go|PostgreSQL|MongoDB|Next\.js|TypeScript|Tailwind|WebSocket|Unity|Firebase|TensorFlow|OpenAI)\b/gi)
    ?.filter((tag, index, self) => self.indexOf(tag) === index) || []

  // AI suggestions based on description
  const getAISuggestions = (): string[] => {
    const suggestions: string[] = []
    const desc = projectDescription.toLowerCase()
    
    if ((desc.includes('백엔드') || desc.includes('backend') || desc.includes('api')) && !desc.includes('데이터베이스') && !desc.includes('database')) {
      suggestions.push('백엔드 내용이 있지만 DB 언급이 없네요. PostgreSQL이나 MongoDB 태그를 추가해 볼까요?')
    }
    if ((desc.includes('프론트엔드') || desc.includes('frontend')) && !desc.includes('css') && !desc.includes('tailwind')) {
      suggestions.push('UI 스타일링 프레임워크를 추가하면 좋을 것 같아요. Tailwind CSS를 고려해보세요.')
    }
    if ((desc.includes('실시간') || desc.includes('real-time')) && !desc.includes('websocket')) {
      suggestions.push('실시간 기능을 구현하려면 WebSocket 같은 기술이 필요합니다.')
    }
    if ((desc.includes('인증') || desc.includes('auth') || desc.includes('로그인')) && !desc.includes('보안') && !desc.includes('security')) {
      suggestions.push('인증 시스템 구현 시 보안 관련 내용도 함께 명시하면 좋습니다.')
    }
    
    return suggestions
  }

  const filteredProjects = mockProjects.filter(project =>
    project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.techStack.some(tech => tech.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  const handleNavClick = (item: string) => {
    setActiveNav(item)
    if (item === '대시보드 홈') {
      setCurrentView('dashboard')
    } else if (item === '프로젝트 탐색') {
      setCurrentView('explore')
    } else if (item === '새 프로젝트 만들기') {
      setCurrentView('create')
    } else if (item === '내 기술 프로필') {
      setCurrentView('profile')
    } else if (item === '설정') {
      setCurrentView('settings')
    }
  }
  
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Simple mock login
    if (loginEmail && loginPassword) {
      setIsLoggedIn(true)
    }
  }

  // Login Screen
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-1 text-center">
            <div className="flex justify-center mb-4">
              <div className="flex items-center gap-2">
                <Code2 className="h-10 w-10 text-primary" />
                <h1 className="text-3xl font-bold">Build-High</h1>
              </div>
            </div>
            <CardTitle className="text-2xl">로그인</CardTitle>
            <CardDescription>계정에 로그인하여 프로젝트를 시작하세요</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">
                  이메일
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-medium">
                  비밀번호
                </label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  required
                />
              </div>
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded border-border" />
                  <span className="text-muted-foreground">로그인 상태 유지</span>
                </label>
                <a href="#" className="text-primary hover:underline">
                  비밀번호 찾기
                </a>
              </div>
              <Button type="submit" className="w-full" size="lg">
                로그인
              </Button>
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <Separator />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">또는</span>
                </div>
              </div>
              <Button type="button" variant="outline" className="w-full bg-transparent" size="lg">
                회원가입
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-background text-foreground">
      {/* Sidebar */}
      <aside className="w-64 border-r border-sidebar-border bg-sidebar flex flex-col">
        <div className="p-6 border-b border-sidebar-border">
          <div className="flex items-center gap-2">
            <Code2 className="h-8 w-8 text-primary" />
            <h1 className="text-xl font-bold text-sidebar-foreground">Build-High</h1>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {[
            { icon: Home, label: '대시보드 홈' },
            { icon: Layers, label: '프로젝트 탐색' },
            { icon: Plus, label: '새 프로젝트 만들기' },
            { icon: User, label: '내 기술 프로필' },
            { icon: Settings, label: '설정' },
          ].map(({ icon: Icon, label }) => (
            <button
              key={label}
              onClick={() => handleNavClick(label)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                activeNav === label
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent/50'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="text-sm font-medium">{label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          <div className="flex items-center gap-3 px-3 py-2">
            <Avatar>
              <AvatarFallback className="bg-primary text-primary-foreground">김개</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground">김개발 님</p>
              <p className="text-xs text-sidebar-foreground/60 truncate">kim.dev@example.com</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="h-16 border-b border-border bg-card px-6 flex items-center justify-between">
          <div className="flex items-center flex-1 max-w-xl gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="관심 기술 스택 검색 (예: React, Spring...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
            </Button>
            <Button onClick={() => setCurrentView('create')} className="gap-2">
              <Plus className="h-4 w-4" />
              글쓰기
            </Button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6">
          {currentView === 'dashboard' ? (
            // Dashboard Home View
            <div className="space-y-6 max-w-7xl mx-auto">
              <div className="mb-6">
                <h2 className="text-3xl font-bold mb-2">안녕하세요, {userName} 님!</h2>
                <p className="text-muted-foreground">오늘도 멋진 프로젝트를 시작해보세요</p>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription className="text-xs">내 프로젝트</CardDescription>
                    <CardTitle className="text-2xl">3개</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">진행 중</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription className="text-xs">받은 제안</CardDescription>
                    <CardTitle className="text-2xl">12건</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">새로운 제안</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription className="text-xs">프로필 조회</CardDescription>
                    <CardTitle className="text-2xl">89회</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">이번 주</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription className="text-xs">매칭 점수</CardDescription>
                    <CardTitle className="text-2xl">92%</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">평균</p>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Activity */}
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>최근 활동</CardTitle>
                    <CardDescription>나의 최근 프로젝트 활동</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { action: '새 프로젝트 생성', project: 'AI 챗봇 개발', time: '2시간 전' },
                      { action: '팀원 제안 수락', project: '알고리즘 스터디', time: '5시간 전' },
                      { action: '프로필 업데이트', project: '기술 스택 추가', time: '1일 전' },
                    ].map((activity, i) => (
                      <div key={i} className="flex items-start gap-3 pb-3 border-b border-border last:border-0 last:pb-0">
                        <div className="h-2 w-2 rounded-full bg-primary mt-2" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium">{activity.action}</p>
                          <p className="text-sm text-muted-foreground">{activity.project}</p>
                        </div>
                        <span className="text-xs text-muted-foreground whitespace-nowrap">{activity.time}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>추천 프로젝트</CardTitle>
                    <CardDescription>내 기술 스택에 맞는 프로젝트</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {mockProjects.slice(0, 3).map((project) => (
                      <div key={project.id} className="p-3 rounded-lg border border-border hover:border-primary/50 transition-colors cursor-pointer">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h4 className="font-medium text-sm line-clamp-1">{project.title}</h4>
                          <Badge variant="outline" className="text-xs">{project.matchPercentage}%</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-2 mb-2">{project.description}</p>
                        <div className="flex flex-wrap gap-1">
                          {project.techStack.slice(0, 3).map((tech) => (
                            <Badge key={tech} variant="outline" className={`text-xs ${getTechColor(tech)}`}>
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          ) : currentView === 'explore' ? (
            <div className="space-y-6 max-w-7xl mx-auto">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription className="text-xs">활성 엔지니어 수</CardDescription>
                    <CardTitle className="text-3xl">1,240명</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">↑ 지난주 대비</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription className="text-xs">진행 중인 프로젝트</CardDescription>
                    <CardTitle className="text-3xl">385개</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">현재 활성 중</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-3">
                    <CardDescription className="text-xs">AI 매칭 성공률</CardDescription>
                    <CardTitle className="text-3xl">92%</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">높은 정확도</p>
                  </CardContent>
                </Card>
              </div>

              {/* Project Feed */}
              <div>
                <h2 className="text-2xl font-bold mb-4">프로젝트 탐색</h2>
                <div className="grid gap-4">
                  {filteredProjects.map((project) => (
                    <Card key={project.id} className="group hover:border-primary/50 transition-colors">
                      <CardHeader>
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 space-y-1">
                            <div className="flex items-center gap-2">
                              <CardTitle className="text-xl">{project.title}</CardTitle>
                              <Badge variant="outline" className={getCategoryColor(project.category)}>
                                {project.category}
                              </Badge>
                            </div>
                            <CardDescription>{project.description}</CardDescription>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <div className="text-right">
                              <div className="text-2xl font-bold text-primary">{project.matchPercentage}%</div>
                              <div className="text-xs text-muted-foreground">매칭</div>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      
                      <CardContent className="space-y-4">
                        {/* AI Insight */}
                        <div className="relative p-4 rounded-lg bg-primary/5 border border-primary/20">
                          <div className="flex items-start gap-3">
                            <Sparkles className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                            <div className="flex-1 space-y-1">
                              <p className="text-xs font-semibold text-primary">💡 AI 3줄 요약</p>
                              <p className="text-sm leading-relaxed text-foreground/90">{project.aiInsight}</p>
                            </div>
                          </div>
                        </div>

                        {/* Tech Stack */}
                        <div className="space-y-2">
                          <p className="text-xs font-semibold text-muted-foreground">기술 스택</p>
                          <div className="flex flex-wrap gap-2">
                            {project.techStack.map((tech) => (
                              <Badge key={tech} variant="outline" className={getTechColor(tech)}>
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button className="flex-1 bg-transparent" variant="outline">
                            저장
                          </Button>
                          <Button className="flex-1">
                            지원하기
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          ) : currentView === 'create' ? (
            // AI-Powered Editor View
            <div className="max-w-7xl mx-auto">
              <div className="mb-6">
                <h2 className="text-2xl font-bold">새 프로젝트 만들기</h2>
                <p className="text-muted-foreground">AI 비서가 프로젝트 글을 최적화하는데 도움을 드립니다</p>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                {/* Left: Input Form */}
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>프로젝트 상세</CardTitle>
                      <CardDescription>프로젝트 정보를 입력해주세요</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <label htmlFor="title" className="text-sm font-medium">
                          제목
                        </label>
                        <Input
                          id="title"
                          placeholder="제목을 입력하세요"
                          value={projectTitle}
                          onChange={(e) => setProjectTitle(e.target.value)}
                        />
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="category" className="text-sm font-medium">
                          카테고리
                        </label>
                        <Select value={projectCategory} onValueChange={(value) => setProjectCategory(value as Category)}>
                          <SelectTrigger id="category">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="스터디">스터디</SelectItem>
                            <SelectItem value="프로젝트">프로젝트</SelectItem>
                            <SelectItem value="공모전">공모전</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="description" className="text-sm font-medium">
                          상세 설명
                        </label>
                        <Textarea
                          id="description"
                          placeholder="프로젝트 내용, 목표, 필요 역량 등을 자유롭게 적어주세요..."
                          value={projectDescription}
                          onChange={(e) => setProjectDescription(e.target.value)}
                          rows={8}
                          className="resize-none"
                        />
                      </div>

                      <Button className="w-full gap-2">
                        <Sparkles className="h-4 w-4" />
                        프로젝트 게시하기
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                {/* Right: AI Assistant Panel */}
                <div className="space-y-6">
                  <Card className="border-primary/20">
                    <CardHeader>
                      <div className="flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-primary" />
                        <CardTitle>🤖 Build-High AI 비서</CardTitle>
                      </div>
                      <CardDescription>실시간 인사이트 및 제안</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Real-time Tags */}
                      <div className="space-y-3">
                        <h3 className="text-sm font-semibold">실시간 추출 태그</h3>
                        {extractedTags.length > 0 ? (
                          <div className="flex flex-wrap gap-2">
                            {extractedTags.map((tag) => (
                              <Badge key={tag} variant="outline" className={getTechColor(tag)}>
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        ) : (
                          <p className="text-sm text-muted-foreground">
                            내용을 입력하시면 관련 기술 태그가 자동으로 추출됩니다...
                          </p>
                        )}
                      </div>

                      <Separator />

                      {/* Optimization Guide */}
                      <div className="space-y-3">
                        <h3 className="text-sm font-semibold">최적화 가이드 (누락 정보)</h3>
                        {getAISuggestions().length > 0 ? (
                          <div className="space-y-2">
                            {getAISuggestions().map((suggestion, index) => (
                              <div key={index} className="p-3 rounded-lg bg-primary/5 border border-primary/20">
                                <p className="text-sm leading-relaxed">{suggestion}</p>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-sm text-muted-foreground">
                            {projectDescription
                              ? '좋아요! 현재 최적화 제안 사항이 없습니다.'
                              : '내용을 입력하시면 AI 기반 제안을 받을 수 있습니다...'}
                          </p>
                        )}
                      </div>

                      <Separator />

                      {/* Live Preview */}
                      <div className="space-y-3">
                        <h3 className="text-sm font-semibold">실시간 피드 미리보기</h3>
                        {projectTitle || projectDescription ? (
                          <Card className="border-primary/20">
                            <CardHeader>
                              <div className="flex items-start justify-between gap-4">
                                <div className="flex-1 space-y-1">
                                  <div className="flex items-center gap-2">
                                    <CardTitle className="text-base">
                                      {projectTitle || '프로젝트 제목'}
                                    </CardTitle>
                                    <Badge variant="outline" className={getCategoryColor(projectCategory)}>
                                      {projectCategory}
                                    </Badge>
                                  </div>
                                  <CardDescription className="text-xs line-clamp-2">
                                    {projectDescription || '프로젝트 설명이 여기에 표시됩니다...'}
                                  </CardDescription>
                                </div>
                              </div>
                            </CardHeader>
                            {extractedTags.length > 0 && (
                              <CardContent>
                                <div className="flex flex-wrap gap-1.5">
                                  {extractedTags.map((tech) => (
                                    <Badge key={tech} variant="outline" className={`text-xs ${getTechColor(tech)}`}>
                                      {tech}
                                    </Badge>
                                  ))}
                                </div>
                              </CardContent>
                            )}
                          </Card>
                        ) : (
                          <p className="text-sm text-muted-foreground">
                            폼을 작성하시면 실시간 미리보기가 표시됩니다...
                          </p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          ) : currentView === 'profile' ? (
            // My Tech Profile View
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="mb-6">
                <h2 className="text-2xl font-bold">내 기술 프로필</h2>
                <p className="text-muted-foreground">다른 개발자들에게 보여질 나의 프로필입니다</p>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>기본 정보</CardTitle>
                  <CardDescription>프로필 기본 정보를 관리하세요</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-6">
                    <Avatar className="h-20 w-20">
                      <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                        {userName.substring(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="space-y-2">
                      <Button variant="outline" size="sm" className="bg-transparent">
                        프로필 사진 변경
                      </Button>
                      <p className="text-xs text-muted-foreground">JPG, PNG 형식 (최대 2MB)</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="profile-name" className="text-sm font-medium">
                      이름
                    </label>
                    <Input
                      id="profile-name"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="profile-bio" className="text-sm font-medium">
                      자기소개
                    </label>
                    <Textarea
                      id="profile-bio"
                      value={userBio}
                      onChange={(e) => setUserBio(e.target.value)}
                      rows={3}
                      placeholder="간단한 자기소개를 입력하세요"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>기술 스택</CardTitle>
                  <CardDescription>내가 다룰 수 있는 기술들을 관리하세요</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {userTechStack.map((tech) => (
                      <Badge key={tech} variant="outline" className={getTechColor(tech)}>
                        {tech}
                        <button
                          onClick={() => setUserTechStack(userTechStack.filter(t => t !== tech))}
                          className="ml-2 hover:text-destructive"
                        >
                          ×
                        </button>
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Input placeholder="새로운 기술 추가 (예: React, Python...)" />
                    <Button>추가</Button>
                  </div>
                  <div className="pt-4">
                    <p className="text-sm font-medium mb-3">추천 기술 스택</p>
                    <div className="flex flex-wrap gap-2">
                      {['Django', 'Go', 'MongoDB', 'TensorFlow', 'Unity'].map((tech) => (
                        <Badge
                          key={tech}
                          variant="outline"
                          className={`cursor-pointer ${getTechColor(tech)}`}
                          onClick={() => !userTechStack.includes(tech) && setUserTechStack([...userTechStack, tech])}
                        >
                          + {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>포트폴리오 & 링크</CardTitle>
                  <CardDescription>외부 링크를 추가하세요</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { label: 'GitHub', placeholder: 'https://github.com/username' },
                    { label: '개인 웹사이트', placeholder: 'https://yoursite.com' },
                    { label: 'LinkedIn', placeholder: 'https://linkedin.com/in/username' },
                  ].map((link) => (
                    <div key={link.label} className="space-y-2">
                      <label className="text-sm font-medium">{link.label}</label>
                      <Input placeholder={link.placeholder} />
                    </div>
                  ))}
                </CardContent>
              </Card>

              <div className="flex justify-end gap-3">
                <Button variant="outline" className="bg-transparent">취소</Button>
                <Button>변경사항 저장</Button>
              </div>
            </div>
          ) : currentView === 'settings' ? (
            // Settings View
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="mb-6">
                <h2 className="text-2xl font-bold">설정</h2>
                <p className="text-muted-foreground">계정 및 앱 설정을 관리하세요</p>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>계정 설정</CardTitle>
                  <CardDescription>이메일 및 비밀번호 관리</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">이메일</label>
                    <Input value="kim.dev@example.com" disabled />
                    <p className="text-xs text-muted-foreground">이메일 변경은 고객센터에 문의하세요</p>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">비밀번호</label>
                    <Button variant="outline" className="w-full bg-transparent">비밀번호 변경</Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>알림 설정</CardTitle>
                  <CardDescription>받고 싶은 알림을 선택하세요</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { label: '새로운 프로젝트 제안', description: '나에게 맞는 프로젝트 제안 알림' },
                    { label: '팀 초대', description: '다른 사용자의 팀 초대 알림' },
                    { label: '댓글 및 답글', description: '내 게시글에 댓글이 달렸을 때' },
                    { label: '주간 리포트', description: '주간 활동 요약 리포트' },
                  ].map((notification) => (
                    <div key={notification.label} className="flex items-center justify-between py-2">
                      <div className="space-y-0.5">
                        <p className="text-sm font-medium">{notification.label}</p>
                        <p className="text-xs text-muted-foreground">{notification.description}</p>
                      </div>
                      <Button variant="outline" size="sm" className="bg-transparent">
                        활성화
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>AI 매칭 설정</CardTitle>
                  <CardDescription>AI 추천 알고리즘 선호도 설정</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">프로젝트 추천 빈도</label>
                    <Select defaultValue="daily">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="realtime">실시간</SelectItem>
                        <SelectItem value="daily">매일</SelectItem>
                        <SelectItem value="weekly">주간</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">최소 매칭 점수</label>
                    <Select defaultValue="70">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="50">50% 이상</SelectItem>
                        <SelectItem value="70">70% 이상</SelectItem>
                        <SelectItem value="80">80% 이상</SelectItem>
                        <SelectItem value="90">90% 이상</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-destructive/50">
                <CardHeader>
                  <CardTitle className="text-destructive">위험 구역</CardTitle>
                  <CardDescription>계정 삭제 및 데이터 초기화</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between py-2">
                    <div className="space-y-0.5">
                      <p className="text-sm font-medium">계정 삭제</p>
                      <p className="text-xs text-muted-foreground">모든 데이터가 영구적으로 삭제됩니다</p>
                    </div>
                    <Button variant="destructive" size="sm" onClick={() => setIsLoggedIn(false)}>
                      로그아웃
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          ) : null}
        </div>
      </main>
    </div>
  )
}
