import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Settings,
  Database,
  Shield,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  FileText,
  Book,
  Users,
  Lock,
  Eye,
  EyeOff,
  Calendar,
  Activity,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Alert, AlertDescription } from "../ui/alert";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "../ui/breadcrumb";

// Mock data for RAG sources
const ragSources = [
  {
    id: 1,
    name: "General Operations Manual (GOM)",
    type: "GOM",
    lastIndexed: "Sep 18, 2024 14:30",
    status: "ok",
    documents: 45,
    pages: 1250,
    size: "125 MB",
    version: "Rev 2024-03",
    indexProgress: 100
  },
  {
    id: 2,
    name: "General Maintenance Manual (GMM)", 
    type: "GMM",
    lastIndexed: "Sep 18, 2024 12:15",
    status: "ok",
    documents: 78,
    pages: 2100,
    size: "210 MB", 
    version: "Rev 2024-02",
    indexProgress: 100
  },
  {
    id: 3,
    name: "PC-12 OEM Manuals",
    type: "OEM",
    lastIndexed: "Sep 17, 2024 16:45",
    status: "needs-reindex",
    documents: 32,
    pages: 850,
    size: "95 MB",
    version: "Rev 2024-01",
    indexProgress: 100
  },
  {
    id: 4,
    name: "IS-BAO Guidance Documents",
    type: "IS-BAO", 
    lastIndexed: "Sep 15, 2024 09:30",
    status: "ok",
    documents: 12,
    pages: 340,
    size: "45 MB",
    version: "Current",
    indexProgress: 100
  },
  {
    id: 5,
    name: "Internal SOPs",
    type: "SOPs",
    lastIndexed: "Sep 18, 2024 08:00",
    status: "indexing",
    documents: 25,
    pages: 180,
    size: "18 MB",
    version: "Current",
    indexProgress: 65
  },
  {
    id: 6,
    name: "Forms & Checklists",
    type: "Forms",
    lastIndexed: "Sep 16, 2024 14:20",
    status: "ok", 
    documents: 58,
    pages: 290,
    size: "28 MB",
    version: "Current",
    indexProgress: 100
  }
];

// Mock data for usage analytics
const usageStats = {
  totalQueries: 1247,
  dailyAverage: 42,
  mostActiveUsers: [
    { name: "Alex Rodriguez", queries: 89 },
    { name: "Sarah Johnson", queries: 76 },
    { name: "Mike Thompson", queries: 64 }
  ],
  popularSources: [
    { source: "GMM", queries: 345 },
    { source: "GOM", queries: 287 },
    { source: "OEM", queries: 198 }
  ],
  averageConfidence: 87
};

interface SourceStatusProps {
  status: string;
}

function SourceStatus({ status }: SourceStatusProps) {
  switch (status) {
    case "ok":
      return (
        <div className="flex items-center gap-2 text-green-600">
          <CheckCircle2 className="h-4 w-4" />
          <span className="text-sm">OK</span>
        </div>
      );
    case "needs-reindex":
      return (
        <div className="flex items-center gap-2 text-yellow-600">
          <AlertTriangle className="h-4 w-4" />
          <span className="text-sm">Needs Re-index</span>
        </div>
      );
    case "indexing":
      return (
        <div className="flex items-center gap-2 text-blue-600">
          <RefreshCw className="h-4 w-4 animate-spin" />
          <span className="text-sm">Indexing</span>
        </div>
      );
    default:
      return (
        <div className="flex items-center gap-2 text-gray-600">
          <AlertTriangle className="h-4 w-4" />
          <span className="text-sm">Unknown</span>
        </div>
      );
  }
}

export function AIAdmin() {
  const navigate = useNavigate();
  const [reindexingSource, setReindexingSource] = useState<number | null>(null);

  const handleReindex = (sourceId: number) => {
    setReindexingSource(sourceId);
    // Simulate reindexing
    setTimeout(() => {
      setReindexingSource(null);
    }, 3000);
  };

  const getSourceIcon = (type: string) => {
    switch (type) {
      case "GOM":
      case "GMM":
        return <Book className="h-4 w-4" />;
      case "OEM":
        return <Settings className="h-4 w-4" />;
      case "IS-BAO":
        return <Shield className="h-4 w-4" />;
      case "SOPs":
      case "Forms":
        return <FileText className="h-4 w-4" />;
      default:
        return <Database className="h-4 w-4" />;
    }
  };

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
              <BreadcrumbPage>Admin</BreadcrumbPage>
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
              <Settings className="h-6 w-6 text-skyshare-blue" />
              <div>
                <h1 className="text-2xl font-semibold text-foreground">AI Assistant Admin</h1>
                <p className="text-sm text-muted-foreground">Manage RAG sources, guardrails, and system settings</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <Activity className="h-4 w-4 mr-2" />
              View Logs
            </Button>
            <Button variant="outline" size="sm">
              <Database className="h-4 w-4 mr-2" />
              Backup Index
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 overflow-auto">
        <Tabs defaultValue="sources" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="sources">RAG Sources</TabsTrigger>
            <TabsTrigger value="guardrails">Guardrails</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="sources" className="space-y-6">
            {/* System Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-semibold text-skyshare-blue">{ragSources.length}</div>
                  <div className="text-sm text-muted-foreground">Total Sources</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-semibold text-green-600">
                    {ragSources.filter(s => s.status === "ok").length}
                  </div>
                  <div className="text-sm text-muted-foreground">Sources OK</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-semibold text-yellow-600">
                    {ragSources.filter(s => s.status === "needs-reindex").length}
                  </div>
                  <div className="text-sm text-muted-foreground">Need Reindex</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-semibold text-blue-600">
                    {ragSources.reduce((sum, s) => sum + s.documents, 0)}
                  </div>
                  <div className="text-sm text-muted-foreground">Total Documents</div>
                </CardContent>
              </Card>
            </div>

            {/* Sources Table */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Knowledge Sources</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Manage and monitor the indexed sources used for AI responses
                </p>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Source</TableHead>
                      <TableHead>Documents</TableHead>
                      <TableHead>Size</TableHead>
                      <TableHead>Version</TableHead>
                      <TableHead>Last Indexed</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {ragSources.map((source) => (
                      <TableRow key={source.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            {getSourceIcon(source.type)}
                            <div>
                              <div className="font-medium">{source.name}</div>
                              <div className="text-sm text-muted-foreground">
                                {source.pages.toLocaleString()} pages
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>{source.documents}</TableCell>
                        <TableCell>{source.size}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{source.version}</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">{source.lastIndexed}</div>
                        </TableCell>
                        <TableCell>
                          <SourceStatus status={source.status} />
                          {source.status === "indexing" && (
                            <Progress value={source.indexProgress} className="w-24 mt-1" />
                          )}
                        </TableCell>
                        <TableCell>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleReindex(source.id)}
                            disabled={reindexingSource === source.id || source.status === "indexing"}
                          >
                            {reindexingSource === source.id ? (
                              <RefreshCw className="h-3 w-3 mr-1 animate-spin" />
                            ) : (
                              <RefreshCw className="h-3 w-3 mr-1" />
                            )}
                            Reindex
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="guardrails" className="space-y-6">
            {/* Access Controls */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Access & Security Rules
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Configure security and access controls for AI responses
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <Alert>
                  <Shield className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Access Control:</strong> AI responses respect existing portal roles and row-level security (RLS) permissions. 
                    Users can only access information they're authorized to view.
                  </AlertDescription>
                </Alert>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2 flex items-center gap-2">
                      <Lock className="h-4 w-4" />
                      Data Protection
                    </h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• No personal data in prompts</li>
                      <li>• Access codes are automatically masked</li>
                      <li>• Sensitive information filtered</li>
                      <li>• Audit trail maintained</li>
                    </ul>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2 flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4" />
                      Operational Safety
                    </h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Citations required for operational guidance</li>
                      <li>• Low confidence warnings displayed</li>
                      <li>• Source verification encouraged</li>
                      <li>• Critical procedures flagged</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Content Policies */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Content & Response Policies</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <div className="font-medium">Citation Requirements</div>
                      <div className="text-sm text-muted-foreground">
                        Operational answers must include at least one source citation
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      Active
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <div className="font-medium">Sensitive Data Masking</div>
                      <div className="text-sm text-muted-foreground">
                        Door codes, passwords, and personal data automatically masked
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      Active
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 border rounded">
                    <div>
                      <div className="font-medium">Confidence Thresholds</div>
                      <div className="text-sm text-muted-foreground">
                        Low confidence responses include verification warnings
                      </div>
                    </div>
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      Active
                    </Badge>
                  </div>
                </div>

                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Safety Notice:</strong> These guardrails are read-only in v1. Contact system administrators 
                    for policy modifications or custom safety rules.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            {/* Usage Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-semibold text-skyshare-blue">
                    {usageStats.totalQueries.toLocaleString()}
                  </div>
                  <div className="text-sm text-muted-foreground">Total Queries</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-semibold text-green-600">{usageStats.dailyAverage}</div>
                  <div className="text-sm text-muted-foreground">Daily Average</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-semibold text-blue-600">{usageStats.averageConfidence}%</div>
                  <div className="text-sm text-muted-foreground">Avg Confidence</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-semibold text-purple-600">
                    {usageStats.mostActiveUsers.length}
                  </div>
                  <div className="text-sm text-muted-foreground">Active Users</div>
                </CardContent>
              </Card>
            </div>

            {/* Usage Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Most Active Users</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {usageStats.mostActiveUsers.map((user, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-skyshare-blue text-white rounded-full flex items-center justify-center text-sm font-medium">
                            {user.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                          </div>
                          <span className="font-medium">{user.name}</span>
                        </div>
                        <Badge variant="secondary">{user.queries} queries</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Popular Sources</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {usageStats.popularSources.map((source, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          {getSourceIcon(source.source)}
                          <span className="font-medium">{source.source}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Progress 
                            value={(source.queries / Math.max(...usageStats.popularSources.map(s => s.queries))) * 100} 
                            className="w-20" 
                          />
                          <Badge variant="secondary">{source.queries}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* System Health */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">System Health</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 border rounded-lg text-center">
                    <div className="text-lg font-semibold text-green-600">98.5%</div>
                    <div className="text-sm text-muted-foreground">Uptime</div>
                  </div>
                  <div className="p-4 border rounded-lg text-center">
                    <div className="text-lg font-semibold text-blue-600">1.2s</div>
                    <div className="text-sm text-muted-foreground">Avg Response Time</div>
                  </div>
                  <div className="p-4 border rounded-lg text-center">
                    <div className="text-lg font-semibold text-purple-600">99.1%</div>
                    <div className="text-sm text-muted-foreground">Success Rate</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}