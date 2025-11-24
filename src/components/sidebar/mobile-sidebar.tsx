import React, { useRef, useEffect } from 'react';
import SidebarMenu from './sidebar-menu';
import { MobileSidebarToggleIcon } from '@/assets/icons/sidebar-icons';
import { Routes } from '@/constants/routes';
import { useDashboardData } from '@/contexts/dashboard-context';

const MobileSidebar = ({
  isSidebarOpen,
  toggleSidebar,
}: {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
}) => {
  const sidebarRef = useRef<HTMLDivElement>(null);
  const { data: dashboardData } = useDashboardData();
  const pendingRequests = dashboardData?.requestSummary?.totalPendingRequests;
  const badgeData = {
    [Routes.requests]: pendingRequests || 0,
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isSidebarOpen &&
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target as Node)
      ) {
        toggleSidebar();
      }
    };

    if (isSidebarOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isSidebarOpen, toggleSidebar]);

  return (
    <>
      {isSidebarOpen && (
        <>
          <button
            aria-label='Close sidebar'
            type='button'
            data-testid='sidebar-overlay'
            className='bg-surface-primary fixed inset-0 z-40 opacity-50 lg:hidden'
            onClick={toggleSidebar}
          ></button>
          <div
            data-testid='mobile-sidebar'
            ref={sidebarRef}
            className={`bg-surface-primary fixed top-0 right-0 z-50 h-full w-[60%] transform lg:hidden ${
              isSidebarOpen ? 'translate-x-0' : 'translate-x-full'
            } transition-transform duration-300 ease-in-out`}
          >
            <div className='mb-4 flex justify-between px-5 py-4'>
              <h1 className='font-bold text-gray-50'>Menu</h1>
              <button
                data-testid='toggle-sidebar'
                type='button'
                className='text-text-primary m-0 p-0'
                onClick={toggleSidebar}
              >
                <span className='sr-only'>toggle sidebar</span>
                <MobileSidebarToggleIcon />
              </button>
            </div>
            <div className='h-[70%] px-4'>
              <SidebarMenu badgeData={badgeData} />
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default MobileSidebar;
