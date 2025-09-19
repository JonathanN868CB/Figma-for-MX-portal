import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { mockCassCapa, CassCapa } from '../ten-or-more/cassMockData';
import { ArrowLeft, Plus, Target } from 'lucide-react';

export function CassCapaBoard() {
  const navigate = useNavigate();

  const getStatusColumns = () => {
    return [
      { status: 'Open', items: mockCassCapa.filter(c => c.status === 'Open') },
      { status: 'In Progress', items: mockCassCapa.filter(c => c.status === 'In Progress') },
      { status: 'Verify Effectiveness', items: mockCassCapa.filter(c => c.status === 'Verify Effectiveness') },
      { status: 'Closed', items: mockCassCapa.filter(c => c.status === 'Closed') }
    ];
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Open': return 'border-t-slate-500';
      case 'In Progress': return 'border-t-blue-500';
      case 'Verify Effectiveness': return 'border-t-amber-500';
      case 'Closed': return 'border-t-emerald-500';
      default: return 'border-t-slate-500';
    }
  };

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
              <h1>CAPA Board</h1>
              <p className="text-muted-foreground">
                Corrective & Preventive Actions
              </p>
            </div>
          </div>
        </div>
        <Button size="sm">
          <Plus className="h-4 w-4 mr-2" />
          New CAPA
        </Button>
      </div>

      {/* Board View */}
      <div className="grid grid-cols-4 gap-6">
        {getStatusColumns().map((column) => (
          <div key={column.status} className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium">{column.status}</h3>
              <Badge variant="outline">{column.items.length}</Badge>
            </div>
            
            <div className="space-y-3">
              {column.items.map((capa) => (
                <Card key={capa.id} className={`border-t-4 ${getStatusColor(capa.status)} cursor-pointer hover:shadow-md transition-shadow`}>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm">{capa.issueId}</CardTitle>
                      <Target className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {capa.rootCause}
                      </p>
                      <div className="flex items-center justify-between text-xs">
                        <Badge variant="outline" className="text-xs">
                          {capa.ataCode}
                        </Badge>
                        <span className="text-muted-foreground">{capa.owner}</span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Due: {new Date(capa.dueDate).toLocaleDateString()}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}