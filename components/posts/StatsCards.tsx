import { Card, CardHeader, CardDescription, CardTitle, CardContent } from '@/components/ui/card';

export default function StatsCards() {
  return (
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
  );
}
