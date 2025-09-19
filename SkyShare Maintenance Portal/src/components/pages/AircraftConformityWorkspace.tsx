import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '../ui/table';
import { 
  ArrowLeft,
  Plus,
  FileText,
  Table as TableIcon,
  Kanban,
  Calendar as CalendarIcon,
  Files,
  Download,
  HelpCircle,
  CheckCircle2,
  Clock,
  User,
  Calendar,
  Paperclip
} from 'lucide-react';
import { ModulePill } from '../conformity/ModulePill';
import { ConformityStatusChip } from '../conformity/ConformityStatusChip';
import { AvatarGroup } from '../projects/AvatarGroup';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import { mockAircraft, mockSteps, ConformityModule } from '../conformity/mockData';

type WorkspaceViewType = 'checklist' | 'board' | 'timeline' | 'files';

export function AircraftConformityWorkspace() {
  const { aircraftId } = useParams();
  const navigate = useNavigate();
  const [selectedModule, setSelectedModule] = useState<string>('intake');
  const [currentView, setCurrentView] = useState<WorkspaceViewType>('checklist');

  const aircraft = mockAircraft.find(a => a.id === aircraftId);
  
  if (!aircraft) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <h3 className="text-lg font-medium mb-2">Aircraft not found</h3>
          <Button onClick={() => navigate('/conformity')}>
            Back to Aircraft Conformity
          </Button>
        </div>
      </div>
    );
  }

  const selectedModuleData = aircraft.modules.find(m => m.id === selectedModule);
  const moduleSteps = mockSteps.filter(step => step.moduleId === selectedModule);

  const renderChecklistView = () => (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-8"></TableHead>
            <TableHead className="min-w-[300px]">Step</TableHead>
            <TableHead>
              <div className="flex items-center gap-1">
                Acceptance Criteria
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger>
                      <HelpCircle className="h-3 w-3 text-muted-foreground" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Required criteria for step completion</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
            </TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Owner</TableHead>
            <TableHead>Due Date</TableHead>
            <TableHead>Evidence</TableHead>
            <TableHead>Sign-off</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {moduleSteps.map(step => (
            <TableRow key={step.id} className="hover:bg-muted/50 cursor-pointer">
              <TableCell>
                <div className="flex items-center justify-center">
                  {step.status === 'approved' ? (
                    <CheckCircle2 className="h-4 w-4 text-skyshare-success" />
                  ) : (
                    <Clock className="h-4 w-4 text-muted-foreground" />
                  )}
                </div>
              </TableCell>
              <TableCell>
                <div>
                  <div className="font-medium">{step.title}</div>
                  <div className="text-sm text-muted-foreground">{step.description}</div>
                </div>
              </TableCell>
              <TableCell>
                <div className="text-sm max-w-[200px] truncate">
                  {step.acceptanceCriteria}
                </div>
              </TableCell>
              <TableCell>
                <ConformityStatusChip status={step.status} />
              </TableCell>
              <TableCell>
                {step.owner && <AvatarGroup users={[step.owner]} size="sm" />}
              </TableCell>
              <TableCell>
                {step.dueDate && (
                  <div className="flex items-center gap-1 text-sm">
                    <Calendar className="h-3 w-3 text-muted-foreground" />
                    {new Date(step.dueDate).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric'
                    })}
                  </div>
                )}
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-1">
                  <Paperclip className="h-3 w-3 text-muted-foreground" />
                  <span className="text-sm">{step.evidenceCount}</span>
                </div>
              </TableCell>
              <TableCell>
                <div className="flex gap-1">
                  {step.signoffs.dom && (
                    <Badge variant="outline" className="text-xs">DOM</Badge>
                  )}
                  {step.signoffs.qa && (
                    <Badge variant="outline" className="text-xs">QA</Badge>
                  )}
                  {step.signoffs.mc && (
                    <Badge variant="outline" className="text-xs">MC</Badge>
                  )}
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );

  const renderBoardView = () => (
    <div className="text-center py-12 text-muted-foreground">
      <Kanban className="h-12 w-12 mx-auto mb-4 opacity-50" />
      <p>Board view coming soon</p>
    </div>
  );

  const renderTimelineView = () => (
    <div className="text-center py-12 text-muted-foreground">
      <CalendarIcon className="h-12 w-12 mx-auto mb-4 opacity-50" />
      <p>Timeline view coming soon</p>
    </div>
  );

  const renderFilesView = () => (
    <div className="text-center py-12 text-muted-foreground">
      <Files className="h-12 w-12 mx-auto mb-4 opacity-50" />
      <p>Files view coming soon</p>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Sticky Header */}
      <div className="sticky top-0 bg-background border-b pb-4 z-10">
        <div className="flex items-center gap-4 mb-4">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => navigate('/conformity')}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Aircraft
          </Button>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div>
              <h1 className="text-3xl font-bold">{aircraft.tailNumber}</h1>
              <p className="text-muted-foreground">
                {aircraft.type} · S/N {aircraft.serialNumber}
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-skyshare-blue">
                  {aircraft.progressPercent}%
                </div>
                <div className="text-xs text-muted-foreground">Complete</div>
                <Progress value={aircraft.progressPercent} className="w-20 h-2 mt-1" />
              </div>
              
              <ConformityStatusChip status={aircraft.status} />
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="outline">
              <Plus className="h-4 w-4 mr-2" />
              Add Module
            </Button>
            <Button>
              <Download className="h-4 w-4 mr-2" />
              Build FAA Package
            </Button>
          </div>
        </div>
      </div>

      {/* Two-pane Layout */}
      <div className="grid grid-cols-12 gap-6">
        {/* Left Pane: Module Index */}
        <div className="col-span-3 space-y-3">
          <h3 className="font-medium text-muted-foreground">Module Index</h3>
          {aircraft.modules.map(module => (
            <ModulePill
              key={module.id}
              module={module}
              isActive={selectedModule === module.id}
              onClick={() => setSelectedModule(module.id)}
            />
          ))}
        </div>

        {/* Right Pane: Module Content */}
        <div className="col-span-9 space-y-6">
          {selectedModuleData && (
            <>
              {/* Module Header */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">{selectedModuleData.name}</h2>
                  <ConformityStatusChip status={selectedModuleData.status} />
                </div>
                <p className="text-muted-foreground">{selectedModuleData.description}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span>{selectedModuleData.completed}/{selectedModuleData.total} steps complete</span>
                  {selectedModuleData.owner && (
                    <div className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      <span>{selectedModuleData.owner.name}</span>
                    </div>
                  )}
                  {selectedModuleData.dueDate && (
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      <span>Due {new Date(selectedModuleData.dueDate).toLocaleDateString()}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Module Content Tabs */}
              <Tabs value={currentView} onValueChange={(value) => setCurrentView(value as WorkspaceViewType)}>
                <TabsList>
                  <TabsTrigger value="checklist">
                    <TableIcon className="h-4 w-4 mr-1" />
                    Checklist
                  </TabsTrigger>
                  <TabsTrigger value="board">
                    <Kanban className="h-4 w-4 mr-1" />
                    Board
                  </TabsTrigger>
                  <TabsTrigger value="timeline">
                    <CalendarIcon className="h-4 w-4 mr-1" />
                    Timeline
                  </TabsTrigger>
                  <TabsTrigger value="files">
                    <Files className="h-4 w-4 mr-1" />
                    Files
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="checklist" className="space-y-4">
                  {renderChecklistView()}
                </TabsContent>

                <TabsContent value="board">
                  {renderBoardView()}
                </TabsContent>

                <TabsContent value="timeline">
                  {renderTimelineView()}
                </TabsContent>

                <TabsContent value="files">
                  {renderFilesView()}
                </TabsContent>
              </Tabs>
            </>
          )}
        </div>
      </div>
    </div>
  );
}