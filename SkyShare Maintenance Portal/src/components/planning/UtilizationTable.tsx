import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '../ui/table';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '../ui/dropdown-menu';
import { ArrowUpDown, Filter, Search } from 'lucide-react';
import { UtilizationStatusChip } from './UtilizationStatusChip';
import { utilizationTargets, referenceUtilizationTargets, UtilizationTarget } from './mockData';
import { cn } from '../ui/utils';

interface UtilizationTableProps {
  onRowClick?: (aircraft: string) => void;
}

export function UtilizationTable({ onRowClick }: UtilizationTableProps) {
  const [sortBy, setSortBy] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [searchTerm, setSearchTerm] = useState('');

  const handleSort = (field: string) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: '2-digit'
    });
  };

  const formatNumber = (num: number, decimals = 1) => {
    return num.toFixed(decimals);
  };

  const getDeviationColor = (deviation: number) => {
    if (Math.abs(deviation) <= 5) return 'text-skyshare-success';
    if (Math.abs(deviation) <= 15) return 'text-skyshare-warning';
    return 'text-skyshare-red';
  };

  const TableRowComponent = ({ target, isClickable = true }: { target: UtilizationTarget; isClickable?: boolean }) => (
    <TableRow 
      className={cn(
        isClickable && 'cursor-pointer hover:bg-muted/50'
      )}
      onClick={() => isClickable && onRowClick?.(target.aircraft)}
    >
      <TableCell className="font-medium">{target.aircraft}</TableCell>
      <TableCell>{formatDate(target.currentDate)}</TableCell>
      <TableCell>
        <UtilizationStatusChip status={target.targetStatus} />
      </TableCell>
      <TableCell className="text-right">{formatNumber(target.utilization90Day)}</TableCell>
      <TableCell className="text-right">{formatNumber(target.utilization60Day)}</TableCell>
      <TableCell className="text-right">{formatNumber(target.utilization30Day)}</TableCell>
      <TableCell className="text-right">{formatNumber(target.targetAvgMonth)}</TableCell>
      <TableCell className={cn("text-right", getDeviationColor(target.deviation30Day))}>
        {target.deviation30Day > 0 ? '+' : ''}{formatNumber(target.deviation30Day)}
      </TableCell>
      <TableCell className={cn("text-right", getDeviationColor(target.deviation60Day))}>
        {target.deviation60Day > 0 ? '+' : ''}{formatNumber(target.deviation60Day)}
      </TableCell>
      <TableCell className={cn("text-right", getDeviationColor(target.deviation90Day))}>
        {target.deviation90Day > 0 ? '+' : ''}{formatNumber(target.deviation90Day)}
      </TableCell>
      <TableCell>{formatDate(target.calendarTarget)}</TableCell>
      <TableCell className="text-right">{formatNumber(target.afttYearStart)}</TableCell>
      <TableCell className="text-right">{formatNumber(target.hours2025)}</TableCell>
      <TableCell className="text-right">{formatNumber(target.targetMetric2025)}</TableCell>
      <TableCell className="text-right">{formatNumber(target.currentAftt)}</TableCell>
      <TableCell className="text-right">{formatNumber(target.afttTarget)}</TableCell>
      <TableCell className={cn(
        "text-right font-medium",
        target.hoursRemaining < 0 ? 'text-skyshare-red' : 
        target.hoursRemaining < 50 ? 'text-skyshare-warning' : 'text-foreground'
      )}>
        {target.hoursRemaining < 0 ? '' : ''}{formatNumber(target.hoursRemaining)}
      </TableCell>
      <TableCell className="text-right">{target.daysToTarget}</TableCell>
      <TableCell>{target.targetTask}</TableCell>
      <TableCell>{target.note || '—'}</TableCell>
      <TableCell>{formatDate(target.contractEnds)}</TableCell>
      <TableCell className={cn(
        "text-right",
        target.contractDaysRemaining < 90 ? 'text-skyshare-red' :
        target.contractDaysRemaining < 180 ? 'text-skyshare-warning' : 'text-foreground'
      )}>
        {target.contractDaysRemaining}
      </TableCell>
    </TableRow>
  );

  return (
    <div className="space-y-4">
      {/* Table Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium">SkyShare Utilization Targets 09/15/25</h3>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search aircraft..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8 w-48"
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>All Status</DropdownMenuItem>
              <DropdownMenuItem>On Track</DropdownMenuItem>
              <DropdownMenuItem>High</DropdownMenuItem>
              <DropdownMenuItem>Low</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        <Badge variant="outline">Target status: All</Badge>
        <Badge variant="outline">Aircraft type: All</Badge>
      </div>

      {/* Table */}
      <div className="border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="sticky left-0 bg-muted/50 border-r">Aircraft</TableHead>
                <TableHead>Current date</TableHead>
                <TableHead>Utilization target</TableHead>
                <TableHead className="text-right">90-day util</TableHead>
                <TableHead className="text-right">60-day util</TableHead>
                <TableHead className="text-right">30-day util</TableHead>
                <TableHead className="text-right">Target avg/month</TableHead>
                <TableHead className="text-right">30-day dev</TableHead>
                <TableHead className="text-right">60-day dev</TableHead>
                <TableHead className="text-right">90-day dev</TableHead>
                <TableHead>Calendar target</TableHead>
                <TableHead className="text-right">AFTT year start</TableHead>
                <TableHead className="text-right">2025 hours</TableHead>
                <TableHead className="text-right">Target metric 2025</TableHead>
                <TableHead className="text-right">Current AFTT</TableHead>
                <TableHead className="text-right">AFTT target</TableHead>
                <TableHead className="text-right">Hours remaining</TableHead>
                <TableHead className="text-right">Days to target</TableHead>
                <TableHead>Target task</TableHead>
                <TableHead>Note</TableHead>
                <TableHead>Contract ends</TableHead>
                <TableHead className="text-right">Contract days remaining</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {utilizationTargets.map((target) => (
                <TableRowComponent key={target.id} target={target} />
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Reference Section */}
        <div className="border-t bg-muted/30">
          <div className="px-4 py-2">
            <span className="text-sm font-medium text-muted-foreground">For reference only</span>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <Table>
            <TableBody>
              {referenceUtilizationTargets.map((target) => (
                <TableRowComponent key={target.id} target={target} isClickable={false} />
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}