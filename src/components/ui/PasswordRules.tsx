import { Check, X } from "lucide-react";

type RuleKey =
  | "length"
  | "number"
  | "lowercase"
  | "uppercase"
  | "special"
  | "match";

export const validatePassword = (password: string, confirmPassword: string) => {
  return {
    length: password.length >= 8,
    number: /\d/.test(password),
    lowercase: /[a-z]/.test(password),
    uppercase: /[A-Z]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
    match: password.length > 0 && password === confirmPassword,
  } satisfies Record<RuleKey, boolean>;
};

export default function PasswordRules({
  password,
  confirmPassword,
}: {
  password: string;
  confirmPassword: string;
}) {
  const rules = validatePassword(password, confirmPassword);

  const ruleList: { key: RuleKey; label: string }[] = [
    { key: "number", label: "1 number" },
    { key: "length", label: "8 characters" },
    { key: "lowercase", label: "1 lowercase letter" },
    { key: "uppercase", label: "1 uppercase letter" },
    { key: "special", label: "1 special character" },
    { key: "match", label: "Password match" },
  ];

  return (
    <div className="mt-3">
      <p className="font-medium mb-2 text-gray-700">
        Passwords must contain at least:
      </p>
      <div className="flex flex-wrap gap-2">
        {ruleList.map((rule) => (
          <div
            key={rule.key}
            className={`
              flex items-center gap-1 px-3 py-1 rounded-full text-sm
              ${
                rules[rule.key]
                  ? "bg-green-100 text-green-700"
                  : password.length < 8
                    ? "bg-gray-100 text-gray-500"
                    : "bg-primary-red-200 text-primary-red-400"
              }
            `}
          >
            {rules[rule.key] ? <Check size={14} /> : <X size={14} />}
            {rule.label}
          </div>
        ))}
      </div>
    </div>
  );
}
