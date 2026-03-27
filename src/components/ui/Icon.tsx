import { icons } from 'lucide-react';

interface IconProps {
  name: string;
  color?: string;
  size?: number;
  className?: string;
}

export const Icon = ({ name, color, size, className }: IconProps) => {
  const LucideIcon = (icons as any)[name];
  if (!LucideIcon) return <icons.HelpCircle color={color} size={size} className={className} />;
  return <LucideIcon color={color} size={size} className={className} />;
};
