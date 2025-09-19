import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { NotificationItem } from '../notifications/NotificationItem';
import { mockNotifications, mockSLARules, Notification } from '../notifications/mockData';
import { 
  Search, 
  Filter, 
  Plus, 
  Bell, 
  AlertTriangle, 
  Calendar,
  AtSign,
  MoreHorizontal,
  Edit,
  Trash2,
  Power,
  PowerOff
} from 'lucide-react';

export function AlertsNotificationsHub() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTab, setSelectedTab] = useState('inbox');

  const handleNotificationClick = (notification: Notification) => {
    // Navigate to notification detail or source
    console.log('Opening notification:', notification.id);
  };

  const handleSnooze = (notification: Notification) => {
    console.log('Snoozing notification:', notification.id);
  };

  const handleAcknowledge = (notification: Notification) => {
    console.log('Acknowledging notification:', notification.id);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    });
  };

  // KPI calculations
  const openAlerts = mockNotifications.filter(n => ['unread', 'read'].includes(n.state)).length;
  const breachedSLAs = mockNotifications.filter(n => n.escalationLevel > 0).length;
  const dueNext7d = mockNotifications.filter(n => {
    if (!n.dueOn) return false;
    const due = new Date(n.dueOn);
    const now = new Date();
    const diffTime = due.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 7 && diffDays >= 0;
  }).length;
  const mentions = mockNotifications.filter(n => n.type === 'mention').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <Bell className="h-6 w-6 text-primary" />
            <h1>Alerts & Notifications</h1>
          </div>
          <p className="text-muted-foreground">
            Global notification system for all maintenance portal activities
          </p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between bg-card rounded-lg border p-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search notifications, rules..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 w-80"
            />
          </div>
          
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            Bulk Actions
          </Button>
          <Button size="sm" onClick={() => navigate('/notifications/sla-rules/new')}>
            <Plus className="h-4 w-4 mr-2" />
            New SLA Rule
          </Button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open Alerts</CardTitle>
            <Bell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{openAlerts}</div>
            <p className="text-xs text-muted-foreground">
              Require attention
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Breached SLAs</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">
              {breachedSLAs}
            </div>
            <p className="text-xs text-muted-foreground">
              Escalated notifications
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Due Next 7d</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dueNext7d}</div>
            <p className="text-xs text-muted-foreground">
              Upcoming deadlines
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Mentions</CardTitle>
            <AtSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mentions}</div>
            <p className="text-xs text-muted-foreground">
              User mentions
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList>
          <TabsTrigger value="inbox">Inbox</TabsTrigger>
          <TabsTrigger value="sla-rules">SLA Rules</TabsTrigger>
        </TabsList>

        <TabsContent value="inbox" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              {mockNotifications.length > 0 ? (
                <div className="divide-y">
                  {mockNotifications.map((notification) => (
                    <NotificationItem
                      key={notification.id}
                      notification={notification}
                      onClick={() => handleNotificationClick(notification)}
                      onSnooze={() => handleSnooze(notification)}
                      onAcknowledge={() => handleAcknowledge(notification)}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <div className="text-4xl mb-2">📮</div>
                  <div className="font-medium">No notifications</div>
                  <div className="text-sm">All notifications will appear here</div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sla-rules" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">SLA Rules</h3>
            <Button size="sm" onClick={() => navigate('/notifications/sla-rules/new')}>
              <Plus className="h-4 w-4 mr-2" />
              Create Rule
            </Button>
          </div>

          <div className="grid gap-4">
            {mockSLARules.map((rule) => (
              <Card key={rule.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <CardTitle className="text-base">{rule.name}</CardTitle>
                        <Badge variant={rule.active ? "default" : "secondary"}>
                          {rule.active ? (
                            <>
                              <Power className="h-3 w-3 mr-1" />
                              Active
                            </>
                          ) : (
                            <>
                              <PowerOff className="h-3 w-3 mr-1" />
                              Inactive
                            </>
                          )}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {rule.description}
                      </p>
                    </div>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Triggers:</span>
                        <div className="flex gap-1 mt-1">
                          {rule.triggers.map((trigger, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {trigger.type.replace('_', ' ')} {trigger.value ? `${trigger.value}${trigger.unit}` : ''}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Recipients:</span>
                        <div className="flex gap-1 mt-1">
                          {rule.recipients.roles.map((role) => (
                            <Badge key={role} variant="secondary" className="text-xs">
                              {role}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <div className="text-muted-foreground">
                        Created {formatDate(rule.createdAt)}
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Edit className="h-3 w-3 mr-1" />
                          Edit
                        </Button>
                        <Button variant="outline" size="sm">
                          Test
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}