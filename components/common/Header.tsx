import { Code2, Home, Layers, Plus, User, Settings } from 'lucide-react';
import { Button } from '../ui/button';

const navMenus = [
  { icon: Home, label: '대시보드 홈' },
  { icon: Layers, label: '프로젝트 탐색' },
  { icon: Plus, label: '새 프로젝트 만들기' },
  { icon: User, label: '내 기술 프로필' },
  { icon: Settings, label: '설정' },
];

export default function Header({ onNavClick, activeNav }: { onNavClick?: (label: string) => void; activeNav?: string }) {
  return (
    <header className="h-16 border-b border-border bg-card px-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <Code2 className="h-8 w-8 text-primary" />
        <span className="text-xl font-bold">Build-High</span>
      </div>
      <nav className="flex gap-3">
        {navMenus.map(({ icon: Icon, label }) => (
          <Button
            key={label}
            variant={activeNav === label ? 'secondary' : 'ghost'}
            onClick={onNavClick ? () => onNavClick(label) : undefined}
            className="gap-2"
          >
            <Icon className="h-5 w-5" />
            <span className="hidden md:inline text-sm font-medium">{label}</span>
          </Button>
        ))}
      </nav>
    </header>
  );
}
