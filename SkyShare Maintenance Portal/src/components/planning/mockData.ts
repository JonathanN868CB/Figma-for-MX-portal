export interface User {
  id: string;
  name: string;
  initials: string;
  avatar?: string;
}

export interface GanttTask {
  id: string;
  tailNumber: string;
  taskName: string;
  location?: string;
  startDate: string;
  endDate: string;
  duration: number; // in days
  leadTech?: User;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'planned' | 'scheduled' | 'in-work' | 'waiting-parts' | 'qa-qc' | 'complete' | 'risk-aog';
  hangarBay?: string;
  workOrder?: string;
  notes?: string;
  dependencies?: string[];
}

export interface GanttChart {
  id: string;
  name: string;
  description: string;
  baseId: string;
  lastUpdated: string;
  owner: User;
  editors: User[];
  isPrivate: boolean;
  tasks: GanttTask[];
  dateRange: {
    start: string;
    end: string;
  };
}

export interface MaintenanceBase {
  id: string;
  icao: string;
  city: string;
  activeGantts: number;
  lastUpdated: string;
  editors: User[];
  sparklineData: number[]; // Mock sparkline data
}

export type UtilizationTargetStatus = 'low' | 'on-track' | 'high';

export interface UtilizationTarget {
  id: string;
  aircraft: string;
  currentDate: string;
  targetStatus: UtilizationTargetStatus;
  utilization90Day: number;
  utilization60Day: number;
  utilization30Day: number;
  targetAvgMonth: number;
  deviation30Day: number;
  deviation60Day: number;
  deviation90Day: number;
  calendarTarget: string;
  afttYearStart: number;
  hours2025: number;
  targetMetric2025: number;
  currentAftt: number;
  afttTarget: number;
  hoursRemaining: number;
  daysToTarget: number;
  targetTask: string;
  note?: string;
  contractEnds: string;
  contractDaysRemaining: number;
  isReference?: boolean;
}

export interface EngineHoursData {
  id: string;
  tailNumber: string;
  engineTarget: string;
  hoursRemaining: number;
  isRisk: boolean; // < 100 hours
}

export const mockUsers: User[] = [
  { id: '1', name: 'John Smith', initials: 'JS' },
  { id: '2', name: 'Sarah Johnson', initials: 'SJ' },
  { id: '3', name: 'Mike Wilson', initials: 'MW' },
  { id: '4', name: 'Lisa Chen', initials: 'LC' },
  { id: '5', name: 'David Brown', initials: 'DB' },
  { id: '6', name: 'Emily Davis', initials: 'ED' },
  { id: '7', name: 'Tom Anderson', initials: 'TA' },
  { id: '8', name: 'Ana Rodriguez', initials: 'AR' }
];

export const maintenanceBases: MaintenanceBase[] = [
  {
    id: 'kogd',
    icao: 'KOGD',
    city: 'Ogden',
    activeGantts: 4,
    lastUpdated: '2024-09-16T14:30:00Z',
    editors: [mockUsers[0], mockUsers[1], mockUsers[2]],
    sparklineData: [12, 15, 18, 14, 16, 20, 18, 22, 19, 17]
  },
  {
    id: 'kpvu',
    icao: 'KPVU',
    city: 'Provo',
    activeGantts: 2,
    lastUpdated: '2024-09-16T12:15:00Z',
    editors: [mockUsers[3], mockUsers[4]],
    sparklineData: [8, 10, 12, 9, 11, 14, 13, 15, 12, 10]
  },
  {
    id: 'kslc',
    icao: 'KSLC',
    city: 'Salt Lake City',
    activeGantts: 3,
    lastUpdated: '2024-09-16T16:45:00Z',
    editors: [mockUsers[5], mockUsers[6]],
    sparklineData: [15, 18, 20, 17, 19, 22, 21, 24, 22, 20]
  },
  {
    id: 'khnd',
    icao: 'KHND',
    city: 'Las Vegas',
    activeGantts: 5,
    lastUpdated: '2024-09-16T13:20:00Z',
    editors: [mockUsers[7], mockUsers[0], mockUsers[1]],
    sparklineData: [20, 25, 28, 24, 26, 30, 28, 32, 29, 27]
  },
  {
    id: 'kict',
    icao: 'KICT',
    city: 'Wichita',
    activeGantts: 1,
    lastUpdated: '2024-09-15T09:30:00Z',
    editors: [mockUsers[2]],
    sparklineData: [5, 7, 9, 6, 8, 10, 9, 11, 8, 6]
  }
];

// Sample tasks for KOGD base
export const kogdTasks: GanttTask[] = [
  {
    id: '1',
    tailNumber: 'N963CB',
    taskName: '300/120/12 checks',
    location: 'KOGD',
    startDate: '2024-09-18',
    endDate: '2024-09-25',
    duration: 7,
    leadTech: mockUsers[0],
    priority: 'high',
    status: 'scheduled',
    hangarBay: 'Bay 2',
    workOrder: 'WO-2024-0315'
  },
  {
    id: '2',
    tailNumber: 'N606CB',
    taskName: 'Doc 1,11',
    location: 'KOGD',
    startDate: '2024-09-20',
    endDate: '2024-09-22',
    duration: 2,
    leadTech: mockUsers[1],
    priority: 'medium',
    status: 'in-work',
    hangarBay: 'Bay 1',
    workOrder: 'WO-2024-0316'
  },
  {
    id: '3',
    tailNumber: 'N477KR',
    taskName: '400 hr eng',
    location: 'KOGD',
    startDate: '2024-09-16',
    endDate: '2024-09-28',
    duration: 12,
    leadTech: mockUsers[2],
    priority: 'critical',
    status: 'in-work',
    hangarBay: 'Bay 3',
    workOrder: 'WO-2024-0312'
  },
  {
    id: '4',
    tailNumber: 'N413UU',
    taskName: 'Engine install',
    location: 'KOGD',
    startDate: '2024-09-30',
    endDate: '2024-10-05',
    duration: 5,
    leadTech: mockUsers[3],
    priority: 'high',
    status: 'waiting-parts',
    hangarBay: 'Bay 2',
    workOrder: 'WO-2024-0320'
  },
  {
    id: '5',
    tailNumber: 'N789XY',
    taskName: 'Annual inspection',
    location: 'KOGD',
    startDate: '2024-10-01',
    endDate: '2024-10-08',
    duration: 7,
    leadTech: mockUsers[4],
    priority: 'medium',
    status: 'planned',
    hangarBay: 'Bay 1',
    workOrder: 'WO-2024-0321'
  },
  {
    id: '6',
    tailNumber: 'N556TC',
    taskName: 'Avionics upgrade',
    location: 'KOGD',
    startDate: '2024-09-25',
    endDate: '2024-10-02',
    duration: 7,
    leadTech: mockUsers[5],
    priority: 'medium',
    status: 'qa-qc',
    hangarBay: 'Bay 4',
    workOrder: 'WO-2024-0318'
  },
  {
    id: '7',
    tailNumber: 'N234GH',
    taskName: 'Paint touch-up',
    location: 'KOGD',
    startDate: '2024-09-22',
    endDate: '2024-09-24',
    duration: 2,
    leadTech: mockUsers[6],
    priority: 'low',
    status: 'complete',
    hangarBay: 'Paint Shop',
    workOrder: 'WO-2024-0317'
  },
  {
    id: '8',
    tailNumber: 'N890AB',
    taskName: 'Landing gear service',
    location: 'KOGD',
    startDate: '2024-10-07',
    endDate: '2024-10-10',
    duration: 3,
    leadTech: mockUsers[7],
    priority: 'medium',
    status: 'planned',
    hangarBay: 'Bay 3',
    workOrder: 'WO-2024-0322'
  },
  {
    id: '9',
    tailNumber: 'N445MN',
    taskName: 'Emergency repair',
    location: 'KOGD',
    startDate: '2024-09-17',
    endDate: '2024-09-19',
    duration: 2,
    leadTech: mockUsers[0],
    priority: 'critical',
    status: 'risk-aog',
    hangarBay: 'AOG Bay',
    workOrder: 'WO-2024-0314'
  }
];

export const mockGanttCharts: GanttChart[] = [
  {
    id: 'kogd-scheduled',
    name: 'Scheduled Maintenance',
    description: 'Regular scheduled maintenance tasks',
    baseId: 'kogd',
    lastUpdated: '2024-09-16T14:30:00Z',
    owner: mockUsers[0],
    editors: [mockUsers[0], mockUsers[1], mockUsers[2]],
    isPrivate: false,
    tasks: kogdTasks.filter(t => ['scheduled', 'planned'].includes(t.status)),
    dateRange: {
      start: '2024-09-01',
      end: '2024-12-31'
    }
  },
  {
    id: 'kogd-shop-queue',
    name: 'Shop Queue',
    description: 'Current shop work in progress',
    baseId: 'kogd',
    lastUpdated: '2024-09-16T14:30:00Z',
    owner: mockUsers[1],
    editors: [mockUsers[1], mockUsers[2]],
    isPrivate: false,
    tasks: kogdTasks.filter(t => ['in-work', 'qa-qc'].includes(t.status)),
    dateRange: {
      start: '2024-09-01',
      end: '2024-12-31'
    }
  },
  {
    id: 'kogd-aog',
    name: 'AOG/Unplanned',
    description: 'Aircraft on ground and unplanned maintenance',
    baseId: 'kogd',
    lastUpdated: '2024-09-16T14:30:00Z',
    owner: mockUsers[2],
    editors: [mockUsers[2], mockUsers[0]],
    isPrivate: false,
    tasks: kogdTasks.filter(t => ['risk-aog', 'waiting-parts'].includes(t.status)),
    dateRange: {
      start: '2024-09-01',
      end: '2024-12-31'
    }
  },
  {
    id: 'kogd-all',
    name: 'KOGD Maintenance, 09/16/25',
    description: 'Complete maintenance overview for KOGD',
    baseId: 'kogd',
    lastUpdated: '2024-09-16T14:30:00Z',
    owner: mockUsers[0],
    editors: [mockUsers[0], mockUsers[1], mockUsers[2]],
    isPrivate: false,
    tasks: kogdTasks,
    dateRange: {
      start: '2024-09-01',
      end: '2024-12-31'
    }
  }
];

export const utilizationTargets: UtilizationTarget[] = [
  {
    id: '1',
    aircraft: 'N766CB',
    currentDate: '2024-09-15',
    targetStatus: 'on-track',
    utilization90Day: 85.2,
    utilization60Day: 88.1,
    utilization30Day: 92.3,
    targetAvgMonth: 90.0,
    deviation30Day: 2.3,
    deviation60Day: -1.9,
    deviation90Day: -4.8,
    calendarTarget: '2024-12-15',
    afttYearStart: 1245.5,
    hours2025: 285.8,
    targetMetric2025: 300.0,
    currentAftt: 1531.3,
    afttTarget: 1545.5,
    hoursRemaining: 14.2,
    daysToTarget: 91,
    targetTask: 'HSI inspection',
    contractEnds: '2025-06-30',
    contractDaysRemaining: 288
  },
  {
    id: '2',
    aircraft: 'N870CB',
    currentDate: '2024-09-15',
    targetStatus: 'high',
    utilization90Day: 110.5,
    utilization60Day: 115.2,
    utilization30Day: 118.7,
    targetAvgMonth: 90.0,
    deviation30Day: 28.7,
    deviation60Day: 25.2,
    deviation90Day: 20.5,
    calendarTarget: '2024-11-20',
    afttYearStart: 890.2,
    hours2025: 425.6,
    targetMetric2025: 300.0,
    currentAftt: 1315.8,
    afttTarget: 1190.2,
    hoursRemaining: -125.6,
    daysToTarget: 66,
    targetTask: 'Engine overhaul',
    contractEnds: '2025-12-31',
    contractDaysRemaining: 472
  },
  {
    id: '3',
    aircraft: 'N860CB',
    currentDate: '2024-09-15',
    targetStatus: 'low',
    utilization90Day: 65.8,
    utilization60Day: 62.1,
    utilization30Day: 58.9,
    targetAvgMonth: 90.0,
    deviation30Day: -31.1,
    deviation60Day: -27.9,
    deviation90Day: -24.2,
    calendarTarget: '2025-02-28',
    afttYearStart: 2156.7,
    hours2025: 198.3,
    targetMetric2025: 300.0,
    currentAftt: 2355.0,
    afttTarget: 2456.7,
    hoursRemaining: 101.7,
    daysToTarget: 166,
    targetTask: 'Annual inspection',
    contractEnds: '2025-08-15',
    contractDaysRemaining: 334
  },
  {
    id: '4',
    aircraft: 'N868CB',
    currentDate: '2024-09-15',
    targetStatus: 'on-track',
    utilization90Day: 92.1,
    utilization60Day: 89.5,
    utilization30Day: 91.2,
    targetAvgMonth: 90.0,
    deviation30Day: 1.2,
    deviation60Day: -0.5,
    deviation90Day: 2.1,
    calendarTarget: '2025-01-10',
    afttYearStart: 1678.9,
    hours2025: 276.4,
    targetMetric2025: 300.0,
    currentAftt: 1955.3,
    afttTarget: 1978.9,
    hoursRemaining: 23.6,
    daysToTarget: 117,
    targetTask: '100hr inspection',
    contractEnds: '2025-09-30',
    contractDaysRemaining: 380
  },
  {
    id: '5',
    aircraft: 'N499CB',
    currentDate: '2024-09-15',
    targetStatus: 'high',
    utilization90Day: 105.3,
    utilization60Day: 108.7,
    utilization30Day: 112.1,
    targetAvgMonth: 90.0,
    deviation30Day: 22.1,
    deviation60Day: 18.7,
    deviation90Day: 15.3,
    calendarTarget: '2024-10-30',
    afttYearStart: 1344.8,
    hours2025: 378.2,
    targetMetric2025: 300.0,
    currentAftt: 1723.0,
    afttTarget: 1644.8,
    hoursRemaining: -78.2,
    daysToTarget: 45,
    targetTask: 'PT6 overhaul',
    contractEnds: '2025-03-15',
    contractDaysRemaining: 181
  },
  {
    id: '6',
    aircraft: 'N744CB',
    currentDate: '2024-09-15',
    targetStatus: 'low',
    utilization90Day: 72.4,
    utilization60Day: 70.1,
    utilization30Day: 68.8,
    targetAvgMonth: 90.0,
    deviation30Day: -21.2,
    deviation60Day: -19.9,
    deviation90Day: -17.6,
    calendarTarget: '2025-03-20',
    afttYearStart: 987.5,
    hours2025: 217.9,
    targetMetric2025: 300.0,
    currentAftt: 1205.4,
    afttTarget: 1287.5,
    hoursRemaining: 82.1,
    daysToTarget: 186,
    targetTask: 'Prop overhaul',
    contractEnds: '2025-11-30',
    contractDaysRemaining: 441
  },
  {
    id: '7',
    aircraft: 'N863CB',
    currentDate: '2024-09-15',
    targetStatus: 'on-track',
    utilization90Day: 88.9,
    utilization60Day: 91.3,
    utilization30Day: 89.7,
    targetAvgMonth: 90.0,
    deviation30Day: -0.3,
    deviation60Day: 1.3,
    deviation90Day: -1.1,
    calendarTarget: '2024-12-05',
    afttYearStart: 1456.2,
    hours2025: 267.1,
    targetMetric2025: 300.0,
    currentAftt: 1723.3,
    afttTarget: 1756.2,
    hoursRemaining: 32.9,
    daysToTarget: 81,
    targetTask: 'AD compliance',
    contractEnds: '2025-07-15',
    contractDaysRemaining: 303
  },
  {
    id: '8',
    aircraft: 'N963CB',
    currentDate: '2024-09-15',
    targetStatus: 'on-track',
    utilization90Day: 94.2,
    utilization60Day: 92.8,
    utilization30Day: 95.1,
    targetAvgMonth: 90.0,
    deviation30Day: 5.1,
    deviation60Day: 2.8,
    deviation90Day: 4.2,
    calendarTarget: '2025-01-25',
    afttYearStart: 1789.4,
    hours2025: 284.6,
    targetMetric2025: 300.0,
    currentAftt: 2074.0,
    afttTarget: 2089.4,
    hoursRemaining: 15.4,
    daysToTarget: 132,
    targetTask: '300hr inspection',
    contractEnds: '2025-10-31',
    contractDaysRemaining: 411
  }
];

// Reference aircraft (for second table section)
export const referenceUtilizationTargets: UtilizationTarget[] = [
  {
    id: 'ref1',
    aircraft: 'N455TC',
    currentDate: '2024-09-15',
    targetStatus: 'on-track',
    utilization90Day: 89.5,
    utilization60Day: 87.2,
    utilization30Day: 91.8,
    targetAvgMonth: 90.0,
    deviation30Day: 1.8,
    deviation60Day: -2.8,
    deviation90Day: -0.5,
    calendarTarget: '2025-02-15',
    afttYearStart: 1234.0,
    hours2025: 270.5,
    targetMetric2025: 300.0,
    currentAftt: 1504.5,
    afttTarget: 1534.0,
    hoursRemaining: 29.5,
    daysToTarget: 153,
    targetTask: 'Reference check',
    contractEnds: '2025-05-31',
    contractDaysRemaining: 258,
    isReference: true
  }
];

export const engineHoursData: EngineHoursData[] = [
  { id: '1', tailNumber: 'N766CB', engineTarget: 'E1 HSI', hoursRemaining: 14, isRisk: true },
  { id: '2', tailNumber: 'N963CB', engineTarget: 'E1 300hr', hoursRemaining: 15, isRisk: true },
  { id: '3', tailNumber: 'N868CB', engineTarget: 'E2 100hr', hoursRemaining: 24, isRisk: true },
  { id: '4', tailNumber: 'N863CB', engineTarget: 'E1 HSI', hoursRemaining: 33, isRisk: true },
  { id: '5', tailNumber: 'N744CB', engineTarget: 'E2 OH', hoursRemaining: 82, isRisk: true },
  { id: '6', tailNumber: 'N860CB', engineTarget: 'E1 Annual', hoursRemaining: 102, isRisk: false },
  { id: '7', tailNumber: 'N870CB', engineTarget: 'E2 OH', hoursRemaining: 126, isRisk: false },
  { id: '8', tailNumber: 'N499CB', engineTarget: 'E1 PT6', hoursRemaining: 178, isRisk: false }
];

export const pt6EngineHoursData: EngineHoursData[] = [
  { id: '1', tailNumber: 'N499CB', engineTarget: 'PT6 OH', hoursRemaining: 78, isRisk: true },
  { id: '2', tailNumber: 'N870CB', engineTarget: 'PT6 HSI', hoursRemaining: 125, isRisk: false },
  { id: '3', tailNumber: 'N766CB', engineTarget: 'PT6 300hr', hoursRemaining: 245, isRisk: false },
  { id: '4', tailNumber: 'N963CB', engineTarget: 'PT6 Annual', hoursRemaining: 485, isRisk: false },
  { id: '5', tailNumber: 'N868CB', engineTarget: 'PT6 100hr', hoursRemaining: 892, isRisk: false },
  { id: '6', tailNumber: 'N863CB', engineTarget: 'PT6 OH', hoursRemaining: 1245, isRisk: false },
  { id: '7', tailNumber: 'N744CB', engineTarget: 'PT6 HSI', hoursRemaining: 1567, isRisk: false },
  { id: '8', tailNumber: 'N860CB', engineTarget: 'PT6 300hr', hoursRemaining: 2890, isRisk: false }
];

export const statusConfig = {
  planned: {
    label: 'Planned',
    color: 'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
    barColor: 'bg-gray-400'
  },
  scheduled: {
    label: 'Scheduled',
    color: 'bg-skyshare-blue/10 text-skyshare-blue dark:bg-skyshare-blue-light/20 dark:text-skyshare-blue-light',
    barColor: 'bg-skyshare-blue'
  },
  'in-work': {
    label: 'In Work',
    color: 'bg-orange-100 text-orange-800 dark:bg-orange-800/30 dark:text-orange-300',
    barColor: 'bg-orange-500'
  },
  'waiting-parts': {
    label: 'Waiting Parts',
    color: 'bg-skyshare-warning/10 text-skyshare-warning dark:bg-skyshare-warning/20 dark:text-skyshare-warning',
    barColor: 'bg-skyshare-warning'
  },
  'qa-qc': {
    label: 'QA/QC',
    color: 'bg-purple-100 text-purple-800 dark:bg-purple-800/30 dark:text-purple-300',
    barColor: 'bg-purple-500'
  },
  complete: {
    label: 'Complete',
    color: 'bg-skyshare-success/10 text-skyshare-success dark:bg-skyshare-success/20 dark:text-skyshare-success',
    barColor: 'bg-skyshare-success'
  },
  'risk-aog': {
    label: 'Risk/AOG',
    color: 'bg-skyshare-red/10 text-skyshare-red dark:bg-skyshare-red-light/20 dark:text-skyshare-red-light',
    barColor: 'bg-skyshare-red'
  }
};

export const utilizationStatusConfig = {
  low: {
    label: 'LOW',
    className: 'bg-skyshare-warning text-white'
  },
  'on-track': {
    label: 'ON TRACK',
    className: 'bg-skyshare-success text-white'
  },
  high: {
    label: 'HIGH',
    className: 'bg-skyshare-red text-white'
  }
};