import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Plus,
  Filter,
  Search,
  MoreHorizontal,
  Plane,
  Users,
  AlertTriangle,
  MessageSquare,
  Clock,
  User,
  Calendar,
  MapPin,
  Truck,
  CheckCircle2,
  XCircle,
  Edit,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "../ui/breadcrumb";

// Mock data for requests
const requests = [
  {
    id: 1,
    title: "N123AB Tow to Bay B",
    type: "move",
    status: "new",
    priority: "high",
    tail: "N123AB",
    from: "Ramp",
    to: "Bay B",
    tugType: "TLD JFT-7",
    assignee: "Mike T.",
    requester: "Sarah J.",
    dueTime: "14:45",
    created: "13:30",
    description: "Aircraft needs to be moved to hangar before weather front arrives"
  },
  {
    id: 2,
    title: "Lobby Coffee Station Refill",
    type: "customer",
    status: "in-progress",
    priority: "low",
    assignee: "John D.",
    requester: "Lisa C.",
    dueTime: "16:00",
    created: "12:15",
    description: "Coffee supplies running low, need immediate restocking"
  },
  {
    id: 3,
    title: "Emergency Exit Light Out",
    type: "safety",
    status: "new",
    priority: "high",
    assignee: "Alex R.",
    requester: "System Auto",
    dueTime: "ASAP",
    created: "11:45",
    description: "Emergency exit light #3 near Bay A is not illuminated"
  },
  {
    id: 4,
    title: "N789EF to Apron for Departure",
    type: "move",
    status: "completed",
    priority: "medium",
    tail: "N789EF",
    from: "Bay C",
    to: "Apron",
    tugType: "Eagle",
    assignee: "Mike T.",
    requester: "Alex R.",
    dueTime: "10:30",
    created: "09:45",
    completedAt: "10:25",
    description: "Move aircraft to apron for scheduled departure"
  },
  {
    id: 5,
    title: "Hangar Floor Cleaning",
    type: "other",
    status: "assigned",
    priority: "medium",
    assignee: "Sarah J.",
    requester: "Alex R.",
    dueTime: "15:30",
    created: "08:30",
    description: "Deep clean hangar floor after maintenance work"
  }
];

const requestTypes = [
  { value: "move", label: "Aircraft Move", icon: Plane },
  { value: "customer", label: "Customer Service", icon: Users },
  { value: "safety", label: "Safety Issue", icon: AlertTriangle },
  { value: "other", label: "Other", icon: MessageSquare }
];

interface NewRequestModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function NewRequestModal({ open, onOpenChange }: NewRequestModalProps) {
  const [selectedType, setSelectedType] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "medium",
    assignee: "",
    dueTime: "",
    // Move-specific fields
    tail: "",
    from: "",
    to: "",
    tugType: ""
  });

  const handleSubmit = () => {
    // Handle form submission
    onOpenChange(false);
    // Reset form
    setSelectedType("");
    setFormData({
      title: "",
      description: "",
      priority: "medium",
      assignee: "",
      dueTime: "",
      tail: "",
      from: "",
      to: "",
      tugType: ""
    });
  };

  const isFormValid = () => {
    if (!selectedType || !formData.title || !formData.assignee) return false;
    if (selectedType === "move" && (!formData.tail || !formData.from || !formData.to)) return false;
    return true;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>New Request</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          {/* Request Type */}
          <div>
            <label className="text-sm font-medium mb-2 block">Request Type</label>
            <div className="grid grid-cols-2 gap-2">
              {requestTypes.map(type => (
                <Button
                  key={type.value}
                  variant={selectedType === type.value ? "default" : "outline"}
                  className="h-auto p-3 flex flex-col gap-2"
                  onClick={() => setSelectedType(type.value)}
                >
                  <type.icon className="h-4 w-4" />
                  <span className="text-xs">{type.label}</span>
                </Button>
              ))}
            </div>
          </div>

          {selectedType && (
            <>
              {/* Title */}
              <div>
                <label className="text-sm font-medium">Title <span className="text-red-500">*</span></label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  placeholder="Brief description of the request"
                  className="mt-1"
                />
              </div>

              {/* Move-specific fields */}
              {selectedType === "move" && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm font-medium">Tail Number <span className="text-red-500">*</span></label>
                      <Input
                        value={formData.tail}
                        onChange={(e) => setFormData({...formData, tail: e.target.value})}
                        placeholder="e.g., N123AB"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Due Time</label>
                      <Input
                        type="time"
                        value={formData.dueTime}
                        onChange={(e) => setFormData({...formData, dueTime: e.target.value})}
                        className="mt-1"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm font-medium">From <span className="text-red-500">*</span></label>
                      <Select value={formData.from} onValueChange={(value) => setFormData({...formData, from: value})}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Current location" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Bay A">Bay A</SelectItem>
                          <SelectItem value="Bay B">Bay B</SelectItem>
                          <SelectItem value="Bay C">Bay C</SelectItem>
                          <SelectItem value="Bay D">Bay D</SelectItem>
                          <SelectItem value="Ramp">Ramp</SelectItem>
                          <SelectItem value="Apron">Apron</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium">To <span className="text-red-500">*</span></label>
                      <Select value={formData.to} onValueChange={(value) => setFormData({...formData, to: value})}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Destination" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Bay A">Bay A</SelectItem>
                          <SelectItem value="Bay B">Bay B</SelectItem>
                          <SelectItem value="Bay C">Bay C</SelectItem>
                          <SelectItem value="Bay D">Bay D</SelectItem>
                          <SelectItem value="Ramp">Ramp</SelectItem>
                          <SelectItem value="Apron">Apron</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium">Tug Type</label>
                    <Select value={formData.tugType} onValueChange={(value) => setFormData({...formData, tugType: value})}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select tug" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="TLD JFT-7">TLD JFT-7</SelectItem>
                        <SelectItem value="Eagle">Eagle</SelectItem>
                        <SelectItem value="Any Available">Any Available</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </>
              )}

              {/* Common fields for non-move requests */}
              {selectedType !== "move" && (
                <div>
                  <label className="text-sm font-medium">Due Time</label>
                  <Input
                    type="time"
                    value={formData.dueTime}
                    onChange={(e) => setFormData({...formData, dueTime: e.target.value})}
                    className="mt-1"
                  />
                </div>
              )}

              {/* Priority */}
              <div>
                <label className="text-sm font-medium">Priority</label>
                <Select value={formData.priority} onValueChange={(value) => setFormData({...formData, priority: value})}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Assignee */}
              <div>
                <label className="text-sm font-medium">Assign To <span className="text-red-500">*</span></label>
                <Select value={formData.assignee} onValueChange={(value) => setFormData({...formData, assignee: value})}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select team member" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Mike T.">Mike T. (Line Tech)</SelectItem>
                    <SelectItem value="Sarah J.">Sarah J. (Front Desk)</SelectItem>
                    <SelectItem value="Alex R.">Alex R. (Supervisor)</SelectItem>
                    <SelectItem value="John D.">John D. (Front Desk)</SelectItem>
                    <SelectItem value="Lisa C.">Lisa C. (Line Tech)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Description */}
              <div>
                <label className="text-sm font-medium">Description</label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Additional details or special instructions..."
                  rows={3}
                  className="mt-1"
                />
              </div>

              {/* Submit Buttons */}
              <div className="flex gap-3 pt-4">
                <Button 
                  className="flex-1" 
                  onClick={handleSubmit}
                  disabled={!isFormValid()}
                >
                  Create Request
                </Button>
                <Button variant="outline" onClick={() => onOpenChange(false)}>
                  Cancel
                </Button>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function TerminalRequests() {
  const navigate = useNavigate();
  const [newRequestModalOpen, setNewRequestModalOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "assigned":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200";
      case "in-progress":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "completed":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-600";
      case "medium":
        return "text-yellow-600";
      case "low":
        return "text-green-600";
      default:
        return "text-gray-600";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "move":
        return <Plane className="h-4 w-4" />;
      case "customer":
        return <Users className="h-4 w-4" />;
      case "safety":
        return <AlertTriangle className="h-4 w-4" />;
      default:
        return <MessageSquare className="h-4 w-4" />;
    }
  };

  const filteredRequests = requests.filter(request => {
    if (filterStatus !== "all" && request.status !== filterStatus) return false;
    if (filterType !== "all" && request.type !== filterType) return false;
    if (searchQuery && !request.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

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
              <BreadcrumbPage>Requests & Tasks</BreadcrumbPage>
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
              <MessageSquare className="h-6 w-6 text-skyshare-blue" />
              <div>
                <h1 className="text-2xl font-semibold text-foreground">Requests & Tasks</h1>
                <p className="text-sm text-muted-foreground">Aircraft moves, customer service, and maintenance requests</p>
              </div>
            </div>
          </div>
          <Button onClick={() => setNewRequestModalOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            New Request
          </Button>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search requests..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="new">New</SelectItem>
              <SelectItem value="assigned">Assigned</SelectItem>
              <SelectItem value="in-progress">In Progress</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="move">Aircraft Move</SelectItem>
              <SelectItem value="customer">Customer Service</SelectItem>
              <SelectItem value="safety">Safety</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            More Filters
          </Button>
        </div>
      </div>

      {/* Request Table */}
      <div className="flex-1 p-6 overflow-auto">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">All Requests</CardTitle>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{filteredRequests.length} total</Badge>
                <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                  {filteredRequests.filter(r => r.status === "new").length} new
                </Badge>
                <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                  {filteredRequests.filter(r => r.status === "in-progress").length} active
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Assignee</TableHead>
                  <TableHead>Due</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRequests.map((request) => (
                  <TableRow key={request.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{request.title}</div>
                        {request.tail && (
                          <div className="text-sm text-muted-foreground">
                            {request.tail} • {request.from} → {request.to}
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getTypeIcon(request.type)}
                        <span className="capitalize">{request.type === "move" ? "Aircraft Move" : request.type}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={`text-xs ${getStatusColor(request.status)}`}>
                        {request.status === "in-progress" ? "In Progress" : request.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className={`w-2 h-2 rounded-full ${getPriorityColor(request.priority).replace('text-', 'bg-')}`}></div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-skyshare-blue text-white rounded-full flex items-center justify-center text-xs font-medium">
                          {request.assignee.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </div>
                        <span className="text-sm">{request.assignee}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3 text-muted-foreground" />
                        <span className="text-sm">{request.dueTime}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-muted-foreground">{request.created}</span>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Edit className="h-4 w-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <CheckCircle2 className="h-4 w-4 mr-2" />
                            Mark Complete
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">
                            <XCircle className="h-4 w-4 mr-2" />
                            Cancel
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            
            {filteredRequests.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No requests found matching your filters.</p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => setNewRequestModalOpen(true)}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Create First Request
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <NewRequestModal
        open={newRequestModalOpen}
        onOpenChange={setNewRequestModalOpen}
      />
    </div>
  );
}