import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  Search,
  Filter,
  Star,
  StarOff,
  Eye,
  Copy,
  Download,
  Share,
  MoreHorizontal,
  Plus,
  Plane,
  FileText,
  Calendar,
  User,
  Tag,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "../ui/breadcrumb";

// Mock data for saved answers
const savedAnswers = [
  {
    id: 1,
    title: "PC-12 Gear Door RII Inspection Procedure",
    tags: ["PC-12", "RII", "Landing Gear", "ATA-32"],
    owner: "Alex Rodriguez",
    lastUsed: "2 hours ago",
    created: "Sep 15, 2024",
    pinned: true,
    aircraft: "PC-12",
    ataChapter: "32",
    confidence: "high",
    citations: 3,
    content: {
      quick: "RII inspection requires two qualified personnel, proper documentation, and specific inspection criteria per GMM 32-11-01.",
      procedure: [
        {
          step: 1,
          title: "Pre-inspection Requirements",
          content: "Ensure aircraft is properly secured and gear is in down and locked position",
          requirements: ["Safety stands", "Work cards", "RII inspector present"]
        }
      ]
    }
  },
  {
    id: 2,
    title: "Daily Tug Inspection Checklist",
    tags: ["GSE", "Daily", "Inspection", "Safety"],
    owner: "Sarah Johnson",
    lastUsed: "1 day ago",
    created: "Sep 12, 2024",
    pinned: false,
    aircraft: "All",
    ataChapter: "N/A",
    confidence: "high",
    citations: 2,
    content: {
      checklist: {
        title: "Daily Tug Inspection",
        frequency: "Daily",
        items: [
          { task: "Check hydraulic fluid levels", critical: true, evidence: "photo" },
          { task: "Inspect tires for wear/damage", critical: true, evidence: "note" },
          { task: "Test steering operation", critical: false, evidence: "none" }
        ]
      }
    }
  },
  {
    id: 3,
    title: "CJ2+ Engine Oil Service Procedure",
    tags: ["CJ2+", "Engine", "Oil", "ATA-71"],
    owner: "Mike Thompson",
    lastUsed: "3 days ago",
    created: "Sep 8, 2024",
    pinned: false,
    aircraft: "CJ2+",
    ataChapter: "71",
    confidence: "medium",
    citations: 4,
    content: {
      procedure: [
        {
          step: 1,
          title: "Engine Shutdown and Cool Down",
          content: "Allow engine to cool for minimum 30 minutes after shutdown",
          requirements: ["Temperature verification", "Safety barriers"]
        }
      ]
    }
  },
  {
    id: 4,
    title: "MEL Item Deferral Process",
    tags: ["MEL", "Deferral", "Dispatch", "Operations"],
    owner: "Lisa Chen",
    lastUsed: "1 week ago",
    created: "Aug 28, 2024",
    pinned: true,
    aircraft: "All",
    ataChapter: "All",
    confidence: "high",
    citations: 5,
    content: {
      procedure: [
        {
          step: 1,
          title: "Identify MEL Item",
          content: "Locate the specific MEL item number and verify applicability",
          requirements: ["Current MEL revision", "Aircraft configuration check"]
        }
      ]
    }
  },
  {
    id: 5,
    title: "King Air Propeller Inspection",
    tags: ["King Air", "Propeller", "Inspection", "ATA-61"],
    owner: "John Davis",
    lastUsed: "2 weeks ago",
    created: "Aug 20, 2024",
    pinned: false,
    aircraft: "King Air",
    ataChapter: "61",
    confidence: "high",
    citations: 3,
    content: {
      procedure: [
        {
          step: 1,
          title: "Visual Inspection",
          content: "Inspect propeller blades for nicks, cracks, and corrosion",
          requirements: ["Borescope", "10x magnification", "Adequate lighting"]
        }
      ]
    }
  }
];

interface AnswerDetailModalProps {
  answer: any;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function AnswerDetailModal({ answer, open, onOpenChange }: AnswerDetailModalProps) {
  if (!answer) return null;

  const handleInsertAction = (destination: string) => {
    // Handle insert actions
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            {answer.title}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Answer Metadata */}
          <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
            <div>
              <span className="text-sm text-muted-foreground">Owner:</span>
              <div className="font-medium">{answer.owner}</div>
            </div>
            <div>
              <span className="text-sm text-muted-foreground">Created:</span>
              <div className="font-medium">{answer.created}</div>
            </div>
            <div>
              <span className="text-sm text-muted-foreground">Aircraft:</span>
              <div className="font-medium">{answer.aircraft}</div>
            </div>
            <div>
              <span className="text-sm text-muted-foreground">ATA Chapter:</span>
              <div className="font-medium">{answer.ataChapter}</div>
            </div>
          </div>

          {/* Tags */}
          <div>
            <span className="text-sm text-muted-foreground mb-2 block">Tags:</span>
            <div className="flex gap-2">
              {answer.tags.map((tag: string, index: number) => (
                <Badge key={index} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Answer Content */}
          <div className="space-y-4">
            {answer.content.quick && (
              <div>
                <h3 className="font-medium mb-2">Quick Answer</h3>
                <p className="text-sm bg-muted p-3 rounded">{answer.content.quick}</p>
              </div>
            )}

            {answer.content.procedure && (
              <div>
                <h3 className="font-medium mb-2">Procedure Steps</h3>
                <div className="space-y-3">
                  {answer.content.procedure.map((step: any, index: number) => (
                    <div key={index} className="border rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 bg-skyshare-blue text-white rounded-full flex items-center justify-center text-xs font-medium">
                          {step.step}
                        </div>
                        <h4 className="font-medium text-sm">{step.title}</h4>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{step.content}</p>
                      {step.requirements && (
                        <div>
                          <span className="text-xs font-medium">Requirements:</span>
                          <ul className="text-xs text-muted-foreground mt-1">
                            {step.requirements.map((req: string, i: number) => (
                              <li key={i}>• {req}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {answer.content.checklist && (
              <div>
                <h3 className="font-medium mb-2">Checklist Items</h3>
                <div className="space-y-2">
                  {answer.content.checklist.items.map((item: any, index: number) => (
                    <div key={index} className="flex items-center gap-3 p-2 border rounded">
                      <div className="w-4 h-4 border rounded"></div>
                      <div className="flex-1">
                        <span className="text-sm">{item.task}</span>
                        {item.critical && (
                          <Badge variant="destructive" className="text-xs ml-2">Critical</Badge>
                        )}
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {item.evidence}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t">
            <Button className="flex-1" onClick={() => handleInsertAction("tasks")}>
              <Plus className="h-4 w-4 mr-2" />
              Insert to Tasks
            </Button>
            <Button variant="outline" onClick={() => handleInsertAction("checklist")}>
              Insert to Checklist
            </Button>
            <Button variant="outline">
              <Copy className="h-4 w-4 mr-2" />
              Copy
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function AISavedAnswers() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterOwner, setFilterOwner] = useState("all");
  const [filterAircraft, setFilterAircraft] = useState("all");
  const [filterTags, setFilterTags] = useState("all");
  const [selectedAnswer, setSelectedAnswer] = useState<any>(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);

  const handleAnswerClick = (answer: any) => {
    setSelectedAnswer(answer);
    setDetailModalOpen(true);
  };

  const handleTogglePin = (answerId: number) => {
    // Handle pin/unpin logic
  };

  const getConfidenceColor = (confidence: string) => {
    switch (confidence) {
      case "high": return "text-green-600";
      case "medium": return "text-yellow-600";
      case "low": return "text-red-600";
      default: return "text-gray-600";
    }
  };

  const getConfidenceBg = (confidence: string) => {
    switch (confidence) {
      case "high": return "bg-green-100 dark:bg-green-900";
      case "medium": return "bg-yellow-100 dark:bg-yellow-900";
      case "low": return "bg-red-100 dark:bg-red-900";
      default: return "bg-gray-100 dark:bg-gray-900";
    }
  };

  const filteredAnswers = savedAnswers.filter(answer => {
    if (searchQuery && !answer.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    if (filterOwner !== "all" && answer.owner !== filterOwner) return false;
    if (filterAircraft !== "all" && answer.aircraft !== filterAircraft) return false;
    if (filterTags !== "all" && !answer.tags.some(tag => tag.toLowerCase().includes(filterTags.toLowerCase()))) return false;
    return true;
  });

  const owners = ["all", ...Array.from(new Set(savedAnswers.map(a => a.owner)))];
  const aircraft = ["all", ...Array.from(new Set(savedAnswers.map(a => a.aircraft)))];

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="flex flex-col gap-4 p-6 border-b border-border">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink onClick={() => navigate("/ai-assistant")}>AI Assistant</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Saved Answers</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/ai-assistant")}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Assistant
            </Button>
            <div className="flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-skyshare-blue" />
              <div>
                <h1 className="text-2xl font-semibold text-foreground">Saved Answers</h1>
                <p className="text-sm text-muted-foreground">Previously generated answers and procedures</p>
              </div>
            </div>
          </div>
          <Button onClick={() => navigate("/ai-assistant")}>
            <Plus className="h-4 w-4 mr-2" />
            New Question
          </Button>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search saved answers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={filterOwner} onValueChange={setFilterOwner}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Owner" />
            </SelectTrigger>
            <SelectContent>
              {owners.map(owner => (
                <SelectItem key={owner} value={owner}>
                  {owner === "all" ? "All Owners" : owner}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={filterAircraft} onValueChange={setFilterAircraft}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Aircraft" />
            </SelectTrigger>
            <SelectContent>
              {aircraft.map(ac => (
                <SelectItem key={ac} value={ac}>
                  {ac === "all" ? "All Aircraft" : ac}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input
            placeholder="Filter by tags..."
            value={filterTags === "all" ? "" : filterTags}
            onChange={(e) => setFilterTags(e.target.value || "all")}
            className="w-[150px]"
          />
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            More Filters
          </Button>
        </div>
      </div>

      {/* Answers Table */}
      <div className="flex-1 p-6 overflow-auto">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">All Saved Answers</CardTitle>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{filteredAnswers.length} answers</Badge>
                <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                  {filteredAnswers.filter(a => a.pinned).length} pinned
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50px]"></TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Tags</TableHead>
                  <TableHead>Aircraft</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Confidence</TableHead>
                  <TableHead>Last Used</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAnswers.map((answer) => (
                  <TableRow key={answer.id} className="cursor-pointer hover:bg-muted/50">
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleTogglePin(answer.id)}
                      >
                        {answer.pinned ? (
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        ) : (
                          <StarOff className="h-4 w-4 text-muted-foreground" />
                        )}
                      </Button>
                    </TableCell>
                    <TableCell onClick={() => handleAnswerClick(answer)}>
                      <div>
                        <div className="font-medium">{answer.title}</div>
                        <div className="text-sm text-muted-foreground flex items-center gap-2">
                          <span>{answer.citations} citations</span>
                          <span>•</span>
                          <span>Created {answer.created}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell onClick={() => handleAnswerClick(answer)}>
                      <div className="flex flex-wrap gap-1">
                        {answer.tags.slice(0, 3).map((tag: string, index: number) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                        {answer.tags.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{answer.tags.length - 3}
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell onClick={() => handleAnswerClick(answer)}>
                      <div className="flex items-center gap-2">
                        <Plane className="h-3 w-3 text-muted-foreground" />
                        <span className="text-sm">{answer.aircraft}</span>
                      </div>
                    </TableCell>
                    <TableCell onClick={() => handleAnswerClick(answer)}>
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-skyshare-blue text-white rounded-full flex items-center justify-center text-xs font-medium">
                          {answer.owner.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </div>
                        <span className="text-sm">{answer.owner}</span>
                      </div>
                    </TableCell>
                    <TableCell onClick={() => handleAnswerClick(answer)}>
                      <Badge className={`text-xs ${getConfidenceBg(answer.confidence)} ${getConfidenceColor(answer.confidence)}`}>
                        {answer.confidence}
                      </Badge>
                    </TableCell>
                    <TableCell onClick={() => handleAnswerClick(answer)}>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3 text-muted-foreground" />
                        <span className="text-sm">{answer.lastUsed}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleAnswerClick(answer)}>
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Copy className="h-4 w-4 mr-2" />
                            Copy Answer
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Download className="h-4 w-4 mr-2" />
                            Export PDF
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Share className="h-4 w-4 mr-2" />
                            Share
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            
            {filteredAnswers.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                <BookOpen className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No saved answers found matching your criteria.</p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => navigate("/ai-assistant")}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Ask New Question
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <AnswerDetailModal
        answer={selectedAnswer}
        open={detailModalOpen}
        onOpenChange={setDetailModalOpen}
      />
    </div>
  );
}