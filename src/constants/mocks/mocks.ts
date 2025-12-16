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
    id: 1,
    requestId: "REQ-2025-001",
    initiatedBy: "Abubakar Ibrahim (MER-1001)",
    initiatedAt: "2025-12-14 09:30 AM",
    status: "Pending",
    approvedBy: null,
    approvedAt: null,
    rejectionReason: null,
    action: "Merchant Profile Update",
  },
  {
    id: 2,
    requestId: "REQ-2025-002",
    initiatedBy: "Fatima Hassan (MER-1002)",
    initiatedAt: "2025-12-13 02:15 PM",
    status: "Approved",
    approvedBy: "Chidinma Okafor",
    approvedAt: "2025-12-14 10:45 AM",
    rejectionReason: null,
    action: "Settlement Account Change",
  },
  {
    id: 3,
    requestId: "REQ-2025-003",
    initiatedBy: "DSTV Nigeria (MER-1235)",
    initiatedAt: "2025-12-12 11:20 AM",
    status: "Rejected",
    approvedBy: "Ngozi Eze",
    approvedAt: "2025-12-13 03:30 PM",
    rejectionReason: "Incomplete documentation",
    action: "Transaction Limit Increase",
  },
  {
    id: 4,
    requestId: "REQ-2025-004",
    initiatedBy: "TopStak Tech Academy (MER-1005)",
    initiatedAt: "2025-12-15 08:45 AM",
    status: "Pending",
    approvedBy: null,
    approvedAt: null,
    rejectionReason: null,
    action: "New Payment Gateway Integration",
  },
  {
    id: 5,
    requestId: "REQ-2025-005",
    initiatedBy: "Aisha Beauty Hub (MER-1006)",
    initiatedAt: "2025-12-11 04:10 PM",
    status: "Approved",
    approvedBy: "Chidinma Okafor",
    approvedAt: "2025-12-12 09:20 AM",
    rejectionReason: null,
    action: "API Key Reset",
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
