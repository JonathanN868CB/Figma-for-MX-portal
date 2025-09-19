// Mock data for CASS (Continuing Analysis & Surveillance System)

export interface CassEvent {
  id: string;
  eventDate: string;
  tail: string;
  flightHours: number;
  flightCycles: number;
  ataCode: string;
  ataDescription: string;
  description: string;
  discoveryPhase: 'Preflight' | 'Line' | 'In-Shop' | 'Post-flight';
  severity: 'Minor' | 'Major' | 'Hazardous';
  isDeferred: boolean;
  melDmiNumber?: string;
  repeatFlag: {
    days10: boolean;
    days30: boolean;
    days90: boolean;
  };
  rootCauseCode: string;
  correctiveAction: string;
  preventiveAction: string;
  owner: string;
  status: 'Open' | 'In Progress' | 'Closed' | 'Under Review';
  evidenceCount: number;
  gmmReference: string;
  linkedWorkpackage?: string;
  linkedVendor?: string;
  signoffs: {
    dom?: { name: string; date: string };
    cassManager?: { name: string; date: string };
    qa?: { name: string; date: string };
    mxControl?: { name: string; date: string };
  };
}

export interface CassCapa {
  id: string;
  issueId: string;
  source: 'Audit' | 'Event' | 'SDR' | 'Trend Analysis';
  tail: string;
  ataCode: string;
  rootCause: string;
  correctiveActions: string;
  preventiveActions: string;
  owner: string;
  dueDate: string;
  status: 'Open' | 'In Progress' | 'Verify Effectiveness' | 'Closed';
  effectivenessCheckDate?: string;
  closureDate?: string;
  evidenceCount: number;
  gmmReference: string;
  createdDate: string;
  linkedEvents: string[];
}

export interface CassAudit {
  id: string;
  type: 'Internal' | 'C202 Vendor Surveillance' | 'C203 Vendor Audit';
  provider: string;
  department?: string;
  scope: string;
  plannedDate: string;
  dueDate: string;
  status: 'Planned' | 'In Progress' | 'Complete' | 'Overdue';
  findingsCount: number;
  severityMix: {
    major: number;
    minor: number;
    observation: number;
  };
  openCapaCount: number;
  gmmReference: string;
  leadAuditor: string;
  samplingPlan?: string;
  linkedCapa: string[];
}

export interface CassMeeting {
  id: string;
  date: string;
  attendees: string[];
  minutesFile?: string;
  decisions: string[];
  assignedActions: string[];
  status: 'Scheduled' | 'Complete' | 'Cancelled';
  nextMeetingDate?: string;
  gmmReference: string;
}

export interface CassReport {
  id: string;
  period: string;
  reportType: 'Monthly' | 'Quarterly' | 'Annual';
  submittedDate?: string;
  isSubmitted: boolean;
  metrics: {
    eventsPer100FH: number;
    repeatDefects: number;
    melRate: number;
    nffPercentage: number;
  };
  reviewerSignoffs: {
    cassManager?: { name: string; date: string };
    dom?: { name: string; date: string };
    qa?: { name: string; date: string };
  };
  files: string[];
  gmmReference: string;
}

export interface CassKpi {
  id: string;
  name: string;
  definition: string;
  formula: string;
  dataSources: string[];
  target: number;
  thresholds: {
    green: number;
    amber: number;
    red: number;
  };
  owner: string;
  reviewCadence: 'Monthly' | 'Quarterly' | 'Annual';
  currentValue: number;
  trend: 'up' | 'down' | 'stable';
  gmmReference: string;
}

// Mock data instances
export const mockCassEvents: CassEvent[] = [
  {
    id: 'evt-001',
    eventDate: '2024-09-15',
    tail: 'N868CB',
    flightHours: 1245.5,
    flightCycles: 890,
    ataCode: '21-31',
    ataDescription: 'Air Conditioning - Temperature Control',
    description: 'Cabin temperature control valve stuck in closed position',
    discoveryPhase: 'Preflight',
    severity: 'Minor',
    isDeferred: true,
    melDmiNumber: 'MEL-21-31-02',
    repeatFlag: { days10: false, days30: true, days90: true },
    rootCauseCode: 'Component Fatigue',
    correctiveAction: 'Replaced temperature control valve P/N 123-456-789',
    preventiveAction: 'Added valve inspection to 50hr check interval',
    owner: 'Mike Chen',
    status: 'Closed',
    evidenceCount: 4,
    gmmReference: 'GMM §15.2 — Event Analysis',
    linkedWorkpackage: 'WP-2024-045',
    signoffs: {
      dom: { name: 'Jonathan Mitchell', date: '2024-09-16' },
      cassManager: { name: 'Sarah Johnson', date: '2024-09-16' },
      qa: { name: 'David Kim', date: '2024-09-17' }
    }
  },
  {
    id: 'evt-002',
    eventDate: '2024-09-18',
    tail: 'N515RP',
    flightHours: 2156.8,
    flightCycles: 1205,
    ataCode: '32-42',
    ataDescription: 'Landing Gear - Brake System',
    description: 'Excessive brake wear noted during inspection',
    discoveryPhase: 'Line',
    severity: 'Major',
    isDeferred: false,
    repeatFlag: { days10: false, days30: false, days90: true },
    rootCauseCode: 'Operational',
    correctiveAction: 'Replaced brake pads and discs',
    preventiveAction: 'Pilot training on optimal braking techniques',
    owner: 'Tom Rodriguez',
    status: 'In Progress',
    evidenceCount: 3,
    gmmReference: 'GMM §15.2 — Event Analysis',
    linkedWorkpackage: 'WP-2024-052'
  },
  {
    id: 'evt-003',
    eventDate: '2024-09-20',
    tail: 'N963CB',
    flightHours: 3421.2,
    flightCycles: 2156,
    ataCode: '25-61',
    ataDescription: 'Equipment/Furnishings - Passenger Seat',
    description: 'Seat belt buckle intermittent release',
    discoveryPhase: 'Post-flight',
    severity: 'Hazardous',
    isDeferred: false,
    repeatFlag: { days10: true, days30: true, days90: true },
    rootCauseCode: 'Design Deficiency',
    correctiveAction: 'Replaced buckle assembly with improved design',
    preventiveAction: 'Service bulletin compliance for fleet',
    owner: 'Lisa Park',
    status: 'Under Review',
    evidenceCount: 6,
    gmmReference: 'GMM §15.2 — Event Analysis'
  }
];

export const mockCassCapa: CassCapa[] = [
  {
    id: 'capa-001',
    issueId: 'CASS-2024-003',
    source: 'Event',
    tail: 'N868CB',
    ataCode: '21-31',
    rootCause: 'Inadequate maintenance interval for temperature control valves',
    correctiveActions: 'Replace all affected valves in fleet',
    preventiveActions: 'Revise maintenance intervals from 100hr to 50hr checks',
    owner: 'Sarah Johnson',
    dueDate: '2024-10-15',
    status: 'In Progress',
    evidenceCount: 2,
    gmmReference: 'GMM §15.4 — CAPA Process',
    createdDate: '2024-09-16',
    linkedEvents: ['evt-001']
  },
  {
    id: 'capa-002',
    issueId: 'CASS-2024-007',
    source: 'Audit',
    tail: 'Fleet-wide',
    ataCode: '05-00',
    rootCause: 'Incomplete documentation of recurring defects',
    correctiveActions: 'Update defect tracking procedures',
    preventiveActions: 'Implement automated repeat defect flagging system',
    owner: 'David Kim',
    dueDate: '2024-11-01',
    status: 'Open',
    evidenceCount: 1,
    gmmReference: 'GMM §15.4 — CAPA Process',
    createdDate: '2024-09-10',
    linkedEvents: []
  },
  {
    id: 'capa-003',
    issueId: 'CASS-2024-005',
    source: 'Trend Analysis',
    tail: 'N515RP',
    ataCode: '32-42',
    rootCause: 'Pilot technique contributing to accelerated brake wear',
    correctiveActions: 'Conduct additional pilot training',
    preventiveActions: 'Develop brake wear monitoring program',
    owner: 'Tom Rodriguez',
    dueDate: '2024-09-30',
    status: 'Verify Effectiveness',
    effectivenessCheckDate: '2024-09-25',
    evidenceCount: 3,
    gmmReference: 'GMM §15.4 — CAPA Process',
    createdDate: '2024-08-15',
    linkedEvents: ['evt-002']
  }
];

export const mockCassAudits: CassAudit[] = [
  {
    id: 'audit-001',
    type: 'C202 Vendor Surveillance',
    provider: 'Western Aircraft Services',
    scope: 'Line maintenance procedures and record keeping',
    plannedDate: '2024-10-01',
    dueDate: '2024-10-05',
    status: 'Planned',
    findingsCount: 0,
    severityMix: { major: 0, minor: 0, observation: 0 },
    openCapaCount: 0,
    gmmReference: 'GMM §15.6 — Audit Program',
    leadAuditor: 'Sarah Johnson',
    samplingPlan: 'Random sampling of 20% of work orders from last 90 days',
    linkedCapa: []
  },
  {
    id: 'audit-002',
    type: 'Internal',
    provider: 'Quality Assurance',
    department: 'Line Maintenance',
    scope: 'CASS event reporting and analysis procedures',
    plannedDate: '2024-09-10',
    dueDate: '2024-09-12',
    status: 'Complete',
    findingsCount: 3,
    severityMix: { major: 1, minor: 2, observation: 0 },
    openCapaCount: 1,
    gmmReference: 'GMM §15.6 — Audit Program',
    leadAuditor: 'David Kim',
    linkedCapa: ['capa-002']
  },
  {
    id: 'audit-003',
    type: 'C203 Vendor Audit',
    provider: 'Mountain Aviation Services',
    scope: 'Heavy maintenance capabilities and quality system',
    plannedDate: '2024-11-15',
    dueDate: '2024-11-18',
    status: 'Planned',
    findingsCount: 0,
    severityMix: { major: 0, minor: 0, observation: 0 },
    openCapaCount: 0,
    gmmReference: 'GMM §15.6 — Audit Program',
    leadAuditor: 'Jonathan Mitchell'
  }
];

export const mockCassMeetings: CassMeeting[] = [
  {
    id: 'mtg-001',
    date: '2024-09-05',
    attendees: ['Jonathan Mitchell', 'Sarah Johnson', 'David Kim', 'Mike Chen'],
    minutesFile: 'CASS_Meeting_September_2024.pdf',
    decisions: [
      'Approve revised brake inspection interval',
      'Implement new defect tracking system by Q4',
      'Schedule C203 audit for Mountain Aviation'
    ],
    assignedActions: ['capa-001', 'capa-002'],
    status: 'Complete',
    nextMeetingDate: '2024-10-03',
    gmmReference: 'GMM §15.3 — CASS Committee'
  },
  {
    id: 'mtg-002',
    date: '2024-10-03',
    attendees: ['Jonathan Mitchell', 'Sarah Johnson', 'David Kim', 'Tom Rodriguez'],
    decisions: [],
    assignedActions: [],
    status: 'Scheduled',
    gmmReference: 'GMM §15.3 — CASS Committee'
  }
];

export const mockCassReports: CassReport[] = [
  {
    id: 'rpt-001',
    period: 'August 2024',
    reportType: 'Monthly',
    submittedDate: '2024-09-05',
    isSubmitted: true,
    metrics: {
      eventsPer100FH: 2.4,
      repeatDefects: 8,
      melRate: 1.2,
      nffPercentage: 15.5
    },
    reviewerSignoffs: {
      cassManager: { name: 'Sarah Johnson', date: '2024-09-03' },
      dom: { name: 'Jonathan Mitchell', date: '2024-09-05' },
      qa: { name: 'David Kim', date: '2024-09-04' }
    },
    files: ['CASS_Monthly_Aug2024.pdf', 'Event_Summary_Aug2024.xlsx'],
    gmmReference: 'GMM §15.5 — Reporting Requirements'
  },
  {
    id: 'rpt-002',
    period: 'September 2024',
    reportType: 'Monthly',
    isSubmitted: false,
    metrics: {
      eventsPer100FH: 2.8,
      repeatDefects: 12,
      melRate: 1.8,
      nffPercentage: 18.2
    },
    reviewerSignoffs: {},
    files: [],
    gmmReference: 'GMM §15.5 — Reporting Requirements'
  }
];

export const mockCassKpis: CassKpi[] = [
  {
    id: 'kpi-001',
    name: 'Events per 100 Flight Hours',
    definition: 'Number of reportable events normalized per 100 flight hours',
    formula: '(Total Events / Total Flight Hours) × 100',
    dataSources: ['Event Log', 'Flight Operations Database'],
    target: 2.0,
    thresholds: { green: 2.0, amber: 3.0, red: 4.0 },
    owner: 'CASS Manager',
    reviewCadence: 'Monthly',
    currentValue: 2.8,
    trend: 'up',
    gmmReference: 'GMM §15.7 — KPI Definitions'
  },
  {
    id: 'kpi-002',
    name: 'Repeat Defect Rate',
    definition: 'Percentage of defects that recur within specified timeframes',
    formula: '(Repeat Defects / Total Defects) × 100',
    dataSources: ['Event Log', 'Maintenance Records'],
    target: 5.0,
    thresholds: { green: 5.0, amber: 8.0, red: 12.0 },
    owner: 'QA Manager',
    reviewCadence: 'Monthly',
    currentValue: 7.2,
    trend: 'down',
    gmmReference: 'GMM §15.7 — KPI Definitions'
  },
  {
    id: 'kpi-003',
    name: 'MEL/DMI Utilization Rate',
    definition: 'Rate of MEL/DMI usage per 100 flight hours',
    formula: '(MEL/DMI Events / Total Flight Hours) × 100',
    dataSources: ['MEL Log', 'Flight Operations Database'],
    target: 1.0,
    thresholds: { green: 1.0, amber: 1.5, red: 2.0 },
    owner: 'DOM',
    reviewCadence: 'Monthly',
    currentValue: 1.8,
    trend: 'up',
    gmmReference: 'GMM §15.7 — KPI Definitions'
  },
  {
    id: 'kpi-004',
    name: 'No Fault Found Percentage',
    definition: 'Percentage of reported defects with no fault found after investigation',
    formula: '(No Fault Found Events / Total Events) × 100',
    dataSources: ['Event Log', 'Maintenance Records'],
    target: 10.0,
    thresholds: { green: 10.0, amber: 15.0, red: 20.0 },
    owner: 'MX Control',
    reviewCadence: 'Monthly',
    currentValue: 18.2,
    trend: 'stable',
    gmmReference: 'GMM §15.7 — KPI Definitions'
  }
];

// Helper functions
export const getEventsByTail = (tail: string): CassEvent[] => {
  return mockCassEvents.filter(event => event.tail === tail);
};

export const getCapaByStatus = (status: string): CassCapa[] => {
  return mockCassCapa.filter(capa => capa.status === status);
};

export const getAuditsByType = (type: string): CassAudit[] => {
  return mockCassAudits.filter(audit => audit.type === type);
};

export const calculateEventsPerFH = (events: CassEvent[], totalFH: number): number => {
  return (events.length / totalFH) * 100;
};

export const getRepeatDefectCount = (days: 10 | 30 | 90): number => {
  const field = `days${days}` as keyof CassEvent['repeatFlag'];
  return mockCassEvents.filter(event => event.repeatFlag[field]).length;
};

export const getOpenCapaCount = (): number => {
  return mockCassCapa.filter(capa => capa.status !== 'Closed').length;
};

export const getMelRate = (totalFH: number): number => {
  const melEvents = mockCassEvents.filter(event => event.isDeferred).length;
  return (melEvents / totalFH) * 100;
};

export const getNffPercentage = (): number => {
  const nffEvents = mockCassEvents.filter(event => event.rootCauseCode === 'No Fault Found').length;
  return (nffEvents / mockCassEvents.length) * 100;
};