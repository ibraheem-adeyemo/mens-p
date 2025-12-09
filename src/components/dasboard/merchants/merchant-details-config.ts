// merchantDetails.ts

interface IMerchantDetails {
  name: string;
  category: string;
  email: string;
  merchantId: string | number;
  rcTin: string;
}
export const merchantDetailsConfig = (merchant: IMerchantDetails) => [
  {
    label: "Merchant Name",
    value: merchant.name,
  },
  {
    label: "Category",
    value: merchant.category,
  },
  {
    label: "Email",
    value: merchant.email,
  },
  {
    label: "Merchant ID",
    value: merchant.merchantId,
  },
  {
    label: "RC/TIN",
    value: merchant.rcTin,
  },
];
