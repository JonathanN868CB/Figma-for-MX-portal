import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Plane, Clock } from 'lucide-react';
import { AvatarGroup } from '../projects/AvatarGroup';
import { MaintenanceBase } from './mockData';
import { cn } from '../ui/utils';

interface BaseCardProps {
  base: MaintenanceBase;
  onClick: () => void;
  className?: string;
}

export function BaseCard({ base, onClick, className }: BaseCardProps) {
  const formatLastUpdated = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`;
    } else {
      return `${Math.floor(diffInHours / 24)}d ago`;
    }
  };

  // Simple sparkline using CSS
  const SparklineBar = ({ value, index }: { value: number; index: number }) => {
    const maxValue = Math.max(...base.sparklineData);
    const height = (value / maxValue) * 100;
    
    return (
      <div 
        className="bg-skyshare-blue rounded-sm flex-1"
        style={{ height: `${height}%` }}
      />
    );
  };

  return (
    <Card 
      className={cn(
        'cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-[1.02]',
        className
      )}
      onClick={onClick}
    >
      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <h3 className="text-lg font-medium">
                {base.icao} — {base.city}
              </h3>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>{base.activeGantts} Active Gantts</span>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  <span>Last updated {formatLastUpdated(base.lastUpdated)}</span>
                </div>
              </div>
            </div>
            <Plane className="h-5 w-5 text-skyshare-blue" />
          </div>

          {/* Mini Sparkline */}
          <div className="space-y-2">
            <div className="flex items-center gap-1 h-8">
              {base.sparklineData.map((value, index) => (
                <SparklineBar key={index} value={value} index={index} />
              ))}
            </div>
            <div className="text-xs text-muted-foreground">
              Activity over last 10 periods
            </div>
          </div>

          {/* Editors */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Editors:</span>
              <AvatarGroup users={base.editors} size="sm" maxVisible={3} />
            </div>
            <Badge variant="outline" className="text-xs">
              {base.editors.length} editors
            </Badge>
          </div>

          {/* CTA */}
          <Button className="w-full" size="sm">
            Open Base
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}