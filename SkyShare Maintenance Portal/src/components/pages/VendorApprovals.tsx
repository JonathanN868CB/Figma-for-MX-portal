import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { StatusChip } from '../ten-or-more/StatusChip';
import { mockVendors } from '../ten-or-more/mockData';
import { ArrowLeft, Search, Filter, Plus, Building, Users } from 'lucide-react';

export function VendorApprovals() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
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
              <Building className="h-6 w-6 text-primary" />
              <h1>Vendor Approvals (CMP)</h1>
            </div>
            <p className="text-muted-foreground">
              Continuous Maintenance Program vendor oversight
            </p>
          </div>
        </div>

        <Button size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Add Vendor
        </Button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between bg-card rounded-lg border p-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search vendors..."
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
              Active: 2
            </Badge>
            <Badge variant="outline" className="bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400">
              Pending: 1
            </Badge>
          </div>
        </div>
      </div>

      {/* Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Provider</TableHead>
              <TableHead>Capabilities</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Next C202</TableHead>
              <TableHead>Last C203</TableHead>
              <TableHead>Insurance Exp</TableHead>
              <TableHead>Personnel</TableHead>
              <TableHead>Base</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockVendors.map((vendor) => (
              <TableRow 
                key={vendor.id}
                className="cursor-pointer hover:bg-muted/50"
              >
                <TableCell className="font-medium">{vendor.name}</TableCell>
                <TableCell>
                  <div className="space-y-1">
                    {vendor.capabilities.slice(0, 2).map((capability) => (
                      <div key={capability} className="text-sm">{capability}</div>
                    ))}
                    {vendor.capabilities.length > 2 && (
                      <div className="text-xs text-muted-foreground">
                        +{vendor.capabilities.length - 2} more
                      </div>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <StatusChip status={vendor.status} />
                </TableCell>
                <TableCell>{formatDate(vendor.nextC202)}</TableCell>
                <TableCell>{formatDate(vendor.lastC203)}</TableCell>
                <TableCell>{formatDate(vendor.insuranceExpiry)}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    <span className="text-sm">{vendor.authorizedPersonnel}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="text-xs">
                    {vendor.base}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}