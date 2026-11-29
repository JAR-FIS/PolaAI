import {
  BookOpen,
  Calculator,
  CalendarRange,
  CaseSensitive,
  Clapperboard,
  Code2,
  Film,
  GalleryHorizontalEnd,
  GraduationCap,
  LayoutDashboard,
  Megaphone,
  Music2,
  PackageCheck,
  Presentation,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Table2,
  Volume2,
} from 'lucide-react';
import type { CategoryIconName, UtilityNavItem } from '../types/playbook';

interface CategoryIconProps {
  name: CategoryIconName;
  className?: string;
}

export function CategoryIcon({ name, className = 'h-4 w-4 shrink-0' }: CategoryIconProps) {
  const props = { className, 'aria-hidden': true as const };
  switch (name) {
    case 'Clapperboard':
      return <Clapperboard {...props} />;
    case 'Film':
      return <Film {...props} />;
    case 'Music2':
      return <Music2 {...props} />;
    case 'SlidersHorizontal':
      return <SlidersHorizontal {...props} />;
    case 'Sparkles':
      return <Sparkles {...props} />;
    case 'Megaphone':
      return <Megaphone {...props} />;
    case 'GalleryHorizontalEnd':
      return <GalleryHorizontalEnd {...props} />;
    case 'CalendarRange':
      return <CalendarRange {...props} />;
    case 'Presentation':
      return <Presentation {...props} />;
    case 'PackageCheck':
      return <PackageCheck {...props} />;
    case 'BookOpen':
      return <BookOpen {...props} />;
    case 'Code2':
      return <Code2 {...props} />;
    case 'Smartphone':
      return <Smartphone {...props} />;
    case 'LayoutDashboard':
      return <LayoutDashboard {...props} />;
    case 'Table2':
      return <Table2 {...props} />;
    case 'Calculator':
      return <Calculator {...props} />;
    case 'GraduationCap':
      return <GraduationCap {...props} />;
  }
}

export function UtilityIcon({
  name,
  className = 'h-4 w-4 shrink-0',
}: {
  name: UtilityNavItem['iconName'];
  className?: string;
}) {
  const props = { className, 'aria-hidden': true as const };
  return name === 'Volume2' ? <Volume2 {...props} /> : <CaseSensitive {...props} />;
}
