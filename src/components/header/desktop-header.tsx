import React, { useState } from 'react';
// import UserAvatar from '../general/avatar/user-avatar';
import { Skeleton } from '@mui/material';
import { NotificationBell } from '@/assets/icons/headingsIcons';

const DesktopHeader = ({
  collapsed,
  heading,
}: {
  heading: string | undefined;
  collapsed?: boolean;
}) => {
  const [isLoading, setIsLoading] = useState(false)
//   const { logout, isLoggingOut } = useLogout();


  if (isLoading) return <DesktopHeaderSkeleton />;

  return (
    <header
      className={`border-button-outline-stroke-active bg-surface-primary font-averta fixed top-0 right-0 z-50 mb-7 hidden items-center justify-between border-b px-6 py-4 lg:flex ${
        collapsed ? 'left-[6rem]' : 'left-[min(23%,350px)]'
      }`}
    >
      <div className='flex items-center justify-center gap-2'>
        <span className='text-text-primary text-xl font-bold capitalize'>
          {heading ?? 'Dashboard'}
        </span>
      </div>

      <nav>
        <ul className='flex items-center gap-5'>
          <li className='text-icon'>
            <NotificationBell />
          </li>
          <li className='max-w-[150px] text-left'>
            <div className='text-text-primary truncate'>
              Hi, Oluwaseun
            </div>
          </li>
          <li>
            <div className='flex items-center gap-1'>
              <span className='sr-only'>user profile</span>
              {/* <UserAvatar
                name={`${data?.adminUserResponse?.firstName} ${data?.adminUserResponse?.lastName}`}
                signOutFunc={logout}
              /> */}
            </div>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default DesktopHeader;

export const DesktopHeaderSkeleton = ({ collapsed }: { collapsed?: boolean }) => {
  return (
    <header
      className={`border-button-outline-stroke-active bg-surface-primary font-averta fixed top-0 right-0 z-50 mb-7 hidden items-center justify-between border-b px-6 py-4 lg:flex ${
        collapsed ? 'left-[6rem]' : 'left-[23%]'
      }`}
      role='banner'
      data-testid='desktop-header-skeleton'
    >
      <div className='flex items-center justify-center gap-2'>
        <Skeleton
          sx={{ bgcolor: 'var(--input-fill-enabled)' }}
          width={360}
          height={20}
          data-testid='header-skeleton-text'
        />
      </div>

      <nav>
        <ul className='flex items-center gap-5'>
          <li>
            <Skeleton
              sx={{ bgcolor: 'var(--input-fill-enabled)' }}
              variant='circular'
              width={20}
              height={20}
              data-testid='bell-skeleton'
            />
          </li>
          <li className='max-w-[150px] text-left'>
            <Skeleton
              sx={{ bgcolor: 'var(--input-fill-enabled)' }}
              variant='rounded'
              height={12}
              className='mb-1 w-24 !rounded-full'
              data-testid='name-skeleton'
            />
            <Skeleton
              sx={{ bgcolor: 'var(--input-fill-enabled)' }}
              variant='rounded'
              height={10}
              className='w-16 !rounded-full'
              data-testid='subtext-skeleton'
            />
          </li>
          <li>
            <Skeleton
              sx={{ bgcolor: 'var(--input-fill-enabled)' }}
              variant='circular'
              width={32}
              height={32}
              data-testid='avatar-skeleton'
            />
          </li>
        </ul>
      </nav>
    </header>
  );
};
