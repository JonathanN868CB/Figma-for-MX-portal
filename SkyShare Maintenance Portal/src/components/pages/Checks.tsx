import { useState } from 'react';
import { Wrench, Upload, MoreHorizontal, Calendar, User } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '../ui/sheet';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';

export function Checks() {
  const [selectedCheck, setSelectedCheck] = useState<any>(null);

  const checksData = [
    {
      id: 1,
      tail: 'N515RP',
      type: '14-Day Check',
      dueDate: '2025-01-20',
      status: 'due',
      assignedTo: 'Mike Johnson',
      progress: 0,
      location: 'KBOS'
    },
    {
      id: 2,
      tail: 'N963CB',
      type: '14-Day Check',
      dueDate: '2025-01-18',
      status: 'in-progress',
      assignedTo: 'Sarah Chen',
      progress: 65,
      location: 'KJFK'
    },
    {
      id: 3,
      tail: 'N428TT',
      type: '14-Day Check',
      dueDate: '2025-01-25',
      status: 'scheduled',
      assignedTo: 'David Rodriguez',
      progress: 0,
      location: 'KDCA'
    },
    {
      id: 4,
      tail: 'N892RP',
      type: '14-Day Check',
      dueDate: '2025-01-15',
      status: 'overdue',
      assignedTo: 'Mike Johnson',
      progress: 0,
      location: 'KBOS'
    },
    {
      id: 5,
      tail: 'N337SF',
      type: '14-Day Check',
      dueDate: '2025-02-01',
      status: 'scheduled',
      assignedTo: 'Lisa Park',
      progress: 0,
      location: 'KJFK'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'due': return 'bg-skyshare-warning/10 text-skyshare-warning border border-skyshare-warning/20';
      case 'overdue': return 'bg-skyshare-red/10 text-skyshare-red border border-skyshare-red/20';
      case 'in-progress': return 'bg-skyshare-blue/10 text-skyshare-blue border border-skyshare-blue/20';
      case 'scheduled': return 'bg-skyshare-grey/10 text-skyshare-grey-dark border border-skyshare-grey/20';
      case 'complete': return 'bg-skyshare-success/10 text-skyshare-success border border-skyshare-success/20';
      default: return 'bg-muted text-muted-foreground border border-border';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getDaysUntilDue = (dueDate: string) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return `${Math.abs(diffDays)} days overdue`;
    if (diffDays === 0) return 'Due today';
    if (diffDays === 1) return 'Due tomorrow';
    return `${diffDays} days`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">14-Day Checks</h1>
        <p className="text-muted-foreground">
          Track and manage mandatory 14-day aircraft inspections
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Checks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{checksData.length}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Overdue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">
              {checksData.filter(c => c.status === 'overdue').length}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Due Soon</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-skyshare-warning">
              {checksData.filter(c => c.status === 'due').length}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">In Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-skyshare-blue">
              {checksData.filter(c => c.status === 'in-progress').length}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Checks Table */}
      <Card>
        <CardHeader>
          <CardTitle>Active 14-Day Checks</CardTitle>
          <CardDescription>
            Manage inspection schedules and track completion status
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Aircraft</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead>Progress</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {checksData.map((check) => (
                <TableRow key={check.id}>
                  <TableCell className="font-medium">{check.tail}</TableCell>
                  <TableCell>{check.type}</TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span>{formatDate(check.dueDate)}</span>
                      <span className="text-xs text-muted-foreground">
                        {getDaysUntilDue(check.dueDate)}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(check.status)}>
                      {check.status.replace('-', ' ')}
                    </Badge>
                  </TableCell>
                  <TableCell>{check.assignedTo}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-skyshare-red transition-all duration-300"
                          style={{ width: `${check.progress}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground">{check.progress}%</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setSelectedCheck(check)}>
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          Edit Check
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          Mark Complete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Detail Sheet */}
      <Sheet open={!!selectedCheck} onOpenChange={() => setSelectedCheck(null)}>
        <SheetContent className="w-[400px] sm:w-[540px]">
          {selectedCheck && (
            <>
              <SheetHeader>
                <SheetTitle>14-Day Check Details</SheetTitle>
                <SheetDescription>
                  {selectedCheck.tail} • {selectedCheck.type}
                </SheetDescription>
              </SheetHeader>
              
              <div className="mt-6 space-y-6">
                {/* Basic Info */}
                <div className="space-y-3">
                  <h4 className="font-medium">Check Information</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Aircraft:</span>
                      <div className="font-medium">{selectedCheck.tail}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Location:</span>
                      <div className="font-medium">{selectedCheck.location}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Due Date:</span>
                      <div className="font-medium">{formatDate(selectedCheck.dueDate)}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Assigned To:</span>
                      <div className="font-medium">{selectedCheck.assignedTo}</div>
                    </div>
                  </div>
                </div>

                {/* Upload Evidence */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Upload className="h-4 w-4" />
                      Upload Evidence
                    </CardTitle>
                    <CardDescription>
                      Add photos, documents, and inspection reports
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="border-2 border-dashed border-muted rounded-lg p-8 text-center">
                      <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground opacity-50" />
                      <p className="text-sm text-muted-foreground mb-2">
                        Drop files here or click to browse
                      </p>
                      <Button variant="outline" size="sm">
                        Select Files
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      Supports: PDF, JPG, PNG up to 10MB each
                    </p>
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <div className="space-y-2">
                  <Button className="w-full">
                    Mark as Complete
                  </Button>
                  <Button variant="outline" className="w-full">
                    Schedule Follow-up
                  </Button>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}