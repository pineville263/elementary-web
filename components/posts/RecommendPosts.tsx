import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

// 임시 타입, 필요시 types로 외부 분리
interface Project {
  id: number;
  title: string;
  description: string;
  matchPercentage: number;
  techStack: string[];
}

const getTechColor = (tech: string): string => {
  const colorMap: Record<string, string> = {
    React: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    'Node.js': 'bg-green-500/20 text-green-300 border-green-500/30',
    Python: 'bg-yellow-500/20 text-yellow-300 border-yellow-300/30',
    'Next.js': 'bg-slate-500/20 text-slate-300 border-slate-500/30',
    PostgreSQL: 'bg-blue-400/20 text-blue-200 border-blue-400/30',
    Firebase: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
  };
  return colorMap[tech] || 'bg-gray-500/20 text-gray-300 border-gray-500/30';
};

export default function RecommendPosts({ projects }: { projects: Project[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>추천 프로젝트</CardTitle>
        <CardDescription>내 기술 스택에 맞는 프로젝트</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {projects?.slice(0, 3).map((project) => (
          <div key={project.id} className="p-3 rounded-lg border border-border hover:border-primary/50 transition-colors cursor-pointer">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h4 className="font-medium text-sm line-clamp-1">{project.title}</h4>
              <Badge variant="outline" className="text-xs">{project.matchPercentage}%</Badge>
            </div>
            <p className="text-xs text-muted-foreground line-clamp-2 mb-2">{project.description}</p>
            <div className="flex flex-wrap gap-1">
              {project.techStack.slice(0, 3).map((tech) => (
                <Badge key={tech} variant="outline" className={`text-xs ${getTechColor(tech)}`}>{tech}</Badge>
              ))}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
