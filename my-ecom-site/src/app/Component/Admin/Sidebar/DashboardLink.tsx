import Link from 'next/link';
import { DashboardLinkProps } from '@/utils/types';

export default function DashboardLink({ item, isOpen }: { item: DashboardLinkProps, isOpen?: boolean }): React.ReactElement {
  return (
    <Link
      title={item.name}
      href={item.link || '#'}
      className={`flex mt-1 w-full items-center gap-4 p-2 justify-start rounded-sm transition-colors duration-200
        ${item.isActive ? 'bg-pink-600 text-white' : 'text-gray-700 dark:text-gray-300'}
        hover:bg-pink-600 hover:text-white
        ${item.className || ''}`}
      {...item}
    >
      <span className="text-2xl">{item.icon}</span>
      {isOpen && <span className="">{item.name}</span>}
    </Link>
  );
}