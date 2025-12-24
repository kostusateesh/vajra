export const statsData = [
  { title: "Total Assets", value: 145, color: "text-blue-600" },
  { title: "Check-outs", value: 32, color: "text-green-600" },
  { title: "Incidents", value: 12, color: "text-red-600" },
  { title: "Work Orders", value: 19, color: "text-purple-600" },
];

export const workOrderStatus = [
  { name: "Open", value: 65 },
  { name: "Closed", value: 35 },
];

export const incidentChartData = [
  { name: "Radiology", value: 5 },
  { name: "Emergency", value: 4 },
  { name: "Pharmacy", value: 3 },
  { name: "Cardiology", value: 2 },
  { name: "Neurology", value: 1 },
];

export const workOrderChartData = [
  { name: "Radiology", value: 8 },
  { name: "Emergency", value: 6 },
  { name: "Pharmacy", value: 5 },
  { name: "Cardiology", value: 3 },
  { name: "Neurology", value: 2 },
];


export const incidentTableData = [
  {
    department: "Anaesthesia",
    totalIncidents: 12,
    incidentsOpen: 4,
    incidentsClosed: 8,
    dateRange: "01 Jan - 31 Jan 2025",
    rows: [
      {
        asset: "Ventilator",
        assetCode: "AS001",
        location: "Room 204",
        reportDate: "10-01-2025",
        closeDate: "12-01-2025",
      },
      {
        asset: "Bed Panel",
        assetCode: "AS082",
        location: "OPD",
        reportDate: "06-01-2025",
        closeDate: "08-01-2025",
      },
      {
        asset: "Syringe Pump",
        assetCode: "AS023",
        location: "ICU",
        reportDate: "03-01-2025",
        closeDate: "04-01-2025",
      },
        {
        asset: "Syringe Pump",
        assetCode: "AS024",
        location: "ICU",
        reportDate: "05-01-2025",
        closeDate: "06-01-2025",
      },
    ],
  },

  {
    department: "Cardiology",
    totalIncidents: 9,
    incidentsOpen: 2,
    incidentsClosed: 7,
    dateRange: "01 Jan - 31 Jan 2025",
    rows: [
      {
        asset: "ECG Machine",
        assetCode: "AS090",
        location: "Ward 3",
        reportDate: "12-01-2025",
        closeDate: "13-01-2025",
      },
      {
        asset: "Defibrillator",
        assetCode: "AS054",
        location: "OT",
        reportDate: "05-01-2025",
        closeDate: "06-01-2025",
      },
      {
        asset: "ECG Machine",
        assetCode: "AS091",
        location: "Ward 3",
        reportDate: "14-01-2025",
        closeDate: "15-01-2025",
      },
      {
        asset: "Defibrillator",
        assetCode: "AS055",
        location: "OT",
        reportDate: "07-01-2025",
        closeDate: "08-01-2025",
      },
    ],
  },
];

export const workOrderTableData = [
  {
    department: "Dermatology",
    totalWorkOrders: 10,
    open: 3,
    closed: 7,
    dateRange: "01 Jan - 31 Jan 2025",
    rows: [
      {
        asset: "Laser Machine",
        assetCode: "WO012",
        location: "Skin Care Lab",
        reportDate: "09-01-2025",
        closeDate: "11-01-2025",
      },
      {
        asset: "UV Lamp",
        assetCode: "WO044",
        location: "Treatment Room",
        reportDate: "03-01-2025",
        closeDate: "05-01-2025",
      },
      {
        asset: "Laser Machine",
        assetCode: "WO013",
        location: "Skin Care Lab",
        reportDate: "09-01-2025",
        closeDate: "12-01-2025",
      },
      {
        asset: "UV Lamp",
        assetCode: "WO045",
        location: "Treatment Room",
        reportDate: "03-01-2025",
        closeDate: "06-01-2025",
      },
    ],
  },

  {
    department: "Gynecology",
    totalWorkOrders: 7,
    open: 1,
    closed: 6,
    dateRange: "01 Jan - 31 Jan 2025",
    rows: [
      {
        asset: "Ultrasound Machine",
        assetCode: "WO091",
        location: "Ward 1",
        reportDate: "07-01-2025",
        closeDate: "08-01-2025",
      },
      {
        asset: "Ultrasound Machine",
        assetCode: "WO092",
        location: "Ward 1",
        reportDate: "08-01-2025",
        closeDate: "09-01-2025",
      },
      {
        asset: "Ultrasound Machine",
        assetCode: "WO093",
        location: "Ward 1",
        reportDate: "10-01-2025",
        closeDate: "11-01-2025",
      },
      {
        asset: "Ultrasound Machine",
        assetCode: "WO094",
        location: "Ward 1",
        reportDate: "12-01-2025",
        closeDate: "13-01-2025",
      },
    ],
  },
];
