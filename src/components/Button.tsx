import {
  MagnifyingGlassIcon,
  CheckIcon,
  ChevronRightIcon,
  PlusIcon,
  ChevronDownIcon,
  ArrowUpTrayIcon,
} from '@heroicons/react/24/outline';
import { ReactNode } from 'react';

export interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit';
  variant?:
    | 'primary'
    | 'secondary'
    | 'outline'
    | 'disabled'
    | 'grey'
    | 'upload';
  icon?:
    | 'search'
    | 'check'
    | 'chevron'
    | 'plus'
    | 'down'
    | 'upload'
    | 'whatsapp'
    | 'image'
    | null;
  iconPosition?: 'left' | 'right';
  className?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  shape?: 'default' | 'pill';
}

export default function Button({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  shape = 'default',
  icon = null,
  iconPosition = 'left',
  className = '',
  disabled = false,
  fullWidth = true,
}: ButtonProps) {
  const icons = {
    search: <MagnifyingGlassIcon className="w-5 h-5" />,
    check: <CheckIcon className="w-5 h-5" />,
    chevron: <ChevronRightIcon className="w-4 h-4" />,
    plus: <PlusIcon className="w-5 h-5" />,
    down: <ChevronDownIcon className="w-5 h-5" />,
    upload: <ArrowUpTrayIcon className="w-5 h-5" />,
    whatsapp: (
      <img src="/assets/whatsapp-logo.svg" alt="WhatsApp" className="w-5 h-5" />
    ),
    image: (
      <img
        src="/assets/upload-picture-icon.svg"
        alt="Upload"
        className="w-7 h-7"
      />
    ),
  };
  const baseClasses =
    'font-semibold py-4 px-6 transition-all duration-200 flex items-center justify-center gap-2 text-lg';

  const shapeClasses = {
    default: 'rounded-lg',
    pill: 'rounded-full h-10',
  };

  const variantClasses = {
    primary: 'bg-[#ff0066] text-white hover:bg-[#e6005c] active:bg-[#cc0052]',
    secondary: 'bg-[#00d9a3] text-white hover:bg-[#00c292] active:bg-[#00ab81]',
    outline:
      'bg-transparent border-2 border-[#00d9a3] text-[#00d9a3] hover:bg-[#00d9a3] hover:text-white',
    disabled: 'bg-gray-400 text-white cursor-not-allowed',
    grey: 'bg-[#B8B8BE] text-white hover:bg-gray-300',
    upload: 'bg-[#CDF8F6] text-[#01928D] border-[#00F2EA] border-3',
  };

  const widthClass = fullWidth ? 'w-full' : 'w-auto';
  const disabledClass = disabled
    ? 'opacity-50 cursor-not-allowed pointer-events-none'
    : '';
  const currentVariant = disabled ? 'disabled' : variant;

  return (
    <button
      type={type}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={`${baseClasses} ${shapeClasses[shape]} ${variantClasses[currentVariant]} ${widthClass} ${disabledClass} ${className}`}
    >
      {icon && iconPosition === 'left' && icons[icon]}
      <span>{children}</span>
      {icon && iconPosition === 'right' && icons[icon]}
    </button>
  );
}
