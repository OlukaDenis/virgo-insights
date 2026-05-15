import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface IconProps {
  icon: LucideIcon;
  size?: number;
  className?: string;
}

export const Icon: React.FC<IconProps> = ({ icon: LucideIcon, size = 20, className = '' }) => {
  return <LucideIcon size={size} className={className} />;
};
