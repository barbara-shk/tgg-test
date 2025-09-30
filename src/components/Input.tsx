interface InputProps {
  id: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  maxLength?: number;
  required?: boolean;
}

export default function Input({
  id,
  type = 'text',
  value,
  onChange,
  placeholder,
  className = '',
  maxLength,
  required = false,
}: InputProps) {
  const baseClasses =
    'w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 text-gray-700';

  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`${baseClasses} ${className}`}
      maxLength={maxLength}
      data-testid={id + '-input'}
      required={required}
    />
  );
}
