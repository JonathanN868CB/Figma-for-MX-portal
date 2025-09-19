import { useState } from 'react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { StatusChip } from './StatusChip';
import { AvatarGroup } from './AvatarGroup';
import { AircraftBadge } from './AircraftBadge';
import { ProjectItem } from './mockData';
import { cn } from '../ui/utils';

interface ProjectTimelineProps {
  projects: ProjectItem[];
  onItemClick: (item: ProjectItem) => void;
}

type TimelineView = 'week' | 'month';

export function ProjectTimeline({ projects, onItemClick }: ProjectTimelineProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewType, setViewType] = useState<TimelineView>('week');

  // Generate timeline columns based on view type
  const generateTimelineColumns = () => {
    const columns = [];
    const startDate = new Date(currentDate);
    
    if (viewType === 'week') {
      // Show 4 weeks
      startDate.setDate(startDate.getDate() - startDate.getDay()); // Start of week
      for (let i = 0; i < 28; i += 7) {
        const weekStart = new Date(startDate);
        weekStart.setDate(startDate.getDate() + i);
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekStart.getDate() + 6);
        
        columns.push({
          id: `week-${i}`,
          label: `${weekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${weekEnd.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`,
          startDate: weekStart,
          endDate: weekEnd,
          width: 200
        });
      }
    } else {
      // Show 3 months
      startDate.setDate(1); // Start of month
      for (let i = 0; i < 3; i++) {
        const monthStart = new Date(startDate);
        monthStart.setMonth(startDate.getMonth() + i);
        const monthEnd = new Date(monthStart);
        monthEnd.setMonth(monthStart.getMonth() + 1);
        monthEnd.setDate(0); // Last day of month
        
        columns.push({
          id: `month-${i}`,
          label: monthStart.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
          startDate: monthStart,
          endDate: monthEnd,
          width: 250
        });
      }
    }
    
    return columns;
  };

  const columns = generateTimelineColumns();
  const today = new Date();

  // Calculate item position and width based on dates
  const getItemPosition = (project: ProjectItem) => {
    const dueDate = new Date(project.dueDate);
    const createdDate = new Date(project.updatedAt); // Using updated as proxy for created
    
    // Find which column the item belongs to
    const column = columns.find(col => 
      dueDate >= col.startDate && dueDate <= col.endDate
    );
    
    if (!column) return null;
    
    const columnIndex = columns.indexOf(column);
    const leftOffset = columnIndex * column.width + 300; // 300px for left rail
    
    // Calculate position within column (simplified)
    const dayWidth = column.width / ((column.endDate.getTime() - column.startDate.getTime()) / (1000 * 60 * 60 * 24));
    const daysFromStart = Math.floor((dueDate.getTime() - column.startDate.getTime()) / (1000 * 60 * 60 * 24));
    const itemLeft = leftOffset + (daysFromStart * dayWidth);
    
    return {
      left: itemLeft,
      width: Math.max(dayWidth * 2, 100) // Minimum 100px width
    };
  };

  const navigateTime = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    if (viewType === 'week') {
      newDate.setDate(newDate.getDate() + (direction === 'next' ? 28 : -28));
    } else {
      newDate.setMonth(newDate.getMonth() + (direction === 'next' ? 3 : -3));
    }
    setCurrentDate(newDate);
  };

  // Group projects by aircraft/project for better organization
  const groupedProjects = projects.reduce((acc, project) => {
    const key = `${project.aircraft.tailNumber} - ${project.project}`;
    if (!acc[key]) acc[key] = [];
    acc[key].push(project);
    return acc;
  }, {} as Record<string, ProjectItem[]>);

  return (
    <div className="space-y-4">
      {/* Timeline Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => navigateTime('prev')}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => navigateTime('next')}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
          <span className="text-sm font-medium ml-2">
            {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </span>
        </div>
        
        <div className="flex items-center border rounded-lg p-1">
          <Button
            variant={viewType === 'week' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setViewType('week')}
            className="h-8"
          >
            Week
          </Button>
          <Button
            variant={viewType === 'month' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setViewType('month')}
            className="h-8"
          >
            Month
          </Button>
        </div>
      </div>

      {/* Timeline Grid */}
      <div className="relative border rounded-lg bg-background overflow-x-auto">
        {/* Header */}
        <div className="flex border-b bg-muted/50 sticky top-0 z-10">
          <div className="w-[300px] p-4 border-r font-medium">
            Project / Aircraft
          </div>
          {columns.map(column => (
            <div 
              key={column.id} 
              className="border-r p-4 font-medium text-center"
              style={{ width: column.width }}
            >
              {column.label}
            </div>
          ))}
        </div>

        {/* Timeline Rows */}
        <div className="relative">
          {/* Today Line */}
          <div 
            className="absolute top-0 bottom-0 w-0.5 bg-skyshare-red z-20"
            style={{ 
              left: (() => {
                const column = columns.find(col => 
                  today >= col.startDate && today <= col.endDate
                );
                if (!column) return '300px';
                const columnIndex = columns.indexOf(column);
                const dayWidth = column.width / ((column.endDate.getTime() - column.startDate.getTime()) / (1000 * 60 * 60 * 24));
                const daysFromStart = Math.floor((today.getTime() - column.startDate.getTime()) / (1000 * 60 * 60 * 24));
                return `${columnIndex * column.width + 300 + (daysFromStart * dayWidth)}px`;
              })()
            }}
          />

          {Object.entries(groupedProjects).map(([groupKey, groupProjects], groupIndex) => (
            <div key={groupKey} className="relative">
              {/* Row Header */}
              <div className="flex items-center min-h-[80px] border-b">
                <div className="w-[300px] p-4 border-r">
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">{groupKey.split(' - ')[1]}</h4>
                    <AircraftBadge tailNumber={groupKey.split(' - ')[0]} />
                    <AvatarGroup 
                      users={[...new Map(groupProjects.map(p => [p.owner.id, p.owner])).values()]} 
                      max={3} 
                      size="sm" 
                    />
                  </div>
                </div>
                
                {/* Timeline Content Area */}
                <div className="flex-1 relative h-[80px]" style={{ width: columns.reduce((sum, col) => sum + col.width, 0) }}>
                  {groupProjects.map(project => {
                    const position = getItemPosition(project);
                    if (!position) return null;
                    
                    return (
                      <Card
                        key={project.id}
                        className="absolute top-2 h-12 cursor-pointer hover:shadow-md transition-shadow z-10"
                        style={{
                          left: position.left - 300, // Adjust for left rail
                          width: position.width
                        }}
                        onClick={() => onItemClick(project)}
                      >
                        <div className="p-2 h-full flex items-center justify-between">
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium truncate">{project.title}</p>
                            <div className="flex items-center gap-1 mt-1">
                              <StatusChip status={project.status} className="text-xs px-1 py-0" />
                            </div>
                          </div>
                          <div className="text-xs text-muted-foreground ml-2">
                            {new Date(project.dueDate).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric'
                            })}
                          </div>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}