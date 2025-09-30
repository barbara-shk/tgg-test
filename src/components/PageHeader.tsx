'use client';

import * as React from 'react';
import { ReactNode } from 'react';
import Button, { ButtonProps } from './Button';

type Action = {
  label: string;
  onClick?: () => void;
  href?: string;
  icon?: ButtonProps['icon'];
};

type PageHeaderProps = {
  className?: string;
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  action?: Action;
  dense?: boolean;
};

export default function PageHeader({
  className = '',
  icon,
  title,
  description,
  action,
  dense = false,
}: PageHeaderProps) {
  return (
    <header
      className={`${dense ? 'pt-5 pb-4' : 'pt-8 pb-6'} px-4 md:px-6 ${className}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          {title && (
            <h1
              className={`font-bold text-gray-900 ${dense ? 'text-2xl' : 'text-3xl'}`}
            >
              {title}
            </h1>
          )}

          {description && (
            <div
              className={`text-gray-700 ${dense ? 'mt-2 text-base' : 'mt-3 text-lg'}`}
            >
              {description}
            </div>
          )}

          {action?.label && (
            <div className="mt-5">
              <Button
                onClick={action.onClick}
                variant="primary"
                icon={action.icon}
              >
                {action.label}
              </Button>
            </div>
          )}
        </div>

        {icon && <div className="shrink-0">{icon}</div>}
      </div>
    </header>
  );
}
