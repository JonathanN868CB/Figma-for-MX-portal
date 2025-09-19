import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { StatusChip } from '../ten-or-more/StatusChip';
import { mockTrainingRecords } from '../ten-or-more/mockData';
import { ArrowLeft, Search, Filter, Plus, GraduationCap } from 'lucide-react';

export function TrainingMatrix() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  // Group training records by employee
  const groupedRecords = mockTrainingRecords.reduce((acc, record) => {
    const key = `${record.employeeId}-${record.role}`;
    if (!acc[key]) {
      acc[key] = {
        employeeId: record.employeeId,
        employeeName: record.employeeName,
        role: record.role,
        courses: []
      };
    }
    acc[key].courses.push(record);
    return acc;
  }, {} as Record<string, any>);

  const employees = Object.values(groupedRecords);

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
              <GraduationCap className="h-6 w-6 text-primary" />
              <h1>Training Matrix</h1>
            </div>
            <p className="text-muted-foreground">
              Role-based training requirements and compliance
            </p>
          </div>
        </div>

        <Button size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Add Training Record
        </Button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between bg-card rounded-lg border p-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search employees..."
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
              Current: 7
            </Badge>
            <Badge variant="outline" className="bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400">
              Due: 1
            </Badge>
            <Badge variant="outline" className="bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400">
              Overdue: 1
            </Badge>
          </div>
        </div>
      </div>

      {/* Training Matrix */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Employee</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>RII Initial</TableHead>
              <TableHead>RII Recurrent</TableHead>
              <TableHead>CAMP Overview</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {employees.map((employee) => (
              <TableRow key={`${employee.employeeId}-${employee.role}`}>
                <TableCell className="font-medium">{employee.employeeName}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="text-xs">
                    {employee.role}
                  </Badge>
                </TableCell>
                {['RII Initial', 'RII Recurrent', 'CAMP Overview'].map((courseName) => {
                  const courseRecord = employee.courses.find((c: any) => c.course === courseName);
                  
                  return (
                    <TableCell key={courseName}>
                      {courseRecord ? (
                        <div className="space-y-1">
                          <StatusChip status={courseRecord.status} />
                          <div className="text-xs text-muted-foreground">
                            {courseRecord.status === 'current' && courseRecord.completedDate
                              ? `Completed ${new Date(courseRecord.completedDate).toLocaleDateString()}`
                              : courseRecord.dueDate
                              ? `Due ${new Date(courseRecord.dueDate).toLocaleDateString()}`
                              : ''}
                          </div>
                        </div>
                      ) : (
                        <div className="text-xs text-muted-foreground">Not required</div>
                      )}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}