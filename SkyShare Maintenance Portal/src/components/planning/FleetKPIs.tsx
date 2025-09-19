import { Card, CardContent } from '../ui/card';
import { TrendingUp, TrendingDown, Clock, Calendar } from 'lucide-react';
import { utilizationTargets } from './mockData';

export function FleetKPIs() {
  // Calculate KPIs from mock data
  const onTrackCount = utilizationTargets.filter(t => t.targetStatus === 'on-track').length;
  const highCount = utilizationTargets.filter(t => t.targetStatus === 'high').length;
  const lowCount = utilizationTargets.filter(t => t.targetStatus === 'low').length;
  
  const closestTarget = Math.min(...utilizationTargets.map(t => t.daysToTarget));
  const minHoursRemaining = Math.min(...utilizationTargets.map(t => Math.abs(t.hoursRemaining)));
  const contractsExpiring = utilizationTargets.filter(t => t.contractDaysRemaining <= 365).length;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Target Status</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-lg font-medium text-skyshare-success">{onTrackCount}</span>
                <span className="text-sm text-muted-foreground">/</span>
                <span className="text-lg font-medium text-skyshare-red">{highCount}</span>
                <span className="text-sm text-muted-foreground">/</span>
                <span className="text-lg font-medium text-skyshare-warning">{lowCount}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">On-Track / High / Low</p>
            </div>
            <TrendingUp className="h-8 w-8 text-skyshare-success" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Closest Target</p>
              <p className="text-2xl font-medium">{closestTarget}</p>
              <p className="text-xs text-muted-foreground">days</p>
            </div>
            <Calendar className="h-8 w-8 text-skyshare-blue" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Hours Remaining</p>
              <p className="text-2xl font-medium">{minHoursRemaining.toFixed(1)}</p>
              <p className="text-xs text-muted-foreground">minimum</p>
            </div>
            <Clock className="h-8 w-8 text-skyshare-warning" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Contracts Expiring</p>
              <p className="text-2xl font-medium">{contractsExpiring}</p>
              <p className="text-xs text-muted-foreground">next 12 months</p>
            </div>
            <TrendingDown className="h-8 w-8 text-skyshare-red" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}