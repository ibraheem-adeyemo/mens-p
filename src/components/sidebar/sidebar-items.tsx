import { Routes } from "@/constants/routes";
import {
  DashboardIcon,
  UserManagementIcon,
  RolesManagementIcon,
  ControlManagementIcon,
  CustomerInformationIcon,
  AuditTrailIcon,
  TransactionsIcon,
  RequestsIcon,
  SettingsIcon,
  ReportsIcon,
} from "@/assets/icons/sidebar-icons";

const sidebarItems = [
  {
    title: "Dashboard",
    icon: <DashboardIcon />,
    url: Routes.dashboard,
  },
  {
    title: "User Management",
    icon: <UserManagementIcon />,
    url: Routes.userManagement,
  },
  {
    title: "Roles Management",
    icon: <RolesManagementIcon />,
    url: Routes.rolesManagement,
  },
  {
    title: "Control Management",
    icon: <ControlManagementIcon />,
    url: Routes.controlManagement,
  },
  {
    title: "Customer Information",
    icon: <CustomerInformationIcon />,
    url: Routes.customerInformation,
  },
  {
    title: "Audit Trail",
    icon: <AuditTrailIcon />,
    url: Routes.auditTrail,
  },
  {
    title: "Transactions",
    icon: <TransactionsIcon />,
    url: Routes.transactions,
  },
  {
    title: "Requests",
    icon: <RequestsIcon />,
    url: Routes.requests,
    badgeCount: 0,
  },
  {
    title: "Reports",
    icon: <ReportsIcon />,
    url: Routes.reports,
  },
  {
    title: "Settings",
    icon: <SettingsIcon />,
    url: Routes.settings,
  },
];

export default sidebarItems;
