import { Calendar as CalendarIcon, Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';

export function Calendar() {
  const mockGanttData = [
    { id: 1, aircraft: 'N515RP', task: '100-Hour Inspection', start: 15, duration: 3, status: 'planned' },
    { id: 2, aircraft: 'N963CB', task: 'Annual Inspection', start: 20, duration: 5, status: 'active' },
    { id: 3, aircraft: 'N428TT', task: '14-Day Check', start: 25, duration: 1, status: 'complete' },
    { id: 4, aircraft: 'N892RP', task: 'Engine Service', start: 28, duration: 2, status: 'blocked' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'planned': return 'bg-skyshare-blue';
      case 'active': return 'bg-skyshare-success';
      case 'complete': return 'bg-muted-foreground';
      case 'blocked': return 'bg-destructive';
      default: return 'bg-muted-foreground';
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'planned': return 'secondary';
      case 'active': return 'default';
      case 'complete': return 'outline';
      case 'blocked': return 'destructive';
      default: return 'secondary';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold">Maintenance Calendar</h1>
          <p className="text-muted-foreground">
            Schedule and track maintenance activities across your fleet
          </p>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 flex-wrap">
            <Select defaultValue="all">
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select base" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Bases</SelectItem>
                <SelectItem value="kbos">KBOS - Boston</SelectItem>
                <SelectItem value="kjfk">KJFK - New York</SelectItem>
                <SelectItem value="kdca">KDCA - Washington</SelectItem>
              </SelectContent>
            </Select>

            <Select defaultValue="all">
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Aircraft type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Aircraft</SelectItem>
                <SelectItem value="citation">Citation Series</SelectItem>
                <SelectItem value="gulfstream">Gulfstream</SelectItem>
                <SelectItem value="king-air">King Air</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="px-3 py-2 text-sm">January 2025</span>
              <Button variant="outline" size="icon">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Gantt Chart Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Schedule Overview</CardTitle>
          <CardDescription>
            Visual timeline of maintenance activities (scheduling arrives in v1)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Timeline Header */}
            <div className="flex items-center">
              <div className="w-32 text-sm font-medium">Aircraft</div>
              <div className="w-48 text-sm font-medium">Task</div>
              <div className="flex-1 grid grid-cols-31 gap-px text-xs text-center">
                {Array.from({ length: 31 }, (_, i) => (
                  <div key={i} className="py-1">{i + 1}</div>
                ))}
              </div>
              <div className="w-20 text-sm font-medium text-center">Status</div>
            </div>

            {/* Timeline Rows */}
            <div className="space-y-2">
              {mockGanttData.map((item) => (
                <div key={item.id} className="flex items-center">
                  <div className="w-32 text-sm font-medium">{item.aircraft}</div>
                  <div className="w-48 text-sm text-muted-foreground truncate">{item.task}</div>
                  <div className="flex-1 grid grid-cols-31 gap-px relative h-8">
                    <div 
                      className={`absolute h-6 rounded ${getStatusColor(item.status)} top-1`}
                      style={{
                        left: `${(item.start / 31) * 100}%`,
                        width: `${(item.duration / 31) * 100}%`
                      }}
                    />
                  </div>
                  <div className="w-20 flex justify-center">
                    <Badge variant={getStatusVariant(item.status) as any}>
                      {item.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>

            {/* Empty State Hint */}
            <div className="text-center py-8 border-2 border-dashed border-muted rounded-lg">
              <CalendarIcon className="h-8 w-8 mx-auto mb-2 text-muted-foreground opacity-50" />
              <p className="text-muted-foreground">
                Scheduling arrives in v1. This preview shows the planned layout for maintenance timeline visualization.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Legend */}
      <Card>
        <CardHeader>
          <CardTitle>Status Legend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-skyshare-blue rounded"></div>
              <span className="text-sm">Planned</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-skyshare-success rounded"></div>
              <span className="text-sm">Active</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-muted-foreground rounded"></div>
              <span className="text-sm">Complete</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-destructive rounded"></div>
              <span className="text-sm">Blocked</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}