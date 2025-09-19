import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { ShieldCheck, AlertTriangle, CheckCircle, Clock, Users, Wrench } from 'lucide-react';

export function MaintenanceControl() {
  return (
    <div className="space-y-6">
      <div>
        <h1>Maintenance Control</h1>
        <p className="text-muted-foreground">
          Monitor and control ongoing maintenance operations in real-time
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="flex items-center p-6">
            <ShieldCheck className="h-8 w-8 text-skyshare-success mr-4" />
            <div>
              <p className="text-2xl font-medium">12</p>
              <p className="text-sm text-muted-foreground">Active Tasks</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center p-6">
            <Clock className="h-8 w-8 text-skyshare-warning mr-4" />
            <div>
              <p className="text-2xl font-medium">3</p>
              <p className="text-sm text-muted-foreground">Pending Approval</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center p-6">
            <AlertTriangle className="h-8 w-8 text-skyshare-red mr-4" />
            <div>
              <p className="text-2xl font-medium">1</p>
              <p className="text-sm text-muted-foreground">Critical Issues</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center p-6">
            <CheckCircle className="h-8 w-8 text-skyshare-success mr-4" />
            <div>
              <p className="text-2xl font-medium">8</p>
              <p className="text-sm text-muted-foreground">Completed Today</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Active Maintenance Operations</CardTitle>
            <CardDescription>
              Real-time status of ongoing maintenance work
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <Wrench className="h-5 w-5 text-skyshare-blue" />
                  <div>
                    <p className="font-medium">N123AB - Engine Inspection</p>
                    <p className="text-sm text-muted-foreground">Hangar 2 • Tech: John Smith</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge className="bg-skyshare-warning/10 text-skyshare-warning">In Progress</Badge>
                  <p className="text-xs text-muted-foreground mt-1">Est. 2hr remaining</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <Wrench className="h-5 w-5 text-skyshare-blue" />
                  <div>
                    <p className="font-medium">N456CD - Avionics Check</p>
                    <p className="text-sm text-muted-foreground">Hangar 1 • Tech: Sarah Johnson</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge className="bg-skyshare-red/10 text-skyshare-red">AOG</Badge>
                  <p className="text-xs text-muted-foreground mt-1">Parts pending</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <Wrench className="h-5 w-5 text-skyshare-blue" />
                  <div>
                    <p className="font-medium">N789EF - Line Maintenance</p>
                    <p className="text-sm text-muted-foreground">Gate 5 • Tech: Mike Wilson</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge className="bg-skyshare-success/10 text-skyshare-success">Near Complete</Badge>
                  <p className="text-xs text-muted-foreground mt-1">30min remaining</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Resource Monitoring</CardTitle>
            <CardDescription>
              Current status of maintenance resources
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Technician Utilization</span>
                  <span className="text-sm text-muted-foreground">80%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-skyshare-blue h-2 rounded-full" style={{ width: '80%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Hangar Capacity</span>
                  <span className="text-sm text-muted-foreground">75%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-skyshare-success h-2 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Parts Availability</span>
                  <span className="text-sm text-muted-foreground">92%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-skyshare-success h-2 rounded-full" style={{ width: '92%' }}></div>
                </div>
              </div>

              <div className="pt-4 space-y-2">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-skyshare-blue" />
                  <span className="text-sm">12 technicians on shift</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-skyshare-success" />
                  <span className="text-sm">All safety protocols active</span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-skyshare-warning" />
                  <span className="text-sm">1 priority task requires attention</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Control Actions</CardTitle>
          <CardDescription>
            Quick actions for maintenance control operations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            <Button className="h-auto p-4 flex-col">
              <ShieldCheck className="h-6 w-6 mb-2" />
              <span>Start Task</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex-col">
              <Clock className="h-6 w-6 mb-2" />
              <span>Update Status</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex-col">
              <AlertTriangle className="h-6 w-6 mb-2" />
              <span>Report Issue</span>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex-col">
              <CheckCircle className="h-6 w-6 mb-2" />
              <span>Complete Task</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}