import { Badge } from '../ui/badge';

interface StatusChipProps {
  status: 'not-started' | 'in-progress' | 'ready-for-review' | 'rii' | 'closed' | 'current' | 'due' | 'overdue' | 'active' | 'suspended' | 'pending';
  size?: 'sm' | 'md';
}

export function StatusChip({ status, size = 'sm' }: StatusChipProps) {
  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'not-started':
        return {
          label: 'Not Started',
          className: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
        };
      case 'in-progress':
        return {
          label: 'In Progress',
          className: 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
        };
      case 'ready-for-review':
        return {
          label: 'Ready for Review',
          className: 'bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400'
        };
      case 'rii':
        return {
          label: 'RII',
          className: 'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400'
        };
      case 'closed':
        return {
          label: 'Closed',
          className: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400'
        };
      case 'current':
        return {
          label: 'Current',
          className: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400'
        };
      case 'due':
        return {
          label: 'Due',
          className: 'bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400'
        };
      case 'overdue':
        return {
          label: 'Overdue',
          className: 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
        };
      case 'active':
        return {
          label: 'Active',
          className: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400'
        };
      case 'suspended':
        return {
          label: 'Suspended',
          className: 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
        };
      case 'pending':
        return {
          label: 'Pending',
          className: 'bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400'
        };
      default:
        return {
          label: status,
          className: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
        };
    }
  };

  const config = getStatusConfig(status);
  const sizeClass = size === 'sm' ? 'text-xs px-2 py-1' : 'text-sm px-3 py-1.5';

  return (
    <Badge 
      variant="secondary" 
      className={`${config.className} ${sizeClass} border-0 font-medium`}
    >
      {config.label}
    </Badge>
  );
}