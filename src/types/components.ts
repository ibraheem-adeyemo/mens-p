import React, { ReactNode } from "react";

export type CustomLabelProps = {
  error?: string;
  label: string;
  htmlFor?: string;
  idValue?: string;
  icon?: string;
  className?: string;
  shouldBold?: boolean;
  hasRequiredStar?: boolean;
};

export type SpecialBorderProps = {
  fieldHasBorder?: boolean;
  borderStyling?: string;
};

export type InputProps = React.DetailedHTMLProps<
  React.InputHTMLAttributes<HTMLInputElement>,
  HTMLInputElement
>;

export type CustomInputProps = {
  preAppend?: React.ReactNode;
  postAppend?: React.ReactNode;
  isLoading?: boolean;
  error?: string | ReactNode;
  inputType?: "string" | "number" | "currency" | "password";
  forgotPassword?: boolean;
} & Omit<InputProps, "size"> &
  Omit<CustomLabelProps, "label" | "error">;

export type messageType = {
  type: "error" | "success" | "info";
  message: string;
};

export type TextAreaProps = React.DetailedHTMLProps<
  React.TextareaHTMLAttributes<HTMLTextAreaElement>,
  HTMLTextAreaElement
>;

export type CustomTextAreaProps = {
  messageType?: messageType;
  isLoading?: boolean;
  error?: string | ReactNode;
  labelStyles?: string;
  isRequired?: boolean;
  label?: string;
  borderStyling?: string;
  fieldHasBorder: boolean;
  maxLength?: number;
} & Omit<TextAreaProps, "size">;

export type CustomSelectProps = {
  value: string;
  onChange: (value: string) => void;
  options: OptionProp[];
  placeholder?: string;
  side?: "top" | "bottom" | "left" | "right";
  triggerClassName?: string;
  contentClassName?: string;
  testIdPrefix?: string;
};

type BasePasswordFieldProps = {
  hasStrengthMeter?: boolean;
};

export type CustomFieldProps = {
  messageType?: {
    type: "error" | "success" | "info";
    message: string;
  };
  error?: string | ReactNode;
  extra?: React.ReactNode;
  extraBottom?: React.ReactNode;
  labelStyles?: string;
  isRequired?: boolean;
  isLoading?: boolean;
} & CustomLabelProps &
  CustomInputProps &
  BasePasswordFieldProps;

export type ButtonProps = React.DetailedHTMLProps<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
>;

export type CustomButtonProps = {
  text: string | React.ReactNode;
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: React.ReactNode;
} & ButtonProps;

export type CheckboxProps = {
  className?: string;
  label: React.ReactNode;
  checked?: boolean;
  labelClassName?: string;
  onChange: () => void;
};

export type OptionProp = {
  label: string;
  value: string;
};

interface BaseSelectFieldProps {
  onChange: (value: OptionProp | OptionProp[]) => void;
}

export interface MultiSelectFieldProps extends BaseSelectFieldProps {
  id: string;
  placeholder: string;
  options: OptionProp[];
  isMulti?: boolean;
  isSearchable?: boolean;
  searchPlaceholder?: string;
  defaultValue?: OptionProp[];
  error?: string;
  label?: string;
  isLoading?: boolean;
  onOpen?: () => void;
  extra?: React.ReactNode;
  disabled?: boolean;
  labelStyles?: string;
  isRequired?: boolean;
  className?: string;
  value?: OptionProp[];
}

export interface SelectFieldProps extends BaseSelectFieldProps {
  id: string;
  name?: string;
  placeholder: string;
  options: readonly OptionProp[];
  isMulti?: boolean;
  isSearchable?: boolean;
  searchPlaceholder?: string;
  defaultValue?: OptionProp;
  error?: string;
  label?: string;
  isLoading?: boolean;
  onOpen?: () => void;
  extra?: React.ReactNode;
  disabled?: boolean;
  labelStyles?: string;
  isRequired?: boolean;
  className?: string;
  value?: OptionProp | OptionProp[];
}

export interface AuditDto {
  id: string;
  ipAddress: string;
  actionType: string;
  actionInitiator: string;
  logDate: string;
  status: string;
}
export interface FormValues {
  searchKey: string;
  status: string | undefined;
}

export interface FilterProps {
  handleSearch: (formValues: FormValues) => void;
  formValues: FormValues;
  statusOptions: OptionProp[];
  searchPlaceholder?: string;
  selectPlaceholder?: string;
  testId?: string;
  searchLoading?: boolean;
  setFormValues?: React.Dispatch<React.SetStateAction<FormValues>>;
}
