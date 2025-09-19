import { Badge } from '../ui/badge';
import { X } from 'lucide-react';
import { 
  Plane, 
  ShieldCheck, 
  Stamp, 
  Building, 
  ClipboardCheck, 
  User,
  FileText
} from 'lucide-react';

interface RelationChipProps {
  type: 'step' | 'aircraft' | 'vendor' | 'inspector' | 'workpack';
  name: string;
  removable?: boolean;
  onRemove?: () => void;
  onClick?: () => void;
  size?: 'sm' | 'md';
}

export function RelationChip({ 
  type, 
  name, 
  removable = false, 
  onRemove,
  onClick,
  size = 'sm' 
}: RelationChipProps) {
  const getIcon = (type: string) => {
    const iconProps = { className: size === 'sm' ? 'h-3 w-3' : 'h-4 w-4' };
    
    switch (type) {
      case 'aircraft': return <Plane {...iconProps} />;
      case 'inspector': return <ShieldCheck {...iconProps} />;
      case 'vendor': return <Building {...iconProps} />;
      case 'workpack': return <ClipboardCheck {...iconProps} />;
      case 'step': return <FileText {...iconProps} />;
      default: return <FileText {...iconProps} />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'aircraft': return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-400';
      case 'inspector': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400';
      case 'vendor': return 'bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400';
      case 'workpack': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
      case 'step': return 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300';
      default: return 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300';
    }
  };

  const sizeClasses = {
    sm: {
      text: 'text-xs',
      padding: 'px-2 py-1'
    },
    md: {
      text: 'text-sm',
      padding: 'px-3 py-1.5'
    }
  };

  return (
    <Badge 
      variant="secondary" 
      className={`${sizeClasses[size].padding} ${sizeClasses[size].text} ${getTypeColor(type)} border-0 flex items-center gap-1.5 font-medium ${
        onClick ? 'cursor-pointer hover:opacity-80' : ''
      }`}
      onClick={onClick}
    >
      {getIcon(type)}
      <span className="truncate max-w-32">{name}</span>
      {removable && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove?.();
          }}
          className="ml-1 hover:bg-black/10 dark:hover:bg-white/10 rounded-full p-0.5"
        >
          <X className="h-3 w-3" />
        </button>
      )}
    </Badge>
  );
}