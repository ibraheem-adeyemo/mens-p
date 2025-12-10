import { SearchIcon } from "@/assets/icons/dashboardIcons";
import Button from "@/components/forms/custom-button";
import TextField from "@/components/forms/text-field";

interface SearchInputProps {
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSearch?: () => void;
  label?: string;
  className?: string;
  buttonText?: string;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  placeholder = "Search...",
  value,
  onChange,
  onSearch,
  label = "Search",
  className = "",
  buttonText = "Search",
}) => {
  return (
    <div
      data-testid="search-input"
      className={`flex w-full items-center ${className}`} //space-x-6
    >
      <div className="w-full">
        <TextField
          label={label}
          value={value}
          inputType="string"
          placeholder={placeholder}
          preAppend={<SearchIcon className="!text-text-secondary" />}
          onChange={onChange}
          className="bg-input-fill-enabled text-text-secondary !py-4.5 !h-[55px]"
        />
      </div>
      <div className="self-end">
        {onSearch && (
          <Button
            text={buttonText}
            className="text-primary-blue-500 bg-primary-blue-100 border-primary-blue-500 border border-solid px-8 !py-3.5 font-semibold"
            onClick={onSearch}
          />
        )}
      </div>
    </div>
  );
};
