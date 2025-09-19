import { cn } from '../ui/utils';

export type UtilizationStatusType = 'low' | 'on-track' | 'high';

interface UtilizationStatusChipProps {
  status: UtilizationStatusType;
  className?: string;
}

const statusConfig = {
  low: {
    label: 'LOW',
    className: 'bg-skyshare-warning text-white'
  },
  'on-track': {
    label: 'ON TRACK',
    className: 'bg-skyshare-success text-white'
  },
  high: {
    label: 'HIGH',
    className: 'bg-skyshare-red text-white'
  }
};

export function UtilizationStatusChip({ status, className }: UtilizationStatusChipProps) {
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