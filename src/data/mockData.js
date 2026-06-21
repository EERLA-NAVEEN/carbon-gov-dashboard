export const mockUser = {
  name: "Rajesh Kumar",
  role: "Senior Auditor",
  ministry: "Ministry of Environment & Climate",
  avatar: "RK"
}

export const mockStats = {
  totalCreditsIssued: 124850,
  totalIndustries: 342,
  compliantIndustries: 287,
  violationIndustries: 31,
  pendingIndustries: 24,
  pendingRegistrations: 8,
  nationalComplianceRate: 83.9,
  totalEmissionsReported: 98420,
  totalCreditsRetired: 112300,
}

export const mockIndustries = [
  { id: 1, name: "Sriram Steel Ltd", type: "Manufacturing", location: "Hyderabad", emissions: 4200, creditsBought: 4000, status: "violation", lastReport: "2026-05-01" },
  { id: 2, name: "GreenPower Energy", type: "Energy", location: "Vijayawada", emissions: 3100, creditsBought: 3200, status: "compliant", lastReport: "2026-06-01" },
  { id: 3, name: "Bharat Cement Co", type: "Construction", location: "Kurnool", emissions: 5600, creditsBought: 5600, status: "compliant", lastReport: "2026-06-03" },
  { id: 4, name: "TechFab Industries", type: "Manufacturing", location: "Chennai", emissions: 2900, creditsBought: 0, status: "violation", lastReport: "2026-04-10" },
  { id: 5, name: "Coastal Textiles", type: "Textile", location: "Tirupati", emissions: 1800, creditsBought: 1700, status: "pending", lastReport: "2026-05-20" },
  { id: 6, name: "Andhra Pharma Ltd", type: "Pharma", location: "Vizag", emissions: 2200, creditsBought: 2200, status: "compliant", lastReport: "2026-06-05" },
  { id: 7, name: "NovaChem Solutions", type: "Chemical", location: "Nellore", emissions: 3800, creditsBought: 2900, status: "violation", lastReport: "2026-05-15" },
  { id: 8, name: "Sunrise Foods", type: "Food Processing", location: "Guntur", emissions: 900, creditsBought: 950, status: "compliant", lastReport: "2026-06-08" },
]

export const mockEmissionsTrend = [
  { month: "Jan", emissions: 9200, credits: 8800 },
  { month: "Feb", emissions: 8900, credits: 8700 },
  { month: "Mar", emissions: 9400, credits: 9100 },
  { month: "Apr", emissions: 9100, credits: 8900 },
  { month: "May", emissions: 8700, credits: 8600 },
  { month: "Jun", emissions: 8420, credits: 8500 },
]

export const mockSectorData = [
  { sector: "Manufacturing", value: 38 },
  { sector: "Energy", value: 25 },
  { sector: "Construction", value: 17 },
  { sector: "Chemical", value: 12 },
  { sector: "Others", value: 8 },
]

export const mockPendingRegistrations = [
  { id: 1, name: "Delta Metals Pvt Ltd", type: "Manufacturing", location: "Hyderabad", appliedOn: "2026-06-08" },
  { id: 2, name: "Sunrise Solar Ltd", type: "Energy", location: "Kurnool", appliedOn: "2026-06-09" },
  { id: 3, name: "KVR Chemicals", type: "Chemical", location: "Vizag", appliedOn: "2026-06-10" },
]

export const mockAlerts = [
  { id: 1, type: "violation", message: "TechFab Industries has not submitted credits for 60+ days", time: "2 hours ago" },
  { id: 2, type: "warning", message: "Coastal Textiles credit gap of 100 units detected", time: "5 hours ago" },
  { id: 3, type: "pending", message: "3 new industry registrations awaiting approval", time: "1 day ago" },
  { id: 4, type: "violation", message: "NovaChem Solutions emission-credit gap exceeds 20%", time: "1 day ago" },
]
export const mockIndustryDetails = {
  1: {
    contactPerson: "Arvind Sharma",
    email: "arvind@sriramsteel.com",
    phone: "+91 9876543210",
    registeredOn: "2025-03-15",
    licenseNo: "IND-HYD-2025-001",
    creditTransactions: [
      { id: "TXN001", farmerName: "Ramu Farms", credits: 2000, date: "2026-04-10", verified: true },
      { id: "TXN002", farmerName: "Green Valley Co-op", credits: 2000, date: "2026-05-01", verified: false },
    ],
    emissionsHistory: [
      { month: "Jan", emissions: 4100, credits: 3800 },
      { month: "Feb", emissions: 4200, credits: 3900 },
      { month: "Mar", emissions: 4300, credits: 4000 },
      { month: "Apr", emissions: 4400, credits: 4000 },
      { month: "May", emissions: 4200, credits: 4000 },
      { month: "Jun", emissions: 4200, credits: 4000 },
    ],
    violations: [
      { date: "2026-05-10", reason: "Credit deficit exceeded 5% threshold", penalty: "₹50,000" }
    ]
  },
  2: {
    contactPerson: "Priya Nair",
    email: "priya@greenpower.com",
    phone: "+91 9876541234",
    registeredOn: "2025-01-20",
    licenseNo: "IND-VJA-2025-002",
    creditTransactions: [
      { id: "TXN003", farmerName: "Sunrise Agro", credits: 3200, date: "2026-06-01", verified: true },
    ],
    emissionsHistory: [
      { month: "Jan", emissions: 3200, credits: 3200 },
      { month: "Feb", emissions: 3100, credits: 3100 },
      { month: "Mar", emissions: 3000, credits: 3100 },
      { month: "Apr", emissions: 3100, credits: 3200 },
      { month: "May", emissions: 3000, credits: 3100 },
      { month: "Jun", emissions: 3100, credits: 3200 },
    ],
    violations: []
  },
  3: {
    contactPerson: "Suresh Reddy",
    email: "suresh@bharatcement.com",
    phone: "+91 9876549876",
    registeredOn: "2025-02-10",
    licenseNo: "IND-KNL-2025-003",
    creditTransactions: [
      { id: "TXN004", farmerName: "KVR Farmers Group", credits: 3000, date: "2026-05-20", verified: true },
      { id: "TXN005", farmerName: "Rayalaseema Agro", credits: 2600, date: "2026-06-01", verified: true },
    ],
    emissionsHistory: [
      { month: "Jan", emissions: 5500, credits: 5500 },
      { month: "Feb", emissions: 5600, credits: 5600 },
      { month: "Mar", emissions: 5700, credits: 5700 },
      { month: "Apr", emissions: 5600, credits: 5600 },
      { month: "May", emissions: 5500, credits: 5500 },
      { month: "Jun", emissions: 5600, credits: 5600 },
    ],
    violations: []
  },
  4: {
    contactPerson: "Kiran Mehta",
    email: "kiran@techfab.com",
    phone: "+91 9876540000",
    registeredOn: "2025-04-05",
    licenseNo: "IND-CHN-2025-004",
    creditTransactions: [],
    emissionsHistory: [
      { month: "Jan", emissions: 2800, credits: 0 },
      { month: "Feb", emissions: 2900, credits: 0 },
      { month: "Mar", emissions: 3000, credits: 0 },
      { month: "Apr", emissions: 2900, credits: 0 },
      { month: "May", emissions: 2800, credits: 0 },
      { month: "Jun", emissions: 2900, credits: 0 },
    ],
    violations: [
      { date: "2026-04-15", reason: "No carbon credits purchased for 90 days", penalty: "₹1,20,000" },
      { date: "2026-05-20", reason: "Failed to submit monthly emissions report", penalty: "₹30,000" },
    ]
  },
  5: {
    contactPerson: "Lakshmi Devi",
    email: "lakshmi@coastaltextiles.com",
    phone: "+91 9876542222",
    registeredOn: "2025-05-01",
    licenseNo: "IND-TPT-2025-005",
    creditTransactions: [
      { id: "TXN006", farmerName: "Tirupati Farms", credits: 1700, date: "2026-05-20", verified: true },
    ],
    emissionsHistory: [
      { month: "Jan", emissions: 1700, credits: 1600 },
      { month: "Feb", emissions: 1800, credits: 1700 },
      { month: "Mar", emissions: 1900, credits: 1700 },
      { month: "Apr", emissions: 1800, credits: 1700 },
      { month: "May", emissions: 1800, credits: 1700 },
      { month: "Jun", emissions: 1800, credits: 1700 },
    ],
    violations: []
  },
  6: {
    contactPerson: "Dr. Venkat Rao",
    email: "venkat@andhrapharma.com",
    phone: "+91 9876543333",
    registeredOn: "2025-01-10",
    licenseNo: "IND-VIZ-2025-006",
    creditTransactions: [
      { id: "TXN007", farmerName: "Vizag Organic Farms", credits: 2200, date: "2026-06-05", verified: true },
    ],
    emissionsHistory: [
      { month: "Jan", emissions: 2200, credits: 2200 },
      { month: "Feb", emissions: 2200, credits: 2200 },
      { month: "Mar", emissions: 2300, credits: 2300 },
      { month: "Apr", emissions: 2200, credits: 2200 },
      { month: "May", emissions: 2200, credits: 2200 },
      { month: "Jun", emissions: 2200, credits: 2200 },
    ],
    violations: []
  },
  7: {
    contactPerson: "Ramesh Babu",
    email: "ramesh@novachem.com",
    phone: "+91 9876544444",
    registeredOn: "2025-03-20",
    licenseNo: "IND-NLR-2025-007",
    creditTransactions: [
      { id: "TXN008", farmerName: "Nellore Green Farms", credits: 2900, date: "2026-05-15", verified: false },
    ],
    emissionsHistory: [
      { month: "Jan", emissions: 3600, credits: 2800 },
      { month: "Feb", emissions: 3700, credits: 2800 },
      { month: "Mar", emissions: 3900, credits: 2900 },
      { month: "Apr", emissions: 3800, credits: 2900 },
      { month: "May", emissions: 3800, credits: 2900 },
      { month: "Jun", emissions: 3800, credits: 2900 },
    ],
    violations: [
      { date: "2026-05-18", reason: "Emission-credit gap exceeds 20% threshold", penalty: "₹75,000" }
    ]
  },
  8: {
    contactPerson: "Anitha Krishna",
    email: "anitha@sunrisefoods.com",
    phone: "+91 9876545555",
    registeredOn: "2025-06-01",
    licenseNo: "IND-GNT-2025-008",
    creditTransactions: [
      { id: "TXN009", farmerName: "Guntur Agro Group", credits: 950, date: "2026-06-08", verified: true },
    ],
    emissionsHistory: [
      { month: "Jan", emissions: 880, credits: 900 },
      { month: "Feb", emissions: 900, credits: 920 },
      { month: "Mar", emissions: 920, credits: 940 },
      { month: "Apr", emissions: 900, credits: 930 },
      { month: "May", emissions: 890, credits: 940 },
      { month: "Jun", emissions: 900, credits: 950 },
    ],
    violations: []
  }
}
export const mockPenalties = [
  { id: 1, industryName: "TechFab Industries", reason: "No carbon credits purchased for 90 days", amount: 120000, status: "overdue", issuedOn: "2026-04-15", dueOn: "2026-05-15" },
  { id: 2, industryName: "TechFab Industries", reason: "Failed to submit monthly emissions report", amount: 30000, status: "pending", issuedOn: "2026-05-20", dueOn: "2026-06-20" },
  { id: 3, industryName: "Sriram Steel Ltd", reason: "Credit deficit exceeded 5% threshold", amount: 50000, status: "paid", issuedOn: "2026-05-10", dueOn: "2026-06-10" },
  { id: 4, industryName: "NovaChem Solutions", reason: "Emission-credit gap exceeds 20% threshold", amount: 75000, status: "pending", issuedOn: "2026-05-18", dueOn: "2026-06-18" },
]

export const mockDeadlines = [
  { id: 1, title: "Monthly Emissions Report — June 2026", dueDate: "2026-07-05", industriesAffected: 342, type: "report" },
  { id: 2, title: "Quarterly Compliance Audit — Q2 2026", dueDate: "2026-07-15", industriesAffected: 342, type: "audit" },
  { id: 3, title: "Annual Carbon Credit Reconciliation", dueDate: "2026-12-31", industriesAffected: 342, type: "reconciliation" },
  { id: 4, title: "TechFab Industries — Violation Response Due", dueDate: "2026-06-25", industriesAffected: 1, type: "violation" },
]