import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Calendar,
  Clock,
  Plane,
  Users,
  ClipboardCheck,
  FileText,
  Building,
  MessageSquare,
  Phone,
  History,
  CloudSun,
  AlertTriangle,
  Battery,
  Car,
  Coffee,
  ArrowRight,
  Plus,
  Filter,
  Download,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Progress } from "../ui/progress";

// Mock data for today's flights
const todaysFlights = [
  {
    id: 1,
    tail: "N123AB",
    type: "arrival",
    time: "14:30",
    services: ["GPU", "Coffee"],
    from: "KSLC",
    status: "On Time"
  },
  {
    id: 2,
    tail: "N456CD",
    type: "departure",
    time: "16:15",
    services: ["Tow", "Car"],
    to: "KPHX",
    status: "Delayed"
  },
  {
    id: 3,
    tail: "N789EF",
    type: "arrival",
    time: "18:45",
    services: ["GPU", "Tow", "Coffee"],
    from: "KLAS",
    status: "On Time"
  }
];

// Mock data for active tasks
const activeTasks = [
  {
    id: 1,
    title: "Hangar Bay A Cleaning",
    type: "Maintenance",
    status: "In-Progress",
    assignee: "Mike T.",
    priority: "medium",
    dueTime: "15:00"
  },
  {
    id: 2,
    title: "N123AB to Bay B",
    type: "Move",
    status: "New",
    assignee: "Sarah L.",
    priority: "high",
    dueTime: "14:45"
  },
  {
    id: 3,
    title: "Lobby Restocking",
    type: "Customer Service",
    status: "New",
    assignee: "John D.",
    priority: "low",
    dueTime: "16:30"
  },
  {
    id: 4,
    title: "GPU #3 Service Check",
    type: "Equipment",
    status: "Done",
    assignee: "Alex R.",
    priority: "medium",
    dueTime: "13:00"
  }
];

interface ServiceChipProps {
  service: string;
}

function ServiceChip({ service }: ServiceChipProps) {
  const getServiceStyle = (service: string) => {
    switch (service) {
      case "GPU":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "Tow":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200";
      case "Coffee":
        return "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200";
      case "Car":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200";
    }
  };

  const getServiceIcon = (service: string) => {
    switch (service) {
      case "GPU":
        return <Battery className="h-3 w-3" />;
      case "Tow":
        return <Plane className="h-3 w-3" />;
      case "Coffee":
        return <Coffee className="h-3 w-3" />;
      case "Car":
        return <Car className="h-3 w-3" />;
      default:
        return null;
    }
  };

  return (
    <Badge className={`text-xs px-2 py-1 gap-1 ${getServiceStyle(service)}`}>
      {getServiceIcon(service)}
      {service}
    </Badge>
  );
}

interface PriorityDotProps {
  priority: string;
}

function PriorityDot({ priority }: PriorityDotProps) {
  const getColor = () => {
    switch (priority) {
      case "high":
        return "bg-red-500";
      case "medium":
        return "bg-yellow-500";
      case "low":
        return "bg-green-500";
      default:
        return "bg-gray-400";
    }
  };

  return <div className={`w-2 h-2 rounded-full ${getColor()}`} />;
}

export function TerminalOGDHub() {
  const navigate = useNavigate();
  const [quickNote, setQuickNote] = useState("");
  const [handoffNote, setHandoffNote] = useState("");

  const currentDate = new Date();
  const dateString = currentDate.toLocaleDateString('en-US', { 
    weekday: 'short', 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric' 
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "New":
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">New</Badge>;
      case "In-Progress":
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">In Progress</Badge>;
      case "Done":
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Done</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200">{status}</Badge>;
    }
  };

  const tasksByStatus = {
    new: activeTasks.filter(task => task.status === "New"),
    assigned: activeTasks.filter(task => task.status === "Assigned"),
    inProgress: activeTasks.filter(task => task.status === "In-Progress"),
    done: activeTasks.filter(task => task.status === "Done")
  };

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Header */}
      <div className="flex flex-col gap-6 p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Building className="h-6 w-6 text-skyshare-blue" />
              <div>
                <h1 className="text-2xl font-semibold text-foreground">Terminal-OGD</h1>
                <p className="text-sm text-muted-foreground">Ogden Base Operations</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={() => navigate("/terminal-ogd/crew")}>
              <Users className="h-4 w-4 mr-2" />
              Crew Schedule
            </Button>
            <Button variant="outline" size="sm" onClick={() => navigate("/terminal-ogd/checklists")}>
              <ClipboardCheck className="h-4 w-4 mr-2" />
              Checklists
            </Button>
            <Button onClick={() => navigate("/terminal-ogd/requests")}>
              <Plus className="h-4 w-4 mr-2" />
              New Request
            </Button>
          </div>
        </div>

        {/* Today's Info Strip */}
        <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">{dateString}</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full text-sm">
            <CloudSun className="h-4 w-4" />
            <span>72°F, Clear</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 rounded-full text-sm">
            <AlertTriangle className="h-4 w-4" />
            <span>2 NOTAMs</span>
          </div>
          <div className="flex-1">
            <Input
              placeholder="Quick note..."
              value={quickNote}
              onChange={(e) => setQuickNote(e.target.value)}
              className="bg-background"
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 overflow-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
          {/* Left Column - Today's Flights */}
          <div className="flex flex-col gap-6">
            <Card className="flex-1">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <CardTitle className="text-lg font-semibold">Today's Flights</CardTitle>
                <Button 
                  variant="outline" 
                  size="sm" 
                  disabled
                  className="text-muted-foreground"
                >
                  Import from JetInsight
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {todaysFlights.map((flight) => (
                  <div key={flight.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="flex flex-col">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{flight.tail}</span>
                          <Badge 
                            variant={flight.type === "arrival" ? "secondary" : "outline"}
                            className="text-xs"
                          >
                            {flight.type === "arrival" ? "ARR" : "DEP"}
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {flight.time} • {flight.type === "arrival" ? `from ${flight.from}` : `to ${flight.to}`}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1">
                        {flight.services.map((service, index) => (
                          <ServiceChip key={index} service={service} />
                        ))}
                      </div>
                      <Badge 
                        className={
                          flight.status === "On Time" 
                            ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                            : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                        }
                      >
                        {flight.status}
                      </Badge>
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Manual Flight
                </Button>
              </CardContent>
            </Card>

            {/* Quick Access Links */}
            <div className="grid grid-cols-2 gap-4">
              <Button 
                variant="outline" 
                className="h-16 flex-col gap-2"
                onClick={() => navigate("/terminal-ogd/facilities")}
              >
                <Building className="h-5 w-5" />
                <span className="text-sm">Facilities</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-16 flex-col gap-2"
                onClick={() => navigate("/terminal-ogd/directory")}
              >
                <Phone className="h-5 w-5" />
                <span className="text-sm">Directory</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-16 flex-col gap-2"
                onClick={() => navigate("/terminal-ogd/sops")}
              >
                <FileText className="h-5 w-5" />
                <span className="text-sm">SOPs</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-16 flex-col gap-2"
                onClick={() => navigate("/terminal-ogd/history")}
              >
                <History className="h-5 w-5" />
                <span className="text-sm">History</span>
              </Button>
            </div>
          </div>

          {/* Right Column - Tasks & Moves */}
          <div className="flex flex-col gap-6">
            <Card className="flex-1">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                <CardTitle className="text-lg font-semibold">Active Tasks & Moves</CardTitle>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                  <Button 
                    size="sm"
                    onClick={() => navigate("/terminal-ogd/requests")}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    New Task
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-4 gap-4">
                  {/* New Tasks */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span className="text-sm font-medium">New</span>
                      <Badge variant="secondary" className="text-xs">
                        {tasksByStatus.new.length}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      {tasksByStatus.new.map((task) => (
                        <div key={task.id} className="p-3 bg-muted rounded-lg space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-sm font-medium leading-tight">{task.title}</span>
                            <PriorityDot priority={task.priority} />
                          </div>
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>{task.assignee}</span>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span>{task.dueTime}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Assigned Tasks */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                      <span className="text-sm font-medium">Assigned</span>
                      <Badge variant="secondary" className="text-xs">
                        {tasksByStatus.assigned.length}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      {tasksByStatus.assigned.map((task) => (
                        <div key={task.id} className="p-3 bg-muted rounded-lg space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-sm font-medium leading-tight">{task.title}</span>
                            <PriorityDot priority={task.priority} />
                          </div>
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>{task.assignee}</span>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span>{task.dueTime}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* In Progress Tasks */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <span className="text-sm font-medium">In Progress</span>
                      <Badge variant="secondary" className="text-xs">
                        {tasksByStatus.inProgress.length}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      {tasksByStatus.inProgress.map((task) => (
                        <div key={task.id} className="p-3 bg-muted rounded-lg space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-sm font-medium leading-tight">{task.title}</span>
                            <PriorityDot priority={task.priority} />
                          </div>
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>{task.assignee}</span>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span>{task.dueTime}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Done Tasks */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-sm font-medium">Done</span>
                      <Badge variant="secondary" className="text-xs">
                        {tasksByStatus.done.length}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      {tasksByStatus.done.map((task) => (
                        <div key={task.id} className="p-3 bg-muted rounded-lg space-y-2 opacity-60">
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-sm font-medium leading-tight line-through">{task.title}</span>
                            <PriorityDot priority={task.priority} />
                          </div>
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>{task.assignee}</span>
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span>{task.dueTime}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Shift Handoff */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Shift Handoff</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="Add notes for the next shift..."
                  value={handoffNote}
                  onChange={(e) => setHandoffNote(e.target.value)}
                  rows={3}
                />
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">
                    Last updated: 2:15 PM by Mike T.
                  </span>
                  <Button size="sm">
                    Save Notes
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}