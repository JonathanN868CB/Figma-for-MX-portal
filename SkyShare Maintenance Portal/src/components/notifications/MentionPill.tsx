import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { X } from 'lucide-react';
import { User } from './mockData';

interface MentionPillProps {
  user: User;
  variant?: 'inline' | 'chip';
  removable?: boolean;
  onRemove?: () => void;
  size?: 'sm' | 'md';
}

export function MentionPill({ 
  user, 
  variant = 'chip', 
  removable = false, 
  onRemove,
  size = 'sm' 
}: MentionPillProps) {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  if (variant === 'inline') {
    return (
      <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400 px-1.5 py-0.5 rounded text-sm font-medium">
        @{user.name}
      </span>
    );
  }

  const sizeClasses = {
    sm: {
      avatar: 'h-4 w-4',
      text: 'text-xs',
      padding: 'px-2 py-1'
    },
    md: {
      avatar: 'h-5 w-5',
      text: 'text-sm',
      padding: 'px-3 py-1.5'
    }
  };

  return (
    <Badge 
      variant="secondary" 
      className={`${sizeClasses[size].padding} ${sizeClasses[size].text} bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400 border-0 flex items-center gap-1.5 font-medium`}
    >
      <Avatar className={sizeClasses[size].avatar}>
        <AvatarImage src={user.avatar} alt={user.name} />
        <AvatarFallback className="bg-blue-200 text-blue-800 dark:bg-blue-800 dark:text-blue-200 text-xs">
          {getInitials(user.name)}
        </AvatarFallback>
      </Avatar>
      <span>{user.name}</span>
      {removable && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove?.();
          }}
          className="ml-1 hover:bg-blue-200 dark:hover:bg-blue-700 rounded-full p-0.5"
        >
          <X className="h-3 w-3" />
        </button>
      )}
    </Badge>
  );
}