import {
  BankActionResponse,
  BankActivityResponse,
  BankDataDetail,
  BankMarchantResponse,
} from "@/types/services/bank.type";

export const bankStatusData = [
  {
    label: "All",
    value: "All",
  },
  {
    label: "Active",
    value: "active",
  },
  {
    label: "Suspended",
    value: "suspended",
  },
];

export const bankListData = [
  {
    label: "All",
    value: "All",
  },
  {
    label: "First bank",
    value: "first bank",
  },
  {
    label: "GTB",
    value: "gtb",
  },
] as const;

export const bankDetail: BankDataDetail = {
  logo: "/images/logos/first-bank-logo.jpg",
  name: "First Bank Bank",
  email: "info@dstvnigeria.com",
  status: "Active",
  bankCode: "322340",
  apiStatus: "Connected",
  activeMerchants: 500,
  growth: "+12% this month",
};

export const bankActions: BankActionResponse[] = [
  {
    id: 1,
    bankName: "First Bank Nigeria",
    code: "011",
    apiStatus: "Connected",
    email: "info@dstvnigeria.com",
    merchants: 245,
    lastActive: "2025-07-01 10:15 AM",
    status: "Active",
  },
  {
    id: 2,
    bankName: "GTBank",
    code: "058",
    apiStatus: "Connected",
    email: "info@dstvnigeria.com",
    merchants: 310,
    lastActive: "2025-07-02 09:34 AM",
    status: "Active",
  },
  {
    id: 3,
    bankName: "Access Bank",
    code: "044",
    apiStatus: "Down",
    email: "info@dstvnigeria.com",
    merchants: 198,
    lastActive: "2025-06-29 07:22 PM",
    status: "Suspended",
  },
  {
    id: 4,
    bankName: "UBA",
    code: "033",
    apiStatus: "Connected",
    email: "info@dstvnigeria.com",
    merchants: 278,
    lastActive: "2025-07-01 05:12 PM",
    status: "Active",
  },
  {
    id: 5,
    bankName: "Zenith Bank",
    code: "057",
    apiStatus: "Maintenance",
    email: "info@dstvnigeria.com",
    merchants: 150,
    lastActive: "2025-06-30 01:48 PM",
    status: "Suspended",
  },
  {
    id: 6,
    bankName: "Wema Bank",
    code: "035",
    apiStatus: "Connected",
    email: "info@dstvnigeria.com",
    merchants: 90,
    lastActive: "2025-07-02 11:20 AM",
    status: "Active",
  },
];

export const bankMerchantsData: BankMarchantResponse[] = [
  {
    id: 1,
    merchantName: "Adeyemo Stores",
    merchantId: "MER-1001",
    category: "Retail",
    lastLogin: "2025-07-01 09:30 AM",
    status: "Active",
  },
  {
    id: 2,
    merchantName: "Zainab Fashion House",
    merchantId: "MER-1002",
    category: "Fashion",
    lastLogin: "2025-06-30 04:12 PM",
    status: "Active",
  },
  {
    id: 3,
    merchantName: "Olu Logistics Ltd",
    merchantId: "MER-1003",
    category: "Logistics",
    lastLogin: "2025-07-02 07:05 AM",
    status: "Suspended",
  },
  {
    id: 4,
    merchantName: "Chinedu Mini Mart",
    merchantId: "MER-1004",
    category: "Grocery",
    lastLogin: "2025-06-28 01:15 PM",
    status: "Inactive",
  },
  {
    id: 5,
    merchantName: "TopStak Tech Academy",
    merchantId: "MER-1005",
    category: "Education",
    lastLogin: "2025-07-01 06:44 PM",
    status: "Active",
  },
  {
    id: 6,
    merchantName: "Aisha Beauty Hub",
    merchantId: "MER-1006",
    category: "Beauty & Wellness",
    lastLogin: "2025-07-02 12:22 PM",
    status: "Active",
  },
];

export const bankActivities: BankActivityResponse[] = [
  {
    id: 1,
    date: "2025-07-01 10:15 AM",
    actor: "System",
    action: "Bank integration successful (GTBank)",
  },
  {
    id: 2,
    date: "2025-07-01 12:47 PM",
    actor: "Admin (Ibraheem)",
    action: "Activated First Bank API",
  },
  {
    id: 3,
    date: "2025-07-01 02:30 PM",
    actor: "System",
    action: "Merchant Adeyemo Stores onboarded",
  },
  {
    id: 4,
    date: "2025-07-02 09:20 AM",
    actor: "Admin (Amina)",
    action: "Deactivated Access Bank",
  },
  {
    id: 5,
    date: "2025-07-02 11:03 AM",
    actor: "System",
    action: "Merchant login detected (MER-1005)",
  },
  {
    id: 6,
    date: "2025-07-02 01:40 PM",
    actor: "System",
    action: "API error from Zenith Bank - Timeout",
  },
];

export const merchantDetail = {
  name: "DSTV Nigeria",
  category: "Entertainment",
  email: "info@dstvnigeria.com",
  merchantId: "SR-1235",
  rcTin: "SR-1235",
  status: "Active",
  linkedBanks: [
    "Optimus Prime Bank - 044",
    "First Bank - 058",
    "Zenith Bank - 052",
    "Zenith Bank - 052",
    "Zenith Bank - 052",
  ],
};
