interface RegistrationNumberInputProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export default function RegistrationNumberInput({
  value,
  onChange,
  className = '',
}: RegistrationNumberInputProps) {
  return (
    <div className={className}>
      <label
        htmlFor="registration"
        className="block text-sm font-medium text-gray-700 mb-2"
      >
        Enter Vehicle Registration Number
      </label>
      <div className="flex items-stretch rounded-lg overflow-hidden border-2 border-gray-800 bg-[#FFD200]">
        <div className="flex-shrink-0 w-12 bg-[#012169] flex items-center justify-center p-2">
          <img
            src="/assets/gb-icon.svg"
            alt="GB"
            className="h-16 object-contain"
          />
        </div>
        <input
          id="registration"
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value.toUpperCase())}
          placeholder="SG65 YBA"
          maxLength={8}
          className="flex-1 bg-[#FFD200] px-4 py-3 text-4xl font-bold text-gray-900 placeholder:text-gray-600 focus:outline-none tracking-wider uppercase"
        />
      </div>
    </div>
  );
}
