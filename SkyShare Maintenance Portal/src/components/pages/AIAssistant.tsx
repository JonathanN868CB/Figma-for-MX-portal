import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  MessageSquare,
  Sparkles,
  Plus,
  Search,
  Filter,
  Star,
  FileText,
  BookOpen,
  ListChecks,
  Link,
  Upload,
  Send,
  Copy,
  Download,
  Save,
  Share,
  MoreHorizontal,
  Settings,
  ChevronRight,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Paperclip,
  X,
  RotateCcw,
  StopCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "../ui/sheet";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Checkbox } from "../ui/checkbox";
import { ScrollArea } from "../ui/scroll-area";
import { Progress } from "../ui/progress";
import { Separator } from "../ui/separator";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";

// Mock data for conversations
const conversations = [
  {
    id: 1,
    title: "How do I RII a gear door on PC-12?",
    lastUpdated: "2 hours ago",
    tags: ["PC-12", "RII", "GMM"],
    starred: true,
    hasDrafts: false
  },
  {
    id: 2,
    title: "Daily tug inspection checklist",
    lastUpdated: "1 day ago",
    tags: ["GSE", "Inspection", "SOPs"],
    starred: false,
    hasDrafts: true
  },
  {
    id: 3,
    title: "MEL steps for N515RP engine issue",
    lastUpdated: "3 days ago",
    tags: ["N515RP", "MEL", "Engine"],
    starred: false,
    hasDrafts: false
  }
];

// Mock data for suggested prompts
const suggestedPrompts = [
  "How do I RII a gear door on PC-12?",
  "Create a daily tug inspection checklist",
  "Summarize MEL steps for N515RP",
  "What tools are needed for tire pressure check?",
  "Show me the oil service procedure for CJ2+"
];

// Mock data for messages
const mockMessages = [
  {
    id: 1,
    type: "user",
    content: "How do I perform an RII inspection on a PC-12 gear door?",
    timestamp: "14:30"
  },
  {
    id: 2,
    type: "assistant",
    content: "I'll help you with the RII inspection procedure for a PC-12 gear door. This is a critical inspection that requires specific steps and documentation.",
    timestamp: "14:30",
    confidence: "high",
    citations: [
      { id: 1, number: 1, title: "PC-12 GMM Section 32-11-01", page: "32-45" },
      { id: 2, number: 2, title: "RII Procedures Manual", page: "15" }
    ],
    modes: {
      quick: "RII inspection requires two qualified personnel, proper documentation, and specific inspection criteria per GMM 32-11-01.",
      procedure: [
        {
          step: 1,
          title: "Pre-inspection Requirements",
          content: "Ensure aircraft is properly secured and gear is in down and locked position",
          requirements: ["Safety stands", "Work cards", "RII inspector present"],
          references: ["GMM 32-11-01", "RII-001"]
        },
        {
          step: 2,
          title: "Visual Inspection",
          content: "Inspect gear door for cracks, damage, and proper alignment",
          requirements: ["10x magnifying glass", "Adequate lighting"],
          references: ["GMM 32-11-02"]
        },
        {
          step: 3,
          title: "Documentation",
          content: "Complete RII inspection forms with both inspector signatures",
          requirements: ["Work card completion", "RII inspector sign-off"],
          references: ["Form RII-32", "GMM 32-11-01"]
        }
      ],
      checklist: {
        title: "PC-12 Gear Door RII Inspection",
        frequency: "Per maintenance schedule",
        items: [
          { task: "Verify aircraft secured with gear down", critical: true, evidence: "photo" },
          { task: "Inspect door hinges for wear/damage", critical: true, evidence: "note" },
          { task: "Check door alignment and operation", critical: true, evidence: "photo" },
          { task: "Document findings on RII form", critical: true, evidence: "note" },
          { task: "Obtain RII inspector signature", critical: true, evidence: "none" }
        ]
      }
    },
    isStreaming: false
  }
];

interface ConversationListProps {
  conversations: any[];
  selectedId: number | null;
  onSelect: (id: number) => void;
  onNewChat: () => void;
}

function ConversationList({ conversations, selectedId, onSelect, onNewChat }: ConversationListProps) {
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredConversations = conversations.filter(conv => {
    if (filter === "starred" && !conv.starred) return false;
    if (filter === "drafts" && !conv.hasDrafts) return false;
    if (searchQuery && !conv.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="w-80 border-r border-border flex flex-col">
      <div className="p-4 border-b border-border">
        <Button onClick={onNewChat} className="w-full mb-4">
          <Plus className="h-4 w-4 mr-2" />
          New Chat
        </Button>
        
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex gap-2">
            <Button
              variant={filter === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("all")}
            >
              All
            </Button>
            <Button
              variant={filter === "starred" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("starred")}
            >
              <Star className="h-3 w-3 mr-1" />
              Starred
            </Button>
            <Button
              variant={filter === "drafts" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("drafts")}
            >
              Drafts
            </Button>
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-2">
          {filteredConversations.map((conversation) => (
            <div
              key={conversation.id}
              className={`p-3 rounded-lg cursor-pointer hover:bg-muted transition-colors mb-2 ${
                selectedId === conversation.id ? 'bg-muted border border-border' : ''
              }`}
              onClick={() => onSelect(conversation.id)}
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="text-sm font-medium line-clamp-2 flex-1">{conversation.title}</h4>
                <div className="flex items-center gap-1 ml-2">
                  {conversation.starred && <Star className="h-3 w-3 text-yellow-500 fill-current" />}
                  {conversation.hasDrafts && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
                </div>
              </div>
              
              <div className="flex flex-wrap gap-1 mb-2">
                {conversation.tags.slice(0, 3).map((tag: string, index: number) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
              
              <div className="text-xs text-muted-foreground">{conversation.lastUpdated}</div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}

interface ScopeBarProps {
  selectedSources: string[];
  onSourcesChange: (sources: string[]) => void;
  filters: any;
  onFiltersChange: (filters: any) => void;
  toggles: any;
  onTogglesChange: (toggles: any) => void;
}

function ScopeBar({ selectedSources, onSourcesChange, filters, onFiltersChange, toggles, onTogglesChange }: ScopeBarProps) {
  const sources = ["GOM", "GMM", "OEM", "IS-BAO", "SOPs", "Forms"];
  
  const handleSourceToggle = (source: string) => {
    if (selectedSources.includes(source)) {
      onSourcesChange(selectedSources.filter(s => s !== source));
    } else {
      onSourcesChange([...selectedSources, source]);
    }
  };

  return (
    <div className="p-4 border-b border-border bg-muted/30">
      <div className="space-y-3">
        <div>
          <label className="text-sm font-medium mb-2 block">Sources</label>
          <div className="flex flex-wrap gap-2">
            {sources.map((source) => (
              <Button
                key={source}
                variant={selectedSources.includes(source) ? "default" : "outline"}
                size="sm"
                onClick={() => handleSourceToggle(source)}
              >
                {source}
              </Button>
            ))}
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="text-sm font-medium mb-1 block">Aircraft</label>
            <Select value={filters.aircraft} onValueChange={(value) => onFiltersChange({...filters, aircraft: value})}>
              <SelectTrigger>
                <SelectValue placeholder="All" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Aircraft</SelectItem>
                <SelectItem value="pc-12">PC-12</SelectItem>
                <SelectItem value="cj2">CJ2+</SelectItem>
                <SelectItem value="king-air">King Air</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <label className="text-sm font-medium mb-1 block">ATA Chapter</label>
            <Select value={filters.ata} onValueChange={(value) => onFiltersChange({...filters, ata: value})}>
              <SelectTrigger>
                <SelectValue placeholder="All" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Chapters</SelectItem>
                <SelectItem value="32">32 - Landing Gear</SelectItem>
                <SelectItem value="71">71 - Power Plant</SelectItem>
                <SelectItem value="24">24 - Electrical</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <label className="text-sm font-medium mb-1 block">Date Range</label>
            <Select value={filters.dateRange} onValueChange={(value) => onFiltersChange({...filters, dateRange: value})}>
              <SelectTrigger>
                <SelectValue placeholder="All Time" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Time</SelectItem>
                <SelectItem value="week">Past Week</SelectItem>
                <SelectItem value="month">Past Month</SelectItem>
                <SelectItem value="year">Past Year</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex items-center space-x-2">
            <Checkbox 
              id="step-by-step" 
              checked={toggles.stepByStep}
              onCheckedChange={(checked) => onTogglesChange({...toggles, stepByStep: checked})}
            />
            <label htmlFor="step-by-step" className="text-sm">Step-by-Step</label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox 
              id="show-citations" 
              checked={toggles.showCitations}
              onCheckedChange={(checked) => onTogglesChange({...toggles, showCitations: checked})}
            />
            <label htmlFor="show-citations" className="text-sm">Show Citations</label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox 
              id="use-images" 
              checked={toggles.useImages}
              onCheckedChange={(checked) => onTogglesChange({...toggles, useImages: checked})}
            />
            <label htmlFor="use-images" className="text-sm">Use Images</label>
          </div>
        </div>
      </div>
    </div>
  );
}

interface MessageBubbleProps {
  message: any;
  onCitationClick: (citation: any) => void;
  onActionClick: (action: string, message: any) => void;
}

function MessageBubble({ message, onCitationClick, onActionClick }: MessageBubbleProps) {
  const [activeMode, setActiveMode] = useState("quick");

  if (message.type === "user") {
    return (
      <div className="flex justify-end mb-4">
        <div className="bg-primary text-primary-foreground rounded-lg p-3 max-w-[70%]">
          <p className="text-sm">{message.content}</p>
          <div className="text-xs opacity-70 mt-1">{message.timestamp}</div>
        </div>
      </div>
    );
  }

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

  return (
    <div className="flex justify-start mb-6">
      <div className="bg-muted rounded-lg p-4 max-w-[85%]">
        {/* Message Header */}
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 bg-skyshare-blue text-white rounded-full flex items-center justify-center">
            <Sparkles className="h-3 w-3" />
          </div>
          <span className="text-sm font-medium">AI Assistant</span>
          {message.confidence && (
            <Badge className={`text-xs ${getConfidenceBg(message.confidence)} ${getConfidenceColor(message.confidence)}`}>
              {message.confidence} confidence
            </Badge>
          )}
          <div className="text-xs text-muted-foreground ml-auto">{message.timestamp}</div>
        </div>

        {/* Compliance Banner */}
        <div className="mb-3 p-2 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded text-xs text-blue-800 dark:text-blue-200">
          <AlertTriangle className="h-3 w-3 inline mr-1" />
          Operational answers must include citations.
        </div>

        {/* Answer Modes */}
        {message.modes && (
          <Tabs value={activeMode} onValueChange={setActiveMode} className="mb-4">
            <TabsList className="grid grid-cols-4 w-fit">
              <TabsTrigger value="quick" className="text-xs">Quick</TabsTrigger>
              <TabsTrigger value="procedure" className="text-xs">Procedure</TabsTrigger>
              <TabsTrigger value="checklist" className="text-xs">Checklist</TabsTrigger>
              <TabsTrigger value="citations" className="text-xs">Citations</TabsTrigger>
            </TabsList>

            <TabsContent value="quick" className="mt-3">
              <p className="text-sm leading-relaxed">{message.modes.quick}</p>
            </TabsContent>

            <TabsContent value="procedure" className="mt-3">
              <div className="space-y-4">
                {message.modes.procedure?.map((step: any, index: number) => (
                  <div key={index} className="border rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 bg-skyshare-blue text-white rounded-full flex items-center justify-center text-xs font-medium">
                        {step.step}
                      </div>
                      <h4 className="font-medium text-sm">{step.title}</h4>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{step.content}</p>
                    
                    {step.requirements?.length > 0 && (
                      <div className="mb-2">
                        <span className="text-xs font-medium">Requirements:</span>
                        <ul className="text-xs text-muted-foreground mt-1">
                          {step.requirements.map((req: string, i: number) => (
                            <li key={i}>• {req}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    
                    {step.references?.length > 0 && (
                      <div className="flex gap-1">
                        {step.references.map((ref: string, i: number) => (
                          <Badge key={i} variant="outline" className="text-xs">
                            {ref}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="checklist" className="mt-3">
              {message.modes.checklist && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">{message.modes.checklist.title}</h4>
                    <Button size="sm" variant="outline" onClick={() => onActionClick("convert-checklist", message)}>
                      Convert to Checklist
                    </Button>
                  </div>
                  <div className="text-xs text-muted-foreground mb-3">
                    Frequency: {message.modes.checklist.frequency}
                  </div>
                  <div className="space-y-2">
                    {message.modes.checklist.items.map((item: any, index: number) => (
                      <div key={index} className="flex items-center gap-3 p-2 border rounded">
                        <Checkbox />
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
            </TabsContent>

            <TabsContent value="citations" className="mt-3">
              <div className="space-y-2">
                {message.citations?.map((citation: any) => (
                  <div
                    key={citation.id}
                    className="flex items-center gap-2 p-2 border rounded hover:bg-muted/50 cursor-pointer"
                    onClick={() => onCitationClick(citation)}
                  >
                    <div className="w-5 h-5 bg-skyshare-blue text-white rounded-full flex items-center justify-center text-xs font-medium">
                      {citation.number}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium">{citation.title}</div>
                      <div className="text-xs text-muted-foreground">Page {citation.page}</div>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        )}

        {/* Regular content for simple messages */}
        {!message.modes && (
          <p className="text-sm leading-relaxed mb-3">{message.content}</p>
        )}

        {/* Citations inline */}
        {message.citations && message.citations.length > 0 && (
          <div className="flex gap-1 mb-3">
            {message.citations.map((citation: any) => (
              <button
                key={citation.id}
                className="inline-flex items-center gap-1 px-2 py-1 bg-skyshare-blue text-white rounded text-xs hover:bg-skyshare-blue-light"
                onClick={() => onCitationClick(citation)}
              >
                <span>{citation.number}</span>
              </button>
            ))}
          </div>
        )}

        {/* Confidence and verification */}
        {message.confidence === "low" && (
          <div className="mb-3 p-2 bg-yellow-50 dark:bg-yellow-950 border border-yellow-200 dark:border-yellow-800 rounded text-xs text-yellow-800 dark:text-yellow-200">
            Low confidence—consider verifying in referenced sources.
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="outline" onClick={() => onActionClick("copy", message)}>
            <Copy className="h-3 w-3 mr-1" />
            Copy
          </Button>
          <Button size="sm" variant="outline" onClick={() => onActionClick("insert-task", message)}>
            <Plus className="h-3 w-3 mr-1" />
            Insert to Tasks
          </Button>
          <Button size="sm" variant="outline" onClick={() => onActionClick("export-pdf", message)}>
            <Download className="h-3 w-3 mr-1" />
            Export PDF
          </Button>
          <Button size="sm" variant="outline" onClick={() => onActionClick("save-sop", message)}>
            <Save className="h-3 w-3 mr-1" />
            Save as SOP
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="sm" variant="outline">
                <MoreHorizontal className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => onActionClick("send-checklist", message)}>
                Send to Terminal-OGD
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onActionClick("share", message)}>
                <Share className="h-4 w-4 mr-2" />
                Share
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Streaming indicator */}
        {message.isStreaming && (
          <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
            <div className="flex space-x-1">
              <div className="w-1 h-1 bg-current rounded-full animate-bounce"></div>
              <div className="w-1 h-1 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-1 h-1 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
            <span>AI is typing...</span>
            <Button size="sm" variant="ghost" className="ml-auto h-6 px-2">
              <StopCircle className="h-3 w-3" />
              Stop
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export function AIAssistant() {
  const navigate = useNavigate();
  const [selectedConversation, setSelectedConversation] = useState<number | null>(1);
  const [selectedSources, setSelectedSources] = useState(["GOM", "GMM", "OEM"]);
  const [filters, setFilters] = useState({ aircraft: "all", ata: "all", dateRange: "all" });
  const [toggles, setToggles] = useState({ stepByStep: true, showCitations: true, useImages: false });
  const [citationsDrawerOpen, setCitationsDrawerOpen] = useState(false);
  const [selectedCitation, setSelectedCitation] = useState<any>(null);
  const [prompt, setPrompt] = useState("");
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const [messages, setMessages] = useState(mockMessages);
  const [isStreaming, setIsStreaming] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleNewChat = () => {
    setSelectedConversation(null);
    setMessages([]);
    setPrompt("");
    setAttachedFile(null);
  };

  const handleConversationSelect = (id: number) => {
    setSelectedConversation(id);
    // Load conversation messages
    setMessages(mockMessages);
  };

  const handleCitationClick = (citation: any) => {
    setSelectedCitation(citation);
    setCitationsDrawerOpen(true);
  };

  const handleActionClick = (action: string, message: any) => {
    switch (action) {
      case "copy":
        navigator.clipboard.writeText(message.content);
        break;
      case "insert-task":
        navigate("/terminal-ogd/requests");
        break;
      case "convert-checklist":
        navigate("/terminal-ogd/checklists");
        break;
      case "export-pdf":
        // Handle PDF export
        break;
      case "save-sop":
        navigate("/terminal-ogd/sops");
        break;
      case "send-checklist":
        navigate("/terminal-ogd/checklists");
        break;
      default:
        break;
    }
  };

  const handleSendMessage = () => {
    if (!prompt.trim()) return;

    const newUserMessage = {
      id: Date.now(),
      type: "user",
      content: prompt,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newUserMessage]);
    setPrompt("");
    setIsStreaming(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        id: Date.now() + 1,
        type: "assistant",
        content: "I'm processing your request and searching through the relevant manuals...",
        timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        confidence: "medium",
        citations: [],
        isStreaming: false
      };
      
      setMessages(prev => [...prev, aiResponse]);
      setIsStreaming(false);
    }, 2000);
  };

  const handleFileAttach = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setAttachedFile(file);
    }
  };

  const handleSuggestedPrompt = (promptText: string) => {
    setPrompt(promptText);
  };

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-border">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-6 w-6 text-skyshare-blue" />
          <div>
            <h1 className="text-2xl font-semibold text-foreground">AI Assistant</h1>
            <p className="text-sm text-muted-foreground">Get instant answers from SkyShare manuals and procedures</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={() => navigate("/ai-assistant/saved")}>
            <BookOpen className="h-4 w-4 mr-2" />
            Saved Answers
          </Button>
          <Button variant="outline" size="sm" onClick={() => navigate("/ai-assistant/admin")}>
            <Settings className="h-4 w-4 mr-2" />
            Admin
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar - Conversations */}
        <ConversationList
          conversations={conversations}
          selectedId={selectedConversation}
          onSelect={handleConversationSelect}
          onNewChat={handleNewChat}
        />

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Scope Bar */}
          <ScopeBar
            selectedSources={selectedSources}
            onSourcesChange={setSelectedSources}
            filters={filters}
            onFiltersChange={setFilters}
            toggles={toggles}
            onTogglesChange={setToggles}
          />

          {/* Chat Messages */}
          <div className="flex-1 overflow-auto">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full p-8">
                <div className="w-16 h-16 bg-skyshare-blue text-white rounded-full flex items-center justify-center mb-4">
                  <Sparkles className="h-8 w-8" />
                </div>
                <h2 className="text-xl font-semibold mb-2">How can I help you today?</h2>
                <p className="text-muted-foreground text-center mb-6 max-w-md">
                  Ask me anything about aircraft maintenance, procedures, or operational guidance. 
                  I'll search through SkyShare manuals and provide step-by-step instructions.
                </p>
                
                <div className="w-full max-w-2xl">
                  <div className="mb-4">
                    <p className="text-sm text-muted-foreground mb-2">Try asking:</p>
                    <div className="flex flex-wrap gap-2">
                      {suggestedPrompts.map((suggestion, index) => (
                        <Button
                          key={index}
                          variant="outline"
                          size="sm"
                          onClick={() => handleSuggestedPrompt(suggestion)}
                          className="text-left"
                        >
                          "{suggestion}"
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-6">
                {messages.map((message) => (
                  <MessageBubble
                    key={message.id}
                    message={message}
                    onCitationClick={handleCitationClick}
                    onActionClick={handleActionClick}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="border-t border-border p-4">
            {attachedFile && (
              <div className="mb-3 flex items-center gap-2 p-2 bg-muted rounded">
                <FileText className="h-4 w-4" />
                <span className="text-sm flex-1">{attachedFile.name}</span>
                <Button size="sm" variant="ghost" onClick={() => setAttachedFile(null)}>
                  <X className="h-3 w-3" />
                </Button>
              </div>
            )}
            
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <Textarea
                  placeholder="Ask anything: 'How do we sign a maintenance release on CJ2?'"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-[44px] pr-20 resize-none"
                  rows={1}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                />
                <div className="absolute right-2 bottom-2 flex gap-1">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Paperclip className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    onClick={handleSendMessage}
                    disabled={!prompt.trim() || isStreaming}
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
            
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.png,.jpg,.jpeg"
              onChange={handleFileAttach}
              className="hidden"
            />
          </div>
        </div>
      </div>

      {/* Citations Drawer */}
      <Sheet open={citationsDrawerOpen} onOpenChange={setCitationsDrawerOpen}>
        <SheetContent className="w-96">
          <SheetHeader>
            <SheetTitle>Citations & Sources</SheetTitle>
          </SheetHeader>
          {selectedCitation && (
            <div className="mt-6 space-y-4">
              <div className="p-4 border rounded-lg">
                <h3 className="font-medium mb-2">{selectedCitation.title}</h3>
                <div className="text-sm text-muted-foreground space-y-1">
                  <div>Page: {selectedCitation.page}</div>
                  <div>Section: 32-11-01</div>
                  <div>Revision: R2024-03</div>
                  <div>Effective: Sep 1, 2024</div>
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-medium">Highlighted Text</h4>
                <div className="p-3 bg-yellow-50 dark:bg-yellow-950 border border-yellow-200 dark:border-yellow-800 rounded text-sm">
                  "Required Inspection Items (RII) must be performed by appropriately rated personnel with current authorization. Two signatures are required: the individual performing the inspection and an RII inspector."
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-medium">Page Preview</h4>
                <div className="border rounded bg-muted aspect-[8.5/11] flex items-center justify-center text-muted-foreground">
                  Document page preview would appear here
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1">
                  <Download className="h-4 w-4 mr-2" />
                  Open PDF
                </Button>
                <Button variant="outline" className="flex-1">
                  <Copy className="h-4 w-4 mr-2" />
                  Copy Excerpt
                </Button>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}