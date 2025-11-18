import { role } from "../lib/data";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from 'next/navigation';
import { useMemo } from 'react';

interface MenuItem {
  icon: string;
  label: string;
  href: string;
  visible: string[];
}

interface MenuSection {
  title: string;
  items: MenuItem[];
}

export const menuItems: MenuSection[] = [
  {
    title: "ANA MENÜ",
    items: [
      {
        icon: "/home.png",
        label: "Dashboard",
        href: "/dashboard",
        visible: ["admin", "player", "coach"],
      },
      {
        icon: "/student.png",
        label: "Oyuncu Profilleri",
        href: "/dashboard/player-profiles",
        visible: ["admin", "coach"],
      },
      {
        icon: "/teacher.png",
        label: "Takım Profilleri",
        href: "/dashboard/team-profiles",
        visible: ["admin", "coach"],
      },
      {
        icon: "/result.png",
        label: "Maç Geçmişi",
        href: "/dashboard/match-history",
        visible: ["admin", "player", "coach"],
      },
      {
        icon: "/class.png",
        label: "Ajan Bilgileri",
        href: "/dashboard/agent-insights",
        visible: ["admin", "player", "coach"],
      },
      {
        icon: "/subject.png",
        label: "Harita İstatistikleri",
        href: "/dashboard/map-statistics",
        visible: ["admin", "player", "coach"],
      },
      {
        icon: "/exam.png",
        label: "Silah Performansı",
        href: "/dashboard/weapon-performance",
        visible: ["admin", "player", "coach"],
      },
      {
        icon: "/assignment.png",
        label: "Başarılar",
        href: "/dashboard/achievements",
        visible: ["admin", "player", "coach"],
      },
      {
        icon: "/finance.png",
        label: "Sıralama Tablosu",
        href: "/dashboard/leaderboards",
        visible: ["admin", "player", "coach"],
      },
      {
        icon: "/attendance.png",
        label: "İstatistikler",
        href: "/dashboard/analytics",
        visible: ["admin", "player", "coach"],
      },
    ],
  },
  {
    title: "AYARLAR",
    items: [
      {
        icon: "/profile.png",
        label: "Profil Ayarları",
        href: "/dashboard/profile-settings",
        visible: ["admin", "player", "coach"],
      },
      {
        icon: "/logout.png",
        label: "Çıkış",
        href: "/dashboard/logout",
        visible: ["admin", "player", "coach"],
      },
    ],
  },
];

const MenuItem = ({ item, isActive }: { item: MenuItem; isActive: boolean }) => (
  <Link
    href={isActive ? '#' : item.href}
    onClick={(e) => {
      if (isActive) {
        e.preventDefault();
      }
    }}
    className={`flex items-center justify-center lg:justify-start gap-4 py-2 md:px-2 rounded-md transition-colors ${
      isActive
        ? 'bg-red-50 text-red-600'
        : 'text-gray-500 hover:bg-gray-100'
    }`}
  >
    <Image 
      src={item.icon} 
      alt="" 
      width={20} 
      height={20} 
      loading="eager"
      priority={isActive}
    />
    <span className="hidden lg:block">{item.label}</span>
  </Link>
);

const Menu = () => {
  const pathname = usePathname();

  const filteredMenuItems = useMemo(() => 
    menuItems.map(section => ({
      ...section,
      items: section.items.filter(item => item.visible.includes(role))
    })).filter(section => section.items.length > 0),
    []
  );

  return (
    <div className="mt-4 text-sm">
      {filteredMenuItems.map((section) => (
        <div className="flex flex-col gap-2" key={section.title}>
          <span className="hidden lg:block text-gray-400 font-light my-4">
            {section.title}
          </span>
          {section.items.map((item) => (
            <MenuItem
              key={item.href}
              item={item}
              isActive={pathname === item.href}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export default Menu;