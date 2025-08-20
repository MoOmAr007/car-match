import { Button } from "@/components/ui/button";
import { Car, Menu, X } from "lucide-react";
import { useState, useRef, useEffect } from "react";

// مثال لليوزر - بدله ببيانات Supabase
const mockUser = {
  name: "Omar",
  email: "omar@example.com",
};

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const user = mockUser; // null لو مش مسجل

  // إغلاق الدروب داون لو ضغطت بره
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // أكشنات الدروب داون
  const handleProfile = () => {
    alert("Go to Profile page!");
  };

  const handleDashboard = () => {
    alert("Go to Dashboard page!");
  };

  const handleSignOut = () => {
    alert("User signed out!");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-gradient-hero rounded-xl flex items-center justify-center">
            <Car className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-foreground">CarMatch</span>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 text-foreground hover:text-primary transition-colors"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <a href="/" className="text-foreground hover:text-primary transition-colors font-medium">
            Home
          </a>
          <a href="/quiz" className="text-muted-foreground hover:text-primary transition-colors font-medium">
            Find Cars
          </a>
          <a href="/cars" className="text-muted-foreground hover:text-primary transition-colors font-medium">
            Browse Cars
          </a>
          <a href="/about" className="text-muted-foreground hover:text-primary transition-colors font-medium">
            About
          </a>
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4 relative" ref={dropdownRef}>
          {!user ? (
            <>
              <Button variant="ghost" className="text-muted-foreground hover:text-primary">
                Sign In
              </Button>
              <Button className="bg-gradient-hero text-primary-foreground hover:opacity-90 transition-opacity">
                Get Started
              </Button>
            </>
          ) : (
            <>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold hover:opacity-90"
              >
                {user.name.charAt(0).toUpperCase()}
              </button>
              {isDropdownOpen && (
                <div className="absolute right-0 top-12 w-44 bg-background border border-border rounded-xl shadow-lg overflow-hidden animate-fade-in">
                  <button
                    onClick={handleProfile}
                    className="w-full text-left px-4 py-2 text-sm text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    Profile
                  </button>
                  <button
                    onClick={handleDashboard}
                    className="w-full text-left px-4 py-2 text-sm text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    Dashboard
                  </button>
                  <button
                    onClick={handleSignOut}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-600 hover:text-white transition-colors"
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border px-4 py-3 animate-fade-in">
          <div className="flex flex-col gap-4">
            <a href="/" className="text-foreground hover:text-primary transition-colors font-medium">
              Home
            </a>
            <a href="/quiz" className="text-muted-foreground hover:text-primary transition-colors font-medium">
              Find Cars
            </a>
            <a href="/cars" className="text-muted-foreground hover:text-primary transition-colors font-medium">
              Browse Cars
            </a>
            <a href="/about" className="text-muted-foreground hover:text-primary transition-colors font-medium">
              About
            </a>
            <hr className="border-border" />

            {!user ? (
              <>
                <Button variant="ghost" className="justify-start text-muted-foreground hover:text-primary">
                  Sign In
                </Button>
                <Button className="bg-gradient-hero text-primary-foreground justify-start">
                  Get Started
                </Button>
              </>
            ) : (
              <div className="flex flex-col gap-2">
                <span className="font-medium text-foreground">Hello, {user.name}</span>
                <Button variant="ghost" className="justify-start" onClick={handleProfile}>
                  Profile
                </Button>
                <Button variant="ghost" className="justify-start" onClick={handleDashboard}>
                  Dashboard
                </Button>
                <Button variant="ghost" className="text-red-600 justify-start" onClick={handleSignOut}>
                  Sign Out
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
