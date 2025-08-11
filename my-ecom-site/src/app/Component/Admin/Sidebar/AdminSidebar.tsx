'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { DashboardLinkProps } from '@/utils/types';
import DashboardLink from './DashboardLink';
import { usePathname } from 'next/navigation';
import {
  FaBox,
  FaChartLine,
  FaCog,
  FaCreditCard,
  FaNewspaper,
  FaShoppingCart,
  FaSignOutAlt,
  FaStar,
  FaTachometerAlt,
  FaUsers,
  FaBars,
  FaImage,
} from 'react-icons/fa';
import { motion } from 'framer-motion'; // Adding Framer Motion for animations

interface AdminSidebarProps {
  dashboardItems?: DashboardLinkProps[];
}

export default function AdminSidebar({ dashboardItems }: AdminSidebarProps): React.ReactElement {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false); // Start collapsed for better UX
  const asideRef = useRef<HTMLDivElement>(null);

  const menuItems: DashboardLinkProps[] = dashboardItems || [
    { name: 'Dashboard', icon: <FaTachometerAlt />, link: '/pages/admin/dashboard', isActive: pathname.includes('/dashboard') },
    { name: 'Orders', icon: <FaShoppingCart />, link: '/pages/admin/orders', isActive: pathname.includes('/orders') },
    { name: 'Products', icon: <FaBox />, link: '/pages/admin/products', isActive: pathname.includes('/products') },
    { name: 'Images', icon: <FaImage />, link: '/pages/admin/images', isActive: pathname.includes('/images') },
    { name: 'Sales', icon: <FaChartLine />, link: '/pages/admin/sales', isActive: pathname.includes('/sales') },
    { name: 'Payments', icon: <FaCreditCard />, link: '/pages/admin/payment', isActive: pathname.includes('/payment') },
    { name: 'Posts', icon: <FaNewspaper />, link: '/pages/admin/posts', isActive: pathname.includes('/posts') },
    { name: 'Reviews', icon: <FaStar />, link: '/pages/admin/reviews', isActive: pathname.includes('/reviews') },
    { name: 'Settings', icon: <FaCog />, link: '/pages/admin/settings', isActive: pathname.includes('/settings') },
    { name: 'Logout', icon: <FaSignOutAlt />, link: '/pages/admin/logout', isActive: pathname.includes('/logout') },
  ];

  useEffect(() => {
    const handleMouseEnter = () => setIsOpen(true);
    const handleMouseLeave = () => setIsOpen(false);

    const asideElement = asideRef.current;
    if (asideElement) {
      asideElement.addEventListener('mouseenter', handleMouseEnter);
      asideElement.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      if (asideElement) {
        asideElement.removeEventListener('mouseenter', handleMouseEnter);
        asideElement.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  const toggleSidebar = () => setIsOpen(!isOpen);

  // Animation variants
  const sidebarVariants = {
    open: { width: '16rem', transition: { type: 'spring', stiffness: 200, damping: 20 } },
    closed: { width: '4.5rem', transition: { type: 'spring', stiffness: 200, damping: 20 } },
  };

  const textVariants = {
    open: { opacity: 1, x: 0, transition: { delay: 0.1 } },
    closed: { opacity: 0, x: -20, transition: { duration: 0.1 } },
  };

  return (
    <motion.aside
      ref={asideRef}
      initial="closed"
      animate={isOpen ? 'open' : 'closed'}
      variants={sidebarVariants}
      className="relative min-h-screen dark:bg-gradient-to-b from-gray-900 to-gray-800 text-white shadow-2xl z-50 overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-700/50">
        <Link href="/" className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center shadow-lg">
            <span className="text-white text-2xl font-bold">M</span>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="mt-8 space-y-5 px-2">
        <div className="space-y-1">
          {menuItems.map((item) => (
            <motion.div
              key={item.name}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group ml-1 flex flex-col gap-4"
            >
              <DashboardLink item={item} isOpen={isOpen} />
            </motion.div>
          ))}
        </div>
      </nav>

      {/* Footer */}
      <motion.div
        variants={textVariants}
        className="absolute bottom-0 w-full p-4 border-t border-gray-700/50"
      >
        {isOpen && (
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center shadow-md">
              <span className="text-white font-semibold">AD</span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-100">Admin Name</p>
              <p className="text-xs text-gray-400">admin@example.com</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-2 text-xs text-pink-400 hover:text-pink-300"
              >
                Edit Profile
              </motion.button>
            </div>
          </div>
        )}
      </motion.div>
    </motion.aside>
  );
}