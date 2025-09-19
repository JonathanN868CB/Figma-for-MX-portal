import { Card, CardContent, CardHeader } from '../ui/card';
import { RiskBadge } from './RiskBadge';
import { ProgressRing } from './ProgressRing';
import { AvatarGroup } from './AvatarGroup';
import { Aircraft } from './mockData';
import { Calendar, Clock, AlertTriangle } from 'lucide-react';

interface AircraftCardProps {
  aircraft: Aircraft;
  onClick: (aircraft: Aircraft) => void;
}

export function AircraftCard({ aircraft, onClick }: AircraftCardProps) {
  const isOverdue = aircraft.hoursToTarget < 0;
  const isDueSoon = aircraft.hoursToTarget < 20 && aircraft.hoursToTarget >= 0;

  return (
    <Card 
      className="cursor-pointer hover:shadow-md transition-shadow duration-200 h-full"
      onClick={() => onClick(aircraft)}
    >
      <CardHeader className="pb-3">
        {/* Aircraft thumbnail placeholder */}
        <div className="aspect-video bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 rounded-lg mb-3 relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-slate-400 dark:text-slate-500">
              {/* Aircraft silhouette placeholder */}
              <svg width="48" height="32" viewBox="0 0 48 32" fill="currentColor">
                <path d="M24 4L32 20H40L36 24H32L28 28H20L24 24H16L12 28H8L12 24L8 20H12L16 16H20L24 4Z" />
              </svg>
            </div>
          </div>
          {/* Tail overlay */}
          <div className="absolute bottom-2 left-2 bg-black/75 text-white px-2 py-1 rounded text-sm font-medium">
            {aircraft.tail}
          </div>
        </div>

        {/* Title and Risk Badge */}
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-lg">{aircraft.tail}</h3>
            <p className="text-sm text-muted-foreground">
              {aircraft.type} · S/N {aircraft.serialNumber}
            </p>
          </div>
          <RiskBadge level={aircraft.riskLevel} />
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* KPIs Row */}
        <div className="grid grid-cols-3 gap-3 text-sm">
          <div>
            <div className="flex items-center gap-1 text-muted-foreground mb-1">
              <Calendar className="h-3 w-3" />
              <span className="text-xs">Next Due</span>
            </div>
            <div className={`font-medium ${isOverdue ? 'text-red-600 dark:text-red-400' : isDueSoon ? 'text-amber-600 dark:text-amber-400' : ''}`}>
              {aircraft.nextDue.date}
            </div>
            <div className="text-xs text-muted-foreground truncate">
              {aircraft.nextDue.task}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-1 text-muted-foreground mb-1">
              <Clock className="h-3 w-3" />
              <span className="text-xs">Hours to Target</span>
            </div>
            <div className={`font-medium ${isOverdue ? 'text-red-600 dark:text-red-400' : isDueSoon ? 'text-amber-600 dark:text-amber-400' : ''}`}>
              {isOverdue ? '-' : ''}{Math.abs(aircraft.hoursToTarget)}h
            </div>
          </div>

          <div>
            <div className="flex items-center gap-1 text-muted-foreground mb-1">
              <AlertTriangle className="h-3 w-3" />
              <span className="text-xs">Open Findings</span>
            </div>
            <div className={`font-medium ${aircraft.openFindings > 0 ? 'text-amber-600 dark:text-amber-400' : ''}`}>
              {aircraft.openFindings}
            </div>
          </div>
        </div>

        {/* Progress and Owners */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ProgressRing percentage={aircraft.moduleProgress} size={32} strokeWidth={2} />
            <div className="text-sm">
              <div className="font-medium">Modules Approved</div>
              <div className="text-muted-foreground">{aircraft.moduleProgress}% complete</div>
            </div>
          </div>

          <div className="text-right">
            <div className="text-xs text-muted-foreground mb-1">Owners</div>
            <AvatarGroup owners={aircraft.owners} maxVisible={2} />
          </div>
        </div>

        {/* Base indicator */}
        <div className="flex justify-between items-center pt-2 border-t">
          <div className="text-xs text-muted-foreground">Base: {aircraft.base}</div>
          <div className="text-xs text-muted-foreground">
            Updated 2 hours ago
          </div>
        </div>
      </CardContent>
    </Card>
  );
}