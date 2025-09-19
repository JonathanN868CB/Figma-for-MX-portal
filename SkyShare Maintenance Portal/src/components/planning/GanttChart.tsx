import { useState, useMemo } from 'react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Sheet, SheetContent } from '../ui/sheet';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel
} from '../ui/dropdown-menu';
import { 
  Filter, 
  ChevronDown, 
  Calendar,
  Info
} from 'lucide-react';
import { GanttBar } from './GanttBar';
import { TaskDetailPanel } from './TaskDetailPanel';
import { MaintenanceStatusChip } from './MaintenanceStatusChip';
import { AvatarGroup } from '../projects/AvatarGroup';
import { GanttChart as GanttChartType, GanttTask } from './mockData';
import { cn } from '../ui/utils';

interface GanttChartProps {
  chart: GanttChartType;
  onTaskClick?: (task: GanttTask) => void;
  className?: string;
}

type GroupByType = 'tail' | 'work-order' | 'bay';
type ZoomLevel = 'week' | 'month' | 'quarter';

export function GanttChart({ chart, onTaskClick, className }: GanttChartProps) {
  const [groupBy, setGroupBy] = useState<GroupByType>('tail');
  const [zoomLevel, setZoomLevel] = useState<ZoomLevel>('month');
  const [showLegend, setShowLegend] = useState(true);
  const [selectedTask, setSelectedTask] = useState<GanttTask | null>(null);
  
  const dayWidth = zoomLevel === 'week' ? 30 : zoomLevel === 'month' ? 10 : 5;
  
  // Generate date range for the chart
  const chartStart = useMemo(() => new Date(chart.dateRange.start), [chart.dateRange.start]);
  const chartEnd = useMemo(() => new Date(chart.dateRange.end), [chart.dateRange.end]);
  
  const totalDays = Math.ceil((chartEnd.getTime() - chartStart.getTime()) / (1000 * 60 * 60 * 24));
  const chartWidth = totalDays * dayWidth;
  
  // Generate month headers
  const monthHeaders = useMemo(() => {
    const headers = [];
    const current = new Date(chartStart);
    
    while (current < chartEnd) {
      const monthStart = new Date(current.getFullYear(), current.getMonth(), 1);
      const monthEnd = new Date(current.getFullYear(), current.getMonth() + 1, 0);
      
      const startDays = Math.max(0, (monthStart.getTime() - chartStart.getTime()) / (1000 * 60 * 60 * 24));
      const endDays = Math.min(totalDays, (monthEnd.getTime() - chartStart.getTime()) / (1000 * 60 * 60 * 24));
      const width = (endDays - startDays) * dayWidth;
      
      headers.push({
        month: current.toLocaleDateString('en-US', { month: 'short' }),
        left: startDays * dayWidth,
        width: width
      });
      
      current.setMonth(current.getMonth() + 1);
    }
    
    return headers;
  }, [chartStart, chartEnd, dayWidth, totalDays]);
  
  // Today line position
  const today = new Date();
  const todayDays = (today.getTime() - chartStart.getTime()) / (1000 * 60 * 60 * 24);
  const todayPosition = todayDays * dayWidth;
  
  // Group tasks
  const groupedTasks = useMemo(() => {
    const groups: { [key: string]: GanttTask[] } = {};
    
    chart.tasks.forEach(task => {
      let key = '';
      switch (groupBy) {
        case 'tail':
          key = task.tailNumber;
          break;
        case 'work-order':
          key = task.workOrder || 'No WO';
          break;
        case 'bay':
          key = task.hangarBay || 'No Bay';
          break;
      }
      
      if (!groups[key]) groups[key] = [];
      groups[key].push(task);
    });
    
    return groups;
  }, [chart.tasks, groupBy]);
  
  const statusTypes = ['planned', 'scheduled', 'in-work', 'waiting-parts', 'qa-qc', 'complete', 'risk-aog'];
  
  return (
    <div className={cn('space-y-4', className)}>
      {/* Toolbar */}
      <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filter
              <ChevronDown className="h-4 w-4 ml-1" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>Status</DropdownMenuLabel>
            <DropdownMenuItem>All Statuses</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuLabel>Tail Number</DropdownMenuLabel>
            <DropdownMenuItem>All Aircraft</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuLabel>Hangar Bay</DropdownMenuLabel>
            <DropdownMenuItem>All Bays</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm">
              Group by: {groupBy === 'tail' ? 'Aircraft Tail' : groupBy === 'work-order' ? 'Work Order' : 'Bay'}
              <ChevronDown className="h-4 w-4 ml-1" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={() => setGroupBy('tail')}>Aircraft Tail</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setGroupBy('work-order')}>Work Order</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setGroupBy('bay')}>Bay</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        
        <Button 
          variant={showLegend ? 'default' : 'outline'} 
          size="sm"
          onClick={() => setShowLegend(!showLegend)}
        >
          <Info className="h-4 w-4 mr-1" />
          Legend
        </Button>
        
        <div className="ml-auto flex items-center gap-1 border rounded-lg p-1">
          <Button
            variant={zoomLevel === 'week' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setZoomLevel('week')}
            className="h-8"
          >
            Week
          </Button>
          <Button
            variant={zoomLevel === 'month' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setZoomLevel('month')}
            className="h-8"
          >
            Month
          </Button>
          <Button
            variant={zoomLevel === 'quarter' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setZoomLevel('quarter')}
            className="h-8"
          >
            Quarter
          </Button>
        </div>
      </div>
      
      {/* Legend */}
      {showLegend && (
        <div className="flex items-center gap-4 p-3 bg-muted/30 rounded-lg">
          <span className="text-sm font-medium text-muted-foreground">Status Legend:</span>
          <div className="flex gap-3 flex-wrap">
            {statusTypes.map(status => (
              <MaintenanceStatusChip 
                key={status} 
                status={status as any} 
              />
            ))}
          </div>
        </div>
      )}
      
      {/* Gantt Chart */}
      <div className="border rounded-lg overflow-hidden">
        {/* Header */}
        <div className="flex border-b bg-muted/50">
          <div className="w-80 flex-shrink-0 p-3 border-r">
            <div className="font-medium">Task</div>
          </div>
          <div className="flex-1 relative">
            <div className="flex h-12">
              {monthHeaders.map((header, index) => (
                <div
                  key={index}
                  className="border-r border-border flex items-center justify-center text-sm font-medium"
                  style={{
                    position: 'absolute',
                    left: `${header.left}px`,
                    width: `${header.width}px`
                  }}
                >
                  {header.month}
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Task Rows */}
        <div className="relative">
          {Object.entries(groupedTasks).map(([groupKey, tasks]) => (
            <div key={groupKey}>
              {tasks.map((task, taskIndex) => (
                <div key={task.id} className="flex border-b hover:bg-muted/30">
                  <div className="w-80 flex-shrink-0 p-3 border-r">
                    <div className="flex items-center justify-between">
                      <div className="min-w-0">
                        <div className="font-medium truncate">
                          {task.tailNumber} — {task.taskName}
                        </div>
                        {task.location && (
                          <div className="text-xs text-muted-foreground">
                            ({task.location})
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <MaintenanceStatusChip status={task.status} />
                        {task.leadTech && (
                          <AvatarGroup users={[task.leadTech]} size="sm" />
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 relative h-12">
                    <GanttBar
                      task={task}
                      startDate={chartStart}
                      endDate={chartEnd}
                      dayWidth={dayWidth}
                      onClick={() => {
                        setSelectedTask(task);
                        onTaskClick?.(task);
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
          
          {/* Today Line */}
          {todayPosition >= 0 && todayPosition <= chartWidth && (
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-skyshare-red z-20 pointer-events-none"
              style={{ left: `${320 + todayPosition}px` }}
            >
              <div className="absolute -top-2 -left-6 bg-skyshare-red text-white text-xs px-1 rounded">
                Today
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Empty State */}
      {chart.tasks.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <h3 className="text-lg font-medium mb-2">No tasks in this Gantt</h3>
          <p>Add tasks to start planning maintenance activities.</p>
        </div>
      )}

      {/* Task Detail Sheet */}
      <Sheet open={!!selectedTask} onOpenChange={() => setSelectedTask(null)}>
        <SheetContent className="w-[600px] sm:w-[600px] overflow-y-auto">
          {selectedTask && (
            <TaskDetailPanel
              task={selectedTask}
              onClose={() => setSelectedTask(null)}
            />
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}