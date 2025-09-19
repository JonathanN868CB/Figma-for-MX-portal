import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { CassKpiCard } from '../ten-or-more/CassKpiCard';
import { 
  mockCassEvents, 
  mockCassCapa, 
  mockCassAudits,
  mockCassReports,
  getRepeatDefectCount,
  getOpenCapaCount,
  getMelRate,
  getNffPercentage
} from '../ten-or-more/cassMockData';
import { 
  Activity, 
  Target, 
  CalendarRange, 
  Users,
  FileText,
  Gauge,
  Flame,
  Wrench,
  ArrowLeft,
  Filter,
  Calendar,
  BarChart3
} from 'lucide-react';

export function CassOverview() {
  const navigate = useNavigate();
  const [selectedTail, setSelectedTail] = useState('all');
  const [selectedBase, setSelectedBase] = useState('all');
  const [dateRange, setDateRange] = useState('3mo');

  // Calculate KPIs (mock total flight hours for demo)
  const totalFlightHours = 1500;
  const eventsPer100FH = (mockCassEvents.length / totalFlightHours) * 100;
  const repeatDefects10 = getRepeatDefectCount(10);
  const repeatDefects30 = getRepeatDefectCount(30);
  const repeatDefects90 = getRepeatDefectCount(90);
  const openCapaCount = getOpenCapaCount();
  const melRate = getMelRate(totalFlightHours);
  const nffPercentage = getNffPercentage();

  // Mock sparkline data for demonstrations
  const eventsSparkline = [2.1, 2.3, 1.8, 2.6, 2.2, 2.8, 3.1, 2.5, 2.4, 2.7, 2.8, 2.6];
  const repeatSparkline = [8, 12, 15, 10, 18, 14, 16, 20, 22, 18, 15, 12];

  // Mock heatmap data (ATA vs Tail)
  const heatmapData = [
    { ata: '21', tail: 'N868CB', events: 3, repeats: 1 },
    { ata: '21', tail: 'N515RP', events: 1, repeats: 0 },
    { ata: '21', tail: 'N963CB', events: 0, repeats: 0 },
    { ata: '25', tail: 'N868CB', events: 0, repeats: 0 },
    { ata: '25', tail: 'N515RP', events: 2, repeats: 0 },
    { ata: '25', tail: 'N963CB', events: 2, repeats: 2 },
    { ata: '32', tail: 'N868CB', events: 1, repeats: 0 },
    { ata: '32', tail: 'N515RP', events: 3, repeats: 1 },
    { ata: '32', tail: 'N963CB', events: 0, repeats: 0 },
  ];

  const getHeatmapColor = (events: number, repeats: number) => {
    if (repeats > 0) return 'bg-red-500';
    if (events >= 3) return 'bg-amber-500';
    if (events >= 1) return 'bg-blue-500';
    return 'bg-slate-200 dark:bg-slate-700';
  };

  const getAuditProgress = () => {
    const nextAudit = mockCassAudits.find(a => a.status === 'Planned');
    if (!nextAudit) return { progress: 100, daysUntil: 0, type: 'None scheduled' };
    
    const daysUntil = Math.ceil((new Date(nextAudit.plannedDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    const progress = Math.max(0, Math.min(100, ((30 - daysUntil) / 30) * 100));
    
    return { progress, daysUntil, type: nextAudit.type };
  };

  const auditProgress = getAuditProgress();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/ten-or-more')}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Ten or More
            </Button>
            <div className="border-l pl-4">
              <h1>CASS (Reliability) — Program Dashboard</h1>
              <p className="text-muted-foreground">
                135.411(a)(2) Continuing Analysis & Surveillance
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 bg-card rounded-lg border p-4">
        <Select value={selectedTail} onValueChange={setSelectedTail}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="All Tails" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Tails</SelectItem>
            <SelectItem value="N868CB">N868CB</SelectItem>
            <SelectItem value="N515RP">N515RP</SelectItem>
            <SelectItem value="N963CB">N963CB</SelectItem>
          </SelectContent>
        </Select>

        <Select value={selectedBase} onValueChange={setSelectedBase}>
          <SelectTrigger className="w-32">
            <SelectValue placeholder="All Bases" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Bases</SelectItem>
            <SelectItem value="DEN">DEN</SelectItem>
            <SelectItem value="PHX">PHX</SelectItem>
            <SelectItem value="LAS">LAS</SelectItem>
          </SelectContent>
        </Select>

        <Select value={dateRange} onValueChange={setDateRange}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1mo">1 Month</SelectItem>
            <SelectItem value="3mo">3 Months</SelectItem>
            <SelectItem value="6mo">6 Months</SelectItem>
            <SelectItem value="12mo">12 Months</SelectItem>
          </SelectContent>
        </Select>

        <Button variant="outline" size="sm">
          <Filter className="h-4 w-4 mr-2" />
          More Filters
        </Button>
      </div>

      {/* KPI Widgets */}
      <div className="grid grid-cols-3 gap-4">
        <CassKpiCard
          title="Events / 100 FH (3/12 mo)"
          value={eventsPer100FH.toFixed(1)}
          subtitle="Target: ≤2.0"
          trend="up"
          status={eventsPer100FH > 3.0 ? 'critical' : eventsPer100FH > 2.0 ? 'warning' : 'good'}
          icon={<Activity className="h-4 w-4 text-muted-foreground" />}
          sparklineData={eventsSparkline}
          onClick={() => navigate('/ten-or-more/cass/events')}
        />

        <CassKpiCard
          title="Repeat Defects (10/30/90 d)"
          value={`${repeatDefects10}/${repeatDefects30}/${repeatDefects90}`}
          subtitle="Current period totals"
          trend="down"
          status={repeatDefects30 > 15 ? 'critical' : repeatDefects30 > 10 ? 'warning' : 'good'}
          icon={<Flame className="h-4 w-4 text-muted-foreground" />}
          sparklineData={repeatSparkline}
          onClick={() => navigate('/ten-or-more/cass/events?filter=repeat')}
        />

        <CassKpiCard
          title="Open CAPA"
          value={openCapaCount}
          subtitle="In Progress / Verify / Open"
          status={openCapaCount > 5 ? 'warning' : 'good'}
          icon={<Target className="h-4 w-4 text-muted-foreground" />}
          onClick={() => navigate('/ten-or-more/cass/capa')}
        />

        <CassKpiCard
          title="Audit Cadence"
          value={`${auditProgress.daysUntil}d`}
          subtitle={`Next: ${auditProgress.type}`}
          status={auditProgress.daysUntil < 7 ? 'warning' : 'good'}
          icon={<CalendarRange className="h-4 w-4 text-muted-foreground" />}
          onClick={() => navigate('/ten-or-more/cass/audits')}
        />

        <CassKpiCard
          title="MEL/DMI Rate"
          value={melRate.toFixed(1)}
          subtitle="Per 100 FH"
          trend="up"
          status={melRate > 2.0 ? 'critical' : melRate > 1.0 ? 'warning' : 'good'}
          icon={<Wrench className="h-4 w-4 text-muted-foreground" />}
          onClick={() => navigate('/ten-or-more/cass/events?filter=mel')}
        />

        <CassKpiCard
          title="No-Fault-Found %"
          value={`${nffPercentage.toFixed(1)}%`}
          subtitle="Current vs target (10%)"
          status={nffPercentage > 20 ? 'critical' : nffPercentage > 15 ? 'warning' : 'good'}
          icon={<Gauge className="h-4 w-4 text-muted-foreground" />}
          onClick={() => navigate('/ten-or-more/cass/events?filter=nff')}
        />
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-2 gap-6">
        {/* ATA Heatmap */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              ATA Heatmap
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="grid grid-cols-4 gap-2 text-xs">
                <div></div>
                <div className="text-center font-medium">N868CB</div>
                <div className="text-center font-medium">N515RP</div>
                <div className="text-center font-medium">N963CB</div>
              </div>
              
              {['21', '25', '32'].map((ata) => (
                <div key={ata} className="grid grid-cols-4 gap-2">
                  <div className="text-sm font-medium">ATA {ata}</div>
                  {['N868CB', 'N515RP', 'N963CB'].map((tail) => {
                    const data = heatmapData.find(d => d.ata === ata && d.tail === tail);
                    return (
                      <button
                        key={`${ata}-${tail}`}
                        className={`h-8 rounded text-xs font-medium text-white hover:opacity-80 ${getHeatmapColor(data?.events || 0, data?.repeats || 0)}`}
                        onClick={() => navigate(`/ten-or-more/cass/events?ata=${ata}&tail=${tail}`)}
                      >
                        {data?.events || 0}
                        {data?.repeats ? '*' : ''}
                      </button>
                    );
                  })}
                </div>
              ))}
              
              <div className="flex items-center gap-4 text-xs text-muted-foreground mt-4">
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-red-500 rounded"></div>
                  Repeats
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-amber-500 rounded"></div>
                  High Volume
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-blue-500 rounded"></div>
                  Normal
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Trend Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Trend — Unscheduled Removals
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-32 flex items-end gap-1">
              {eventsSparkline.map((value, index) => {
                const maxValue = Math.max(...eventsSparkline);
                const height = (value / maxValue) * 100;
                return (
                  <div
                    key={index}
                    className="bg-primary opacity-80 flex-1 rounded-sm"
                    style={{ height: `${height}%` }}
                  />
                );
              })}
            </div>
            <div className="flex justify-between text-xs text-muted-foreground mt-2">
              <span>Jan</span>
              <span>Dec</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Program Health */}
      <div className="grid grid-cols-2 gap-6">
        {/* CASS Meeting Calendar */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              CASS Meeting Calendar
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                <div>
                  <div className="font-medium">Next Meeting</div>
                  <div className="text-sm text-muted-foreground">October 3, 2024</div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => navigate('/ten-or-more/cass/meetings')}
                >
                  View Calendar
                </Button>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                <div>
                  <div className="font-medium">Last Meeting Minutes</div>
                  <div className="text-sm text-muted-foreground">September 5, 2024</div>
                </div>
                <Button variant="outline" size="sm">
                  View Minutes
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Monthly Report Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Monthly Report Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                <div>
                  <div className="font-medium">August 2024</div>
                  <div className="text-sm text-emerald-600 dark:text-emerald-400">Submitted & Approved</div>
                </div>
                <Badge variant="outline" className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400">
                  Complete
                </Badge>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                <div>
                  <div className="font-medium">September 2024</div>
                  <div className="text-sm text-amber-600 dark:text-amber-400">Due October 5</div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => navigate('/ten-or-more/cass/reports')}
                >
                  Complete
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Top 5 Repeat Systems */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Flame className="h-5 w-5" />
              Top 5 Repeat Systems
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {[
                { ata: '21-31', description: 'Air Conditioning', percentage: 35 },
                { ata: '32-42', description: 'Landing Gear - Brakes', percentage: 28 },
                { ata: '25-61', description: 'Passenger Seats', percentage: 22 },
                { ata: '34-11', description: 'Navigation Systems', percentage: 10 },
                { ata: '24-31', description: 'Electrical Power', percentage: 5 }
              ].map((system, index) => (
                <button
                  key={system.ata}
                  className="w-full flex items-center justify-between p-2 hover:bg-muted/30 rounded text-left"
                  onClick={() => navigate(`/ten-or-more/cass/events?ata=${system.ata}&repeat=true`)}
                >
                  <div className="flex-1">
                    <div className="text-sm font-medium">{system.ata}</div>
                    <div className="text-xs text-muted-foreground">{system.description}</div>
                  </div>
                  <div className="text-sm font-medium">{system.percentage}%</div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Aging CAPA */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Aging CAPA
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">0-30 days</span>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-2 bg-emerald-200 rounded-full">
                    <div className="w-3/4 h-full bg-emerald-500 rounded-full"></div>
                  </div>
                  <span className="text-sm font-medium">3</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm">31-60 days</span>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-2 bg-amber-200 rounded-full">
                    <div className="w-1/2 h-full bg-amber-500 rounded-full"></div>
                  </div>
                  <span className="text-sm font-medium">2</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm">&gt;60 days</span>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-2 bg-red-200 rounded-full">
                    <div className="w-1/4 h-full bg-red-500 rounded-full"></div>
                  </div>
                  <span className="text-sm font-medium">1</span>
                </div>
              </div>
              
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full mt-3"
                onClick={() => navigate('/ten-or-more/cass/capa?filter=aging')}
              >
                View Aging CAPA
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}