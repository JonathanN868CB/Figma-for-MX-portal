import { Plane, Lock, MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';

export function Aircraft() {
  const aircraftData = [
    {
      tail: 'N515RP',
      type: 'Citation CJ3+',
      base: 'KBOS',
      status: 'active',
      lastInspection: '2024-12-15',
      hours: 1247,
      secured: false
    },
    {
      tail: 'N963CB',
      type: 'Gulfstream G550',
      base: 'KJFK',
      status: 'maintenance',
      lastInspection: '2024-11-28',
      hours: 2156,
      secured: true
    },
    {
      tail: 'N428TT',
      type: 'King Air 350',
      base: 'KDCA',
      status: 'active',
      lastInspection: '2025-01-02',
      hours: 892,
      secured: false
    },
    {
      tail: 'N892RP',
      type: 'Citation Latitude',
      base: 'KBOS',
      status: 'scheduled',
      lastInspection: '2024-10-14',
      hours: 1654,
      secured: true
    },
    {
      tail: 'N337SF',
      type: 'Phenom 300',
      base: 'KJFK',
      status: 'active',
      lastInspection: '2024-12-22',
      hours: 743,
      secured: false
    },
    {
      tail: 'N721PX',
      type: 'Citation X+',
      base: 'KDCA',
      status: 'active',
      lastInspection: '2024-11-15',
      hours: 1932,
      secured: false
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-skyshare-success/10 text-skyshare-success border border-skyshare-success/20';
      case 'maintenance': return 'bg-skyshare-red/10 text-skyshare-red border border-skyshare-red/20';
      case 'scheduled': return 'bg-skyshare-grey/10 text-skyshare-grey-dark border border-skyshare-grey/20';
      default: return 'bg-muted text-muted-foreground border border-border';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Aircraft Directory</h1>
        <p className="text-muted-foreground">
          Fleet overview and aircraft information
        </p>
      </div>

      {/* Aircraft Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {aircraftData.map((aircraft) => (
          <Card key={aircraft.tail} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-skyshare-red/20">
                    <Plane className="h-5 w-5 text-skyshare-red" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{aircraft.tail}</CardTitle>
                    <p className="text-sm text-muted-foreground">{aircraft.type}</p>
                  </div>
                </div>
                {aircraft.secured && (
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger>
                        <Lock className="h-4 w-4 text-muted-foreground" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Secure fields - Admin only</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{aircraft.base}</span>
                </div>
                <Badge className={getStatusColor(aircraft.status)}>
                  {aircraft.status}
                </Badge>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Hours:</span>
                  <span>{aircraft.hours.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last Inspection:</span>
                  <span>{new Date(aircraft.lastInspection).toLocaleDateString()}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Aircraft</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{aircraftData.length}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-skyshare-success">
              {aircraftData.filter(a => a.status === 'active').length}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">In Maintenance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-skyshare-warning">
              {aircraftData.filter(a => a.status === 'maintenance').length}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Scheduled</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-skyshare-blue">
              {aircraftData.filter(a => a.status === 'scheduled').length}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}