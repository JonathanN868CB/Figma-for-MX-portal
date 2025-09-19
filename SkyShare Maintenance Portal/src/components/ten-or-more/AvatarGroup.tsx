import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';

interface Owner {
  id: string;
  name: string;
  avatar?: string;
}

interface AvatarGroupProps {
  owners: Owner[];
  maxVisible?: number;
  size?: 'sm' | 'md' | 'lg';
}

export function AvatarGroup({ owners, maxVisible = 3, size = 'sm' }: AvatarGroupProps) {
  const visibleOwners = owners.slice(0, maxVisible);
  const remainingCount = owners.length - maxVisible;

  const sizeClasses = {
    sm: 'h-6 w-6 text-xs',
    md: 'h-8 w-8 text-sm',
    lg: 'h-10 w-10 text-base'
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="flex -space-x-1">
      {visibleOwners.map((owner) => (
        <Avatar key={owner.id} className={`${sizeClasses[size]} border-2 border-background`}>
          <AvatarImage src={owner.avatar} alt={owner.name} />
          <AvatarFallback className="bg-primary text-primary-foreground">
            {getInitials(owner.name)}
          </AvatarFallback>
        </Avatar>
      ))}
      {remainingCount > 0 && (
        <Avatar className={`${sizeClasses[size]} border-2 border-background`}>
          <AvatarFallback className="bg-muted text-muted-foreground">
            +{remainingCount}
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}