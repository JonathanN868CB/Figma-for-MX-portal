import { Badge } from '../ui/badge';

interface RiskBadgeProps {
  level: 'green' | 'amber' | 'red';
  size?: 'sm' | 'md' | 'lg';
  showDot?: boolean;
}

export function RiskBadge({ level, size = 'sm', showDot = false }: RiskBadgeProps) {
  const colors = {
    green: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-400',
    amber: 'bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400',
    red: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
  };

  const dotColors = {
    green: 'bg-emerald-500',
    amber: 'bg-amber-500',
    red: 'bg-red-500'
  };

  const sizeClasses = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-2'
  };

  return (
    <div className="flex items-center gap-2">
      {showDot && (
        <div className={`w-2 h-2 rounded-full ${dotColors[level]}`} />
      )}
      <Badge 
        variant="secondary" 
        className={`${colors[level]} ${sizeClasses[size]} border-0 font-medium`}
      >
        {level.charAt(0).toUpperCase() + level.slice(1)}
      </Badge>
    </div>
  );
}