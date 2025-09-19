import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { mockRTSSigners } from '../ten-or-more/mockData';
import { ArrowLeft, Search, Filter, Plus, FileText, Stamp } from 'lucide-react';

export function RTSAuthorizations() {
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
              <Stamp className="h-6 w-6 text-primary" />
              <h1>RTS Authorizations</h1>
            </div>
            <p className="text-muted-foreground">
              Return to Service authorization matrix
            </p>
          </div>
        </div>

        <Button size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Add Authorization
        </Button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between bg-card rounded-lg border p-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search signers..."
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
      </div>

      {/* Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Cert# / Ratings</TableHead>
              <TableHead>Scope</TableHead>
              <TableHead>Effective</TableHead>
              <TableHead>Last RTS</TableHead>
              <TableHead>Base</TableHead>
              <TableHead>Evidence</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockRTSSigners.map((signer) => (
              <TableRow 
                key={signer.id}
                className="cursor-pointer hover:bg-muted/50"
              >
                <TableCell className="font-medium">{signer.name}</TableCell>
                <TableCell>
                  <div className="space-y-1">
                    <Badge variant="outline" className="text-xs font-mono">
                      {signer.certNumber}
                    </Badge>
                    <div className="flex flex-wrap gap-1">
                      {signer.ratings.map((rating) => (
                        <Badge key={rating} variant="secondary" className="text-xs">
                          {rating}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="space-y-1">
                    {signer.scope.map((scope) => (
                      <div key={scope} className="text-sm">{scope}</div>
                    ))}
                  </div>
                </TableCell>
                <TableCell>{formatDate(signer.effective)}</TableCell>
                <TableCell>{formatDate(signer.lastRTS)}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="text-xs">
                    {signer.base}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <FileText className="h-3 w-3" />
                    <span className="text-xs">{signer.evidenceFiles}</span>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}