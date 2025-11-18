import Image from "next/image"
import TableSearch from "./TableSearch"
import { Button } from "./ui/button"
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu"
import { Bell, MessageSquare } from "lucide-react"
import { usePathname, useRouter } from 'next/navigation'
import { menuItems } from './Menu'
import { handleLogout } from '../lib/auth-utils'

interface NavbarProps {
  user?: {
    name: string;
    username: string;
    image?: string;
  };
  unreadMessages?: number;
  unreadNotifications?: number;
}

const NotificationBadge = ({ count }: { count: number }) => {
  if (count <= 0) return null;
  
  return (
    <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center bg-purple-500 text-white rounded-full text-xs">
      {count}
    </span>
  );
};

const UserButton = ({ user }: { user: NavbarProps['user'] }) => (
  <Button 
    variant="ghost" 
    className="flex items-center gap-2 hover:bg-gray-100 h-auto py-2"
  >
    <div className='flex flex-col items-end'>
      <span className="text-sm font-medium">{user?.name || "İsim"}</span>
      <span className="text-xs text-gray-500">{user?.username || "Kullanıcı Adı"}</span>
    </div>
    <Image 
      src={user?.image || "/avatar.png"} 
      alt="Profil" 
      width={36} 
      height={36} 
      className="rounded-full"
      priority
    />
  </Button>
);

const Navbar = ({ 
  user, 
  unreadMessages = 0,
  unreadNotifications = 0 
}: NavbarProps) => {
  const router = useRouter();
  const pathname = usePathname();

  const handleSearch = (value: string) => {
    if (!value.trim()) return;
    
    const searchValue = value.toLowerCase();
    const allMenuItems = menuItems.flatMap((section) => section.items);
    const matchedItem = allMenuItems.find((item) => 
      item.label.toLowerCase().includes(searchValue)
    );

    if (matchedItem && pathname !== matchedItem.href) {
      router.push(matchedItem.href);
    }
  };

  return (
    <div className='sticky top-0 z-50 flex items-center justify-between p-4 bg-white border-b'>
      {/* SEARCH BAR */}
      <div className='hidden md:block'>
        <TableSearch 
          onSearch={handleSearch}
          placeholder="Arama yapın..."
        />
      </div>

      {/* ICONS AND USER */}
      <div className='flex items-center gap-4 justify-end w-full md:w-auto'>
        <Button
          variant="ghost"
          size="icon"
          className="relative hover:bg-gray-100"
        >
          <MessageSquare className="h-5 w-5 text-gray-700" />
          {unreadMessages > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center bg-purple-500 text-white rounded-full text-xs">
              {unreadMessages}
            </span>
          )}
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="relative hover:bg-gray-100"
        >
          <Bell className="h-5 w-5 text-gray-700" />
          {unreadNotifications > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center bg-purple-500 text-white rounded-full text-xs">
              {unreadNotifications}
            </span>
          )}
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              className="flex items-center gap-2 hover:bg-gray-100 h-auto py-2"
            >
              <div className='flex flex-col items-end'>
                <span className="text-sm font-medium">{user?.name || "İsim"}</span>
                <span className="text-xs text-gray-500">{user?.username || "Kullanıcı Adı"}</span>
              </div>
              <Image 
                src={user?.image || "/avatar.png"} 
                alt="Profil" 
                width={36} 
                height={36} 
                className="rounded-full"
                priority
              />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>Hesabım</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              className="cursor-pointer"
              onClick={() => {
                if (pathname !== '/dashboard/profile-settings') {
                  router.push('/dashboard/profile-settings');
                }
              }}
            >
              Ayarlar
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              className="text-red-600 cursor-pointer"
              onClick={() => handleLogout(router)}
            >
              Çıkış Yap
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}

export default Navbar