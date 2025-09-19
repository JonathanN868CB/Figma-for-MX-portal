import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts';
import { engineHoursData, pt6EngineHoursData } from './mockData';

interface EngineHoursChartsProps {
  onBarClick?: (tailNumber: string) => void;
}

export function EngineHoursCharts({ onBarClick }: EngineHoursChartsProps) {
  // Sort data by hours remaining (ascending)
  const sortedEngineData = [...engineHoursData].sort((a, b) => a.hoursRemaining - b.hoursRemaining);
  const sortedPT6Data = [...pt6EngineHoursData].sort((a, b) => a.hoursRemaining - b.hoursRemaining);

  const formatChartData = (data: typeof engineHoursData) => {
    return data.map(item => ({
      ...item,
      label: `${item.tailNumber} — ${item.engineTarget}`,
      fill: item.isRisk ? '#c10230' : '#0d2c43' // skyshare-red or skyshare-blue
    }));
  };

  const chartDataEngine = formatChartData(sortedEngineData);
  const chartDataPT6 = formatChartData(sortedPT6Data);

  const riskThreshold = 100;
  const riskText = `Risk: ${String.fromCharCode(60)}${riskThreshold} hrs`;
  const legendText = `${String.fromCharCode(60)}${riskThreshold} hrs risk`;

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-background border rounded-lg p-3 shadow-lg">
          <p className="font-medium">{data.label}</p>
          <p className="text-sm text-muted-foreground">
            {data.hoursRemaining} hours remaining
          </p>
          {data.isRisk && (
            <Badge variant="destructive" className="mt-1">
              {riskText}
            </Badge>
          )}
        </div>
      );
    }
    return null;
  };

  const handleBarClick = (data: any) => {
    onBarClick?.(data.tailNumber);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Engine Hours Remaining, 09/15/25</CardTitle>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded bg-skyshare-red"></div>
                <span className="text-xs text-muted-foreground">{legendText}</span>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartDataEngine} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                <XAxis 
                  dataKey="label" 
                  angle={-45} 
                  textAnchor="end" 
                  height={80}
                  fontSize={11}
                  interval={0}
                />
                <YAxis fontSize={11} />
                <Bar 
                  dataKey="hoursRemaining" 
                  onClick={handleBarClick}
                  cursor="pointer"
                  stroke={undefined}
                  strokeWidth={0}
                >
                  {chartDataEngine.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.fill}
                      stroke={entry.isRisk ? '#c10230' : undefined}
                      strokeWidth={entry.isRisk ? 2 : 0}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>PT6 Engine Time Remaining, 09/16/25</CardTitle>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded bg-skyshare-red"></div>
                <span className="text-xs text-muted-foreground">{legendText}</span>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartDataPT6} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
                <XAxis 
                  dataKey="label" 
                  angle={-45} 
                  textAnchor="end" 
                  height={80}
                  fontSize={11}
                  interval={0}
                />
                <YAxis fontSize={11} />
                <Bar 
                  dataKey="hoursRemaining" 
                  onClick={handleBarClick}
                  cursor="pointer"
                  stroke={undefined}
                  strokeWidth={0}
                >
                  {chartDataPT6.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.fill}
                      stroke={entry.isRisk ? '#c10230' : undefined}
                      strokeWidth={entry.isRisk ? 2 : 0}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}