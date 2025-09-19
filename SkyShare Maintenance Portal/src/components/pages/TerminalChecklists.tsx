import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Camera,
  MessageSquare,
  Clock,
  AlertTriangle,
  FileText,
  Download,
  Filter,
  Search,
  Calendar,
  Users,
  CheckSquare,
  XCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "../ui/sheet";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Progress } from "../ui/progress";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "../ui/breadcrumb";

// Mock data for checklist items
const dailyChecklist = {
  date: "Thu, Sep 18, 2025",
  progress: { completed: 8, total: 12 },
  categories: [
    {
      id: 1,
      name: "Hangar",
      items: [
        {
          id: 1,
          title: "Sweep & mop hangar floor (Bay A/B)",
          critical: true,
          evidence: "photo",
          estimatedTime: "15 min",
          completed: true,
          completedBy: "MT",
          completedAt: "08:30",
          note: "Floor cleaned thoroughly, no debris found"
        },
        {
          id: 2,
          title: "Check tug charge status",
          critical: false,
          evidence: "photo",
          estimatedTime: "5 min",
          completed: true,
          completedBy: "AR",
          completedAt: "09:15"
        },
        {
          id: 3,
          title: "Inspect hangar doors operation",
          critical: true,
          evidence: "note",
          estimatedTime: "10 min",
          completed: false
        }
      ]
    },
    {
      id: 2,
      name: "Lobby",
      items: [
        {
          id: 4,
          title: "Vacuum lobby carpets",
          critical: false,
          evidence: "note",
          estimatedTime: "10 min",
          completed: true,
          completedBy: "SJ",
          completedAt: "07:45"
        },
        {
          id: 5,
          title: "Check reception area supplies",
          critical: false,
          evidence: "none",
          estimatedTime: "5 min",
          completed: false
        }
      ]
    },
    {
      id: 3,
      name: "Safety/Equipment",
      items: [
        {
          id: 6,
          title: "Test emergency lighting",
          critical: true,
          evidence: "photo",
          estimatedTime: "15 min",
          completed: false
        },
        {
          id: 7,
          title: "Check GPU status indicators",
          critical: false,
          evidence: "photo",
          estimatedTime: "5 min",
          completed: true,
          completedBy: "LC",
          completedAt: "10:30"
        }
      ]
    },
    {
      id: 4,
      name: "Restrooms",
      items: [
        {
          id: 8,
          title: "Restock restroom supplies",
          critical: false,
          evidence: "none",
          estimatedTime: "10 min",
          completed: true,
          completedBy: "JD",
          completedAt: "11:00"
        },
        {
          id: 9,
          title: "Clean and sanitize facilities",
          critical: true,
          evidence: "note",
          estimatedTime: "20 min",
          completed: false
        }
      ]
    },
    {
      id: 5,
      name: "Exterior",
      items: [
        {
          id: 10,
          title: "Check perimeter lighting",
          critical: true,
          evidence: "photo",
          estimatedTime: "10 min",
          completed: true,
          completedBy: "MT",
          completedAt: "06:15"
        },
        {
          id: 11,
          title: "Inspect ramp area for FOD",
          critical: true,
          evidence: "note",
          estimatedTime: "15 min",
          completed: false
        },
        {
          id: 12,
          title: "Check weather station operation",
          critical: false,
          evidence: "none",
          estimatedTime: "5 min",
          completed: true,
          completedBy: "AR",
          completedAt: "12:30"
        }
      ]
    }
  ]
};

const weeklyChecklist = {
  week: "Week 38 (Sep 15-21)",
  progress: { completed: 4, total: 8 },
  categories: [
    {
      id: 1,
      name: "Deep Cleaning",
      items: [
        {
          id: 1,
          title: "Deep clean lobby carpets",
          critical: false,
          evidence: "photo",
          dueDay: "Mon",
          estimatedTime: "45 min",
          completed: true,
          completedBy: "SJ",
          completedAt: "Mon 14:30"
        },
        {
          id: 2,
          title: "Pressure wash ramp areas",
          critical: false,
          evidence: "photo",
          dueDay: "Wed",
          estimatedTime: "2 hours",
          completed: false
        }
      ]
    },
    {
      id: 2,
      name: "Safety Inspections",
      items: [
        {
          id: 3,
          title: "Check fire extinguisher gauges & tags",
          critical: true,
          evidence: "photo",
          dueDay: "Tue",
          estimatedTime: "30 min",
          completed: true,
          completedBy: "AR",
          completedAt: "Tue 10:15"
        },
        {
          id: 4,
          title: "Test emergency alarm systems",
          critical: true,
          evidence: "note",
          dueDay: "Fri",
          estimatedTime: "20 min",
          completed: false
        }
      ]
    }
  ]
};

interface ChecklistItemProps {
  item: any;
  onItemClick: (item: any) => void;
}

function ChecklistItem({ item, onItemClick }: ChecklistItemProps) {
  const getEvidenceIcon = (evidence: string) => {
    switch (evidence) {
      case "photo":
        return <Camera className="h-3 w-3" />;
      case "note":
        return <MessageSquare className="h-3 w-3" />;
      default:
        return null;
    }
  };

  const getEvidenceColor = (evidence: string) => {
    switch (evidence) {
      case "photo":
        return "text-blue-600 dark:text-blue-400";
      case "note":
        return "text-green-600 dark:text-green-400";
      default:
        return "text-gray-400";
    }
  };

  return (
    <div 
      className="flex items-center gap-3 p-3 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
      onClick={() => onItemClick(item)}
    >
      <div className="flex-shrink-0">
        {item.completed ? (
          <CheckCircle2 className="h-5 w-5 text-green-600" />
        ) : (
          <Circle className="h-5 w-5 text-muted-foreground" />
        )}
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className={`text-sm font-medium ${item.completed ? 'line-through text-muted-foreground' : ''}`}>
            {item.title}
          </span>
          {item.critical && (
            <Badge variant="destructive" className="text-xs px-1 py-0">
              Critical
            </Badge>
          )}
          {item.dueDay && (
            <Badge variant="outline" className="text-xs px-1 py-0">
              {item.dueDay}
            </Badge>
          )}
        </div>
        
        <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
          {item.estimatedTime && (
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>{item.estimatedTime}</span>
            </div>
          )}
          
          <div className={`flex items-center gap-1 ${getEvidenceColor(item.evidence)}`}>
            {getEvidenceIcon(item.evidence)}
            <span className="capitalize">{item.evidence === "none" ? "No evidence" : item.evidence}</span>
          </div>
          
          {item.completed && (
            <span>
              Completed by {item.completedBy} at {item.completedAt}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export function TerminalChecklists() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("daily");
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [signOffDialogOpen, setSignOffDialogOpen] = useState(false);
  const [initials, setInitials] = useState("");
  const [itemNote, setItemNote] = useState("");

  const currentData = activeTab === "daily" ? dailyChecklist : 
                     activeTab === "weekly" ? weeklyChecklist : 
                     { categories: [] };

  const handleItemClick = (item: any) => {
    setSelectedItem(item);
    setInitials("");
    setItemNote(item.note || "");
    setSheetOpen(true);
  };

  const handleMarkComplete = () => {
    if (initials.length >= 2) {
      // Handle completion logic here
      setSheetOpen(false);
      setSelectedItem(null);
    }
  };

  const getProgressPercentage = () => {
    if (!currentData.progress) return 0;
    return Math.round((currentData.progress.completed / currentData.progress.total) * 100);
  };

  const getCriticalOpenItems = () => {
    if (!currentData.categories) return [];
    return currentData.categories
      .flatMap(cat => cat.items)
      .filter(item => item.critical && !item.completed);
  };

  const canSignOff = () => {
    const criticalOpen = getCriticalOpenItems();
    return criticalOpen.length === 0;
  };

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="flex flex-col gap-4 p-6 border-b border-border">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink onClick={() => navigate("/terminal-ogd")}>Terminal-OGD</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Checklists</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/terminal-ogd")}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Terminal
            </Button>
            <div className="flex items-center gap-2">
              <CheckSquare className="h-6 w-6 text-skyshare-blue" />
              <div>
                <h1 className="text-2xl font-semibold text-foreground">Recurring Ops Checklists</h1>
                <p className="text-sm text-muted-foreground">Daily, weekly, and monthly operational tasks</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={() => navigate("/terminal-ogd/checklist-history")}>
              <FileText className="h-4 w-4 mr-2" />
              History
            </Button>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              disabled={!canSignOff()}
              onClick={() => setSignOffDialogOpen(true)}
            >
              <Users className="h-4 w-4 mr-2" />
              Supervisor Sign-off
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex-1 flex flex-col">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
          <div className="border-b border-border px-6">
            <TabsList className="grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="daily">Daily</TabsTrigger>
              <TabsTrigger value="weekly">Weekly</TabsTrigger>
              <TabsTrigger value="monthly">Monthly</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="daily" className="flex-1 p-6 mt-0">
            <div className="space-y-6">
              {/* Progress Header */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">Daily Checklists — {dailyChecklist.date}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        {dailyChecklist.progress.completed} of {dailyChecklist.progress.total} items completed
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-semibold text-skyshare-blue">
                        {getProgressPercentage()}%
                      </div>
                      <div className="text-xs text-muted-foreground">Complete</div>
                    </div>
                  </div>
                  <Progress value={getProgressPercentage()} className="mt-4" />
                </CardHeader>
              </Card>

              {/* Checklist Categories */}
              <div className="space-y-6">
                {dailyChecklist.categories.map(category => (
                  <Card key={category.id}>
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        {category.name}
                        <Badge variant="secondary" className="text-xs">
                          {category.items.filter(item => item.completed).length}/{category.items.length}
                        </Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {category.items.map(item => (
                          <ChecklistItem
                            key={item.id}
                            item={item}
                            onItemClick={handleItemClick}
                          />
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="weekly" className="flex-1 p-6 mt-0">
            <div className="space-y-6">
              {/* Progress Header */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">Weekly Checklists — {weeklyChecklist.week}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        {weeklyChecklist.progress.completed} of {weeklyChecklist.progress.total} items completed
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-semibold text-skyshare-blue">
                        {Math.round((weeklyChecklist.progress.completed / weeklyChecklist.progress.total) * 100)}%
                      </div>
                      <div className="text-xs text-muted-foreground">Complete</div>
                    </div>
                  </div>
                  <Progress value={(weeklyChecklist.progress.completed / weeklyChecklist.progress.total) * 100} className="mt-4" />
                </CardHeader>
              </Card>

              {/* Checklist Categories */}
              <div className="space-y-6">
                {weeklyChecklist.categories.map(category => (
                  <Card key={category.id}>
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        {category.name}
                        <Badge variant="secondary" className="text-xs">
                          {category.items.filter(item => item.completed).length}/{category.items.length}
                        </Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {category.items.map(item => (
                          <ChecklistItem
                            key={item.id}
                            item={item}
                            onItemClick={handleItemClick}
                          />
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="monthly" className="flex-1 p-6 mt-0">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Monthly Checklists — September 2025</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12 text-muted-foreground">
                    <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No monthly checklists scheduled for this period.</p>
                    <Button variant="outline" className="mt-4">
                      Manage Templates
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Item Detail Sheet */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Checklist Item</SheetTitle>
          </SheetHeader>
          {selectedItem && (
            <div className="space-y-6 mt-6">
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium">{selectedItem.title}</h3>
                  <div className="flex items-center gap-2 mt-2">
                    {selectedItem.critical && (
                      <Badge variant="destructive" className="text-xs">
                        Critical
                      </Badge>
                    )}
                    {selectedItem.estimatedTime && (
                      <Badge variant="outline" className="text-xs">
                        <Clock className="h-3 w-3 mr-1" />
                        {selectedItem.estimatedTime}
                      </Badge>
                    )}
                  </div>
                </div>

                {!selectedItem.completed && (
                  <>
                    <div>
                      <label className="text-sm font-medium">Initials (2-3 characters)</label>
                      <Input
                        value={initials}
                        onChange={(e) => setInitials(e.target.value.toUpperCase())}
                        placeholder="e.g., MT"
                        maxLength={3}
                        className="mt-1"
                      />
                    </div>

                    {selectedItem.evidence === "photo" && (
                      <div>
                        <label className="text-sm font-medium">Add Photo</label>
                        <div className="mt-1 border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                          <Camera className="h-8 w-8 mx-auto text-muted-foreground/50" />
                          <p className="text-sm text-muted-foreground mt-2">
                            Tap to take photo
                          </p>
                        </div>
                      </div>
                    )}

                    {(selectedItem.evidence === "note" || selectedItem.evidence === "photo") && (
                      <div>
                        <label className="text-sm font-medium">Add Note</label>
                        <Textarea
                          value={itemNote}
                          onChange={(e) => setItemNote(e.target.value)}
                          placeholder="Add any relevant notes..."
                          rows={3}
                          className="mt-1"
                        />
                      </div>
                    )}
                  </>
                )}

                {selectedItem.completed && (
                  <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg">
                    <div className="flex items-center gap-2 text-green-800 dark:text-green-200">
                      <CheckCircle2 className="h-4 w-4" />
                      <span className="text-sm font-medium">Completed</span>
                    </div>
                    <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                      By {selectedItem.completedBy} at {selectedItem.completedAt}
                    </p>
                    {selectedItem.note && (
                      <p className="text-sm text-green-600 dark:text-green-400 mt-2">
                        "{selectedItem.note}"
                      </p>
                    )}
                  </div>
                )}
              </div>

              {!selectedItem.completed && (
                <div className="flex gap-3 pt-4">
                  <Button 
                    className="flex-1"
                    disabled={initials.length < 2}
                    onClick={handleMarkComplete}
                  >
                    Mark Complete
                  </Button>
                  <Button variant="destructive" className="flex-1">
                    <XCircle className="h-4 w-4 mr-2" />
                    Cannot Complete
                  </Button>
                </div>
              )}
            </div>
          )}
        </SheetContent>
      </Sheet>

      {/* Supervisor Sign-off Dialog */}
      <Dialog open={signOffDialogOpen} onOpenChange={setSignOffDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Supervisor Sign-off</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="p-4 bg-muted rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">Completion Status</span>
                <span className="text-lg font-semibold text-skyshare-blue">
                  {getProgressPercentage()}%
                </span>
              </div>
              <Progress value={getProgressPercentage()} />
            </div>

            {getCriticalOpenItems().length > 0 && (
              <div className="p-4 bg-red-50 dark:bg-red-950 rounded-lg">
                <div className="flex items-center gap-2 text-red-800 dark:text-red-200 mb-2">
                  <AlertTriangle className="h-4 w-4" />
                  <span className="font-medium">Critical Items Outstanding</span>
                </div>
                <ul className="text-sm text-red-700 dark:text-red-300 space-y-1">
                  {getCriticalOpenItems().map(item => (
                    <li key={item.id}>• {item.title}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium">Supervisor Name</label>
                <Input placeholder="Full name" className="mt-1" />
              </div>
              <div>
                <label className="text-sm font-medium">Initials</label>
                <Input placeholder="e.g., AR" maxLength={3} className="mt-1" />
              </div>
              {getCriticalOpenItems().length > 0 && (
                <div>
                  <label className="text-sm font-medium">Override Note (Required)</label>
                  <Textarea
                    placeholder="Explain why sign-off is being completed with critical items outstanding..."
                    rows={3}
                    className="mt-1"
                  />
                </div>
              )}
            </div>

            <div className="flex gap-3 pt-4">
              <Button 
                className="flex-1"
                disabled={getCriticalOpenItems().length > 0}
              >
                Submit Sign-off
              </Button>
              <Button variant="outline" onClick={() => setSignOffDialogOpen(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}