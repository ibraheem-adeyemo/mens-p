export interface Requests {
  id?: number;
  requestId?: string;
  initiatedBy?: string;
  initiatedAt?: string;
  status?: string;
  approvedBy?: string | null;
  approvedAt?: string | null;
  rejectionReason?: string | null;
  action?: string;

  customer?: string;
  amount?: string | number;
  recipientBank?: string;
  subscriptionInvoice: string;
  date: string;
}

export interface ApiResponse {
  data?: {
    responseCode?: number;
    responseMessage?: string;
  };
  [key: string]: unknown;
}

export interface ErrorInResponse {
  responseCode: number;
  responseMessage: string;
  status: number;
  data?: {
    responseCode: number;
    responseMessage: string;
    errors?: {
      field: string;
      message: string;
    }[];
  };
}
