'use client';

import * as React from 'react';
import { ReactNode } from 'react';
import Button from './Button';
 
type Action = {
  label: string;
  onClick?: () => void;
  href?: string;
  icon?: ReactNode;
};

type PageHeaderProps = {
  className?: string;
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  badges?: ReactNode;
  stat?: ReactNode;
  action?: Action;
  dense?: boolean;
};

export default function PageHeader({
  className = '',
  icon,
  title,
  description,
  badges,
  stat,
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
            <h1 className={`font-bold text-gray-900 ${dense ? 'text-2xl' : 'text-3xl'}`}>
              {title}
            </h1>
          )}

          {description && (
            <p className={`text-gray-700 ${dense ? 'mt-2 text-base' : 'mt-3 text-lg'}`}>
              {description}
            </p>
          )}

          {action?.label && (
            <div className="mt-5"> 
              <Button onClick={action.onClick}>
                {action.icon && <span className="mr-2 inline-flex">{action.icon}</span>}
                {action.label}
              </Button>
            </div>
          )}
        </div>

        {icon && <div className="shrink-0">{icon}</div>}
      </div>

      {(badges || stat) && (
        <div className="mt-6">
          {badges && <div className="mb-3 flex items-center gap-4">{badges}</div>}

          {stat && (
            <p className="text-xl font-semibold text-gray-900 text-center md:text-left">
              {stat}
            </p>
          )}
        </div>
      )}
    </header>
  );
}
