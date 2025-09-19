import { useState } from 'react';
import { Card, CardContent, CardHeader } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Plus, Paperclip } from 'lucide-react';
import { StatusChip, StatusType } from './StatusChip';
import { PriorityChip } from './PriorityChip';
import { AvatarGroup } from './AvatarGroup';
import { AircraftBadge } from './AircraftBadge';
import { ProjectItem } from './mockData';

interface ProjectBoardProps {
  projects: ProjectItem[];
  onItemClick: (item: ProjectItem) => void;
}

const columns: { status: StatusType; title: string; color: string }[] = [
  { status: 'backlog', title: 'Backlog', color: 'bg-gray-100 dark:bg-gray-800' },
  { status: 'in-progress', title: 'In Progress', color: 'bg-skyshare-blue/10 dark:bg-skyshare-blue-light/20' },
  { status: 'blocked', title: 'Blocked', color: 'bg-skyshare-red/10 dark:bg-skyshare-red-light/20' },
  { status: 'in-review', title: 'In Review', color: 'bg-purple-100 dark:bg-purple-800/30' },
  { status: 'done', title: 'Done', color: 'bg-skyshare-success/10 dark:bg-skyshare-success/20' }
];

export function ProjectBoard({ projects, onItemClick }: ProjectBoardProps) {
  const [draggedItem, setDraggedItem] = useState<string | null>(null);

  const getProjectsByStatus = (status: StatusType) => {
    return projects.filter(project => project.status === status);
  };

  const handleDragStart = (e: React.DragEvent, itemId: string) => {
    setDraggedItem(itemId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, status: StatusType) => {
    e.preventDefault();
    // In a real app, this would update the item status
    console.log(`Moving item ${draggedItem} to ${status}`);
    setDraggedItem(null);
  };

  return (
    <div className="grid grid-cols-5 gap-6 h-full">
      {columns.map(column => {
        const columnProjects = getProjectsByStatus(column.status);
        
        return (
          <div key={column.status} className="flex flex-col">
            {/* Column Header */}
            <div className={`rounded-lg p-3 mb-4 ${column.color}`}>
              <div className="flex items-center justify-between">
                <h3 className="font-medium">{column.title}</h3>
                <Badge variant="secondary" className="text-xs">
                  {columnProjects.length}
                </Badge>
              </div>
            </div>

            {/* Column Content */}
            <div 
              className="flex-1 space-y-3 min-h-[500px] p-2 rounded-lg border border-dashed border-muted"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, column.status)}
            >
              {columnProjects.map(project => (
                <Card 
                  key={project.id}
                  className="cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow"
                  draggable
                  onDragStart={(e) => handleDragStart(e, project.id)}
                  onClick={() => onItemClick(project)}
                >
                  <CardHeader className="pb-2">
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium leading-tight">{project.title}</h4>
                      <div className="flex items-center gap-2">
                        <AircraftBadge 
                          tailNumber={project.aircraft.tailNumber}
                          className="text-xs"
                        />
                        <PriorityChip priority={project.priority} />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-3">
                      {/* Owner & Due Date */}
                      <div className="flex items-center justify-between">
                        <AvatarGroup users={project.assignees} max={2} size="sm" />
                        <span className="text-xs text-muted-foreground">
                          {new Date(project.dueDate).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric'
                          })}
                        </span>
                      </div>

                      {/* Tags */}
                      {project.tags.length > 0 && (
                        <div className="flex gap-1 flex-wrap">
                          {project.tags.slice(0, 2).map(tag => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                          {project.tags.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{project.tags.length - 2}
                            </Badge>
                          )}
                        </div>
                      )}

                      {/* Attachments */}
                      {project.attachments > 0 && (
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Paperclip className="h-3 w-3" />
                          <span className="text-xs">{project.attachments}</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Add Card Button */}
              <Button 
                variant="outline" 
                className="w-full border-dashed h-12 text-sm text-muted-foreground hover:text-foreground"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add card
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}