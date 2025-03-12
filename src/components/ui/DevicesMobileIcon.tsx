
import React from 'react';

export const DevicesMobileIcon = ({ className = "", ...props }: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <rect width="10" height="18" x="7" y="3" rx="2" />
      <path d="M11 4h2" />
      <path d="M12 18h.01" />
    </svg>
  );
};
