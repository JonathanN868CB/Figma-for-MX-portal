import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { TrendingUp, TrendingDown, Minus, Activity } from 'lucide-react';

interface CassKpiCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: 'up' | 'down' | 'stable';
  status?: 'good' | 'warning' | 'critical';
  icon?: React.ReactNode;
  onClick?: () => void;
  sparklineData?: number[];
}

export function CassKpiCard({
  title,
  value,
  subtitle,
  trend,
  status = 'good',
  icon,
  onClick,
  sparklineData
}: CassKpiCardProps) {
  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-3 w-3 text-red-500" />;
      case 'down':
        return <TrendingDown className="h-3 w-3 text-emerald-500" />;
      case 'stable':
        return <Minus className="h-3 w-3 text-amber-500" />;
      default:
        return null;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'good':
        return 'border-l-emerald-500';
      case 'warning':
        return 'border-l-amber-500';
      case 'critical':
        return 'border-l-red-500';
      default:
        return 'border-l-slate-500';
    }
  };

  return (
    <Card 
      className={`cursor-pointer hover:bg-muted/30 transition-colors border-l-4 ${getStatusColor()}`}
      onClick={onClick}
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon || <Activity className="h-4 w-4 text-muted-foreground" />}
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between mb-1">
          <div className="text-2xl font-bold">{value}</div>
          {trend && (
            <div className="flex items-center gap-1">
              {getTrendIcon()}
            </div>
          )}
        </div>
        
        {subtitle && (
          <p className="text-xs text-muted-foreground mb-2">
            {subtitle}
          </p>
        )}

        {/* Simple sparkline visualization */}
        {sparklineData && sparklineData.length > 0 && (
          <div className="flex items-end gap-0.5 h-8 mt-2">
            {sparklineData.slice(-12).map((value, index) => {
              const maxValue = Math.max(...sparklineData);
              const height = (value / maxValue) * 100;
              return (
                <div
                  key={index}
                  className="bg-primary opacity-60 flex-1 min-w-[2px] rounded-sm"
                  style={{ height: `${height}%` }}
                />
              );
            })}
          </div>
        )}

        {status !== 'good' && (
          <div className="mt-2">
            <Badge variant={status === 'warning' ? 'secondary' : 'destructive'} className="text-xs">
              {status === 'warning' ? 'Trending High' : 'Above Threshold'}
            </Badge>
          </div>
        )}
      </CardContent>
    </Card>
  );
}