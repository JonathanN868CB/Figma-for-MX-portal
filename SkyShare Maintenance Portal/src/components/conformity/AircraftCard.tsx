import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Calendar, Users } from 'lucide-react';
import { ConformityStatusChip } from './ConformityStatusChip';
import { AvatarGroup } from '../projects/AvatarGroup';
import { Aircraft } from './mockData';
import { cn } from '../ui/utils';

interface AircraftCardProps {
  aircraft: Aircraft;
  onClick?: () => void;
  className?: string;
}

export function AircraftCard({ aircraft, onClick, className }: AircraftCardProps) {
  return (
    <Card 
      className={cn(
        'cursor-pointer hover:shadow-lg transition-all duration-200 overflow-hidden',
        className
      )}
      onClick={onClick}
    >
      {/* Aircraft Image */}
      <div className="aspect-video bg-gradient-to-br from-skyshare-blue to-skyshare-blue-light relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-white text-center">
            <div className="text-2xl font-bold">{aircraft.tailNumber}</div>
            <div className="text-sm opacity-90">{aircraft.type}</div>
          </div>
        </div>
        {/* Status badge overlay */}
        <div className="absolute top-3 right-3">
          <ConformityStatusChip status={aircraft.status} />
        </div>
      </div>
      
      <CardContent className="p-6 space-y-4">
        {/* Header */}
        <div>
          <h3 className="text-xl font-semibold">{aircraft.tailNumber}</h3>
          <p className="text-muted-foreground">
            {aircraft.type} · S/N {aircraft.serialNumber}
          </p>
        </div>

        {/* Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Modules approved</span>
            <span className="font-medium">{aircraft.progressPercent}%</span>
          </div>
          <Progress value={aircraft.progressPercent} className="h-2" />
        </div>

        {/* Target Date */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>Target: {new Date(aircraft.targetDate).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
          })}</span>
        </div>

        {/* Owners */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Owners</span>
          </div>
          <AvatarGroup users={aircraft.owners} max={3} size="sm" />
        </div>
      </CardContent>
    </Card>
  );
}