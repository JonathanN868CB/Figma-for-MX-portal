import { Badge } from '../ui/badge';
import { Plane } from 'lucide-react';
import { cn } from '../ui/utils';

interface AircraftBadgeProps {
  tailNumber: string;
  type?: string;
  className?: string;
}

export function AircraftBadge({ tailNumber, type, className }: AircraftBadgeProps) {
  return (
    <Badge variant="outline" className={cn('flex items-center gap-1', className)}>
      <Plane className="h-3 w-3" />
      <span>{tailNumber}</span>
      {type && <span className="text-muted-foreground">({type})</span>}
    </Badge>
  );
}