import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { CassEventDetailPanel } from '../ten-or-more/CassEventDetailPanel';
import { mockCassEvents, CassEvent } from '../ten-or-more/cassMockData';
import { 
  ArrowLeft, 
  Search, 
  Filter, 
  Plus, 
  FileText,
  Calendar,
  AlertTriangle,
  MoreHorizontal,
  Download
} from 'lucide-react';

export function CassEventsLog() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEvent, setSelectedEvent] = useState<CassEvent | null>(null);
  const [isDetailPanelOpen, setIsDetailPanelOpen] = useState(false);
  const [severityFilter, setSeverityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [tailFilter, setTailFilter] = useState('all');

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Hazardous': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      case 'Major': return 'bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400';
      case 'Minor': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
      default: return 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Closed': return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-400';
      case 'In Progress': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
      case 'Under Review': return 'bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400';
      case 'Open': return 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300';
      default: return 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300';
    }
  };

  const getRepeatFlags = (event: CassEvent) => {
    const flags = [];
    if (event.repeatFlag.days10) flags.push('10d');
    if (event.repeatFlag.days30) flags.push('30d');
    if (event.repeatFlag.days90) flags.push('90d');
    return flags;
  };

  const handleEventClick = (event: CassEvent) => {
    setSelectedEvent(event);
    setIsDetailPanelOpen(true);
  };

  const filteredEvents = mockCassEvents.filter(event => {
    const matchesSearch = event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.ataCode.includes(searchTerm) ||
                         event.tail.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeverity = severityFilter === 'all' || event.severity === severityFilter;
    const matchesStatus = statusFilter === 'all' || event.status === statusFilter;
    const matchesTail = tailFilter === 'all' || event.tail === tailFilter;
    
    return matchesSearch && matchesSeverity && matchesStatus && matchesTail;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/ten-or-more/cass')}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              CASS Overview
            </Button>
            <div className="border-l pl-4">
              <h1>CASS Events Log</h1>
              <p className="text-muted-foreground">
                Continuing Analysis & Surveillance Events
              </p>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button size="sm">
            <Plus className="h-4 w-4 mr-2" />
            New Event
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center justify-between bg-card rounded-lg border p-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search events..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 w-80"
            />
          </div>

          <Select value={tailFilter} onValueChange={setTailFilter}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Tail" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Tails</SelectItem>
              <SelectItem value="N868CB">N868CB</SelectItem>
              <SelectItem value="N515RP">N515RP</SelectItem>
              <SelectItem value="N963CB">N963CB</SelectItem>
            </SelectContent>
          </Select>

          <Select value={severityFilter} onValueChange={setSeverityFilter}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Severity" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Severity</SelectItem>
              <SelectItem value="Hazardous">Hazardous</SelectItem>
              <SelectItem value="Major">Major</SelectItem>
              <SelectItem value="Minor">Minor</SelectItem>
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Open">Open</SelectItem>
              <SelectItem value="In Progress">In Progress</SelectItem>
              <SelectItem value="Under Review">Under Review</SelectItem>
              <SelectItem value="Closed">Closed</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            More
          </Button>
        </div>

        <div className="text-sm text-muted-foreground">
          {filteredEvents.length} of {mockCassEvents.length} events
        </div>
      </div>

      {/* Events Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Event ID</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Tail</TableHead>
              <TableHead>FH @ Event</TableHead>
              <TableHead>FC @ Event</TableHead>
              <TableHead>ATA</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Discovery Phase</TableHead>
              <TableHead>Severity</TableHead>
              <TableHead>Deferred?</TableHead>
              <TableHead>Repeat Flag</TableHead>
              <TableHead>Root Cause</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Evidence</TableHead>
              <TableHead>GMM Reference</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredEvents.map((event) => {
              const repeatFlags = getRepeatFlags(event);
              
              return (
                <TableRow 
                  key={event.id}
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => handleEventClick(event)}
                >
                  <TableCell className="font-mono text-sm">{event.id}</TableCell>
                  <TableCell>{formatDate(event.eventDate)}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="font-mono text-xs">
                      {event.tail}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono text-sm">
                    {event.flightHours.toFixed(1)}
                  </TableCell>
                  <TableCell className="font-mono text-sm">
                    {event.flightCycles}
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-mono text-sm">{event.ataCode}</div>
                      <div className="text-xs text-muted-foreground max-w-32 truncate">
                        {event.ataDescription}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="max-w-48 truncate" title={event.description}>
                      {event.description}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="text-xs">
                      {event.discoveryPhase}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={getSeverityColor(event.severity)}>
                      {event.severity}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {event.isDeferred ? (
                      <Badge variant="outline" className="text-xs font-mono">
                        {event.melDmiNumber}
                      </Badge>
                    ) : (
                      <span className="text-muted-foreground text-sm">No</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {repeatFlags.length > 0 ? (
                      <div className="flex gap-1">
                        {repeatFlags.map((flag) => (
                          <Badge key={flag} variant="destructive" className="text-xs">
                            {flag}
                          </Badge>
                        ))}
                      </div>
                    ) : (
                      <span className="text-muted-foreground text-sm">—</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="max-w-24 truncate" title={event.rootCauseCode}>
                      {event.rootCauseCode}
                    </div>
                  </TableCell>
                  <TableCell>{event.owner}</TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(event.status)}>
                      {event.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <FileText className="h-3 w-3" />
                      <span className="text-xs">{event.evidenceCount}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-xs text-muted-foreground max-w-32 truncate">
                      {event.gmmReference}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Additional actions menu
                      }}
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Card>

      {/* Event Detail Panel */}
      <CassEventDetailPanel
        event={selectedEvent}
        isOpen={isDetailPanelOpen}
        onClose={() => {
          setIsDetailPanelOpen(false);
          setSelectedEvent(null);
        }}
      />
    </div>
  );
}