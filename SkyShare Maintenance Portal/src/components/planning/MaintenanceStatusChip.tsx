import { cn } from '../ui/utils';

export type MaintenanceStatusType = 'planned' | 'scheduled' | 'in-work' | 'waiting-parts' | 'qa-qc' | 'complete' | 'risk-aog';

interface MaintenanceStatusChipProps {
  status: MaintenanceStatusType;
  className?: string;
}

const statusConfig = {
  planned: {
    label: 'Planned',
    className: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300'
  },
  scheduled: {
    label: 'Scheduled',
    className: 'bg-skyshare-blue/10 text-skyshare-blue dark:bg-skyshare-blue-light/20 dark:text-skyshare-blue-light'
  },
  'in-work': {
    label: 'In Work',
    className: 'bg-orange-100 text-orange-800 dark:bg-orange-800/30 dark:text-orange-300'
  },
  'waiting-parts': {
    label: 'Waiting Parts',
    className: 'bg-skyshare-warning/10 text-skyshare-warning dark:bg-skyshare-warning/20 dark:text-skyshare-warning'
  },
  'qa-qc': {
    label: 'QA/QC',
    className: 'bg-purple-100 text-purple-800 dark:bg-purple-800/30 dark:text-purple-300'
  },
  complete: {
    label: 'Complete',
    className: 'bg-skyshare-success/10 text-skyshare-success dark:bg-skyshare-success/20 dark:text-skyshare-success'
  },
  'risk-aog': {
    label: 'Risk/AOG',
    className: 'bg-skyshare-red/10 text-skyshare-red dark:bg-skyshare-red-light/20 dark:text-skyshare-red-light'
  }
};

export function MaintenanceStatusChip({ status, className }: MaintenanceStatusChipProps) {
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