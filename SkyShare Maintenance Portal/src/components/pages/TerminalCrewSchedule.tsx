import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Users,
  Clock,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Filter,
  Plus,
  Edit,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "../ui/sheet";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Switch } from "../ui/switch";
import { Label } from "../ui/label";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "../ui/breadcrumb";

// Mock data for crew members
const crewMembers = [
  {
    id: 1,
    name: "Sarah Johnson",
    initials: "SJ",
    role: "Front Desk",
    shifts: [
      { day: "Mon", start: "06:00", end: "14:00", location: "Terminal", isOnCall: false, hasPTO: false },
      { day: "Tue", start: "06:00", end: "14:00", location: "Terminal", isOnCall: false, hasPTO: false },
      { day: "Wed", start: "06:00", end: "14:00", location: "Terminal", isOnCall: false, hasPTO: false },
      { day: "Thu", start: "06:00", end: "14:00", location: "Terminal", isOnCall: true, hasPTO: false },
      { day: "Fri", start: "06:00", end: "14:00", location: "Terminal", isOnCall: false, hasPTO: false },
    ],
    contact: {
      phone: "(555) 123-4567",
      email: "sarah.j@skyshare.com",
      emergency: "(555) 987-6543"
    }
  },
  {
    id: 2,
    name: "Mike Thompson",
    initials: "MT",
    role: "Line Tech",
    shifts: [
      { day: "Mon", start: "14:00", end: "22:00", location: "Ramp", isOnCall: false, hasPTO: false },
      { day: "Tue", start: "14:00", end: "22:00", location: "Ramp", isOnCall: false, hasPTO: false },
      { day: "Wed", start: "", end: "", location: "", isOnCall: false, hasPTO: true },
      { day: "Thu", start: "14:00", end: "22:00", location: "Ramp", isOnCall: false, hasPTO: false },
      { day: "Fri", start: "14:00", end: "22:00", location: "Ramp", isOnCall: false, hasPTO: false },
    ],
    contact: {
      phone: "(555) 234-5678",
      email: "mike.t@skyshare.com",
      emergency: "(555) 876-5432"
    }
  },
  {
    id: 3,
    name: "Alex Rodriguez",
    initials: "AR",
    role: "Supervisor",
    shifts: [
      { day: "Mon", start: "08:00", end: "17:00", location: "Terminal", isOnCall: true, hasPTO: false },
      { day: "Tue", start: "08:00", end: "17:00", location: "Terminal", isOnCall: true, hasPTO: false },
      { day: "Wed", start: "08:00", end: "17:00", location: "Terminal", isOnCall: true, hasPTO: false },
      { day: "Thu", start: "08:00", end: "17:00", location: "Terminal", isOnCall: true, hasPTO: false },
      { day: "Fri", start: "08:00", end: "17:00", location: "Terminal", isOnCall: true, hasPTO: false },
    ],
    contact: {
      phone: "(555) 345-6789",
      email: "alex.r@skyshare.com",
      emergency: "(555) 765-4321"
    }
  },
  {
    id: 4,
    name: "Lisa Chen",
    initials: "LC",
    role: "Line Tech",
    shifts: [
      { day: "Mon", start: "22:00", end: "06:00", location: "Ramp", isOnCall: false, hasPTO: false },
      { day: "Tue", start: "22:00", end: "06:00", location: "Ramp", isOnCall: false, hasPTO: false },
      { day: "Wed", start: "22:00", end: "06:00", location: "Ramp", isOnCall: false, hasPTO: false },
      { day: "Thu", start: "22:00", end: "06:00", location: "Ramp", isOnCall: false, hasPTO: false },
      { day: "Fri", start: "22:00", end: "06:00", location: "Ramp", isOnCall: false, hasPTO: false },
    ],
    contact: {
      phone: "(555) 456-7890",
      email: "lisa.c@skyshare.com",
      emergency: "(555) 654-3210"
    }
  },
  {
    id: 5,
    name: "John Davis",
    initials: "JD",
    role: "Front Desk",
    shifts: [
      { day: "Mon", start: "14:00", end: "22:00", location: "Terminal", isOnCall: false, hasPTO: false },
      { day: "Tue", start: "14:00", end: "22:00", location: "Terminal", isOnCall: false, hasPTO: false },
      { day: "Wed", start: "14:00", end: "22:00", location: "Terminal", isOnCall: false, hasPTO: false },
      { day: "Thu", start: "14:00", end: "22:00", location: "Terminal", isOnCall: false, hasPTO: false },
      { day: "Fri", start: "14:00", end: "22:00", location: "Terminal", isOnCall: false, hasPTO: false },
    ],
    contact: {
      phone: "(555) 567-8901",
      email: "john.d@skyshare.com",
      emergency: "(555) 543-2109"
    }
  }
];

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const currentWeek = "Sep 16 - 22, 2024";

interface ShiftBlockProps {
  crew: any;
  day: string;
  shift: any;
  onClick: () => void;
}

function ShiftBlock({ crew, day, shift, onClick }: ShiftBlockProps) {
  if (shift.hasPTO) {
    return (
      <div 
        className="p-2 bg-yellow-100 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-800 rounded cursor-pointer hover:bg-yellow-200 dark:hover:bg-yellow-800 transition-colors"
        onClick={onClick}
      >
        <div className="text-xs font-medium text-yellow-800 dark:text-yellow-200">PTO</div>
        <div className="text-xs text-yellow-600 dark:text-yellow-300">{crew.name}</div>
      </div>
    );
  }

  if (!shift.start || !shift.end) {
    return (
      <div 
        className="p-2 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded cursor-pointer hover:bg-muted transition-colors"
        onClick={onClick}
      >
        <div className="text-xs text-muted-foreground">Add Shift</div>
      </div>
    );
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case "Front Desk":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 border-blue-200 dark:border-blue-800";
      case "Line Tech":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 border-green-200 dark:border-green-800";
      case "Supervisor":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200 border-purple-200 dark:border-purple-800";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200 border-gray-200 dark:border-gray-700";
    }
  };

  return (
    <div 
      className={`p-2 border rounded cursor-pointer hover:shadow-sm transition-all ${getRoleColor(crew.role)}`}
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-medium">{crew.initials}</span>
        {shift.isOnCall && (
          <Badge className="text-xs px-1 py-0 bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">
            On-Call
          </Badge>
        )}
      </div>
      <div className="text-xs opacity-90">{shift.start} - {shift.end}</div>
      <div className="text-xs opacity-75">{shift.location}</div>
      {shift.note && (
        <div className="mt-1">
          <MessageCircle className="h-3 w-3 text-muted-foreground" />
        </div>
      )}
    </div>
  );
}

export function TerminalCrewSchedule() {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<"week" | "month">("week");
  const [selectedShift, setSelectedShift] = useState<any>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [filterRole, setFilterRole] = useState<string>("all");
  const [filterLocation, setFilterLocation] = useState<string>("all");

  const roles = ["all", "Front Desk", "Line Tech", "Supervisor"];
  const locations = ["all", "Terminal", "Ramp"];

  const filteredCrew = crewMembers.filter(crew => {
    if (filterRole !== "all" && crew.role !== filterRole) return false;
    return true;
  });

  const handleShiftClick = (crew: any, day: string) => {
    const shift = crew.shifts.find((s: any) => s.day === day) || {
      day,
      start: "",
      end: "",
      location: "",
      isOnCall: false,
      hasPTO: false
    };
    setSelectedShift({ crew, shift, day });
    setSheetOpen(true);
  };

  const handleContactClick = (type: string, value: string) => {
    if (type === "phone") {
      window.open(`tel:${value}`);
    } else if (type === "email") {
      window.open(`mailto:${value}`);
    }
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
              <BreadcrumbPage>Crew Schedule</BreadcrumbPage>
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
              <Users className="h-6 w-6 text-skyshare-blue" />
              <div>
                <h1 className="text-2xl font-semibold text-foreground">Crew Schedule</h1>
                <p className="text-sm text-muted-foreground">Manage shifts and assignments</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 p-1 bg-muted rounded-md">
              <Button
                variant={viewMode === "week" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("week")}
              >
                Week
              </Button>
              <Button
                variant={viewMode === "month" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("month")}
              >
                Month
              </Button>
            </div>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Shift
            </Button>
          </div>
        </div>

        {/* Week Navigation */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="font-medium">{currentWeek}</span>
              <Button variant="outline" size="sm">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <Button variant="outline" size="sm">
              <Calendar className="h-4 w-4 mr-2" />
              Today
            </Button>
          </div>
          <div className="flex items-center gap-4">
            <Select value={filterRole} onValueChange={setFilterRole}>
              <SelectTrigger className="w-[120px]">
                <SelectValue placeholder="Role" />
              </SelectTrigger>
              <SelectContent>
                {roles.map(role => (
                  <SelectItem key={role} value={role}>
                    {role === "all" ? "All Roles" : role}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterLocation} onValueChange={setFilterLocation}>
              <SelectTrigger className="w-[120px]">
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                {locations.map(location => (
                  <SelectItem key={location} value={location}>
                    {location === "all" ? "All Locations" : location}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Schedule Grid */}
      <div className="flex-1 p-6 overflow-auto">
        <Card>
          <CardContent className="p-0">
            <div className="grid grid-cols-8 border-b border-border">
              <div className="p-4 bg-muted font-medium">Team Member</div>
              {weekDays.slice(0, 5).map(day => (
                <div key={day} className="p-4 bg-muted font-medium text-center border-l border-border">
                  {day}
                </div>
              ))}
              <div className="p-4 bg-muted font-medium text-center border-l border-border">Contact</div>
              <div className="p-4 bg-muted font-medium text-center border-l border-border">Actions</div>
            </div>
            
            {filteredCrew.map((crew, index) => (
              <div key={crew.id} className={`grid grid-cols-8 ${index < filteredCrew.length - 1 ? 'border-b border-border' : ''}`}>
                <div className="p-4 flex items-center gap-3">
                  <div className="w-8 h-8 bg-skyshare-blue text-white rounded-full flex items-center justify-center text-sm font-medium">
                    {crew.initials}
                  </div>
                  <div>
                    <div className="font-medium">{crew.name}</div>
                    <Badge className="text-xs mt-1">{crew.role}</Badge>
                  </div>
                </div>
                
                {weekDays.slice(0, 5).map(day => {
                  const shift = crew.shifts.find(s => s.day === day);
                  return (
                    <div key={day} className="p-2 border-l border-border min-h-[80px]">
                      <ShiftBlock
                        crew={crew}
                        day={day}
                        shift={shift}
                        onClick={() => handleShiftClick(crew, day)}
                      />
                    </div>
                  );
                })}
                
                <div className="p-4 border-l border-border flex flex-col gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="justify-start h-auto p-1"
                    onClick={() => handleContactClick("phone", crew.contact.phone)}
                  >
                    <Phone className="h-3 w-3 mr-2" />
                    <span className="text-xs">{crew.contact.phone}</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="justify-start h-auto p-1"
                    onClick={() => handleContactClick("email", crew.contact.email)}
                  >
                    <Mail className="h-3 w-3 mr-2" />
                    <span className="text-xs">Email</span>
                  </Button>
                </div>
                
                <div className="p-4 border-l border-border">
                  <Button variant="outline" size="sm">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Shift Details Sheet */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>
              {selectedShift?.shift.start ? "Edit Shift" : "Add Shift"}
            </SheetTitle>
          </SheetHeader>
          {selectedShift && (
            <div className="space-y-6 mt-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-skyshare-blue text-white rounded-full flex items-center justify-center font-medium">
                  {selectedShift.crew.initials}
                </div>
                <div>
                  <div className="font-medium">{selectedShift.crew.name}</div>
                  <div className="text-sm text-muted-foreground">{selectedShift.crew.role}</div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium">Day</Label>
                  <Input value={selectedShift.day} disabled className="mt-1" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium">Start Time</Label>
                    <Input
                      type="time"
                      value={selectedShift.shift.start}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label className="text-sm font-medium">End Time</Label>
                    <Input
                      type="time"
                      value={selectedShift.shift.end}
                      className="mt-1"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium">Location</Label>
                  <Select value={selectedShift.shift.location}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select location" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Terminal">Terminal</SelectItem>
                      <SelectItem value="Ramp">Ramp</SelectItem>
                      <SelectItem value="Hangar">Hangar</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium">On-Call</Label>
                  <Switch checked={selectedShift.shift.isOnCall} />
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium">PTO</Label>
                  <Switch checked={selectedShift.shift.hasPTO} />
                </div>
              </div>

              {/* Contact Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{selectedShift.crew.contact.phone}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{selectedShift.crew.contact.email}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Emergency: {selectedShift.crew.contact.emergency}</span>
                  </div>
                </CardContent>
              </Card>

              <div className="flex gap-3 pt-4">
                <Button className="flex-1">Save Changes</Button>
                <Button variant="outline" onClick={() => setSheetOpen(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}