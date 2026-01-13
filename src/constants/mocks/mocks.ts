import {
  BankActionResponse,
  BankActivityResponse,
  BankDataDetail,
  BankMarchantResponse,
} from "@/types/services/bank.type";
import { User } from "@/redux/slices/auth.slice";
import { Requests } from "@/types/requests";
import { UserRole } from "@/types/roles";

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

// ISW Merchant Data for Merchant Management Module
export const merchantActions: BankActionResponse[] = [
  {
    id: "MER-001",
    merchantName: "DSTV Nigeria",
    merchantId: "SR-1235",
    category: "Entertainment",
    linkedBanks: [
      "First Bank - 011",
      "GTBank - 058",
      "Access Bank - 044",
      "UBA - 033",
      "Zenith Bank - 057",
    ],
    lastLogin: "2025-01-15 09:30 AM",
    email: "info@dstvnigeria.com",
    status: "Active",
  },
  {
    id: "MER-002",
    merchantName: "Jumia Nigeria",
    merchantId: "SR-1236",
    category: "E-commerce",
    linkedBanks: [
      "First Bank - 011",
      "GTBank - 058",
      "Access Bank - 044",
      "UBA - 033",
      "Zenith Bank - 057",
      "Wema Bank - 035",
      "Stanbic IBTC - 221",
      "Sterling Bank - 232",
    ],
    lastLogin: "2025-01-16 10:15 AM",
    email: "merchant@jumia.com.ng",
    status: "Active",
  },
  {
    id: "MER-003",
    merchantName: "Shoprite Nigeria",
    merchantId: "SR-1237",
    category: "Retail",
    linkedBanks: [
      "First Bank - 011",
      "GTBank - 058",
      "Access Bank - 044",
      "Zenith Bank - 057",
      "Ecobank - 050",
      "Fidelity Bank - 070",
    ],
    lastLogin: "2025-01-14 02:45 PM",
    email: "payments@shoprite.co.za",
    status: "Active",
  },
  {
    id: "MER-004",
    merchantName: "Konga Online",
    merchantId: "SR-1238",
    category: "E-commerce",
    linkedBanks: [
      "GTBank - 058",
      "Access Bank - 044",
      "UBA - 033",
      "Zenith Bank - 057",
    ],
    lastLogin: "2025-01-10 11:20 AM",
    email: "support@konga.com",
    status: "Suspended",
  },
  {
    id: "MER-005",
    merchantName: "MTN Nigeria",
    merchantId: "SR-1239",
    category: "Telecommunications",
    linkedBanks: [
      "First Bank - 011",
      "GTBank - 058",
      "Access Bank - 044",
      "UBA - 033",
      "Zenith Bank - 057",
      "Wema Bank - 035",
      "Stanbic IBTC - 221",
      "Sterling Bank - 232",
      "Ecobank - 050",
      "Fidelity Bank - 070",
      "Union Bank - 032",
      "Polaris Bank - 076",
    ],
    lastLogin: "2025-01-16 08:00 AM",
    email: "corporate@mtn.ng",
    status: "Active",
  },
  {
    id: "MER-006",
    merchantName: "Airtel Nigeria",
    merchantId: "SR-1240",
    category: "Telecommunications",
    linkedBanks: [
      "GTBank - 058",
      "UBA - 033",
      "Suntrust Bank - 100",
      "Zenith Bank - 057",
      "Polaris Bank - 076",
      "Ecobank - 050",
      "FCMB - 214",
      "Fidelity Bank - 070",
      "Sterling Bank - 232",
      "Wema Bank - 035",
    ],
    lastLogin: "2025-01-15 07:30 AM",
    email: "business@airtel.com.ng",
    status: "Active",
  },
  {
    id: "MER-007",
    merchantName: "GOtv Nigeria",
    merchantId: "SR-1241",
    category: "Entertainment",
    linkedBanks: [
      "Keystone Bank - 082",
      "Providus Bank - 101",
      "Polaris Bank - 076",
      "Sterling Bank - 232",
    ],
    lastLogin: "2025-01-13 03:15 PM",
    email: "care@gotv.com.ng",
    status: "Active",
  },
  {
    id: "MER-008",
    merchantName: "Uber Nigeria",
    merchantId: "SR-1242",
    category: "Transportation",
    linkedBanks: [
      "Access Bank - 044",
      "GTBank - 058",
      "FCMB - 214",
      "Union Bank - 032",
      "Heritage Bank - 030",
      "Citibank - 023",
      "Fidelity Bank - 070",
    ],
    lastLogin: "2025-01-16 06:45 AM",
    email: "partners@uber.com",
    status: "Active",
  },
  {
    id: "MER-009",
    merchantName: "Bolt (Taxify)",
    merchantId: "SR-1243",
    category: "Transportation",
    linkedBanks: [
      "UBA - 033",
      "Stanbic IBTC - 221",
      "Access Bank - 044",
      "Providus Bank - 101",
      "Heritage Bank - 030",
    ],
    lastLogin: "2025-01-12 09:00 AM",
    email: "support@bolt.eu",
    status: "Inactive",
  },
  {
    id: "MER-010",
    merchantName: "Flutterwave Store",
    merchantId: "SR-1244",
    category: "Fintech",
    linkedBanks: [
      "Ecobank - 050",
      "First Bank - 011",
      "Unity Bank - 215",
      "Standard Chartered - 068",
      "Providus Bank - 101",
      "Suntrust Bank - 100",
      "GTBank - 058",
      "Access Bank - 044",
      "Sterling Bank - 232",
      "Keystone Bank - 082",
      "Union Bank - 032",
      "Wema Bank - 035",
      "UBA - 033",
      "Citibank - 023",
      "Polaris Bank - 076",
    ],
    lastLogin: "2025-01-16 11:30 AM",
    email: "hello@flutterwave.com",
    status: "Active",
  },
  {
    id: "MER-011",
    merchantName: "Paystack Commerce",
    merchantId: "SR-1245",
    category: "Fintech",
    linkedBanks: [
      "Keystone Bank - 082",
      "FCMB - 214",
      "Sterling Bank - 232",
      "Unity Bank - 215",
      "Standard Chartered - 068",
      "UBA - 033",
      "Wema Bank - 035",
      "Access Bank - 044",
      "Ecobank - 050",
      "Fidelity Bank - 070",
      "GTBank - 058",
      "Zenith Bank - 057",
      "Citibank - 023",
      "Stanbic IBTC - 221",
    ],
    lastLogin: "2025-01-15 04:20 PM",
    email: "support@paystack.com",
    status: "Active",
  },
  {
    id: "MER-012",
    merchantName: "Domino's Pizza Nigeria",
    merchantId: "SR-1246",
    category: "Food & Beverage",
    linkedBanks: ["UBA - 033", "Citibank - 023", "Fidelity Bank - 070"],
    lastLogin: "2025-01-14 12:30 PM",
    email: "orders@dominos.ng",
    status: "Active",
  },
  {
    id: "MER-013",
    merchantName: "KFC Nigeria",
    merchantId: "SR-1247",
    category: "Food & Beverage",
    linkedBanks: [
      "Suntrust Bank - 100",
      "Access Bank - 044",
      "Standard Chartered - 068",
      "FCMB - 214",
    ],
    lastLogin: "2025-01-16 01:15 PM",
    email: "franchise@kfc.com.ng",
    status: "Active",
  },
  {
    id: "MER-014",
    merchantName: "Cold Stone Creamery",
    merchantId: "SR-1248",
    category: "Food & Beverage",
    linkedBanks: ["Sterling Bank - 232", "Zenith Bank - 057"],
    lastLogin: "2025-01-09 05:40 PM",
    email: "info@coldstoneng.com",
    status: "Suspended",
  },
  {
    id: "MER-015",
    merchantName: "Filmhouse Cinemas",
    merchantId: "SR-1249",
    category: "Entertainment",
    linkedBanks: [
      "Union Bank - 032",
      "UBA - 033",
      "Wema Bank - 035",
      "First Bank - 011",
      "Stanbic IBTC - 221",
    ],
    lastLogin: "2025-01-15 10:00 AM",
    email: "bookings@filmhouseng.com",
    status: "Active",
  },
  {
    id: "MER-016",
    merchantName: "Genesis Cinemas",
    merchantId: "SR-1250",
    category: "Entertainment",
    linkedBanks: [
      "GTBank - 058",
      "Ecobank - 050",
      "First Bank - 011",
      "FCMB - 214",
    ],
    lastLogin: "2025-01-14 06:25 PM",
    email: "info@genesiscinemas.com",
    status: "Active",
  },
  {
    id: "MER-017",
    merchantName: "Slot Systems Limited",
    merchantId: "SR-1251",
    category: "Electronics",
    linkedBanks: [
      "Heritage Bank - 030",
      "Keystone Bank - 082",
      "Suntrust Bank - 100",
      "Polaris Bank - 076",
      "Ecobank - 050",
      "First Bank - 011",
    ],
    lastLogin: "2025-01-16 09:10 AM",
    email: "care@slot.ng",
    status: "Active",
  },
  {
    id: "MER-018",
    merchantName: "Computer Village Hub",
    merchantId: "SR-1252",
    category: "Electronics",
    linkedBanks: ["First Bank - 011", "Polaris Bank - 076", "GTBank - 058"],
    lastLogin: "2025-01-11 03:50 PM",
    email: "sales@cvhub.ng",
    status: "Inactive",
  },
  {
    id: "MER-019",
    merchantName: "Arik Air",
    merchantId: "SR-1253",
    category: "Aviation",
    linkedBanks: [
      "Citibank - 023",
      "Fidelity Bank - 070",
      "Suntrust Bank - 100",
      "Sterling Bank - 232",
      "Polaris Bank - 076",
      "GTBank - 058",
      "UBA - 033",
      "First Bank - 011",
    ],
    lastLogin: "2025-01-15 07:00 AM",
    email: "reservations@arikair.com",
    status: "Active",
  },
  {
    id: "MER-020",
    merchantName: "Air Peace",
    merchantId: "SR-1254",
    category: "Aviation",
    linkedBanks: [
      "Heritage Bank - 030",
      "UBA - 033",
      "Providus Bank - 101",
      "Citibank - 023",
      "Sterling Bank - 232",
      "Polaris Bank - 076",
      "Access Bank - 044",
      "Fidelity Bank - 070",
      "Stanbic IBTC - 221",
    ],
    lastLogin: "2025-01-16 08:30 AM",
    email: "booking@flyairpeace.com",
    status: "Active",
  },
  {
    id: "MER-021",
    merchantName: "Spectranet",
    merchantId: "SR-1255",
    category: "Telecommunications",
    linkedBanks: [
      "Sterling Bank - 232",
      "Standard Chartered - 068",
      "GTBank - 058",
      "Keystone Bank - 082",
      "UBA - 033",
    ],
    lastLogin: "2025-01-13 02:15 PM",
    email: "support@spectranet.com.ng",
    status: "Active",
  },
  {
    id: "MER-022",
    merchantName: "Swift Networks",
    merchantId: "SR-1256",
    category: "Telecommunications",
    linkedBanks: [
      "Unity Bank - 215",
      "Polaris Bank - 076",
      "Fidelity Bank - 070",
      "Access Bank - 044",
    ],
    lastLogin: "2025-01-08 11:45 AM",
    email: "hello@swiftng.com",
    status: "Suspended",
  },
  {
    id: "MER-023",
    merchantName: "Silverbird Cinemas",
    merchantId: "SR-1257",
    category: "Entertainment",
    linkedBanks: ["Heritage Bank - 030", "GTBank - 058", "Suntrust Bank - 100"],
    lastLogin: "2025-01-14 04:30 PM",
    email: "tickets@silverbirdcinemas.com",
    status: "Active",
  },
  {
    id: "MER-024",
    merchantName: "Startimes Nigeria",
    merchantId: "SR-1258",
    category: "Entertainment",
    linkedBanks: [
      "Keystone Bank - 082",
      "Sterling Bank - 232",
      "Citibank - 023",
      "Zenith Bank - 057",
      "UBA - 033",
      "GTBank - 058",
    ],
    lastLogin: "2025-01-15 09:20 AM",
    email: "service@startimesng.com",
    status: "Active",
  },
  {
    id: "MER-025",
    merchantName: "Park 'N' Shop",
    merchantId: "SR-1259",
    category: "Retail",
    linkedBanks: [
      "Standard Chartered - 068",
      "Unity Bank - 215",
      "Union Bank - 032",
      "Fidelity Bank - 070",
    ],
    lastLogin: "2025-01-16 10:40 AM",
    email: "info@parknshop.ng",
    status: "Active",
  },
  {
    id: "MER-026",
    merchantName: "Spar Nigeria",
    merchantId: "SR-1260",
    category: "Retail",
    linkedBanks: [
      "First Bank - 011",
      "Sterling Bank - 232",
      "Citibank - 023",
      "Heritage Bank - 030",
      "Polaris Bank - 076",
    ],
    lastLogin: "2025-01-15 01:50 PM",
    email: "customer@sparnigeria.com",
    status: "Active",
  },
  {
    id: "MER-027",
    merchantName: "Ebeano Supermarket",
    merchantId: "SR-1261",
    category: "Retail",
    linkedBanks: ["Wema Bank - 035", "Suntrust Bank - 100", "GTBank - 058"],
    lastLogin: "2025-01-12 05:10 PM",
    email: "care@ebeano.com.ng",
    status: "Inactive",
  },
  {
    id: "MER-028",
    merchantName: "Interswitch Payment Gateway",
    merchantId: "SR-1262",
    category: "Fintech",
    linkedBanks: [
      "Heritage Bank - 030",
      "Citibank - 023",
      "Union Bank - 032",
      "Zenith Bank - 057",
      "Keystone Bank - 082",
      "Suntrust Bank - 100",
      "First Bank - 011",
      "Wema Bank - 035",
      "Sterling Bank - 232",
      "GTBank - 058",
      "Polaris Bank - 076",
      "Stanbic IBTC - 221",
      "Fidelity Bank - 070",
      "FCMB - 214",
      "Unity Bank - 215",
      "Access Bank - 044",
      "Standard Chartered - 068",
      "Ecobank - 050",
      "UBA - 033",
      "Providus Bank - 101",
    ],
    lastLogin: "2025-01-16 07:15 AM",
    email: "support@interswitch.com",
    status: "Active",
  },
  {
    id: "MER-029",
    merchantName: "Quickteller Business",
    merchantId: "SR-1263",
    category: "Fintech",
    linkedBanks: [
      "Ecobank - 050",
      "Stanbic IBTC - 221",
      "Citibank - 023",
      "Union Bank - 032",
      "UBA - 033",
      "GTBank - 058",
      "Suntrust Bank - 100",
      "Polaris Bank - 076",
      "Providus Bank - 101",
      "Unity Bank - 215",
      "Fidelity Bank - 070",
      "First Bank - 011",
      "FCMB - 214",
      "Sterling Bank - 232",
      "Keystone Bank - 082",
      "Zenith Bank - 057",
      "Access Bank - 044",
      "Wema Bank - 035",
    ],
    lastLogin: "2025-01-16 08:45 AM",
    email: "business@quickteller.com",
    status: "Active",
  },
  {
    id: "MER-030",
    merchantName: "Chicken Republic",
    merchantId: "SR-1264",
    category: "Food & Beverage",
    linkedBanks: [
      "Providus Bank - 101",
      "Stanbic IBTC - 221",
      "First Bank - 011",
      "FCMB - 214",
      "Ecobank - 050",
      "GTBank - 058",
      "Heritage Bank - 030",
    ],
    lastLogin: "2025-01-15 12:20 PM",
    email: "orders@chickenrepublic.com",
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

// ============================================
// MOCK USERS
// ============================================

export const mockSuperAdmin: User = {
  id: "USR-ISW-001",
  email: "admin@interswitch.com",
  name: "Adeyemi Oluwaseun",
  role: UserRole.SUPER_ADMIN,
  permissions: [
    "manage_banks",
    "manage_merchants",
    "manage_users",
    "view_disputes",
    "manage_disputes",
    "view_reports",
    "manage_settings",
    "view_analytics",
  ],
  avatar: "/images/avatars/admin-avatar.jpg",
};

export const mockBankAdmin: User = {
  id: "USR-BNK-001",
  email: "admin@firstbank.com",
  name: "Chidinma Okafor",
  role: UserRole.BANK_ADMIN,
  bankId: "BNK-011",
  permissions: [
    "view_merchants",
    "manage_merchants",
    "view_disputes",
    "manage_disputes",
    "view_requests",
    "approve_requests",
    "view_reports",
  ],
  avatar: "/images/avatars/bank-admin-avatar.jpg",
};

export const mockMerchantAdmin: User = {
  id: "USR-MER-001",
  email: "admin@dstvnigeria.com",
  name: "Abubakar Ibrahim",
  role: UserRole.MERCHANT_ADMIN,
  merchantId: "MER-1001",
  permissions: [
    "view_transactions",
    "view_disputes",
    "create_dispute",
    "view_requests",
    "create_request",
    "view_reports",
    "manage_profile",
  ],
  avatar: "/images/avatars/merchant-admin-avatar.jpg",
};

// Additional mock users for different scenarios
export const mockUsers: User[] = [
  mockSuperAdmin,
  mockBankAdmin,
  mockMerchantAdmin,
  {
    id: "USR-BNK-002",
    email: "support@gtbank.com",
    name: "Ngozi Eze",
    role: UserRole.BANK_ADMIN,
    bankId: "BNK-058",
    permissions: [
      "view_merchants",
      "view_disputes",
      "view_requests",
      "view_reports",
    ],
    avatar: "/images/avatars/bank-admin-2.jpg",
  },
  {
    id: "USR-MER-002",
    email: "manager@adeyemostores.com",
    name: "Fatima Hassan",
    role: UserRole.MERCHANT_ADMIN,
    merchantId: "MER-1002",
    permissions: [
      "view_transactions",
      "view_disputes",
      "create_dispute",
      "view_reports",
    ],
    avatar: "/images/avatars/merchant-admin-2.jpg",
  },
];

// Mock authentication tokens
export const mockAuthTokens = {
  superAdmin: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.superadmin",
  bankAdmin: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.bankadmin",
  merchantAdmin: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.merchantadmin",
};

// ============================================
// MOCK DISPUTES
// ============================================

export interface Dispute {
  id: string;
  disputeId: string;
  merchantName: string;
  merchantId: string;
  bankName: string;
  transactionRef: string;
  amount: number;
  currency: string;
  disputeType: "chargeback" | "refund" | "reversal" | "inquiry";
  reason: string;
  status: "pending" | "in_progress" | "resolved" | "rejected" | "escalated";
  priority: "low" | "medium" | "high" | "critical";
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
  assignedTo?: string;
  customerName: string;
  customerEmail: string;
  description: string;
}

export const mockDisputes: Dispute[] = [
  {
    id: "1",
    disputeId: "DSP-2025-001",
    merchantName: "Adeyemo Stores",
    merchantId: "MER-1001",
    bankName: "First Bank Nigeria",
    transactionRef: "TXN-2025-12345",
    amount: 45000,
    currency: "NGN",
    disputeType: "chargeback",
    reason: "Product not delivered",
    status: "pending",
    priority: "high",
    createdAt: "2025-12-15 09:30 AM",
    updatedAt: "2025-12-15 09:30 AM",
    customerName: "John Doe",
    customerEmail: "john.doe@email.com",
    description:
      "Customer claims product was not delivered despite payment confirmation.",
  },
  {
    id: "2",
    disputeId: "DSP-2025-002",
    merchantName: "DSTV Nigeria",
    merchantId: "MER-1235",
    bankName: "GTBank",
    transactionRef: "TXN-2025-12346",
    amount: 18500,
    currency: "NGN",
    disputeType: "refund",
    reason: "Service not activated",
    status: "in_progress",
    priority: "medium",
    createdAt: "2025-12-14 02:15 PM",
    updatedAt: "2025-12-15 10:20 AM",
    assignedTo: "Chidinma Okafor",
    customerName: "Sarah Ahmed",
    customerEmail: "sarah.ahmed@email.com",
    description:
      "DSTV subscription payment processed but service not activated.",
  },
  {
    id: "3",
    disputeId: "DSP-2025-003",
    merchantName: "Zainab Fashion House",
    merchantId: "MER-1002",
    bankName: "Access Bank",
    transactionRef: "TXN-2025-12347",
    amount: 75000,
    currency: "NGN",
    disputeType: "chargeback",
    reason: "Wrong item delivered",
    status: "resolved",
    priority: "low",
    createdAt: "2025-12-10 11:45 AM",
    updatedAt: "2025-12-13 04:30 PM",
    resolvedAt: "2025-12-13 04:30 PM",
    assignedTo: "Ngozi Eze",
    customerName: "Michael Obi",
    customerEmail: "michael.obi@email.com",
    description: "Customer received different item from what was ordered.",
  },
  {
    id: "4",
    disputeId: "DSP-2025-004",
    merchantName: "TopStak Tech Academy",
    merchantId: "MER-1005",
    bankName: "UBA",
    transactionRef: "TXN-2025-12348",
    amount: 120000,
    currency: "NGN",
    disputeType: "reversal",
    reason: "Duplicate charge",
    status: "escalated",
    priority: "critical",
    createdAt: "2025-12-13 08:20 AM",
    updatedAt: "2025-12-15 11:15 AM",
    assignedTo: "Adeyemi Oluwaseun",
    customerName: "Blessing Eze",
    customerEmail: "blessing.eze@email.com",
    description: "Customer was charged twice for the same course enrollment.",
  },
  {
    id: "5",
    disputeId: "DSP-2025-005",
    merchantName: "Aisha Beauty Hub",
    merchantId: "MER-1006",
    bankName: "Zenith Bank",
    transactionRef: "TXN-2025-12349",
    amount: 32000,
    currency: "NGN",
    disputeType: "inquiry",
    reason: "Unclear charge",
    status: "pending",
    priority: "low",
    createdAt: "2025-12-15 01:10 PM",
    updatedAt: "2025-12-15 01:10 PM",
    customerName: "David Okoro",
    customerEmail: "david.okoro@email.com",
    description:
      "Customer does not recognize the charge and seeks clarification.",
  },
];

// ============================================
// MOCK REQUESTS
// ============================================

export const mockRequests: Requests[] = [
  {
    requestId: "SR-1235",
    customer: "Henry Obi",
    amount: 1000,
    recipientBank: "Access Bank",
    subscriptionInvoice: "SR-1235",
    date: "112 Apr, 2025 | 03:45 AM",
    status: "Paid",
  },
  {
    requestId: "DS-1235",
    customer: "Ada Lovelace",
    amount: 1000,
    recipientBank: "Zenith Bank",
    subscriptionInvoice: "SR-1235",
    date: "112 Apr, 2025 | 03:45 AM",
    status: "Declined",
  },
  {
    requestId: "MT-1235",
    customer: "Grace Hopper",
    amount: 1000,
    recipientBank: "Guaranty Trust Bank",
    subscriptionInvoice: "SR-1235",
    date: "112 Apr, 2025 | 03:45 AM",
    status: "Declined",
  },
  {
    requestId: "SR-1235",
    customer: "Alan Turing",
    amount: 1000,
    recipientBank: "United Bank for Africa",
    subscriptionInvoice: "SR-1235",
    date: "112 Apr, 2025 | 03:45 AM",
    status: "Pending",
  },
  {
    requestId: "SR-1235",
    customer: "Edsger Dijkstra",
    amount: 1000,
    recipientBank: "First Bank",
    subscriptionInvoice: "SR-1235",
    date: "112 Apr, 2025 | 03:45 AM",
    status: "Paid",
  },
  {
    requestId: "SR-1235",
    customer: "Charles Babbage",
    amount: 1000,
    recipientBank: "Polaris Bank",
    subscriptionInvoice: "SR-1235",
    date: "112 Apr, 2025 | 03:45 AM",
    status: "Paid",
  },
  {
    requestId: "DS-1235",
    customer: "Dennis Ritchie",
    amount: 1000,
    recipientBank: "Union Bank",
    subscriptionInvoice: "SR-1235",
    date: "112 Apr, 2025 | 03:45 AM",
    status: "Pending",
  },
  {
    requestId: "DS-1235",
    customer: "Ken Thompson",
    amount: 1000,
    recipientBank: "Stanbic IBTC Bank",
    subscriptionInvoice: "SR-1235",
    date: "112 Apr, 2025 | 03:45 AM",
    status: "Pending",
  },
  {
    requestId: "DS-1235",
    customer: "Claude Shannon",
    amount: 12044,
    recipientBank: "Fidelity Bank",
    subscriptionInvoice: "SR-1235",
    date: "112 Apr, 2025 | 03:45 AM",
    status: "Pending",
  },
  {
    requestId: "DS-1235",
    customer: "John Backus",
    amount: 1000,
    recipientBank: "Wema Bank",
    subscriptionInvoice: "SR-1235",
    date: "112 Apr, 2025 | 03:45 AM",
    status: "Paid",
  },
];

// ============================================
// MOCK DASHBOARD STATISTICS
// ============================================

export interface DashboardStats {
  totalTransactions: number;
  totalAmount: number;
  successRate: number;
  activeDisputes: number;
  pendingRequests: number;
  activeMerchants: number;
  activeBanks: number;
  transactionGrowth: string;
  disputeResolutionTime: string;
}

export const mockSuperAdminStats: DashboardStats = {
  totalTransactions: 125480,
  totalAmount: 8540000000,
  successRate: 98.7,
  activeDisputes: 23,
  pendingRequests: 12,
  activeMerchants: 1543,
  activeBanks: 18,
  transactionGrowth: "+15.3%",
  disputeResolutionTime: "4.2 days",
};

export const mockBankAdminStats: DashboardStats = {
  totalTransactions: 45230,
  totalAmount: 3200000000,
  successRate: 99.1,
  activeDisputes: 8,
  pendingRequests: 5,
  activeMerchants: 245,
  activeBanks: 1,
  transactionGrowth: "+12.8%",
  disputeResolutionTime: "3.5 days",
};

export const mockMerchantAdminStats: DashboardStats = {
  totalTransactions: 3420,
  totalAmount: 156000000,
  successRate: 97.9,
  activeDisputes: 2,
  pendingRequests: 1,
  activeMerchants: 1,
  activeBanks: 3,
  transactionGrowth: "+8.4%",
  disputeResolutionTime: "5.1 days",
};

// ============================================
// MOCK TRANSACTIONS
// ============================================

export interface Transaction {
  id: string;
  transactionRef: string;
  merchantName: string;
  merchantId: string;
  amount: number;
  currency: string;
  status: "successful" | "failed" | "pending" | "reversed";
  paymentMethod: "card" | "transfer" | "ussd" | "qr_code";
  channel: "web" | "mobile" | "pos" | "api";
  customerName: string;
  customerEmail: string;
  timestamp: string;
  bankName: string;
  terminalId?: string;
}

export const mockTransactions: Transaction[] = [
  {
    id: "1",
    transactionRef: "TXN-2025-12345",
    merchantName: "Adeyemo Stores",
    merchantId: "MER-1001",
    amount: 45000,
    currency: "NGN",
    status: "successful",
    paymentMethod: "card",
    channel: "web",
    customerName: "John Doe",
    customerEmail: "john.doe@email.com",
    timestamp: "2025-12-15 09:30:15",
    bankName: "First Bank Nigeria",
  },
  {
    id: "2",
    transactionRef: "TXN-2025-12346",
    merchantName: "DSTV Nigeria",
    merchantId: "MER-1235",
    amount: 18500,
    currency: "NGN",
    status: "successful",
    paymentMethod: "transfer",
    channel: "mobile",
    customerName: "Sarah Ahmed",
    customerEmail: "sarah.ahmed@email.com",
    timestamp: "2025-12-14 14:15:42",
    bankName: "GTBank",
  },
  {
    id: "3",
    transactionRef: "TXN-2025-12347",
    merchantName: "Zainab Fashion House",
    merchantId: "MER-1002",
    amount: 75000,
    currency: "NGN",
    status: "failed",
    paymentMethod: "card",
    channel: "web",
    customerName: "Michael Obi",
    customerEmail: "michael.obi@email.com",
    timestamp: "2025-12-14 11:45:23",
    bankName: "Access Bank",
  },
  {
    id: "4",
    transactionRef: "TXN-2025-12348",
    merchantName: "TopStak Tech Academy",
    merchantId: "MER-1005",
    amount: 120000,
    currency: "NGN",
    status: "successful",
    paymentMethod: "transfer",
    channel: "api",
    customerName: "Blessing Eze",
    customerEmail: "blessing.eze@email.com",
    timestamp: "2025-12-13 08:20:11",
    bankName: "UBA",
  },
  {
    id: "5",
    transactionRef: "TXN-2025-12349",
    merchantName: "Aisha Beauty Hub",
    merchantId: "MER-1006",
    amount: 32000,
    currency: "NGN",
    status: "pending",
    paymentMethod: "ussd",
    channel: "mobile",
    customerName: "David Okoro",
    customerEmail: "david.okoro@email.com",
    timestamp: "2025-12-15 13:10:55",
    bankName: "Zenith Bank",
  },
  {
    id: "6",
    transactionRef: "TXN-2025-12350",
    merchantName: "Chinedu Mini Mart",
    merchantId: "MER-1004",
    amount: 8500,
    currency: "NGN",
    status: "successful",
    paymentMethod: "card",
    channel: "pos",
    customerName: "Grace Adeleke",
    customerEmail: "grace.adeleke@email.com",
    timestamp: "2025-12-15 10:25:33",
    bankName: "First Bank Nigeria",
    terminalId: "TRM-001234",
  },
];

// ============================================
// MOCK PERMISSIONS
// ============================================

export const mockPermissions = {
  SUPER_ADMIN: [
    "manage_banks",
    "manage_merchants",
    "manage_users",
    "view_disputes",
    "manage_disputes",
    "view_reports",
    "manage_settings",
    "view_analytics",
    "manage_roles",
    "view_audit_logs",
  ],
  BANK_ADMIN: [
    "view_merchants",
    "manage_merchants",
    "view_disputes",
    "manage_disputes",
    "view_requests",
    "approve_requests",
    "view_reports",
    "manage_bank_profile",
  ],
  MERCHANT_ADMIN: [
    "view_transactions",
    "view_disputes",
    "create_dispute",
    "view_requests",
    "create_request",
    "view_reports",
    "manage_profile",
    "view_settlements",
  ],
};

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Get mock user by role
 */
export const getMockUserByRole = (role: UserRole): User => {
  switch (role) {
    case UserRole.SUPER_ADMIN:
      return mockSuperAdmin;
    case UserRole.BANK_ADMIN:
      return mockBankAdmin;
    case UserRole.MERCHANT_ADMIN:
      return mockMerchantAdmin;
    default:
      return mockSuperAdmin;
  }
};

/**
 * Get mock auth credentials for testing login
 */
export const mockLoginCredentials = {
  superAdmin: {
    email: "admin@interswitch.com",
    password: "SuperAdmin@123",
  },
  bankAdmin: {
    email: "admin@firstbank.com",
    password: "BankAdmin@123",
  },
  merchantAdmin: {
    email: "admin@dstvnigeria.com",
    password: "MerchantAdmin@123",
  },
};
