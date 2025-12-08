// src/components/layout/Sidebar/SidebarLogo.tsx
import Image from "next/image";
import Link from "next/link";

const SidebarLogo = () => {
  return (
    <div className="flex h-[5rem] items-center justify-center py-6 text-text-primary border-b-1 border-input-fill-disabled">
      <Link href="/" className="flex items-center space-x-2">
        <Image
          src="/images/logos/demo-logo.svg"
          alt="company's name Logo"
          width={170}
          height={40}
        />
      </Link>
    </div>
  );
};

export default SidebarLogo;
