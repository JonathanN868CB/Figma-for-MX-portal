import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { ChipBar } from '../ChipBar';
import { AircraftCard } from '../ten-or-more/AircraftCard';
import { mockAircraft, kpiData, Aircraft } from '../ten-or-more/mockData';
import { 
  Search, 
  Filter, 
  Download, 
  Users, 
  Calendar,
  AlertTriangle,
  ClipboardCheck,
  ShieldCheck,
  Stamp,
  Building,
  GraduationCap,
  Activity,
  FileText,
  Settings2,
  Package,
  Scale,
  Archive,
  BarChart3,
  HardHat
} from 'lucide-react';

export function TenOrMoreHub() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('overview');

  const chipBarItems = [
    { id: 'overview', label: 'Overview', icon: <ClipboardCheck className="h-4 w-4" /> },
    { id: 'rii', label: 'RII', icon: <ShieldCheck className="h-4 w-4" /> },
    { id: 'rts', label: 'RTS', icon: <Stamp className="h-4 w-4" /> },
    { id: 'vendors', label: 'Vendors/AMOs', icon: <Building className="h-4 w-4" /> },
    { id: 'training', label: 'Training', icon: <GraduationCap className="h-4 w-4" /> },
    { id: 'ad-icas', label: 'AD & ICAs', icon: <FileText className="h-4 w-4" /> },
    { id: 'inspections', label: 'Inspections', icon: <Settings2 className="h-4 w-4" /> },
    { id: 'deferred', label: 'Deferred Mx', icon: <Calendar className="h-4 w-4" /> },
    { id: 'parts', label: 'Parts & Tools', icon: <Package className="h-4 w-4" /> },
    { id: 'cass', label: 'CASS', icon: <Activity className="h-4 w-4" /> },
    { id: 'records', label: 'Records', icon: <Archive className="h-4 w-4" /> },
    { id: 'wb-config', label: 'W&B/Config', icon: <Scale className="h-4 w-4" /> },
    { id: 'reliability', label: 'Reliability', icon: <BarChart3 className="h-4 w-4" /> },
    { id: 'reports', label: 'Reports', icon: <HardHat className="h-4 w-4" /> },
  ];

  const handleAircraftClick = (aircraft: Aircraft) => {
    navigate(`/ten-or-more/aircraft/${aircraft.id}`);
  };

  const handleChipClick = (id: string) => {
    setActiveTab(id);
    
    // Handle navigation for specific tabs
    switch (id) {
      case 'rii':
        navigate('/ten-or-more/rii-roster');
        break;
      case 'rts':
        navigate('/ten-or-more/rts-authorizations');
        break;
      case 'vendors':
        navigate('/ten-or-more/vendor-approvals');
        break;
      case 'training':
        navigate('/ten-or-more/training-matrix');
        break;
      case 'cass':
        navigate('/ten-or-more/cass');
        break;
      default:
        // For tabs without dedicated routes, just change the active tab
        break;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1>Ten or More (CAMP)</h1>
          <p className="text-muted-foreground">
            Part 135.411(a)(2) compliance dashboard
          </p>
        </div>
      </div>

      {/* Category Navigation */}
      <ChipBar 
        items={chipBarItems}
        activeId={activeTab}
        onItemClick={handleChipClick}
        className="mx-0"
      />

      <div className="space-y-6">{/* Tab content wrapper */}

        {activeTab === 'overview' && (
          <div className="space-y-6">

      {/* Global Toolbar */}
      <div className="flex items-center justify-between bg-card rounded-lg border p-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search aircraft, tasks, personnel..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 w-80"
            />
          </div>
          
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button size="sm">
            <Users className="h-4 w-4 mr-2" />
            Manage Rosters
          </Button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Due This Week</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{kpiData.dueThisWeek}</div>
            <p className="text-xs text-muted-foreground">
              Compliance items
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Past Due</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">
              {kpiData.pastDue}
            </div>
            <p className="text-xs text-muted-foreground">
              Require immediate attention
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AD Repeats</CardTitle>
            <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 mb-1">
              <div className="text-2xl font-bold">
                {kpiData.adRepeats.thirtyDay + kpiData.adRepeats.sixtyDay + kpiData.adRepeats.ninetyDay}
              </div>
            </div>
            <div className="flex gap-2 text-xs">
              <Badge variant="outline" className="text-xs">30d: {kpiData.adRepeats.thirtyDay}</Badge>
              <Badge variant="outline" className="text-xs">60d: {kpiData.adRepeats.sixtyDay}</Badge>
              <Badge variant="outline" className="text-xs">90d: {kpiData.adRepeats.ninetyDay}</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open Workpacks</CardTitle>
            <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{kpiData.openWorkpacks}</div>
            <p className="text-xs text-muted-foreground">
              In progress
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Multi-aircraft Grid */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Aircraft Fleet</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockAircraft.map((aircraft) => (
            <AircraftCard
              key={aircraft.id}
              aircraft={aircraft}
              onClick={handleAircraftClick}
            />
          ))}
        </div>
      </div>

          {/* Widgets Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* RII Currency Widget */}
            <Card className="cursor-pointer hover:shadow-md transition-shadow duration-200">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                <div>
                  <CardTitle className="text-base">RII Currency</CardTitle>
                  <p className="text-sm text-muted-foreground">Inspector readiness</p>
                </div>
                <ShieldCheck className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Current</span>
                    <span className="font-medium text-emerald-600 dark:text-emerald-400">85%</span>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="outline" className="text-xs">Due 30d: 1</Badge>
                    <Badge variant="outline" className="text-xs">Due 60d: 2</Badge>
                    <Badge variant="outline" className="text-xs">Due 90d: 1</Badge>
                  </div>
                  <Button variant="outline" size="sm" className="w-full" onClick={() => setActiveTab('rii')}>
                    View RII Roster
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* RTS Signer Readiness Widget */}
            <Card className="cursor-pointer hover:shadow-md transition-shadow duration-200">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                <div>
                  <CardTitle className="text-base">RTS Signer Readiness</CardTitle>
                  <p className="text-sm text-muted-foreground">Authorization status</p>
                </div>
                <Stamp className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">DEN</span>
                      <span className="font-medium">3 authorized</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">PHX</span>
                      <span className="font-medium text-amber-600 dark:text-amber-400">1 gap</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">LAS</span>
                      <span className="font-medium">2 authorized</span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full" onClick={() => setActiveTab('rts')}>
                    View RTS Authorization
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* CMP Audits Widget */}
            <Card className="cursor-pointer hover:shadow-md transition-shadow duration-200">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                <div>
                  <CardTitle className="text-base">CMP Audits & Surveillance</CardTitle>
                  <p className="text-sm text-muted-foreground">Vendor oversight</p>
                </div>
                <Building className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Upcoming C202</span>
                    <span className="font-medium">3</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Overdue C203</span>
                    <Badge variant="destructive" className="text-xs">1</Badge>
                  </div>
                  <Button variant="outline" size="sm" className="w-full" onClick={() => setActiveTab('vendors')}>
                    View Vendor Approvals
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
          </div>
        )}

        {/* Other Tab Contents */}
        {activeTab === 'rii' && (
          <div className="text-center py-12 text-muted-foreground">
            <ShieldCheck className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <h3 className="font-medium mb-2">RII Inspector Management</h3>
            <p className="text-sm mb-4">Manage Required Inspection Item inspector certifications and currency</p>
            <Button onClick={() => navigate('/ten-or-more/rii-roster')}>
              Go to RII Roster
            </Button>
          </div>
        )}

        {activeTab === 'rts' && (
          <div className="text-center py-12 text-muted-foreground">
            <Stamp className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <h3 className="font-medium mb-2">RTS Authorization Management</h3>
            <p className="text-sm mb-4">Manage Return to Service authorization and signing authority</p>
            <Button onClick={() => navigate('/ten-or-more/rts-authorizations')}>
              Go to RTS Authorizations
            </Button>
          </div>
        )}

        {activeTab === 'vendors' && (
          <div className="text-center py-12 text-muted-foreground">
            <Building className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <h3 className="font-medium mb-2">Vendor & AMO Management</h3>
            <p className="text-sm mb-4">Manage vendor approvals, C202/C203 audits, and surveillance</p>
            <Button onClick={() => navigate('/ten-or-more/vendor-approvals')}>
              Go to Vendor Approvals
            </Button>
          </div>
        )}

        {activeTab === 'training' && (
          <div className="text-center py-12 text-muted-foreground">
            <GraduationCap className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <h3 className="font-medium mb-2">Training Matrix</h3>
            <p className="text-sm mb-4">Manage personnel training requirements and compliance</p>
            <Button onClick={() => navigate('/ten-or-more/training-matrix')}>
              Go to Training Matrix
            </Button>
          </div>
        )}

        {activeTab === 'ad-icas' && (
          <div className="text-center py-12 text-muted-foreground">
            <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <h3 className="font-medium mb-2">AD & ICA Management</h3>
            <p className="text-sm mb-4">Airworthiness Directives and Instructions for Continued Airworthiness</p>
            <Button variant="outline">
              Coming Soon
            </Button>
          </div>
        )}

        {activeTab === 'inspections' && (
          <div className="text-center py-12 text-muted-foreground">
            <Settings2 className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <h3 className="font-medium mb-2">Inspections & Intervals</h3>
            <p className="text-sm mb-4">Inspection programs and maintenance intervals management</p>
            <Button variant="outline">
              Coming Soon
            </Button>
          </div>
        )}

        {activeTab === 'deferred' && (
          <div className="text-center py-12 text-muted-foreground">
            <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <h3 className="font-medium mb-2">Deferred Maintenance</h3>
            <p className="text-sm mb-4">MEL/DMI tracking and deferred maintenance management</p>
            <Button variant="outline">
              Coming Soon
            </Button>
          </div>
        )}

        {activeTab === 'parts' && (
          <div className="text-center py-12 text-muted-foreground">
            <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <h3 className="font-medium mb-2">Parts & Tooling</h3>
            <p className="text-sm mb-4">Parts approval and tooling management</p>
            <Button variant="outline">
              Coming Soon
            </Button>
          </div>
        )}

        {activeTab === 'records' && (
          <div className="text-center py-12 text-muted-foreground">
            <Archive className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <h3 className="font-medium mb-2">Records Management</h3>
            <p className="text-sm mb-4">Maintenance records and document control</p>
            <Button variant="outline">
              Coming Soon
            </Button>
          </div>
        )}

        {activeTab === 'wb-config' && (
          <div className="text-center py-12 text-muted-foreground">
            <Scale className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <h3 className="font-medium mb-2">Weight & Balance / Configuration</h3>
            <p className="text-sm mb-4">Aircraft configuration and weight & balance management</p>
            <Button variant="outline">
              Coming Soon
            </Button>
          </div>
        )}

        {activeTab === 'reliability' && (
          <div className="text-center py-12 text-muted-foreground">
            <BarChart3 className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <h3 className="font-medium mb-2">Reliability Program</h3>
            <p className="text-sm mb-4">Reliability tracking and trend analysis</p>
            <Button variant="outline">
              Coming Soon
            </Button>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="text-center py-12 text-muted-foreground">
            <HardHat className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <h3 className="font-medium mb-2">Reports & Analytics</h3>
            <p className="text-sm mb-4">Compliance reports and regulatory filings</p>
            <Button variant="outline">
              Coming Soon
            </Button>
          </div>
        )}

        {activeTab === 'cass' && (
          <div className="text-center py-12 text-muted-foreground">
            <Activity className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <h3 className="font-medium mb-2">CASS (Reliability Program)</h3>
            <p className="text-sm mb-4">Continuing Analysis & Surveillance System for 135.411(a)(2)</p>
            <Button onClick={() => navigate('/ten-or-more/cass')}>
              Go to CASS Overview
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}