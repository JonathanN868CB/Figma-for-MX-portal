import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Building,
  DoorOpen,
  Key,
  Shield,
  Battery,
  Truck,
  ShoppingCart,
  MapPin,
  Settings,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Users,
  Eye,
  EyeOff,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "../ui/breadcrumb";

// Mock data for hangar bays
const hangarBays = [
  {
    id: "bay-a",
    name: "Bay A",
    occupancy: "N123AB",
    aircraftType: "Citation CJ3+",
    doorStatus: "closed",
    lastActivity: "14:30",
    hasNote: true,
    note: "Aircraft scheduled for departure at 16:15"
  },
  {
    id: "bay-b",
    name: "Bay B",
    occupancy: "empty",
    doorStatus: "open",
    lastActivity: "12:15",
    hasNote: false
  },
  {
    id: "bay-c",
    name: "Bay C",
    occupancy: "N789EF",
    aircraftType: "King Air 350",
    doorStatus: "closed",
    lastActivity: "11:45",
    hasNote: true,
    note: "Long-term storage, contact ops before moving"
  },
  {
    id: "bay-d",
    name: "Bay D",
    occupancy: "empty",
    doorStatus: "closed",
    lastActivity: "09:30",
    hasNote: false
  }
];

// Mock data for equipment
const equipment = [
  {
    id: 1,
    name: "Tug #1 (TLD JFT-7)",
    type: "tug",
    status: "available",
    location: "Bay A",
    lastService: "Sep 10, 2024",
    nextService: "Oct 10, 2024",
    hoursRemaining: 45
  },
  {
    id: 2,
    name: "Tug #2 (Eagle)",
    type: "tug",
    status: "in-use",
    location: "Ramp",
    operator: "Mike T.",
    lastService: "Aug 25, 2024",
    nextService: "Sep 25, 2024",
    hoursRemaining: 12
  },
  {
    id: 3,
    name: "GPU #1 (Hobart)",
    type: "gpu",
    status: "available",
    location: "Bay B",
    batteryLevel: 85,
    lastService: "Sep 5, 2024",
    nextService: "Oct 5, 2024"
  },
  {
    id: 4,
    name: "GPU #2 (Start Pac)",
    type: "gpu",
    status: "oos",
    location: "Maintenance",
    issue: "Battery replacement needed",
    lastService: "Aug 15, 2024",
    nextService: "Pending repair"
  },
  {
    id: 5,
    name: "Service Cart #1",
    type: "cart",
    status: "available",
    location: "Terminal",
    lastService: "Sep 1, 2024",
    nextService: "Oct 1, 2024"
  },
  {
    id: 6,
    name: "Fuel Cart",
    type: "cart",
    status: "in-use",
    location: "Ramp",
    operator: "Alex R.",
    lastService: "Aug 20, 2024",
    nextService: "Sep 20, 2024"
  }
];

// Mock data for access systems
const accessSystems = [
  {
    id: 1,
    name: "Main Hangar Door",
    type: "door",
    lastAccess: "14:30",
    accessedBy: "Mike T.",
    codeHolders: ["AR", "MT", "SJ", "LC"],
    isActive: true
  },
  {
    id: 2,
    name: "Terminal Entry",
    type: "door",
    lastAccess: "12:15",
    accessedBy: "Sarah J.",
    codeHolders: ["AR", "SJ", "JD"],
    isActive: true
  },
  {
    id: 3,
    name: "Equipment Storage",
    type: "door",
    lastAccess: "09:45",
    accessedBy: "Alex R.",
    codeHolders: ["AR", "MT"],
    isActive: true
  },
  {
    id: 4,
    name: "Security System",
    type: "alarm",
    lastAccess: "06:00",
    accessedBy: "System Auto",
    codeHolders: ["AR"],
    isActive: true
  }
];

interface HangarBayProps {
  bay: any;
  onClick: () => void;
}

function HangarBay({ bay, onClick }: HangarBayProps) {
  const getOccupancyContent = () => {
    if (bay.occupancy === "empty") {
      return (
        <div className="text-center">
          <div className="w-12 h-12 mx-auto bg-muted rounded-lg flex items-center justify-center mb-2">
            <Building className="h-6 w-6 text-muted-foreground" />
          </div>
          <div className="text-sm text-muted-foreground">Empty</div>
        </div>
      );
    }
    
    return (
      <div className="text-center">
        <div className="w-12 h-12 mx-auto bg-skyshare-blue text-white rounded-lg flex items-center justify-center mb-2 text-sm font-medium">
          {bay.occupancy}
        </div>
        <div className="text-xs text-muted-foreground">{bay.aircraftType}</div>
      </div>
    );
  };

  const getDoorStatusColor = () => {
    return bay.doorStatus === "open" 
      ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200";
  };

  return (
    <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={onClick}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">{bay.name}</CardTitle>
          <div className="flex items-center gap-2">
            <Badge className={`text-xs ${getDoorStatusColor()}`}>
              <DoorOpen className="h-3 w-3 mr-1" />
              {bay.doorStatus}
            </Badge>
            {bay.hasNote && (
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {getOccupancyContent()}
        <div className="text-xs text-muted-foreground mt-3 text-center">
          Last activity: {bay.lastActivity}
        </div>
      </CardContent>
    </Card>
  );
}

interface EquipmentCardProps {
  item: any;
}

function EquipmentCard({ item }: EquipmentCardProps) {
  const getStatusColor = () => {
    switch (item.status) {
      case "available":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "in-use":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "oos":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200";
    }
  };

  const getStatusText = () => {
    switch (item.status) {
      case "available":
        return "Available";
      case "in-use":
        return "In Use";
      case "oos":
        return "Out of Service";
      default:
        return item.status;
    }
  };

  const getTypeIcon = () => {
    switch (item.type) {
      case "tug":
        return <Truck className="h-4 w-4" />;
      case "gpu":
        return <Battery className="h-4 w-4" />;
      case "cart":
        return <ShoppingCart className="h-4 w-4" />;
      default:
        return <Settings className="h-4 w-4" />;
    }
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm flex items-center gap-2">
            {getTypeIcon()}
            {item.name}
          </CardTitle>
          <Badge className={`text-xs ${getStatusColor()}`}>
            {getStatusText()}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Location:</span>
          <span>{item.location}</span>
        </div>
        
        {item.operator && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Operator:</span>
            <span>{item.operator}</span>
          </div>
        )}
        
        {item.batteryLevel && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Battery:</span>
            <span className="flex items-center gap-1">
              <Battery className="h-3 w-3" />
              {item.batteryLevel}%
            </span>
          </div>
        )}
        
        {item.issue && (
          <div className="p-2 bg-red-50 dark:bg-red-950 rounded text-xs text-red-800 dark:text-red-200">
            <AlertTriangle className="h-3 w-3 inline mr-1" />
            {item.issue}
          </div>
        )}
        
        <div className="pt-2 border-t border-border">
          <div className="text-xs text-muted-foreground">
            Last service: {item.lastService}
          </div>
          <div className="text-xs text-muted-foreground">
            Next service: {item.nextService}
          </div>
          {item.hoursRemaining && (
            <div className="text-xs text-muted-foreground">
              {item.hoursRemaining} hours remaining
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

interface AccessSystemProps {
  system: any;
}

function AccessSystem({ system }: AccessSystemProps) {
  const [showCodes, setShowCodes] = useState(false);

  const getTypeIcon = () => {
    switch (system.type) {
      case "door":
        return <DoorOpen className="h-4 w-4" />;
      case "alarm":
        return <Shield className="h-4 w-4" />;
      default:
        return <Key className="h-4 w-4" />;
    }
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm flex items-center gap-2">
            {getTypeIcon()}
            {system.name}
          </CardTitle>
          <div className="flex items-center gap-2">
            {system.isActive ? (
              <CheckCircle2 className="h-4 w-4 text-green-600" />
            ) : (
              <AlertTriangle className="h-4 w-4 text-red-600" />
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Last access:</span>
          <span>{system.lastAccess}</span>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Accessed by:</span>
          <span>{system.accessedBy}</span>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Code holders:</span>
          <div className="flex items-center gap-2">
            <div className="flex -space-x-1">
              {system.codeHolders.slice(0, 3).map((holder: string, index: number) => (
                <div
                  key={index}
                  className="w-6 h-6 bg-skyshare-blue text-white rounded-full flex items-center justify-center text-xs font-medium border-2 border-background"
                >
                  {holder}
                </div>
              ))}
              {system.codeHolders.length > 3 && (
                <div className="w-6 h-6 bg-muted text-muted-foreground rounded-full flex items-center justify-center text-xs font-medium border-2 border-background">
                  +{system.codeHolders.length - 3}
                </div>
              )}
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="h-6 w-6 p-0"
              onClick={() => setShowCodes(!showCodes)}
            >
              {showCodes ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
            </Button>
          </div>
        </div>
        
        {showCodes && (
          <div className="p-2 bg-muted rounded text-xs">
            <div className="flex items-center gap-2 mb-1">
              <Key className="h-3 w-3" />
              <span className="font-medium">Access Code: ****</span>
            </div>
            <div className="text-muted-foreground">
              Badge IDs: [Masked for security]
            </div>
          </div>
        )}
        
        <div className="pt-2 border-t border-border">
          <Button size="sm" variant="outline" className="w-full" disabled>
            <Settings className="h-3 w-3 mr-1" />
            Manage Access (Future)
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export function TerminalFacilities() {
  const navigate = useNavigate();
  const [selectedBay, setSelectedBay] = useState<any>(null);

  const handleBayClick = (bay: any) => {
    setSelectedBay(bay);
    // Could open a detail modal here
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
              <BreadcrumbPage>Facilities</BreadcrumbPage>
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
              <Building className="h-6 w-6 text-skyshare-blue" />
              <div>
                <h1 className="text-2xl font-semibold text-foreground">Facilities Management</h1>
                <p className="text-sm text-muted-foreground">Hangars, equipment, and access control</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <MapPin className="h-4 w-4 mr-2" />
              View Map
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 overflow-auto">
        <Tabs defaultValue="hangars" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="hangars">Hangars</TabsTrigger>
            <TabsTrigger value="equipment">Equipment</TabsTrigger>
            <TabsTrigger value="access">Access</TabsTrigger>
          </TabsList>

          <TabsContent value="hangars" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Hangar Map</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Current occupancy and door status for all bays
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {hangarBays.map((bay) => (
                    <HangarBay
                      key={bay.id}
                      bay={bay}
                      onClick={() => handleBayClick(bay)}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-semibold text-skyshare-blue">2</div>
                  <div className="text-sm text-muted-foreground">Occupied Bays</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-semibold text-green-600">2</div>
                  <div className="text-sm text-muted-foreground">Available Bays</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-semibold text-orange-600">1</div>
                  <div className="text-sm text-muted-foreground">Doors Open</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-semibold text-blue-600">2</div>
                  <div className="text-sm text-muted-foreground">Active Notes</div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="equipment" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center justify-between">
                  Ground Support Equipment
                  <div className="flex items-center gap-2">
                    <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      4 Available
                    </Badge>
                    <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                      2 In Use
                    </Badge>
                    <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">
                      1 OOS
                    </Badge>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {equipment.map((item) => (
                    <EquipmentCard key={item.id} item={item} />
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Equipment Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Truck className="h-5 w-5" />
                    Tugs
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Available:</span>
                      <span>1</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>In Use:</span>
                      <span>1</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Out of Service:</span>
                      <span>0</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Battery className="h-5 w-5" />
                    GPUs
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Available:</span>
                      <span>1</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>In Use:</span>
                      <span>0</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Out of Service:</span>
                      <span>1</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <ShoppingCart className="h-5 w-5" />
                    Service Carts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Available:</span>
                      <span>1</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>In Use:</span>
                      <span>1</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Out of Service:</span>
                      <span>0</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="access" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Access Control Systems</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Door access codes and security system management
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {accessSystems.map((system) => (
                    <AccessSystem key={system.id} system={system} />
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Access Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <Clock className="h-3 w-3 text-muted-foreground" />
                        <span>14:30 - Main Hangar Door</span>
                      </div>
                      <span className="text-muted-foreground">Mike T.</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <Clock className="h-3 w-3 text-muted-foreground" />
                        <span>12:15 - Terminal Entry</span>
                      </div>
                      <span className="text-muted-foreground">Sarah J.</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <Clock className="h-3 w-3 text-muted-foreground" />
                        <span>09:45 - Equipment Storage</span>
                      </div>
                      <span className="text-muted-foreground">Alex R.</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">System Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span>All Systems:</span>
                      <div className="flex items-center gap-1 text-green-600">
                        <CheckCircle2 className="h-3 w-3" />
                        <span>Active</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Total Access Points:</span>
                      <span>4</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Authorized Users:</span>
                      <span>5</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}