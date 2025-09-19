import { formatDistanceToNow } from 'date-fns';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { 
  Notification, 
  getSeverityColor, 
  getNotificationIcon 
} from './mockData';
import { 
  AtSign, 
  Calendar, 
  AlertTriangle, 
  AlertCircle, 
  User, 
  GraduationCap, 
  Building, 
  Search,
  Bell,
  Clock,
  CheckCircle
} from 'lucide-react';

interface NotificationItemProps {
  notification: Notification;
  onClick: () => void;
  onSnooze?: () => void;
  onAcknowledge?: () => void;
  compact?: boolean;
}

export function NotificationItem({ 
  notification, 
  onClick, 
  onSnooze, 
  onAcknowledge,
  compact = false 
}: NotificationItemProps) {
  const getIcon = (type: string) => {
    const iconProps = { className: 'h-4 w-4' };
    
    switch (type) {
      case 'mention': return <AtSign {...iconProps} />;
      case 'due_item': return <Calendar {...iconProps} />;
      case 'overdue': return <AlertTriangle {...iconProps} />;
      case 'sla_breach': return <AlertCircle {...iconProps} />;
      case 'assignment': return <User {...iconProps} />;
      case 'training_due': return <GraduationCap {...iconProps} />;
      case 'vendor_audit': return <Building {...iconProps} />;
      case 'finding': return <Search {...iconProps} />;
      default: return <Bell {...iconProps} />;
    }
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'info': 
        return <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400">Info</Badge>;
      case 'warning': 
        return <Badge variant="outline" className="text-xs bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400">Warning</Badge>;
      case 'critical': 
        return <Badge variant="outline" className="text-xs bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400">Critical</Badge>;
      default: 
        return null;
    }
  };

  const formatTimeAgo = (timestamp: string) => {
    return formatDistanceToNow(new Date(timestamp), { addSuffix: true });
  };

  const isUnread = notification.state === 'unread';
  const isAcknowledged = notification.state === 'acknowledged';
  const isSnoozed = notification.state === 'snoozed';

  return (
    <div 
      className={`
        p-4 border-l-4 ${getSeverityColor(notification.severity)} 
        bg-card hover:bg-muted/30 cursor-pointer transition-colors
        ${isUnread ? 'bg-blue-50/50 dark:bg-blue-900/5' : ''}
        ${compact ? 'py-3' : ''}
      `}
      onClick={onClick}
    >
      <div className="flex items-start gap-3">
        {/* Icon */}
        <div className={`
          flex-shrink-0 mt-0.5 p-1.5 rounded-full
          ${notification.severity === 'critical' ? 'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400' :
            notification.severity === 'warning' ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400' :
            'bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'
          }
        `}>
          {getIcon(notification.type)}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h4 className={`font-medium truncate ${isUnread ? 'text-foreground' : 'text-muted-foreground'}`}>
                  {notification.title}
                </h4>
                {isUnread && (
                  <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0" />
                )}
              </div>
              
              <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                {notification.message}
              </p>

              <div className="flex items-center gap-2 flex-wrap">
                {getSeverityBadge(notification.severity)}
                
                {notification.module && (
                  <Badge variant="outline" className="text-xs">
                    {notification.module}
                  </Badge>
                )}
                
                {notification.tail && (
                  <Badge variant="outline" className="text-xs font-mono">
                    {notification.tail}
                  </Badge>
                )}
                
                {notification.base && (
                  <Badge variant="outline" className="text-xs">
                    {notification.base}
                  </Badge>
                )}

                {isAcknowledged && (
                  <Badge variant="outline" className="text-xs bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Acknowledged
                  </Badge>
                )}

                {isSnoozed && (
                  <Badge variant="outline" className="text-xs bg-slate-50 text-slate-700 dark:bg-slate-900/20 dark:text-slate-400">
                    <Clock className="h-3 w-3 mr-1" />
                    Snoozed
                  </Badge>
                )}
              </div>
            </div>

            {/* Time */}
            <div className="text-xs text-muted-foreground flex-shrink-0">
              {formatTimeAgo(notification.createdAt)}
            </div>
          </div>

          {/* Actions */}
          {!compact && (
            <div className="flex items-center gap-2 mt-3">
              <Button size="sm" variant="outline" onClick={(e) => { e.stopPropagation(); onClick(); }}>
                Open
              </Button>
              
              {onSnooze && notification.state !== 'snoozed' && (
                <Button size="sm" variant="outline" onClick={(e) => { e.stopPropagation(); onSnooze(); }}>
                  <Clock className="h-3 w-3 mr-1" />
                  Snooze
                </Button>
              )}
              
              {onAcknowledge && notification.state !== 'acknowledged' && (
                <Button size="sm" variant="outline" onClick={(e) => { e.stopPropagation(); onAcknowledge(); }}>
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Ack
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}