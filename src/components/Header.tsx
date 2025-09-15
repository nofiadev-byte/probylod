import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Menu, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-background border-b">
      {/* Top navigation bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <nav className="flex items-center justify-center space-x-0">
              <Link to="/" className="px-6 py-3 hover:bg-primary/90 transition-colors">
                Personal
              </Link>
              <Link to="/business" className="px-6 py-3 bg-black/20 hover:bg-black/30 transition-colors">
                Business
              </Link>
              <Link to="/private-banking" className="px-6 py-3 hover:bg-primary/90 transition-colors hidden lg:block">
                Private Banking
              </Link>
              <Link to="/international" className="px-6 py-3 hover:bg-primary/90 transition-colors hidden lg:block">
                International Banking
              </Link>
            </nav>
            <div className="flex items-center space-x-2 text-sm">
              <Phone className="w-3 h-3 sm:w-4 sm:h-4" />
              <a 
                href="tel:+447853753349" 
                className="hover:text-primary-foreground/80 transition-colors font-medium hidden sm:inline"
              >
                +44 7853 753 349
              </a>
              <span className="sm:hidden font-medium">Support</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Menu */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="hover-scale">
              <Menu className="h-5 w-5" />
              <span className="ml-2">Menu</span>
            </Button>
            <Link to="/" className="flex items-center space-x-2 hover-scale">
              <div className="text-2xl font-bold text-foreground transition-transform hover:scale-110">🏦 LLOYDS BANK  </div>
            </Link>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search"
                className="pl-10 bg-muted/50"
              />
            </div>
          </div>

          {/* Log on Button */}
          <Button asChild className="bg-primary hover:bg-primary/90 hover-scale animate-glow">
            <Link to="/login">🔒 Login</Link>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;