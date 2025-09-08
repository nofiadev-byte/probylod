import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Header from "@/components/Header";
import { Link } from "react-router-dom";
import { ArrowRight, Calculator, Shield, HelpCircle, Smartphone } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-slate-900 to-slate-700 text-white overflow-hidden animate-fade-in">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative container mx-auto px-4 py-24">
          <div className="max-w-2xl animate-slide-in-left">
            <h1 className="text-5xl font-bold mb-6 leading-tight">
              Your first home is closer than you think
            </h1>
            <p className="text-xl mb-8 opacity-90">
              Just a 5% deposit needed. Lending is subject to status.
            </p>
            <Button asChild className="bg-white text-slate-900 hover:bg-gray-100 text-lg px-8 py-3 hover-scale">
              <Link to="/mortgages">First time buyer mortgages</Link>
            </Button>
          </div>
        </div>
        {/* Hero Image Placeholder */}
        <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-slate-600/50 to-transparent hidden lg:block animate-slide-in-right">
          <div className="h-full w-full flex items-center justify-center">
            <div className="text-8xl opacity-50 animate-float">🐕</div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="bg-primary text-primary-foreground py-2">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-1">
            <Button asChild variant="ghost" className="h-14 justify-between text-white hover:bg-black/20 hover-scale group">
              <Link to="/calculator">
                <div className="flex items-center space-x-2 group-hover:animate-bounce-gentle">
                  <Calculator className="h-5 w-5" />
                  <span>Mortgage Calculator</span>
                </div>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="ghost" className="h-14 justify-between text-white hover:bg-black/20 hover-scale group">
              <Link to="/help">
                <div className="flex items-center space-x-2 group-hover:animate-bounce-gentle">
                  <HelpCircle className="h-5 w-5 transition-transform group-hover:rotate-12" />
                  <span>Help with money worries</span>
                </div>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="ghost" className="h-14 justify-between text-white hover:bg-black/20 hover-scale group">
              <Link to="/security">
                <div className="flex items-center space-x-2 group-hover:animate-bounce-gentle">
                  <Shield className="h-5 w-5 transition-transform group-hover:scale-110" />
                  <span>Protecting yourself from fraud</span>
                </div>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="ghost" className="h-14 justify-between text-white hover:bg-black/20 hover-scale group animate-glow">
              <Link to="/login">
                <div className="flex items-center space-x-2 group-hover:animate-bounce-gentle">
                  <span className="transition-transform group-hover:scale-125">🔒</span>
                  <span>Log on</span>
                </div>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Mobile App Section */}
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center animate-fade-in">
            <div className="animate-slide-in-left">
              <h2 className="text-4xl font-bold mb-6">Your bank in your pocket</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Join the 10 million customers who already use our highly rated app.
              </p>
              <Button asChild variant="outline" className="text-lg px-6 py-3 hover-scale story-link">
                <Link to="/mobile-app">
                  <Smartphone className="mr-2 h-5 w-5 transition-transform hover:rotate-12" />
                  More about our app
                </Link>
              </Button>
            </div>
            <div className="flex justify-center animate-slide-in-right">
              <div className="w-64 h-96 bg-gradient-to-br from-slate-200 to-slate-300 rounded-3xl shadow-2xl flex items-center justify-center hover-lift card-glow">
                <div className="text-6xl animate-bounce-gentle">📱</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 animate-fade-in">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 animate-scale-in">Our Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-all duration-300 hover-lift card-glow animate-fade-in group">
              <CardHeader>
                <div className="w-full h-48 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg mb-4 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                  <span className="text-4xl animate-bounce-gentle">🏠</span>
                </div>
                <CardTitle>Mortgages</CardTitle>
                <CardDescription>
                  Find a mortgage deal that best suits your needs. Explore and compare our mortgage rates, or apply for a mortgage, online or in our app.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full hover-scale">
                  <Link to="/mortgages">Find your mortgage deals</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 hover-lift card-glow animate-fade-in group">
              <CardHeader>
                <div className="w-full h-48 bg-gradient-to-br from-green-100 to-green-200 rounded-lg mb-4 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                  <span className="text-4xl animate-bounce-gentle">💰</span>
                </div>
                <CardTitle>Savings</CardTitle>
                <CardDescription>
                  Whatever it is you want to save for, our range of savings accounts can help. Find the right account for you.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full hover-scale">
                  <Link to="/savings">View our savings products</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 hover-lift card-glow animate-fade-in group">
              <CardHeader>
                <div className="w-full h-48 bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg mb-4 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                  <span className="text-4xl animate-bounce-gentle">💳</span>
                </div>
                <CardTitle>Current Accounts</CardTitle>
                <CardDescription>
                  Manage your everyday banking with our range of current accounts designed to suit your lifestyle and needs.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full hover-scale">
                  <Link to="/current-accounts">Explore current accounts</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold mb-4">Personal Banking</h3>
              <ul className="space-y-2">
                <li><Link to="/current-accounts" className="hover:text-primary">Current accounts</Link></li>
                <li><Link to="/savings" className="hover:text-primary">Savings</Link></li>
                <li><Link to="/mortgages" className="hover:text-primary">Mortgages</Link></li>
                <li><Link to="/loans" className="hover:text-primary">Loans</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Support</h3>
              <ul className="space-y-2">
                <li><Link to="/help" className="hover:text-primary">Help & support</Link></li>
                <li><Link to="/contact" className="hover:text-primary">Contact us</Link></li>
                <li><Link to="/security" className="hover:text-primary">Security</Link></li>
                <li><Link to="/complaints" className="hover:text-primary">Complaints</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">About</h3>
              <ul className="space-y-2">
                <li><Link to="/about" className="hover:text-primary">About us</Link></li>
                <li><Link to="/careers" className="hover:text-primary">Careers</Link></li>
                <li><Link to="/news" className="hover:text-primary">News</Link></li>
                <li><Link to="/investors" className="hover:text-primary">Investors</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Legal</h3>
              <ul className="space-y-2">
                <li><Link to="/privacy" className="hover:text-primary">Privacy</Link></li>
                <li><Link to="/terms" className="hover:text-primary">Terms & conditions</Link></li>
                <li><Link to="/cookies" className="hover:text-primary">Cookies</Link></li>
                <li><Link to="/accessibility" className="hover:text-primary">Accessibility</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-700 mt-8 pt-8 text-center">
            <p className="text-slate-400">© 2024 Lloyds Banking Group. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
