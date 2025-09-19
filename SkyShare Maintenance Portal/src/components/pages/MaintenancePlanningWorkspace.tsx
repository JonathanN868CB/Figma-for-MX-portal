import { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '../ui/dropdown-menu';
import { 
  ArrowLeft,
  Plus, 
  Upload, 
  Download, 
  Calendar,
  FolderOpen,
  MoreVertical,
  Users,
  Clock
} from 'lucide-react';
import { GanttChart } from '../planning/GanttChart';
import { AvatarGroup } from '../projects/AvatarGroup';
import { DateRangeSelector } from '../planning/DateRangeSelector';
import { maintenanceBases, mockGanttCharts, GanttChart as GanttChartType, GanttTask } from '../planning/mockData';
import { cn } from '../ui/utils';

export function MaintenancePlanningWorkspace() {
  const { baseId } = useParams<{ baseId: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const [selectedGantt, setSelectedGantt] = useState<GanttChartType | null>(null);
  const [zoomLevel, setZoomLevel] = useState<'week' | 'month' | 'quarter'>('month');
  const [dateRange, setDateRange] = useState({ start: '2024-09-01', end: '2024-12-31' });
  
  const aircraftFilter = searchParams.get('aircraft');
  
  // Find the base
  const base = maintenanceBases.find(b => b.id === baseId);
  
  // Get Gantt charts for this base
  const baseGantts = mockGanttCharts.filter(chart => chart.baseId === baseId);
  
  // Group charts by folder
  const folderStructure = {
    'Scheduled Maintenance': baseGantts.filter(g => g.name.includes('Scheduled')),
    'Shop Queue': baseGantts.filter(g => g.name.includes('Shop')),
    'Engine Swaps': baseGantts.filter(g => g.name.includes('Engine')),
    'AOG/Unplanned': baseGantts.filter(g => g.name.includes('AOG')),
    'Archive': []
  };
  
  // Set default selected Gantt
  useEffect(() => {
    if (!selectedGantt && baseGantts.length > 0) {
      // If filtering by aircraft, try to find relevant Gantt
      if (aircraftFilter) {
        const relevantGantt = baseGantts.find(g => 
          g.tasks.some(t => t.tailNumber === aircraftFilter)
        );
        setSelectedGantt(relevantGantt || baseGantts[0]);
      } else {
        setSelectedGantt(baseGantts[0]);
      }
    }
  }, [selectedGantt, baseGantts, aircraftFilter]);
  
  const handleTaskClick = (task: GanttTask) => {
    console.log('Task clicked:', task);
  };

  const handleDateChange = (startDate: string, endDate: string) => {
    setDateRange({ start: startDate, end: endDate });
    console.log('Date range changed in workspace:', startDate, 'to', endDate);
  };

  const handleImport = (type: 'gantt' | 'utilization') => {
    console.log('Importing', type, 'data for base', base?.icao, 'date range:', dateRange);
  };

  const handleExport = () => {
    console.log('Exporting workspace data for base', base?.icao, 'date range:', dateRange);
  };
  
  const formatLastUpdated = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      time: 'short'
    });
  };

  if (!base) {
    return (
      <div className="text-center py-12">
        <h2 className="text-lg font-medium mb-2">Base not found</h2>
        <p className="text-muted-foreground mb-4">
          The requested maintenance base could not be found.
        </p>
        <Button onClick={() => navigate('/planning/hub')}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Hub
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => navigate('/planning/hub')}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Hub
          </Button>
          <div>
            <h1>{base.icao} — Maintenance Planning</h1>
            <p className="text-muted-foreground">
              Gantt charts and scheduling for {base.city}
            </p>
          </div>
          {aircraftFilter && (
            <Badge variant="outline">
              Filtered: {aircraftFilter}
            </Badge>
          )}
        </div>
        
        <div className="flex items-center gap-3">
          {/* Date Range Selector */}
          <DateRangeSelector
            startDate={dateRange.start}
            endDate={dateRange.end}
            onDateChange={handleDateChange}
            onImport={handleImport}
            onExport={handleExport}
            showSearch={false}
            className="mr-2"
          />
          
          {/* Zoom Level */}
          <div className="flex items-center gap-1 border rounded-lg p-1">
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
          
          {/* Actions */}
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Gantt
          </Button>
        </div>
      </div>

      {/* Two-Pane Layout */}
      <div className="grid grid-cols-12 gap-6 h-[calc(100vh-240px)]">
        {/* Left Rail - Gantt Library */}
        <div className="col-span-3 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">Gantt Library</h3>
            <Button variant="ghost" size="sm">
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="space-y-3 overflow-y-auto">
            {Object.entries(folderStructure).map(([folderName, charts]) => (
              <div key={folderName} className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <FolderOpen className="h-4 w-4" />
                  {folderName}
                  <Badge variant="outline" className="text-xs">
                    {charts.length}
                  </Badge>
                </div>
                
                <div className="space-y-1 ml-6">
                  {charts.map((chart) => (
                    <div
                      key={chart.id}
                      className={cn(
                        'p-3 rounded-lg cursor-pointer hover:bg-muted/50 transition-colors',
                        selectedGantt?.id === chart.id && 'bg-muted border border-border'
                      )}
                      onClick={() => setSelectedGantt(chart)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="space-y-1 min-w-0 flex-1">
                          <p className="text-sm font-medium truncate">
                            {chart.name}
                          </p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            <span>{formatLastUpdated(chart.lastUpdated)}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <AvatarGroup 
                              users={[chart.owner]} 
                              size="xs" 
                              maxVisible={1}
                            />
                            <span className="text-xs text-muted-foreground">
                              {chart.owner.name}
                            </span>
                          </div>
                        </div>
                        
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                              <MoreVertical className="h-3 w-3" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>Duplicate</DropdownMenuItem>
                            <DropdownMenuItem>Save Snapshot</DropdownMenuItem>
                            <DropdownMenuItem>Rename</DropdownMenuItem>
                            <DropdownMenuItem>Move</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">
                              Archive
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  ))}
                  
                  {charts.length === 0 && (
                    <div className="text-xs text-muted-foreground italic p-2">
                      No charts in this folder
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Pane - Selected Gantt */}
        <div className="col-span-9 overflow-hidden">
          {selectedGantt ? (
            <div className="h-full space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-medium">{selectedGantt.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {selectedGantt.description} • {selectedGantt.tasks.length} tasks
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <AvatarGroup users={selectedGantt.editors} size="sm" />
                  <Button variant="outline" size="sm">
                    <Users className="h-4 w-4 mr-1" />
                    Share
                  </Button>
                </div>
              </div>
              
              <div className="h-[calc(100%-80px)] overflow-auto">
                <GanttChart 
                  chart={selectedGantt} 
                  onTaskClick={handleTaskClick}
                />
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-center">
              <div>
                <Calendar className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                <h3 className="text-lg font-medium mb-2">No Gantt Selected</h3>
                <p className="text-muted-foreground mb-4">
                  Select a Gantt chart from the library to view and edit.
                </p>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create New Gantt
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}