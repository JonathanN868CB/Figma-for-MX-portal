import { cn } from '../ui/utils';

export type ConformityStatusType = 'not-started' | 'in-progress' | 'awaiting-faa' | 'ready-for-signoff' | 'approved';

interface ConformityStatusChipProps {
  status: ConformityStatusType;
  className?: string;
}

const statusConfig = {
  'not-started': {
    label: 'Not Started',
    className: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300'
  },
  'in-progress': {
    label: 'In Progress',
    className: 'bg-skyshare-blue/10 text-skyshare-blue dark:bg-skyshare-blue-light/20 dark:text-skyshare-blue-light'
  },
  'awaiting-faa': {
    label: 'Awaiting FAA',
    className: 'bg-skyshare-warning/10 text-skyshare-warning dark:bg-skyshare-warning/20 dark:text-skyshare-warning'
  },
  'ready-for-signoff': {
    label: 'Ready for Sign-off',
    className: 'bg-purple-100 text-purple-800 dark:bg-purple-800/30 dark:text-purple-300'
  },
  'approved': {
    label: 'Approved',
    className: 'bg-skyshare-success/10 text-skyshare-success dark:bg-skyshare-success/20 dark:text-skyshare-success'
  }
};

export function ConformityStatusChip({ status, className }: ConformityStatusChipProps) {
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