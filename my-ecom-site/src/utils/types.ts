import React from 'react';

export interface DashboardLinkProps  {
  name: string;          // Name of the dashboard item (e.g., "Home", "Products")
  link: string;          // URL or path for navigation
  icon: React.ReactElement; // Icon as a React element (e.g., from `react-icons`)
  className?: string;    // Optional class for styling
  onClick?: () => void;  // Optional click handler
  isActive?: boolean;    // Optional flag to indicate if the item is active
  children?: React.ReactNode; // Optional children (e.g., dropdown items)
}