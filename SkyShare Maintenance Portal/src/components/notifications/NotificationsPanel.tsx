import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '../ui/sheet';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ScrollArea } from '../ui/scroll-area';
import { Badge } from '../ui/badge';
import { NotificationItem } from './NotificationItem';
import { mockNotifications, getNotificationsByUser, Notification } from './mockData';
import { Settings, ExternalLink } from 'lucide-react';

interface NotificationsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  currentUserId: string;
}

export function NotificationsPanel({ isOpen, onClose, currentUserId }: NotificationsPanelProps) {
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState('new');
  
  const userNotifications = getNotificationsByUser(mockNotifications, currentUserId);
  const newNotifications = userNotifications.filter(n => n.state === 'unread');
  const earlierNotifications = userNotifications.filter(n => n.state !== 'unread');

  const handleNotificationClick = (notification: Notification) => {
    // Navigate to the appropriate MVP based on module and source entity
    switch (notification.module) {
      case 'Maintenance Planning':
        navigate('/planning');
        break;
      case 'Projects':
        navigate('/projects');
        break;
      case 'Aircraft Conformity':
        if (notification.tail) {
          navigate(`/conformity/aircraft/${notification.tail}`);
        } else {
          navigate('/conformity');
        }
        break;
      case '14-Day Check':
        navigate('/checks');
        break;
      case 'Training':
        navigate('/training');
        break;
      case 'Docs and Links':
        navigate('/docs');
        break;
      case 'Ten or More':
        if (notification.sourceEntity.type === 'vendor') {
          navigate('/ten-or-more/vendor-approvals');
        } else if (notification.sourceEntity.type === 'inspector') {
          navigate('/ten-or-more/rii-roster');
        } else if (notification.tail) {
          navigate(`/ten-or-more/aircraft/${notification.tail}`);
        } else {
          navigate('/ten-or-more');
        }
        break;
      case 'Maintenance Control':
        navigate('/control');
        break;
      default:
        navigate('/dashboard');
    }
    onClose();
  };

  const handleSnooze = (notification: Notification) => {
    // Mock snooze functionality
    console.log('Snoozing notification:', notification.id);
  };

  const handleAcknowledge = (notification: Notification) => {
    // Mock acknowledge functionality
    console.log('Acknowledging notification:', notification.id);
  };

  const getFilteredNotifications = (notifications: Notification[], filter: string) => {
    switch (filter) {
      case 'tasks':
        return notifications.filter(n => ['due_item', 'overdue'].includes(n.type));
      case 'mentions':
        return notifications.filter(n => n.type === 'mention');
      case 'sla':
        return notifications.filter(n => n.type === 'sla_breach');
      default:
        return notifications;
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-[420px] sm:w-[420px]">
        <SheetHeader>
          <div className="flex items-center justify-between">
            <div>
              <SheetTitle>Notifications</SheetTitle>
              <SheetDescription>
                Stay updated with important changes and alerts
              </SheetDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={() => navigate('/notifications')}>
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </SheetHeader>

        <div className="mt-6">
          <Tabs value={selectedTab} onValueChange={setSelectedTab}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="new" className="relative">
                New
                {newNotifications.length > 0 && (
                  <Badge variant="destructive" className="ml-2 h-5 w-5 p-0 text-xs">
                    {newNotifications.length}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="earlier">Earlier</TabsTrigger>
            </TabsList>

            {/* Filter pills */}
            <div className="flex gap-2 mt-4 mb-4">
              <Button variant="outline" size="sm" className="text-xs h-7">
                All
              </Button>
              <Button variant="ghost" size="sm" className="text-xs h-7">
                My tasks
              </Button>
              <Button variant="ghost" size="sm" className="text-xs h-7">
                Mentions
              </Button>
              <Button variant="ghost" size="sm" className="text-xs h-7">
                SLA
              </Button>
            </div>

            <TabsContent value="new" className="mt-0">
              <ScrollArea className="h-[calc(100vh-280px)]">
                {newNotifications.length > 0 ? (
                  <div className="space-y-1">
                    {newNotifications.map((notification) => (
                      <NotificationItem
                        key={notification.id}
                        notification={notification}
                        onClick={() => handleNotificationClick(notification)}
                        onSnooze={() => handleSnooze(notification)}
                        onAcknowledge={() => handleAcknowledge(notification)}
                        compact
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <div className="text-4xl mb-2">🎉</div>
                    <div className="font-medium">All caught up!</div>
                    <div className="text-sm">No new notifications</div>
                  </div>
                )}
              </ScrollArea>
            </TabsContent>

            <TabsContent value="earlier" className="mt-0">
              <ScrollArea className="h-[calc(100vh-280px)]">
                {earlierNotifications.length > 0 ? (
                  <div className="space-y-1">
                    {earlierNotifications.map((notification) => (
                      <NotificationItem
                        key={notification.id}
                        notification={notification}
                        onClick={() => handleNotificationClick(notification)}
                        onSnooze={() => handleSnooze(notification)}
                        onAcknowledge={() => handleAcknowledge(notification)}
                        compact
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <div className="text-2xl mb-2">📬</div>
                    <div className="font-medium">No earlier notifications</div>
                    <div className="text-sm">Previous notifications will appear here</div>
                  </div>
                )}
              </ScrollArea>
            </TabsContent>
          </Tabs>

          {/* Footer */}
          <div className="border-t pt-4 mt-4">
            <Button 
              variant="outline" 
              className="w-full" 
              onClick={() => {
                navigate('/notifications');
                onClose();
              }}
            >
              View all notifications
              <ExternalLink className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}