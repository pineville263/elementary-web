"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import StatsCards from '@/components/posts/StatsCards';
import RecommendPosts from '@/components/posts/RecommendPosts';
import { Plus, Search } from 'lucide-react';

const mockProjects = [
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
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen flex flex-col gap-12 py-6 px-4 md:px-8 max-w-7xl mx-auto">
      <section className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mt-8">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mb-2">팀원을 찾고, AI와 함께 성장하세요</h1>
          <p className="text-lg md:text-xl text-muted-foreground">AI가 제안하는 최적의 프로젝트 & 스터디에서 나와 맞는 팀을 만드세요.</p>
        </div>
        <div className="flex gap-3">
          <Link href="/posts/new" passHref legacyBehavior>
            <Button asChild size="lg">
              <a>팀원 모집하기</a>
            </Button>
          </Link>
          <Button variant="outline" size="lg" className="bg-transparent">
            탐색 시작하기
          </Button>
        </div>
      </section>

      {/* 검색바 */}
      <section className="max-w-xl mx-auto">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="관심 기술 스택으로 모집글 찾기 (예: React, Spring, AI...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 py-6 text-lg"
          />
        </div>
      </section>

      <section>
        <StatsCards />
      </section>

      <section>
        <RecommendPosts projects={mockProjects} />
      </section>
    </div>
  );
}
