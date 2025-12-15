import { bankListData } from "@/constants/mocks/mocks";
import { ValueOf } from "../helper";

export type MerchantBantType = ValueOf<typeof bankListData>;
