import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel
} from '../ui/dropdown-menu';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '../ui/table';
import { Checkbox } from '../ui/checkbox';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '../ui/sheet';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { 
  Plus, 
  Search, 
  Filter, 
  Table as TableIcon, 
  Kanban, 
  Calendar,
  ChevronDown,
  ChevronRight,
  Paperclip,
  MoreHorizontal
} from 'lucide-react';
import { StatusChip, StatusType } from '../projects/StatusChip';
import { PriorityChip, PriorityType } from '../projects/PriorityChip';
import { AvatarGroup } from '../projects/AvatarGroup';
import { AircraftBadge } from '../projects/AircraftBadge';
import { mockProjects, mockUsers, projectGroups, ProjectItem } from '../projects/mockData';
import { ProjectBoard } from '../projects/ProjectBoard';
import { ProjectTimeline } from '../projects/ProjectTimeline';
import { ItemDetailPanel } from '../projects/ItemDetailPanel';
import { NewItemModal } from '../projects/NewItemModal';

type ViewType = 'table' | 'board' | 'timeline';

export function Projects() {
  const [currentView, setCurrentView] = useState<ViewType>('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [expandedGroups, setExpandedGroups] = useState<string[]>(projectGroups);
  const [selectedItem, setSelectedItem] = useState<ProjectItem | null>(null);
  const [showNewItemModal, setShowNewItemModal] = useState(false);

  const filteredProjects = mockProjects.filter(project => 
    project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.project.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.aircraft.tailNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const groupedProjects = projectGroups.reduce((acc, group) => {
    acc[group] = filteredProjects.filter(project => project.project === group);
    return acc;
  }, {} as Record<string, ProjectItem[]>);

  const toggleGroup = (group: string) => {
    setExpandedGroups(prev => 
      prev.includes(group) 
        ? prev.filter(g => g !== group)
        : [...prev, group]
    );
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedItems(filteredProjects.map(p => p.id));
    } else {
      setSelectedItems([]);
    }
  };

  const handleSelectItem = (itemId: string, checked: boolean) => {
    if (checked) {
      setSelectedItems(prev => [...prev, itemId]);
    } else {
      setSelectedItems(prev => prev.filter(id => id !== itemId));
    }
  };

  const renderTableView = () => (
    <div className="border rounded-lg">
      <Table>
        <TableHeader className="sticky top-0 bg-background z-10">
          <TableRow>
            <TableHead className="w-12">
              <Checkbox 
                checked={selectedItems.length === filteredProjects.length && filteredProjects.length > 0}
                onCheckedChange={handleSelectAll}
              />
            </TableHead>
            <TableHead className="min-w-[300px]">Item</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Owner</TableHead>
            <TableHead>Due Date</TableHead>
            <TableHead>Aircraft</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Tags</TableHead>
            <TableHead>Files</TableHead>
            <TableHead>Updated</TableHead>
            <TableHead className="w-12"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {projectGroups.map(group => (
            <React.Fragment key={group}>
              {/* Group Header */}
              <TableRow className="bg-muted/50 hover:bg-muted/70">
                <TableCell colSpan={12}>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleGroup(group)}
                    className="flex items-center gap-2 h-8 p-0"
                  >
                    {expandedGroups.includes(group) ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                    <span className="font-medium">{group}</span>
                    <Badge variant="secondary" className="ml-2">
                      {groupedProjects[group]?.length || 0}
                    </Badge>
                  </Button>
                </TableCell>
              </TableRow>
              
              {/* Group Items */}
              {expandedGroups.includes(group) && groupedProjects[group]?.map(project => (
                <TableRow 
                  key={project.id} 
                  className="hover:bg-muted/50 cursor-pointer"
                  onClick={() => setSelectedItem(project)}
                >
                  <TableCell>
                    <Checkbox 
                      checked={selectedItems.includes(project.id)}
                      onCheckedChange={(checked) => handleSelectItem(project.id, checked as boolean)}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{project.title}</div>
                      <div className="text-sm text-muted-foreground">{project.project}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <StatusChip status={project.status} />
                  </TableCell>
                  <TableCell>
                    <PriorityChip priority={project.priority} />
                  </TableCell>
                  <TableCell>
                    <AvatarGroup users={[project.owner]} size="sm" />
                  </TableCell>
                  <TableCell>
                    <span className="text-sm">
                      {new Date(project.dueDate).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric'
                      })}
                    </span>
                  </TableCell>
                  <TableCell>
                    <AircraftBadge 
                      tailNumber={project.aircraft.tailNumber}
                      type={project.aircraft.type}
                    />
                  </TableCell>
                  <TableCell>
                    <span className="text-sm">{project.location}</span>
                  </TableCell>
                  <TableCell>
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
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Paperclip className="h-3 w-3 text-muted-foreground" />
                      <span className="text-sm">{project.attachments}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-muted-foreground">
                      {new Date(project.updatedAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric'
                      })}
                    </span>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>Edit Item</DropdownMenuItem>
                        <DropdownMenuItem>Duplicate</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </React.Fragment>
          ))}
        </TableBody>
      </Table>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Projects</h1>
          <p className="text-muted-foreground">
            Manage maintenance projects and track progress across your fleet
          </p>
        </div>
        <Dialog open={showNewItemModal} onOpenChange={setShowNewItemModal}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Item
            </Button>
          </DialogTrigger>
          <NewItemModal onClose={() => setShowNewItemModal(false)} />
        </Dialog>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-4 flex-wrap">
        {/* View Toggle */}
        <div className="flex items-center border rounded-lg p-1">
          <Button
            variant={currentView === 'table' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setCurrentView('table')}
            className="h-8"
          >
            <TableIcon className="h-4 w-4 mr-1" />
            Table
          </Button>
          <Button
            variant={currentView === 'board' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setCurrentView('board')}
            className="h-8"
          >
            <Kanban className="h-4 w-4 mr-1" />
            Board
          </Button>
          <Button
            variant={currentView === 'timeline' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setCurrentView('timeline')}
            className="h-8"
          >
            <Calendar className="h-4 w-4 mr-1" />
            Timeline
          </Button>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filters
                <ChevronDown className="h-4 w-4 ml-1" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Status</DropdownMenuLabel>
              <DropdownMenuItem>All Statuses</DropdownMenuItem>
              <DropdownMenuItem>In Progress</DropdownMenuItem>
              <DropdownMenuItem>Blocked</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuLabel>Priority</DropdownMenuLabel>
              <DropdownMenuItem>Critical</DropdownMenuItem>
              <DropdownMenuItem>High</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Search */}
        <div className="relative ml-auto min-w-[250px]">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Content */}
      <div className="min-h-[600px]">
        {currentView === 'table' && renderTableView()}
        {currentView === 'board' && <ProjectBoard projects={filteredProjects} onItemClick={setSelectedItem} />}
        {currentView === 'timeline' && <ProjectTimeline projects={filteredProjects} onItemClick={setSelectedItem} />}
      </div>

      {/* Item Detail Panel */}
      <Sheet open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <SheetContent className="sm:max-w-[600px]">
          {selectedItem && (
            <ItemDetailPanel 
              item={selectedItem} 
              onClose={() => setSelectedItem(null)}
            />
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}