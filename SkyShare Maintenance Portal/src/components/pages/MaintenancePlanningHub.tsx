import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Plus, Plane, Calendar, Upload } from 'lucide-react';
import { BaseCard } from '../planning/BaseCard';
import { FleetKPIs } from '../planning/FleetKPIs';
import { UtilizationTable } from '../planning/UtilizationTable';
import { EngineHoursCharts } from '../planning/EngineHoursCharts';
import { DateRangeSelector } from '../planning/DateRangeSelector';
import { maintenanceBases } from '../planning/mockData';

export function MaintenancePlanningHub() {
  const navigate = useNavigate();
  const [dateRange, setDateRange] = useState({ start: '2024-09-01', end: '2024-12-31' });

  const handleBaseClick = (baseId: string) => {
    navigate(`/planning/base/${baseId}`);
  };

  const handleUtilizationRowClick = (aircraft: string) => {
    // Find the base where this aircraft is most active (mock logic)
    // In a real app, this would query the backend
    const primaryBase = 'kogd'; // Mock: most aircraft are at KOGD
    navigate(`/planning/base/${primaryBase}?aircraft=${aircraft}`);
  };

  const handleEngineBarClick = (tailNumber: string) => {
    // Similar to utilization row click
    const primaryBase = 'kogd';
    navigate(`/planning/base/${primaryBase}?aircraft=${tailNumber}`);
  };

  const handleDateChange = (startDate: string, endDate: string) => {
    setDateRange({ start: startDate, end: endDate });
    console.log('Date range changed:', startDate, 'to', endDate);
  };

  const handleImport = (type: 'gantt' | 'utilization') => {
    console.log('Importing', type, 'data for date range:', dateRange);
    // Mock success toast would show here
  };

  const handleExport = () => {
    console.log('Exporting data for date range:', dateRange);
    // Mock export functionality
  };

  const handleSearch = (searchTerm: string) => {
    console.log('Searching for:', searchTerm);
    // Mock search functionality
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-medium">Maintenance Planning — Hub</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Organize per-base Gantt charts and monitor fleet utilization targets
          </p>
        </div>
        
        <DateRangeSelector
          startDate={dateRange.start}
          endDate={dateRange.end}
          onDateChange={handleDateChange}
          onImport={handleImport}
          onExport={handleExport}
          onSearch={handleSearch}
          placeholder="Search bases, aircraft..."
        />
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="utilization" className="space-y-4">
        <TabsList>
          <TabsTrigger value="bases">Bases</TabsTrigger>
          <TabsTrigger value="utilization">Fleet Utilization</TabsTrigger>
        </TabsList>

        <TabsContent value="bases" className="space-y-4">
          {/* Base Cards Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Existing Base Cards */}
            {maintenanceBases.map(base => (
              <BaseCard
                key={base.id}
                base={base}
                onClick={() => handleBaseClick(base.id)}
              />
            ))}
            
            {/* Add New Base Card */}
            <Card className="cursor-pointer hover:shadow-lg transition-all duration-200 border-dashed border-2 border-muted-foreground/25 hover:border-primary/50">
              <CardContent className="flex flex-col items-center justify-center p-12 text-center min-h-[200px]">
                <div className="rounded-full bg-muted p-4 mb-4">
                  <Plane className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-medium mb-2">Add New Base</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Set up maintenance planning for a new location
                </p>
                <Button variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Base
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Empty State */}
          {maintenanceBases.length === 0 && (
            <div className="text-center py-12">
              <Plane className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="text-lg font-medium mb-2">No bases yet</h3>
              <p className="text-muted-foreground mb-4">
                Add your first base to start organizing maintenance planning.
              </p>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add First Base
              </Button>
            </div>
          )}
        </TabsContent>

        <TabsContent value="utilization" className="space-y-4">
          {/* KPI Cards */}
          <FleetKPIs />
          
          {/* Utilization Table */}
          <UtilizationTable onRowClick={handleUtilizationRowClick} />
          
          {/* Engine Hours Charts */}
          <EngineHoursCharts onBarClick={handleEngineBarClick} />
          
          {/* Empty State */}
          {false && ( // Always show data for now
            <div className="text-center py-12">
              <Calendar className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="text-lg font-medium mb-2">No data yet</h3>
              <p className="text-muted-foreground mb-4">
                Import an Excel sheet to populate utilization targets.
              </p>
              <Button onClick={() => handleImport('utilization')}>
                <Upload className="h-4 w-4 mr-2" />
                Import Data
              </Button>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}