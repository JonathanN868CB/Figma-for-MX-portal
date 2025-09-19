import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  FileText,
  Download,
  Filter,
  Search,
  Eye,
  ExternalLink,
  CheckCircle2,
  Clock,
  User,
  Calendar,
  Building,
  Users,
  AlertTriangle,
  Coffee,
  Key,
  Plane,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "../ui/breadcrumb";

// Mock data for SOPs and Job Descriptions
const documents = [
  {
    id: 1,
    title: "Ramp Safety Procedures",
    category: "Ramp",
    type: "SOP",
    version: "2.1",
    lastUpdated: "Sep 10, 2024",
    description: "Comprehensive safety procedures for all ramp operations including aircraft movements, equipment handling, and emergency protocols.",
    author: "Alex Rodriguez",
    fileSize: "2.4 MB",
    acknowledged: true,
    acknowledgedDate: "Sep 12, 2024"
  },
  {
    id: 2,
    title: "Customer Service Standards",
    category: "Customer Service",
    type: "SOP",
    version: "1.8",
    lastUpdated: "Aug 25, 2024",
    description: "Service standards and procedures for customer interactions, complaint handling, and service delivery protocols.",
    author: "Sarah Johnson",
    fileSize: "1.2 MB",
    acknowledged: false,
    acknowledgedDate: null
  },
  {
    id: 3,
    title: "Line Technician Job Description",
    category: "Ramp",
    type: "Job Description",
    version: "3.0",
    lastUpdated: "Jul 15, 2024",
    description: "Complete job description including responsibilities, qualifications, and performance expectations for line technician positions.",
    author: "HR Department",
    fileSize: "890 KB",
    acknowledged: true,
    acknowledgedDate: "Jul 20, 2024"
  },
  {
    id: 4,
    title: "Emergency Response Procedures",
    category: "Emergency",
    type: "SOP",
    version: "4.2",
    lastUpdated: "Sep 5, 2024",
    description: "Emergency response protocols for medical emergencies, aircraft incidents, severe weather, and facility emergencies.",
    author: "Alex Rodriguez",
    fileSize: "3.1 MB",
    acknowledged: true,
    acknowledgedDate: "Sep 8, 2024"
  },
  {
    id: 5,
    title: "Front Desk Operations Manual",
    category: "Front Desk",
    type: "SOP",
    version: "2.5",
    lastUpdated: "Aug 30, 2024",
    description: "Complete operational procedures for front desk operations including check-in/out, payment processing, and customer communications.",
    author: "Sarah Johnson",
    fileSize: "1.8 MB",
    acknowledged: false,
    acknowledgedDate: null
  },
  {
    id: 6,
    title: "Access Control & Security",
    category: "Keys/Badges",
    type: "SOP",
    version: "1.9",
    lastUpdated: "Sep 1, 2024",
    description: "Procedures for managing facility access codes, badge assignments, and security system operations.",
    author: "Alex Rodriguez",
    fileSize: "1.1 MB",
    acknowledged: true,
    acknowledgedDate: "Sep 3, 2024"
  },
  {
    id: 7,
    title: "Fuel-Free Operations Guide",
    category: "Fuel-free Ops",
    type: "SOP",
    version: "1.3",
    lastUpdated: "Jun 20, 2024",
    description: "Special procedures and protocols for operations at fuel-free facilities including service limitations and safety considerations.",
    author: "Mike Thompson",
    fileSize: "950 KB",
    acknowledged: false,
    acknowledgedDate: null
  },
  {
    id: 8,
    title: "Supervisor Job Description",
    category: "Front Desk",
    type: "Job Description",
    version: "2.1",
    lastUpdated: "May 15, 2024",
    description: "Supervisory role responsibilities including team management, operational oversight, and administrative duties.",
    author: "HR Department",
    fileSize: "1.3 MB",
    acknowledged: true,
    acknowledgedDate: "May 20, 2024"
  }
];

const categories = [
  "All Categories",
  "Ramp",
  "Front Desk", 
  "Emergency",
  "Customer Service",
  "Keys/Badges",
  "Fuel-free Ops"
];

const documentTypes = [
  "All Types",
  "SOP",
  "Job Description"
];

interface DocumentDetailModalProps {
  document: any;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function DocumentDetailModal({ document, open, onOpenChange }: DocumentDetailModalProps) {
  const [acknowledged, setAcknowledged] = useState(false);

  const handleAcknowledge = () => {
    setAcknowledged(true);
    // Handle acknowledgment logic here
  };

  if (!document) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            {document.title}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          {/* Document Info */}
          <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
            <div>
              <span className="text-sm text-muted-foreground">Version:</span>
              <div className="font-medium">{document.version}</div>
            </div>
            <div>
              <span className="text-sm text-muted-foreground">Last Updated:</span>
              <div className="font-medium">{document.lastUpdated}</div>
            </div>
            <div>
              <span className="text-sm text-muted-foreground">Author:</span>
              <div className="font-medium">{document.author}</div>
            </div>
            <div>
              <span className="text-sm text-muted-foreground">File Size:</span>
              <div className="font-medium">{document.fileSize}</div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="font-medium mb-2">Description</h3>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-[72ch]">
              {document.description}
            </p>
          </div>

          {/* Document Content Preview */}
          <div>
            <h3 className="font-medium mb-2">Document Content</h3>
            <div className="border rounded-lg p-4 bg-background">
              <div className="text-sm text-muted-foreground space-y-4 max-w-[72ch]">
                <p><strong>1. Purpose and Scope</strong></p>
                <p>This document outlines the procedures and requirements for {document.title.toLowerCase()} within the Terminal-OGD facility operations.</p>
                
                <p><strong>2. Responsibilities</strong></p>
                <p>All personnel are required to follow these procedures to ensure safe, efficient, and compliant operations.</p>
                
                <p><strong>3. Procedure Overview</strong></p>
                <p>Detailed step-by-step instructions for implementing {document.category.toLowerCase()} protocols...</p>
                
                <div className="bg-muted p-3 rounded">
                  <p className="text-xs text-muted-foreground italic">
                    [This is a preview. Full document content is available in the downloaded PDF.]
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Attachments */}
          <div>
            <h3 className="font-medium mb-2">Attachments</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-3 p-3 border rounded-lg">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <div className="flex-1">
                  <div className="text-sm font-medium">{document.title}.pdf</div>
                  <div className="text-xs text-muted-foreground">{document.fileSize}</div>
                </div>
                <Button size="sm" variant="outline">
                  <Download className="h-3 w-3 mr-1" />
                  Download
                </Button>
              </div>
              {document.category === "Emergency" && (
                <div className="flex items-center gap-3 p-3 border rounded-lg">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <div className="flex-1">
                    <div className="text-sm font-medium">Emergency Contact List.pdf</div>
                    <div className="text-xs text-muted-foreground">245 KB</div>
                  </div>
                  <Button size="sm" variant="outline">
                    <Download className="h-3 w-3 mr-1" />
                    Download
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Acknowledgment */}
          {!document.acknowledged && (
            <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="flex-1">
                  <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-1">
                    Acknowledgment Required
                  </h4>
                  <p className="text-sm text-blue-800 dark:text-blue-200 mb-3">
                    You must acknowledge that you have read and understood this document.
                  </p>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="acknowledge"
                      checked={acknowledged}
                      onChange={(e) => setAcknowledged(e.target.checked)}
                      className="rounded border-blue-300"
                    />
                    <label htmlFor="acknowledge" className="text-sm text-blue-800 dark:text-blue-200">
                      I have read and understood this document
                    </label>
                  </div>
                </div>
              </div>
              {acknowledged && (
                <Button 
                  size="sm" 
                  className="mt-3 bg-blue-600 hover:bg-blue-700"
                  onClick={handleAcknowledge}
                >
                  <CheckCircle2 className="h-3 w-3 mr-1" />
                  Submit Acknowledgment
                </Button>
              )}
            </div>
          )}

          {document.acknowledged && (
            <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg">
              <div className="flex items-center gap-2 text-green-800 dark:text-green-200">
                <CheckCircle2 className="h-4 w-4" />
                <span className="text-sm font-medium">
                  Acknowledged on {document.acknowledgedDate}
                </span>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t">
            <Button className="flex-1">
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
            <Button variant="outline">
              <ExternalLink className="h-4 w-4 mr-2" />
              Open in New Tab
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function TerminalSOPs() {
  const navigate = useNavigate();
  const [selectedDocument, setSelectedDocument] = useState<any>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [filterCategory, setFilterCategory] = useState("All Categories");
  const [filterType, setFilterType] = useState("All Types");
  const [searchQuery, setSearchQuery] = useState("");

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Ramp":
        return <Plane className="h-4 w-4" />;
      case "Front Desk":
        return <Building className="h-4 w-4" />;
      case "Emergency":
        return <AlertTriangle className="h-4 w-4" />;
      case "Customer Service":
        return <Coffee className="h-4 w-4" />;
      case "Keys/Badges":
        return <Key className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const handleDocumentClick = (document: any) => {
    setSelectedDocument(document);
    setModalOpen(true);
  };

  const filteredDocuments = documents.filter(doc => {
    if (filterCategory !== "All Categories" && doc.category !== filterCategory) return false;
    if (filterType !== "All Types" && doc.type !== filterType) return false;
    if (searchQuery && !doc.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const groupedDocuments = filteredDocuments.reduce((acc, doc) => {
    if (!acc[doc.category]) acc[doc.category] = [];
    acc[doc.category].push(doc);
    return acc;
  }, {} as Record<string, any[]>);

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
              <BreadcrumbPage>SOPs & Job Descriptions</BreadcrumbPage>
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
              <FileText className="h-6 w-6 text-skyshare-blue" />
              <div>
                <h1 className="text-2xl font-semibold text-foreground">SOPs & Job Descriptions</h1>
                <p className="text-sm text-muted-foreground">Standard operating procedures and role documentation</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Download All
            </Button>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Advanced Filters
            </Button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search documents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger className="w-[160px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map(category => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {documentTypes.map(type => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Document List */}
      <div className="flex-1 p-6 overflow-auto">
        <div className="space-y-6">
          {Object.entries(groupedDocuments).map(([category, docs]) => (
            <Card key={category}>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  {getCategoryIcon(category)}
                  {category}
                  <Badge variant="secondary" className="text-xs">
                    {docs.length}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {docs.map((doc) => (
                    <div
                      key={doc.id}
                      className="p-4 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                      onClick={() => handleDocumentClick(doc)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-medium text-sm">{doc.title}</h3>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant={doc.type === "SOP" ? "default" : "secondary"}
                            className="text-xs"
                          >
                            {doc.type}
                          </Badge>
                          {doc.acknowledged ? (
                            <CheckCircle2 className="h-4 w-4 text-green-600" />
                          ) : (
                            <Clock className="h-4 w-4 text-orange-600" />
                          )}
                        </div>
                      </div>
                      
                      <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                        {doc.description}
                      </p>
                      
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          <span>{doc.author}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          <span>v{doc.version} • {doc.lastUpdated}</span>
                        </div>
                      </div>
                      
                      <div className="flex gap-2 mt-3">
                        <Button size="sm" variant="outline" className="h-7 text-xs">
                          <Eye className="h-3 w-3 mr-1" />
                          View
                        </Button>
                        <Button size="sm" variant="outline" className="h-7 text-xs">
                          <Download className="h-3 w-3 mr-1" />
                          Download
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}

          {filteredDocuments.length === 0 && (
            <Card>
              <CardContent className="text-center py-12">
                <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                <p className="text-muted-foreground">No documents found matching your search criteria.</p>
                <Button variant="outline" className="mt-4" onClick={() => {
                  setSearchQuery("");
                  setFilterCategory("All Categories");
                  setFilterType("All Types");
                }}>
                  Clear Filters
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      <DocumentDetailModal
        document={selectedDocument}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </div>
  );
}