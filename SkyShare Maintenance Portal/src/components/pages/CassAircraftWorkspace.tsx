import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { CassEventDetailPanel } from '../ten-or-more/CassEventDetailPanel';
import { 
  mockCassEvents, 
  mockCassCapa, 
  getEventsByTail,
  CassEvent
} from '../ten-or-more/cassMockData';
import { 
  ArrowLeft, 
  Activity, 
  Target, 
  CalendarRange,
  Users,
  FileText,
  TrendingUp,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';

export function CassAircraftWorkspace() {
  const { aircraftId } = useParams<{ aircraftId: string }>();
  const navigate = useNavigate();
  const [selectedEvent, setSelectedEvent] = useState<CassEvent | null>(null);
  const [isDetailPanelOpen, setIsDetailPanelOpen] = useState(false);

  const tail = aircraftId || '';
  const aircraftEvents = getEventsByTail(tail);
  const aircraftCapa = mockCassCapa.filter(c => c.tail === tail);

  // Mock calculations for aircraft summary
  const totalFH = 1245.5; // Mock value
  const totalFC = 890; // Mock value
  const eventsPer100FH = (aircraftEvents.length / totalFH) * 100;
  const repeatEvents = aircraftEvents.filter(e => 
    e.repeatFlag.days10 || e.repeatFlag.days30 || e.repeatFlag.days90
  ).length;
  const openCapa = aircraftCapa.filter(c => c.status !== 'Closed').length;

  const handleEventClick = (event: CassEvent) => {
    setSelectedEvent(event);
    setIsDetailPanelOpen(true);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Hazardous': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      case 'Major': return 'bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400';
      case 'Minor': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
      default: return 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/ten-or-more/cass')}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              CASS Overview
            </Button>
            <div className="border-l pl-4">
              <h1>CASS — {tail}</h1>
              <p className="text-muted-foreground">
                Aircraft-specific reliability analysis
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Stripe */}
      <div className="bg-card rounded-lg border p-4">
        <div className="grid grid-cols-5 gap-6">
          <div className="text-center">
            <div className="font-medium">{totalFH.toFixed(1)}</div>
            <div className="text-sm text-muted-foreground">FH YTD</div>
          </div>
          <div className="text-center">
            <div className="font-medium">{totalFC}</div>
            <div className="text-sm text-muted-foreground">FC YTD</div>
          </div>
          <div className="text-center">
            <div className="font-medium">{eventsPer100FH.toFixed(1)}</div>
            <div className="text-sm text-muted-foreground">Events/100FH</div>
          </div>
          <div className="text-center">
            <div className="font-medium">{repeatEvents}</div>
            <div className="text-sm text-muted-foreground">Repeats</div>
          </div>
          <div className="text-center">
            <div className="font-medium">{openCapa}</div>
            <div className="text-sm text-muted-foreground">Open CAPA</div>
          </div>
        </div>
      </div>

      {/* Module Index & Content */}
      <div className="flex gap-6">
        {/* Module Index (Left Sidebar) */}
        <div className="w-64 space-y-2">
          <h3 className="font-semibold text-sm text-muted-foreground mb-3">CASS MODULES</h3>
          
          <div className="space-y-1">
            <div className="p-3 rounded-lg border bg-primary text-primary-foreground">
              <div className="flex items-center gap-2 mb-1">
                <Activity className="h-4 w-4" />
                <span className="font-medium text-sm">Events</span>
              </div>
              <div className="text-xs opacity-80">{aircraftEvents.length} total</div>
            </div>
            
            <div className="p-3 rounded-lg border bg-card hover:bg-muted/50 cursor-pointer">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="h-4 w-4" />
                <span className="font-medium text-sm">Trends</span>
              </div>
              <div className="text-xs text-muted-foreground">Analytics</div>
            </div>
            
            <div className="p-3 rounded-lg border bg-card hover:bg-muted/50 cursor-pointer">
              <div className="flex items-center gap-2 mb-1">
                <Target className="h-4 w-4" />
                <span className="font-medium text-sm">CAPA</span>
              </div>
              <div className="text-xs text-muted-foreground">{aircraftCapa.length} items</div>
            </div>
            
            <div className="p-3 rounded-lg border bg-card hover:bg-muted/50 cursor-pointer">
              <div className="flex items-center gap-2 mb-1">
                <CalendarRange className="h-4 w-4" />
                <span className="font-medium text-sm">Audits</span>
              </div>
              <div className="text-xs text-muted-foreground">Schedule</div>
            </div>
            
            <div className="p-3 rounded-lg border bg-card hover:bg-muted/50 cursor-pointer">
              <div className="flex items-center gap-2 mb-1">
                <Users className="h-4 w-4" />
                <span className="font-medium text-sm">Meetings</span>
              </div>
              <div className="text-xs text-muted-foreground">Reviews</div>
            </div>
            
            <div className="p-3 rounded-lg border bg-card hover:bg-muted/50 cursor-pointer">
              <div className="flex items-center gap-2 mb-1">
                <FileText className="h-4 w-4" />
                <span className="font-medium text-sm">Reports</span>
              </div>
              <div className="text-xs text-muted-foreground">Documents</div>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1">
          <Tabs defaultValue="checklist" className="space-y-4">
            <TabsList>
              <TabsTrigger value="checklist">Checklist</TabsTrigger>
              <TabsTrigger value="board">Board</TabsTrigger>
              <TabsTrigger value="timeline">Timeline</TabsTrigger>
              <TabsTrigger value="files">Files</TabsTrigger>
            </TabsList>

            <TabsContent value="checklist" className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Events for {tail}</h3>
                <Badge variant="outline">{aircraftEvents.length} events</Badge>
              </div>

              <Card>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Event ID</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>ATA</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Repeat</TableHead>
                      <TableHead>GMM Ref</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {aircraftEvents.map((event) => (
                      <TableRow 
                        key={event.id}
                        className="cursor-pointer hover:bg-muted/50"
                        onClick={() => handleEventClick(event)}
                      >
                        <TableCell className="font-mono text-sm">{event.id}</TableCell>
                        <TableCell>{formatDate(event.eventDate)}</TableCell>
                        <TableCell className="font-mono text-sm">{event.ataCode}</TableCell>
                        <TableCell className="max-w-48 truncate">{event.description}</TableCell>
                        <TableCell>
                          <Badge className={getSeverityColor(event.severity)}>
                            {event.severity}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{event.status}</Badge>
                        </TableCell>
                        <TableCell>
                          {(event.repeatFlag.days10 || event.repeatFlag.days30 || event.repeatFlag.days90) ? (
                            <AlertTriangle className="h-4 w-4 text-red-500" />
                          ) : (
                            <CheckCircle className="h-4 w-4 text-emerald-500" />
                          )}
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          {event.gmmReference}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </TabsContent>

            <TabsContent value="board" className="space-y-4">
              <div className="text-center py-12 text-muted-foreground">
                <Target className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <h3 className="font-medium mb-2">Board View</h3>
                <p className="text-sm">Kanban-style organization of CASS items</p>
              </div>
            </TabsContent>

            <TabsContent value="timeline" className="space-y-4">
              <div className="text-center py-12 text-muted-foreground">
                <CalendarRange className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <h3 className="font-medium mb-2">Timeline View</h3>
                <p className="text-sm">Gantt chart of CASS activities and deadlines</p>
              </div>
            </TabsContent>

            <TabsContent value="files" className="space-y-4">
              <div className="text-center py-12 text-muted-foreground">
                <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <h3 className="font-medium mb-2">Files & Documents</h3>
                <p className="text-sm">Evidence, reports, and analysis documents</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Event Detail Panel */}
      <CassEventDetailPanel
        event={selectedEvent}
        isOpen={isDetailPanelOpen}
        onClose={() => {
          setIsDetailPanelOpen(false);
          setSelectedEvent(null);
        }}
      />
    </div>
  );
}