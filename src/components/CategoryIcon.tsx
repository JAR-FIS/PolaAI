import {
  BookOpen,
  Bot,
  Calculator,
  CalendarDays,
  CalendarRange,
  CaseSensitive,
  Clapperboard,
  Code2,
  FileSpreadsheet,
  Film,
  GalleryHorizontalEnd,
  GraduationCap,
  Image,
  ImagePlay,
  LayoutDashboard,
  Megaphone,
  Music2,
  PackageCheck,
  Presentation,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Table2,
  TrendingUp,
  Volume2,
  Wallet,
} from 'lucide-react';
import type { CategoryIconName } from '../types/playbook';

export function UtilityIcon({
  name,
  className = 'h-5 w-5',
}: {
  name: 'Volume2' | 'CaseSensitive';
  className?: string;
}) {
  if (name === 'Volume2') {
    return <Volume2 className={className} aria-hidden="true" />;
  }
  return <CaseSensitive className={className} aria-hidden="true" />;
}

interface CategoryIconProps {
  name: CategoryIconName;
  className?: string;
}

export function CategoryIcon({ name, className = 'h-5 w-5' }: CategoryIconProps) {
  switch (name) {
    case 'Clapperboard':
      return <Clapperboard className={className} aria-hidden="true" />;
    case 'Film':
      return <Film className={className} aria-hidden="true" />;
    case 'Music2':
      return <Music2 className={className} aria-hidden="true" />;
    case 'Image':
      return <Image className={className} aria-hidden="true" />;
    case 'SlidersHorizontal':
      return <SlidersHorizontal className={className} aria-hidden="true" />;
    case 'Sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'Megaphone':
      return <Megaphone className={className} aria-hidden="true" />;
    case 'GalleryHorizontalEnd':
      return <GalleryHorizontalEnd className={className} aria-hidden="true" />;
    case 'CalendarDays':
      return <CalendarDays className={className} aria-hidden="true" />;
    case 'CalendarRange':
      return <CalendarRange className={className} aria-hidden="true" />;
    case 'ImagePlay':
      return <ImagePlay className={className} aria-hidden="true" />;
    case 'ShoppingBag':
      return <ShoppingBag className={className} aria-hidden="true" />;
    case 'TrendingUp':
      return <TrendingUp className={className} aria-hidden="true" />;
    case 'Presentation':
      return <Presentation className={className} aria-hidden="true" />;
    case 'PackageCheck':
      return <PackageCheck className={className} aria-hidden="true" />;
    case 'BookOpen':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'Code2':
      return <Code2 className={className} aria-hidden="true" />;
    case 'Smartphone':
      return <Smartphone className={className} aria-hidden="true" />;
    case 'LayoutDashboard':
      return <LayoutDashboard className={className} aria-hidden="true" />;
    case 'Bot':
      return <Bot className={className} aria-hidden="true" />;
    case 'FileSpreadsheet':
      return <FileSpreadsheet className={className} aria-hidden="true" />;
    case 'Rocket':
      return <Rocket className={className} aria-hidden="true" />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'Table2':
      return <Table2 className={className} aria-hidden="true" />;
    case 'Wallet':
      return <Wallet className={className} aria-hidden="true" />;
    case 'Calculator':
      return <Calculator className={className} aria-hidden="true" />;
    case 'GraduationCap':
      return <GraduationCap className={className} aria-hidden="true" />;
  }
}
