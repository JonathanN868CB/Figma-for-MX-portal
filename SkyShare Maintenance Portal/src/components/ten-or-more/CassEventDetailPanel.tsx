import { useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '../ui/sheet';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Separator } from '../ui/separator';
import { WatchToggle } from '../notifications/WatchToggle';
import { RelationChip } from '../notifications/RelationChip';
import { CassEvent } from './cassMockData';
import { 
  MoreHorizontal, 
  Calendar, 
  User, 
  FileText, 
  AlertTriangle,
  Clock,
  CheckCircle,
  X
} from 'lucide-react';

interface CassEventDetailPanelProps {
  event: CassEvent | null;
  isOpen: boolean;
  onClose: () => void;
}

export function CassEventDetailPanel({ event, isOpen, onClose }: CassEventDetailPanelProps) {
  const [isWatching, setIsWatching] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [gmmReference, setGmmReference] = useState(event?.gmmReference || 'GMM §15.2 — Event Analysis');
  const [linkedRecords, setLinkedRecords] = useState([
    { type: 'workpack', id: event?.linkedWorkpackage || '', name: event?.linkedWorkpackage || 'WP-2024-045' },
    { type: 'vendor', id: event?.linkedVendor || '', name: event?.linkedVendor || 'Western Aircraft Services' }
  ].filter(record => record.id));

  if (!event) return null;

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

  const getRepeatFlags = () => {
    const flags = [];
    if (event.repeatFlag.days10) flags.push('10d');
    if (event.repeatFlag.days30) flags.push('30d');
    if (event.repeatFlag.days90) flags.push('90d');
    return flags;
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="sm:max-w-2xl overflow-y-auto">
        <SheetHeader className="space-y-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <SheetTitle className="text-lg pr-8">
                CASS Event {event.id}
              </SheetTitle>
              <SheetDescription className="mt-1">
                {event.ataCode} • {event.ataDescription}
              </SheetDescription>
            </div>
            <div className="flex items-center gap-2">
              <WatchToggle
                isWatching={isWatching}
                isMuted={isMuted}
                onToggleWatch={() => setIsWatching(!isWatching)}
                onToggleMute={() => setIsMuted(!isMuted)}
                showLabel={false}
                size="sm"
              />
              <Badge className={getStatusColor(event.status)}>
                {event.status}
              </Badge>
              <Button variant="ghost" size="sm">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </SheetHeader>

        <div className="space-y-6 mt-6">
          {/* Key Information */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="gmmReference">GMM Reference</Label>
                <Input
                  id="gmmReference"
                  value={gmmReference}
                  onChange={(e) => setGmmReference(e.target.value)}
                  placeholder="GMM §15.2 — Event Analysis"
                />
              </div>
              <div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                  <User className="h-4 w-4" />
                  Owner
                </div>
                <div className="font-medium">{event.owner}</div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                  <Calendar className="h-4 w-4" />
                  Event Date
                </div>
                <div className="font-medium">{formatDate(event.eventDate)}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Flight Hours</div>
                <div className="font-medium">{event.flightHours.toFixed(1)}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Flight Cycles</div>
                <div className="font-medium">{event.flightCycles}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Tail Number</div>
                <Badge variant="outline" className="font-mono">{event.tail}</Badge>
              </div>
              <div>
                <div className="text-sm text-muted-foreground mb-1">Discovery Phase</div>
                <Badge variant="secondary">{event.discoveryPhase}</Badge>
              </div>
            </div>

            <div className="flex gap-4 items-center">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Severity</div>
                <Badge className={getSeverityColor(event.severity)}>
                  {event.severity}
                </Badge>
              </div>

              {event.isDeferred && (
                <div>
                  <div className="text-sm text-muted-foreground mb-1">MEL/DMI</div>
                  <Badge variant="outline" className="font-mono">
                    {event.melDmiNumber}
                  </Badge>
                </div>
              )}

              {getRepeatFlags().length > 0 && (
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Repeat Flags</div>
                  <div className="flex gap-1">
                    {getRepeatFlags().map((flag) => (
                      <Badge key={flag} variant="destructive" className="text-xs">
                        {flag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <Separator />

          {/* Description and Analysis */}
          <div className="space-y-4">
            <div>
              <Label>Event Description</Label>
              <Textarea
                value={event.description}
                readOnly
                className="mt-1 bg-muted/30"
              />
            </div>

            <div>
              <Label>Root Cause Code</Label>
              <Input
                value={event.rootCauseCode}
                readOnly
                className="mt-1 bg-muted/30"
              />
            </div>

            <div>
              <Label>Corrective Action</Label>
              <Textarea
                value={event.correctiveAction}
                readOnly
                className="mt-1 bg-muted/30"
              />
            </div>

            <div>
              <Label>Preventive Action</Label>
              <Textarea
                value={event.preventiveAction}
                readOnly
                className="mt-1 bg-muted/30"
              />
            </div>
          </div>

          <Separator />

          {/* Linked Records */}
          {linkedRecords.length > 0 && (
            <div>
              <div className="text-sm text-muted-foreground mb-2">Linked Records</div>
              <div className="flex flex-wrap gap-2">
                {linkedRecords.map((record, index) => (
                  <RelationChip
                    key={index}
                    type={record.type as any}
                    name={record.name}
                    onClick={() => console.log('Opening linked record:', record)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Sign-offs */}
          <div>
            <div className="text-sm text-muted-foreground mb-3">Required Sign-offs</div>
            <div className="grid grid-cols-2 gap-3">
              {event.signoffs.dom && (
                <div className="flex items-center gap-2 p-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-md">
                  <CheckCircle className="h-4 w-4 text-emerald-600" />
                  <div className="text-sm">
                    <div className="font-medium">DOM</div>
                    <div className="text-xs text-muted-foreground">
                      {event.signoffs.dom.name} • {formatDate(event.signoffs.dom.date)}
                    </div>
                  </div>
                </div>
              )}

              {event.signoffs.cassManager && (
                <div className="flex items-center gap-2 p-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-md">
                  <CheckCircle className="h-4 w-4 text-emerald-600" />
                  <div className="text-sm">
                    <div className="font-medium">CASS Manager</div>
                    <div className="text-xs text-muted-foreground">
                      {event.signoffs.cassManager.name} • {formatDate(event.signoffs.cassManager.date)}
                    </div>
                  </div>
                </div>
              )}

              {event.signoffs.qa && (
                <div className="flex items-center gap-2 p-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-md">
                  <CheckCircle className="h-4 w-4 text-emerald-600" />
                  <div className="text-sm">
                    <div className="font-medium">QA</div>
                    <div className="text-xs text-muted-foreground">
                      {event.signoffs.qa.name} • {formatDate(event.signoffs.qa.date)}
                    </div>
                  </div>
                </div>
              )}

              {!event.signoffs.mxControl && (
                <div className="flex items-center gap-2 p-2 bg-amber-50 dark:bg-amber-900/20 rounded-md">
                  <Clock className="h-4 w-4 text-amber-600" />
                  <div className="text-sm">
                    <div className="font-medium">MX Control</div>
                    <div className="text-xs text-muted-foreground">Pending</div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Evidence */}
          <div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
              <FileText className="h-4 w-4" />
              Evidence ({event.evidenceCount} files)
            </div>
            <div className="space-y-2">
              {Array.from({ length: event.evidenceCount }).map((_, i) => (
                <div key={i} className="flex items-center gap-3 p-2 bg-muted/30 rounded-md">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <div className="flex-1">
                    <div className="text-sm font-medium">
                      Event_Evidence_{i + 1}.pdf
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Uploaded {i + 1} days ago
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}