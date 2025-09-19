import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { RiskBadge } from '../ten-or-more/RiskBadge';
import { StatusChip } from '../ten-or-more/StatusChip';
import { StepDetailPanel } from '../ten-or-more/StepDetailPanel';
import { mockAircraft, mockSteps, modules, Step } from '../ten-or-more/mockData';
import { 
  ArrowLeft, 
  Plus, 
  FileText, 
  Calendar,
  User,
  Clock,
  ChevronRight,
  CheckCircle,
  AlertTriangle,
  Building2
} from 'lucide-react';

export function TenOrMoreAircraft() {
  const { aircraftId } = useParams<{ aircraftId: string }>();
  const navigate = useNavigate();
  const [selectedModule, setSelectedModule] = useState('RII');
  const [selectedStep, setSelectedStep] = useState<Step | null>(null);
  const [isStepDetailOpen, setIsStepDetailOpen] = useState(false);

  const aircraft = mockAircraft.find(a => a.id === aircraftId);
  const filteredSteps = mockSteps.filter(step => step.aircraftId === aircraftId);

  if (!aircraft) {
    return <div>Aircraft not found</div>;
  }

  const handleStepClick = (step: Step) => {
    setSelectedStep(step);
    setIsStepDetailOpen(true);
  };

  const getModuleProgress = (module: string) => {
    const moduleSteps = filteredSteps.filter(step => step.module === module);
    if (moduleSteps.length === 0) return 0;
    const closedSteps = moduleSteps.filter(step => step.status === 'closed').length;
    return Math.round((closedSteps / moduleSteps.length) * 100);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const isOverdue = aircraft.hoursToTarget < 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/ten-or-more')}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Hub
          </Button>
          
          <div className="border-l pl-4">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold">{aircraft.tail}</h1>
              <RiskBadge level={aircraft.riskLevel} size="md" />
            </div>
            <p className="text-muted-foreground">
              {aircraft.type} · S/N {aircraft.serialNumber}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Mini KPIs */}
          <div className="flex items-center gap-6 text-sm">
            <div className="text-center">
              <div className={`font-medium ${isOverdue ? 'text-red-600 dark:text-red-400' : ''}`}>
                {aircraft.openFindings > 0 ? aircraft.openFindings : 'None'}
              </div>
              <div className="text-muted-foreground text-xs">Overdue</div>
            </div>
            <div className="text-center">
              <div className={`font-medium ${isOverdue ? 'text-red-600 dark:text-red-400' : ''}`}>
                {isOverdue ? '-' : ''}{Math.abs(aircraft.hoursToTarget)}h
              </div>
              <div className="text-muted-foreground text-xs">Hours to Target</div>
            </div>
            <div className="text-center">
              <div className="font-medium">{aircraft.openFindings}</div>
              <div className="text-muted-foreground text-xs">Open Deferrals</div>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Step
            </Button>
            <Button size="sm">
              <Building2 className="h-4 w-4 mr-2" />
              Build FAA Package
            </Button>
          </div>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Module Index (Left Sidebar) */}
        <div className="w-64 space-y-2">
          <h3 className="font-semibold text-sm text-muted-foreground mb-3">MODULES</h3>
          {modules.map((module) => {
            const progress = getModuleProgress(module);
            const isSelected = selectedModule === module;
            
            return (
              <button
                key={module}
                onClick={() => setSelectedModule(module)}
                className={`w-full text-left p-3 rounded-lg border transition-colors ${
                  isSelected 
                    ? 'bg-primary text-primary-foreground border-primary' 
                    : 'bg-card hover:bg-muted/50 border-border'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-sm">{module}</span>
                  <ChevronRight className={`h-4 w-4 transition-transform ${isSelected ? 'rotate-90' : ''}`} />
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-muted rounded-full h-1.5">
                    <div 
                      className="bg-primary h-1.5 rounded-full transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <span className="text-xs opacity-70">{progress}%</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Module View (Right Content) */}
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
                <h3 className="font-semibold">{selectedModule} Module</h3>
                <Badge variant="outline">
                  {filteredSteps.filter(s => s.module === selectedModule).length} steps
                </Badge>
              </div>

              <Card>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Step</TableHead>
                      <TableHead>GMM Ref</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Owner</TableHead>
                      <TableHead>Due</TableHead>
                      <TableHead>Trigger</TableHead>
                      <TableHead>Evidence</TableHead>
                      <TableHead>Sign-offs</TableHead>
                      <TableHead>Updated</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSteps
                      .filter(step => step.module === selectedModule)
                      .map((step) => (
                        <TableRow 
                          key={step.id} 
                          className="cursor-pointer hover:bg-muted/50"
                          onClick={() => handleStepClick(step)}
                        >
                          <TableCell className="font-medium">{step.title}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className="text-xs">
                              {step.gmmReference}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <StatusChip status={step.status} />
                          </TableCell>
                          <TableCell>{step.owner}</TableCell>
                          <TableCell>{formatDate(step.dueDate)}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className="text-xs">
                              {step.trigger}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <FileText className="h-3 w-3" />
                              <span className="text-xs">{step.evidenceCount}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              {step.signOffs.map((signOff, index) => (
                                <Badge 
                                  key={index}
                                  variant={signOff.user ? "default" : "outline"}
                                  className="text-xs"
                                >
                                  {signOff.role}
                                  {signOff.user && <CheckCircle className="h-2 w-2 ml-1" />}
                                </Badge>
                              ))}
                            </div>
                          </TableCell>
                          <TableCell className="text-muted-foreground text-sm">
                            {formatDate(step.updatedAt)}
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </Card>
            </TabsContent>

            <TabsContent value="board" className="space-y-4">
              <div className="text-center py-12 text-muted-foreground">
                Board view implementation coming soon
              </div>
            </TabsContent>

            <TabsContent value="timeline" className="space-y-4">
              <div className="text-center py-12 text-muted-foreground">
                Timeline view implementation coming soon
              </div>
            </TabsContent>

            <TabsContent value="files" className="space-y-4">
              <div className="text-center py-12 text-muted-foreground">
                Files view implementation coming soon
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Step Detail Panel */}
      <StepDetailPanel
        step={selectedStep}
        isOpen={isStepDetailOpen}
        onClose={() => setIsStepDetailOpen(false)}
      />
    </div>
  );
}