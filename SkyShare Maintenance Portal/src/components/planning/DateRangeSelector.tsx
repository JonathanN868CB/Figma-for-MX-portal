import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Calendar, Download, Upload, Search } from 'lucide-react';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '../ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

interface DateRangeSelectorProps {
  startDate?: string;
  endDate?: string;
  onDateChange?: (startDate: string, endDate: string) => void;
  onImport?: (type: 'gantt' | 'utilization') => void;
  onExport?: () => void;
  onSearch?: (searchTerm: string) => void;
  placeholder?: string;
  showSearch?: boolean;
  className?: string;
}

export function DateRangeSelector({
  startDate = '2024-09-01',
  endDate = '2024-12-31',
  onDateChange,
  onImport,
  onExport,
  onSearch,
  placeholder = 'Search...',
  showSearch = true,
  className = ''
}: DateRangeSelectorProps) {
  const [showImportDialog, setShowImportDialog] = useState(false);
  const [importTab, setImportTab] = useState<'gantt' | 'utilization'>('gantt');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentStartDate, setCurrentStartDate] = useState(startDate);
  const [currentEndDate, setCurrentEndDate] = useState(endDate);

  const handleStartDateChange = (date: string) => {
    setCurrentStartDate(date);
    onDateChange?.(date, currentEndDate);
  };

  const handleEndDateChange = (date: string) => {
    setCurrentEndDate(date);
    onDateChange?.(currentStartDate, date);
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    onSearch?.(value);
  };

  const handleImport = () => {
    onImport?.(importTab);
    setShowImportDialog(false);
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Date Range Inputs */}
      <div className="flex items-center gap-2 border rounded-md px-3 py-2 bg-background">
        <Calendar className="h-4 w-4 text-muted-foreground" />
        <Input
          type="date"
          value={currentStartDate}
          onChange={(e) => handleStartDateChange(e.target.value)}
          className="w-24 border-none bg-transparent px-0 py-0 h-auto focus-visible:ring-0 focus-visible:ring-offset-0 text-sm"
        />
        <span className="text-muted-foreground text-sm">to</span>
        <Input
          type="date"
          value={currentEndDate}
          onChange={(e) => handleEndDateChange(e.target.value)}
          className="w-24 border-none bg-transparent px-0 py-0 h-auto focus-visible:ring-0 focus-visible:ring-offset-0 text-sm"
        />
      </div>

      {/* Import Button with Dialog */}
      <Dialog open={showImportDialog} onOpenChange={setShowImportDialog}>
        <DialogTrigger asChild>
          <Button variant="outline" size="sm" className="h-9 px-3">
            <Upload className="h-4 w-4 mr-1" />
            Import
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Import Data</DialogTitle>
            <DialogDescription>
              Import Gantt charts or utilization data from Excel/CSV files
            </DialogDescription>
          </DialogHeader>
          
          <Tabs value={importTab} onValueChange={(value) => setImportTab(value as 'gantt' | 'utilization')}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="gantt">Gantt</TabsTrigger>
              <TabsTrigger value="utilization">Utilization</TabsTrigger>
            </TabsList>
            
            <TabsContent value="gantt" className="space-y-4">
              <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-1">
                  Drag and drop your file here
                </p>
                <p className="text-xs text-muted-foreground">
                  Expected columns: Tail, Task, Start, End, Status, Base
                </p>
                <Button variant="outline" size="sm" className="mt-3">
                  Browse Files
                </Button>
              </div>
            </TabsContent>
            
            <TabsContent value="utilization" className="space-y-4">
              <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-1">
                  Drag and drop your file here
                </p>
                <p className="text-xs text-muted-foreground">
                  Expected columns: Aircraft, Dates, Targets, Hours, Status
                </p>
                <Button variant="outline" size="sm" className="mt-3">
                  Browse Files
                </Button>
              </div>
            </TabsContent>
          </Tabs>
          
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowImportDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleImport}>
              Import
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Export Button */}
      <Button variant="outline" size="sm" onClick={onExport} className="h-9 px-3">
        <Download className="h-4 w-4 mr-1" />
        Export
      </Button>

      {/* Search Field */}
      {showSearch && (
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={placeholder}
            value={searchTerm}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="pl-9 w-48 h-9"
          />
        </div>
      )}
    </div>
  );
}