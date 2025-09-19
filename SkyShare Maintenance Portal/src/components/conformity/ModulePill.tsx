import { cn } from '../ui/utils';
import { Check, Clock, AlertTriangle, FileCheck, CheckCircle } from 'lucide-react';
import { ConformityModule } from './mockData';

interface ModulePillProps {
  module: ConformityModule;
  isActive?: boolean;
  onClick?: () => void;
  className?: string;
}

const statusIcons = {
  'not-started': Clock,
  'in-progress': AlertTriangle,
  'awaiting-faa': FileCheck,
  'ready-for-signoff': Check,
  'approved': CheckCircle
};

const statusColors = {
  'not-started': 'text-gray-500',
  'in-progress': 'text-skyshare-blue',
  'awaiting-faa': 'text-skyshare-warning',
  'ready-for-signoff': 'text-purple-600',
  'approved': 'text-skyshare-success'
};

export function ModulePill({ module, isActive, onClick, className }: ModulePillProps) {
  const Icon = statusIcons[module.status];
  const completionPercent = module.total > 0 ? Math.round((module.completed / module.total) * 100) : 0;
  
  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full flex items-center justify-between p-3 rounded-lg border transition-all hover:bg-muted/50',
        isActive ? 'bg-primary/10 border-primary' : 'bg-background border-border',
        className
      )}
    >
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <Icon className={cn('h-4 w-4', statusColors[module.status])} />
        <div className="flex-1 min-w-0 text-left">
          <p className="text-sm font-medium truncate">{module.name}</p>
          <p className="text-xs text-muted-foreground">
            {module.completed}/{module.total} steps
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <div className="text-right">
          <div className="text-xs font-medium">{completionPercent}%</div>
          <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
            <div 
              className={cn(
                'h-full transition-all duration-300',
                module.status === 'approved' ? 'bg-skyshare-success' :
                module.status === 'ready-for-signoff' ? 'bg-purple-500' :
                module.status === 'awaiting-faa' ? 'bg-skyshare-warning' :
                module.status === 'in-progress' ? 'bg-skyshare-blue' :
                'bg-gray-300'
              )}
              style={{ width: `${completionPercent}%` }}
            />
          </div>
        </div>
      </div>
    </button>
  );
}