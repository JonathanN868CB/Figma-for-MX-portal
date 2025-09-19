import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { cn } from '../ui/utils';

interface User {
  id: string;
  name: string;
  avatar?: string;
  initials: string;
}

interface AvatarGroupProps {
  users: User[];
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeClasses = {
  sm: 'h-6 w-6 text-xs',
  md: 'h-8 w-8 text-sm',
  lg: 'h-10 w-10 text-base'
};

export function AvatarGroup({ users, max = 3, size = 'sm', className }: AvatarGroupProps) {
  const visibleUsers = users.slice(0, max);
  const remainingCount = users.length - max;
  
  return (
    <div className={cn('flex -space-x-1', className)}>
      {visibleUsers.map((user) => (
        <Avatar key={user.id} className={cn(sizeClasses[size], 'border-2 border-background')}>
          <AvatarImage src={user.avatar} alt={user.name} />
          <AvatarFallback className="text-xs bg-skyshare-blue text-white">
            {user.initials}
          </AvatarFallback>
        </Avatar>
      ))}
      {remainingCount > 0 && (
        <Avatar className={cn(sizeClasses[size], 'border-2 border-background')}>
          <AvatarFallback className="text-xs bg-muted text-muted-foreground">
            +{remainingCount}
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}