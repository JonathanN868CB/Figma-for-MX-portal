import { cn } from '../ui/utils';

export type StatusType = 'backlog' | 'in-progress' | 'blocked' | 'in-review' | 'done';

interface StatusChipProps {
  status: StatusType;
  className?: string;
}

const statusConfig = {
  backlog: {
    label: 'Backlog',
    className: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300'
  },
  'in-progress': {
    label: 'In Progress',
    className: 'bg-skyshare-blue/10 text-skyshare-blue dark:bg-skyshare-blue-light/20 dark:text-skyshare-blue-light'
  },
  blocked: {
    label: 'Blocked',
    className: 'bg-skyshare-red/10 text-skyshare-red dark:bg-skyshare-red-light/20 dark:text-skyshare-red-light'
  },
  'in-review': {
    label: 'In Review',
    className: 'bg-purple-100 text-purple-800 dark:bg-purple-800/30 dark:text-purple-300'
  },
  done: {
    label: 'Done',
    className: 'bg-skyshare-success/10 text-skyshare-success dark:bg-skyshare-success/20 dark:text-skyshare-success'
  }
};

export function StatusChip({ status, className }: StatusChipProps) {
  const config = statusConfig[status];
  
  return (
    <span className={cn(
      'inline-flex items-center px-2 py-1 rounded-full text-xs font-medium',
      config.className,
      className
    )}>
      {config.label}
    </span>
  );
}