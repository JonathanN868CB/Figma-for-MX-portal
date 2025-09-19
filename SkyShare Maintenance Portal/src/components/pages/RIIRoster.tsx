import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { StatusChip } from '../ten-or-more/StatusChip';
import { mockRIIInspectors } from '../ten-or-more/mockData';
import { ArrowLeft, Search, Filter, Plus, FileText, ShieldCheck, Bell } from 'lucide-react';

export function RIIRoster() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getExpiryStatus = (expiryDate: string) => {
    const expiry = new Date(expiryDate);
    const now = new Date();
    const daysUntilExpiry = Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysUntilExpiry < 0) return 'overdue';
    if (daysUntilExpiry <= 30) return 'due';
    return 'current';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/ten-or-more')}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Hub
          </Button>
          
          <div className="border-l pl-4">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-6 w-6 text-primary" />
              <h1>RII Inspector Roster</h1>
            </div>
            <p className="text-muted-foreground">
              Required Inspection Item inspector certifications and currency
            </p>
          </div>
        </div>

        <Button size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Add Inspector
        </Button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between bg-card rounded-lg border p-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search inspectors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 w-64"
            />
          </div>
          
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex gap-2 text-sm">
            <Badge variant="outline" className="bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400">
              Current: 2
            </Badge>
            <Badge variant="outline" className="bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400">
              Due 30d: 1
            </Badge>
            <Badge variant="outline" className="bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400">
              Overdue: 0
            </Badge>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="roster" className="space-y-4">
        <TabsList>
          <TabsTrigger value="roster">Roster</TabsTrigger>
          <TabsTrigger value="alerting">
            <Bell className="h-4 w-4 mr-2" />
            Alerting
          </TabsTrigger>
        </TabsList>

        <TabsContent value="roster">
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Cert#</TableHead>
                  <TableHead>Ratings</TableHead>
                  <TableHead>Authorized Aircraft</TableHead>
                  <TableHead>Authorized Systems</TableHead>
                  <TableHead>Effective</TableHead>
                  <TableHead>Expiry</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Base</TableHead>
                  <TableHead>Evidence</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockRIIInspectors.map((inspector) => {
                  const status = getExpiryStatus(inspector.expiry);
                  
                  return (
                    <TableRow 
                      key={inspector.id}
                      className="cursor-pointer hover:bg-muted/50"
                    >
                      <TableCell className="font-medium">{inspector.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs font-mono">
                          {inspector.certNumber}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {inspector.ratings.map((rating) => (
                            <Badge key={rating} variant="secondary" className="text-xs">
                              {rating}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          {inspector.authorizedAircraft.map((aircraft) => (
                            <div key={aircraft} className="text-sm">{aircraft}</div>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          {inspector.authorizedSystems.slice(0, 2).map((system) => (
                            <div key={system} className="text-sm">{system}</div>
                          ))}
                          {inspector.authorizedSystems.length > 2 && (
                            <div className="text-xs text-muted-foreground">
                              +{inspector.authorizedSystems.length - 2} more
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>{formatDate(inspector.effective)}</TableCell>
                      <TableCell>
                        <div className={status === 'due' || status === 'overdue' ? 'text-amber-600 dark:text-amber-400' : ''}>
                          {formatDate(inspector.expiry)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <StatusChip status={status} />
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs">
                          {inspector.base}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <FileText className="h-3 w-3" />
                          <span className="text-xs">{inspector.evidenceFiles}</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="alerting">
          <Card>
            <div className="p-6">
              <h3 className="font-semibold mb-4">Upcoming RII Expiry Alerts</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-800">
                  <div>
                    <div className="font-medium text-amber-800 dark:text-amber-400">J. Smith - Expiring in 7 days</div>
                    <div className="text-sm text-amber-600 dark:text-amber-500">Due: Oct 27, 2024</div>
                  </div>
                  <Badge variant="outline" className="bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400">
                    Warning
                  </Badge>
                </div>
                
                <div className="text-center py-8 text-muted-foreground">
                  <Bell className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <div className="font-medium">No other upcoming expiries</div>
                  <div className="text-sm">All other RII certifications are current</div>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}