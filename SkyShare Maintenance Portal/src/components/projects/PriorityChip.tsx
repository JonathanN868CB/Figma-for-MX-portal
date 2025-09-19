import { cn } from '../ui/utils';
import { ArrowUp, ArrowDown, Minus } from 'lucide-react';

export type PriorityType = 'low' | 'medium' | 'high' | 'critical';

interface PriorityChipProps {
  priority: PriorityType;
  className?: string;
}

const priorityConfig = {
  low: {
    label: 'Low',
    icon: ArrowDown,
    className: 'bg-green-100 text-green-800 dark:bg-green-800/30 dark:text-green-300'
  },
  medium: {
    label: 'Medium', 
    icon: Minus,
    className: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800/30 dark:text-yellow-300'
  },
  high: {
    label: 'High',
    icon: ArrowUp,
    className: 'bg-orange-100 text-orange-800 dark:bg-orange-800/30 dark:text-orange-300'
  },
  critical: {
    label: 'Critical',
    icon: ArrowUp,
    className: 'bg-skyshare-red/10 text-skyshare-red dark:bg-skyshare-red-light/20 dark:text-skyshare-red-light'
  }
};

export function PriorityChip({ priority, className }: PriorityChipProps) {
  const config = priorityConfig[priority];
  const Icon = config.icon;
  
  return (
    <span className={cn(
      'inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium',
      config.className,
      className
    )}>
      <Icon className="h-3 w-3" />
      {config.label}
    </span>
  );
}