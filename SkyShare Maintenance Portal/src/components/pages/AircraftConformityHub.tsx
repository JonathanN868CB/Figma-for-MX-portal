import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent } from '../ui/card';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel
} from '../ui/dropdown-menu';
import { 
  Plus, 
  Search, 
  Filter, 
  Grid3X3, 
  List,
  ChevronDown,
  Plane
} from 'lucide-react';
import { AircraftCard } from '../conformity/AircraftCard';
import { ConformityStatusChip } from '../conformity/ConformityStatusChip';
import { AvatarGroup } from '../projects/AvatarGroup';
import { Progress } from '../ui/progress';
import { mockAircraft } from '../conformity/mockData';
import { useNavigate } from 'react-router-dom';

type ViewType = 'grid' | 'list';

export function AircraftConformityHub() {
  const [currentView, setCurrentView] = useState<ViewType>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const filteredAircraft = mockAircraft.filter(aircraft => 
    aircraft.tailNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    aircraft.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
    aircraft.serialNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAircraftClick = (aircraftId: string) => {
    navigate(`/conformity/aircraft/${aircraftId}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Aircraft Conformity</h1>
          <p className="text-muted-foreground">
            Manage aircraft conformity processes and track approval progress
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          New Aircraft
        </Button>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-4 flex-wrap">
        {/* View Toggle */}
        <div className="flex items-center border rounded-lg p-1">
          <Button
            variant={currentView === 'grid' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setCurrentView('grid')}
            className="h-8"
          >
            <Grid3X3 className="h-4 w-4 mr-1" />
            Grid
          </Button>
          <Button
            variant={currentView === 'list' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setCurrentView('list')}
            className="h-8"
          >
            <List className="h-4 w-4 mr-1" />
            List
          </Button>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filters
                <ChevronDown className="h-4 w-4 ml-1" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Status</DropdownMenuLabel>
              <DropdownMenuItem>All Statuses</DropdownMenuItem>
              <DropdownMenuItem>In Progress</DropdownMenuItem>
              <DropdownMenuItem>Awaiting FAA</DropdownMenuItem>
              <DropdownMenuItem>Ready for Sign-off</DropdownMenuItem>
              <DropdownMenuItem>Approved</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuLabel>Aircraft Type</DropdownMenuLabel>
              <DropdownMenuItem>PC-12</DropdownMenuItem>
              <DropdownMenuItem>G450</DropdownMenuItem>
              <DropdownMenuItem>Citation</DropdownMenuItem>
              <DropdownMenuItem>King Air</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Search */}
        <div className="relative ml-auto min-w-[250px]">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search aircraft..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Content Grid */}
      {currentView === 'grid' ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Existing Aircraft Cards */}
          {filteredAircraft.map(aircraft => (
            <AircraftCard
              key={aircraft.id}
              aircraft={aircraft}
              onClick={() => handleAircraftClick(aircraft.id)}
            />
          ))}
          
          {/* Add New Aircraft Card */}
          <Card className="cursor-pointer hover:shadow-lg transition-all duration-200 border-dashed border-2 border-muted-foreground/25 hover:border-primary/50">
            <CardContent className="flex flex-col items-center justify-center p-12 text-center min-h-[300px]">
              <div className="rounded-full bg-muted p-4 mb-4">
                <Plane className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium mb-2">Add New Aircraft</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Start conformity process for a new aircraft
              </p>
              <Button variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                Create Aircraft
              </Button>
            </CardContent>
          </Card>
        </div>
      ) : (
        /* List View */
        <div className="border rounded-lg">
          <div className="grid grid-cols-6 gap-4 p-4 border-b bg-muted/50 font-medium text-sm">
            <div>Aircraft</div>
            <div>Type</div>
            <div>Status</div>
            <div>Progress</div>
            <div>Target Date</div>
            <div>Owners</div>
          </div>
          {filteredAircraft.map(aircraft => (
            <div 
              key={aircraft.id}
              className="grid grid-cols-6 gap-4 p-4 border-b hover:bg-muted/50 cursor-pointer transition-colors"
              onClick={() => handleAircraftClick(aircraft.id)}
            >
              <div>
                <div className="font-medium">{aircraft.tailNumber}</div>
                <div className="text-sm text-muted-foreground">S/N {aircraft.serialNumber}</div>
              </div>
              <div className="text-sm">{aircraft.type}</div>
              <div>
                <ConformityStatusChip status={aircraft.status} />
              </div>
              <div>
                <div className="text-sm font-medium">{aircraft.progressPercent}%</div>
                <Progress value={aircraft.progressPercent} className="h-1 w-16" />
              </div>
              <div className="text-sm">
                {new Date(aircraft.targetDate).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric'
                })}
              </div>
              <div>
                <AvatarGroup users={aircraft.owners} max={2} size="sm" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {filteredAircraft.length === 0 && searchQuery && (
        <div className="text-center py-12">
          <Plane className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
          <h3 className="text-lg font-medium mb-2">No aircraft found</h3>
          <p className="text-muted-foreground">
            Try adjusting your search criteria or add a new aircraft.
          </p>
        </div>
      )}
    </div>
  );
}