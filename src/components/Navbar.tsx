import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { useAuth } from "@/hooks/use-auth";
import { useAppSelector } from "@/store/hooks";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LogOut, User, LayoutDashboard } from "lucide-react";
import { AuthModal } from "@/components/auth/AuthModal";

interface NavbarProps {
  variant?: "default" | "light";
}

export function Navbar({ variant = "default" }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<"login" | "register">("login");
  const { logout } = useAuth(); // Keep useAuth for logout
  const { user } = useAppSelector(state => state.auth); // Get user from Redux store

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Projects", href: "/projects" },
    { name: "Calculator", href: "/calculator" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  // Helper to determine if we should use dark text
  const useDarkText = scrolled || variant === "light";

  return (
    <nav
      className={cn(
        "fixed w-full z-50 transition-all duration-300",
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-md py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="bg-primary p-2 rounded-lg group-hover:bg-primary/90 transition-colors">
              <Sun className="h-6 w-6 text-white" />
            </div>
            <span className={cn(
              "text-xl font-bold font-display tracking-tight",
              useDarkText ? "text-secondary" : "text-white mix-blend-difference"
            )}>
              {siteConfig.name.substring(0, 8)}<span className="text-primary">{siteConfig.name.substring(8)}</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary",
                  location === link.href 
                    ? "text-primary font-semibold" 
                    : useDarkText ? "text-foreground/80" : "text-white/90 hover:text-white"
                )}
              >
                {link.name}
              </Link>
            ))}


            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-9 w-9 border-2 border-white/20">
                      <AvatarImage src={user.avatar} alt={user.name || user.username} />
                      <AvatarFallback>{(user.name || user.username).charAt(0)}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{user.name || user.username}</p>
                      <p className="text-xs leading-none text-muted-foreground">{user.username}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {user.role === 'admin' && (
                     <DropdownMenuItem asChild>
                       <Link href="/admin/dashboard" className="cursor-pointer">
                         <LayoutDashboard className="mr-2 h-4 w-4" />
                         <span>Admin Panel</span>
                       </Link>
                     </DropdownMenuItem>
                  )}
                  <DropdownMenuItem>
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => logout()} className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center space-x-4">
                <Button 
                   onClick={() => { setAuthModalTab("login"); setIsAuthModalOpen(true); }}
                   className={cn(
                      "bg-primary text-secondary hover:bg-primary/90",
                      !useDarkText && "bg-white text-primary hover:bg-white/90"
                   )}
                >
                   Login / Sign Up
                </Button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={cn(
                "p-2 rounded-md transition-colors",
                useDarkText ? "text-foreground" : "text-white"
              )}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background border-b border-border shadow-lg animate-in slide-in-from-top-5">
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "block text-lg font-medium py-2 border-b border-border/50 last:border-0",
                  location === link.href ? "text-primary" : "text-foreground/80"
                )}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 space-y-3">
              {user ? (
                 <>
                  {user.role === 'admin' && (
                    <Link href="/admin/dashboard">
                      <Button variant="outline" className="w-full justify-start gap-2">
                        <LayoutDashboard className="h-4 w-4" /> Admin Panel
                      </Button>
                    </Link>
                  )}
                   <div className="flex items-center gap-3 p-2 bg-muted/50 rounded-lg">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={user.avatar} alt={user.name || user.username} />
                        <AvatarFallback>{(user.name || user.username).charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="font-medium text-sm">{user.name || user.username}</span>
                        <span className="text-xs text-muted-foreground">{user.username}</span>
                      </div>
                   </div>
                   <Button onClick={logout} variant="destructive" className="w-full">
                      Log Out
                   </Button>
                 </>
              ) : (
                <>

                  <div className="grid grid-cols-1">
                    <Button 
                      onClick={() => { 
                        setAuthModalTab("login"); 
                        setIsAuthModalOpen(true); 
                        setIsOpen(false); 
                      }}
                      className="w-full bg-primary text-secondary hover:bg-primary/90"
                    >
                      Login / Sign Up
                    </Button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
      <AuthModal 
        open={isAuthModalOpen} 
        onOpenChange={setIsAuthModalOpen} 
        defaultTab={authModalTab}
      />
    </nav>
  );
}
