import {
  Lightbulb,
  Users,
  Target,
  Cpu,
  ArrowUpRight,
  CheckCircle,
  Box,
  Brain,
  BarChart,
  Settings,
  Globe,
  Landmark,
  CheckSquare,
  XSquare,
  GraduationCap,
  Briefcase,
  BarChart2,
  Monitor,
  Presentation,
  type LucideIcon,
} from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  lightbulb: Lightbulb,
  users: Users,
  target: Target,
  cpu: Cpu,
  "arrow-up-right": ArrowUpRight,
  "check-circle": CheckCircle,
  box: Box,
  brain: Brain,
  "bar-chart": BarChart,
  settings: Settings,
  globe: Globe,
  landmark: Landmark,
  "check-square": CheckSquare,
  "x-square": XSquare,
  "graduation-cap": GraduationCap,
  briefcase: Briefcase,
  "bar-chart-2": BarChart2,
  monitor: Monitor,
  presentation: Presentation,
};

export function Icon({ name, size = 22, className }: { name: string; size?: number; className?: string }) {
  const Cmp = iconMap[name] ?? Lightbulb;
  return <Cmp size={size} className={className} />;
}
