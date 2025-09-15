import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Header from "@/components/Header";
import { Link } from "react-router-dom";
import { 
  ArrowRight, 
  Calculator, 
  Shield, 
  HelpCircle, 
  Smartphone,
  TrendingUp,
  CreditCard,
  Home,
  PiggyBank,
  Building2,
  Users,
  Award,
  CheckCircle,
  Star,
  Globe,
  Zap,
  Eye,
  Lock,
  HeartHandshake,
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Search
} from "lucide-react";

// Import des images
import heroHomeDog from "@/assets/banking-hero.jpg";
import mobileAppMockup from "@/assets/mobile-app-mockup.png";
import mortgageCouple from "@/assets/mortgage-couple.jpg";
import savingsPiggy from "@/assets/savings-piggy.jpg";
import seniorBanking from "@/assets/senior-banking.jpg";
import happyWomanGreen from "@/assets/happy-woman-green.jpg";
import customerSupportRep from "@/assets/customer-support-rep.jpg";
import dogGarden from "@/assets/dog-garden.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${heroHomeDog})`
          }}
        />
        
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl text-white slide-in-up">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 leading-tight">
              Your first home is closer than 
              <span className="block text-white"> you think</span>
            </h1>
            
            <p className="text-lg sm:text-xl mb-6 sm:mb-8 opacity-90">
              Just a 5% deposit needed. Lending is subject to status.
            </p>
            
            <Button asChild size="lg" className="btn-modern text-white font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 text-sm sm:text-base">
              <Link to="/mortgages">
                First time buyer mortgages
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Bottom navigation bar with enhanced styling */}
        <div className="absolute bottom-0 left-0 right-0 bg-primary/95 backdrop-blur-lg border-t border-white/10">
          <div className="container mx-auto px-2 sm:px-4">
            <div className="grid grid-cols-3 md:grid-cols-5">
              <Button asChild variant="ghost" className="h-12 sm:h-16 text-white hover:bg-white/20 rounded-none border-r border-white/20 group transition-all duration-300">
                <Link to="/calculator" className="flex flex-col sm:flex-row items-center space-y-1 sm:space-y-0 sm:space-x-2 px-1 sm:px-2">
                  <Calculator className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />
                  <span className="group-hover:text-white/90 text-xs sm:text-sm hidden md:inline">Mortgage Calculator</span>
                  <span className="group-hover:text-white/90 text-xs sm:hidden md:hidden">Calculator</span>
                </Link>
              </Button>
              
              <Button asChild variant="ghost" className="h-12 sm:h-16 text-white hover:bg-white/20 rounded-none border-r border-white/20 group transition-all duration-300">
                <Link to="/transfer/verify" className="flex flex-col sm:flex-row items-center space-y-1 sm:space-y-0 sm:space-x-2 px-1 sm:px-2">
                  <Search className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />
                  <span className="group-hover:text-white/90 text-xs sm:text-sm hidden md:inline">Suivre transaction</span>
                  <span className="group-hover:text-white/90 text-xs sm:hidden md:hidden">Suivre</span>
                </Link>
              </Button>
              
              <Button asChild variant="ghost" className="h-12 sm:h-16 text-white hover:bg-white/20 rounded-none border-r border-white/20 group transition-all duration-300">
                <Link to="/help" className="flex flex-col sm:flex-row items-center space-y-1 sm:space-y-0 sm:space-x-2 px-1 sm:px-2">
                  <HelpCircle className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />
                  <span className="group-hover:text-white/90 text-xs sm:text-sm hidden md:inline">Help with money worries</span>
                  <span className="group-hover:text-white/90 text-xs sm:hidden md:hidden">Help</span>
                </Link>
              </Button>
              
              <Button asChild variant="ghost" className="h-12 sm:h-16 text-white hover:bg-white/20 rounded-none border-r border-white/20 group transition-all duration-300 hidden md:flex">
                <Link to="/security" className="flex flex-col sm:flex-row items-center space-y-1 sm:space-y-0 sm:space-x-2 px-1 sm:px-2">
                  <Shield className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />
                  <span className="group-hover:text-white/90 text-xs sm:text-sm">Protecting yourself from fraud</span>
                </Link>
              </Button>
              
              <Button asChild variant="ghost" className="h-12 sm:h-16 text-white hover:bg-white/20 rounded-none group transition-all duration-300">
                <Link to="/login" className="flex flex-col sm:flex-row items-center space-y-1 sm:space-y-0 sm:space-x-2 px-1 sm:px-2">
                  <Users className="w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />
                  <span className="group-hover:text-white/90 text-xs sm:text-sm">Se connecter</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Track Transaction Section - Highly Visible */}
      <section className="py-8 sm:py-12 bg-gradient-to-r from-primary to-primary-glow">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 sm:mb-6">
              Suivez votre transfert en temps réel
            </h2>
            <p className="text-white/90 mb-6 sm:mb-8 text-base sm:text-lg">
              Entrez votre code de transaction pour suivre l'état de votre transfert et accéder à tous les détails
            </p>
            
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-4 items-center">
                <div className="flex-1 w-full">
                  <input
                    type="text"
                    placeholder="Entrez votre code de suivi (ex: TM-12345678)"
                    className="w-full px-4 py-3 rounded-xl border-0 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-white focus:outline-none text-center sm:text-left"
                    id="tracking-code-input"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        const input = e.target as HTMLInputElement;
                        const code = input?.value.trim();
                        if (code) {
                          window.location.href = `/transfer/verify?code=${encodeURIComponent(code)}`;
                        } else {
                          window.location.href = '/transfer/verify';
                        }
                      }
                    }}
                  />
                </div>
                <Button 
                  size="lg" 
                  className="bg-white text-primary hover:bg-gray-100 font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 w-full sm:w-auto"
                  onClick={() => {
                    const input = document.getElementById('tracking-code-input') as HTMLInputElement;
                    const code = input?.value.trim();
                    if (code) {
                      window.location.href = `/transfer/verify?code=${encodeURIComponent(code)}`;
                    } else {
                      window.location.href = '/transfer/verify';
                    }
                  }}
                >
                  <Search className="w-5 h-5 mr-2" />
                  Suivre maintenant
                </Button>
              </div>
              
              <div className="mt-4 flex items-center justify-center gap-2 text-white/70 text-sm">
                <Search className="w-4 h-4" />
                <span>Code de suivi requis • Suivi en temps réel • Sécurisé</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Your bank in your pocket Section with enhanced styling */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-white via-gray-50 to-white bg-mesh">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div className="fade-in-scale">
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold mb-4 sm:mb-6 text-gray-900 leading-tight">
                Your bank in your pocket
          
              </h2>
              <p className="text-lg sm:text-xl text-gray-600 mb-6 sm:mb-8 leading-relaxed">
                Join the 10 million customers who already use our highly rated app.
              </p>
              
              <div className="space-y-4 sm:space-y-6 mb-6 sm:mb-8">
                <div className="flex items-center space-x-3 sm:space-x-4 group hover-scale p-3 sm:p-4 rounded-xl hover:bg-white/50 transition-all duration-300">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-green-400 to-green-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-green-200 flex-shrink-0">
                    <Smartphone className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 font-display text-sm sm:text-base">Everyday</h4>
                    <p className="text-gray-600 text-sm sm:text-base">Stay on top of your finances with our tools and insights</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 sm:space-x-4 group hover-scale p-3 sm:p-4 rounded-xl hover:bg-white/50 transition-all duration-300">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-orange-400 to-orange-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-orange-200 flex-shrink-0">
                    <PiggyBank className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 font-display text-sm sm:text-base">Save & Invest</h4>
                    <p className="text-gray-600 text-sm sm:text-base">Build your financial future</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 sm:space-x-4 group hover-scale p-3 sm:p-4 rounded-xl hover:bg-white/50 transition-all duration-300">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-purple-400 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-purple-200 flex-shrink-0">
                    <CreditCard className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 font-display text-sm sm:text-base">Borrow</h4>
                    <p className="text-gray-600 text-sm sm:text-base">Check your credit score and see your borrowing options</p>
                  </div>
                </div>
              </div>
              
              <Button asChild variant="link" className="text-primary hover:text-primary-glow p-0 h-auto font-semibold text-base sm:text-lg group">
                <Link to="/app" className="flex items-center">
                  More about our app
                  <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
            
            <div className="relative animate-float mt-8 lg:mt-0">
              <div className="relative z-10">
                <img 
                  src={mobileAppMockup} 
                  alt="Mobile banking app interface" 
                  className="w-full max-w-xs sm:max-w-md mx-auto hover-glow"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Products Section */}
      <section className="py-0 bg-gray-50">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 min-h-[400px] sm:min-h-[500px] lg:min-h-[600px]">
            {/* Left green section */}
            <div className="bg-primary flex items-center justify-center p-6 sm:p-8 lg:p-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white text-center">
                Our Products
              </h2>
            </div>
            
            {/* Product cards */}
            <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3">
              <div className="bg-white p-0 flex flex-col h-full">
                <div className="h-32 sm:h-40 lg:h-48 overflow-hidden">
                  <img 
                    src={mortgageCouple} 
                    alt="Couple planning mortgage" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 sm:p-6 lg:p-8 flex-1 flex flex-col">
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-3 sm:mb-4 text-gray-900">Mortgages</h3>
                  <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 flex-1 leading-relaxed">
                    Find a mortgage deal that best suits your needs. Explore and compare our mortgage rates, or apply for a mortgage, online or in our app.
                  </p>
                  <Button variant="outline" className="self-start border-gray-300 text-gray-700 hover:bg-gray-50 text-sm sm:text-base">
                    Find your mortgage deals
                  </Button>
                </div>
              </div>

              <div className="bg-white p-0 flex flex-col h-full md:border-l border-gray-200">
                <div className="h-32 sm:h-40 lg:h-48 overflow-hidden">
                  <img 
                    src={savingsPiggy} 
                    alt="Savings concept" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 sm:p-6 lg:p-8 flex-1 flex flex-col">
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-3 sm:mb-4 text-gray-900">Savings</h3>
                  <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 flex-1 leading-relaxed">
                    Whatever it is you want to save for, our range of savings accounts can help. Find the right account for you.
                  </p>
                  <Button variant="outline" className="self-start border-gray-300 text-gray-700 hover:bg-gray-50 text-sm sm:text-base">
                    View our savings products
                  </Button>
                </div>
              </div>

              <div className="bg-white p-0 flex flex-col h-full md:border-l border-gray-200">
                <div className="h-32 sm:h-40 lg:h-48 overflow-hidden">
                  <img 
                    src={seniorBanking} 
                    alt="Senior banking" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 sm:p-6 lg:p-8 flex-1 flex flex-col">
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-3 sm:mb-4 text-gray-900">Silver accounts</h3>
                  <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 flex-1 leading-relaxed">
                    Our account that offers a range of insurance benefits and no fees from us when using your debit card abroad, for a £11.50 monthly fee. T&Cs apply.
                  </p>
                  <Button variant="outline" className="self-start border-gray-300 text-gray-700 hover:bg-gray-50 text-sm sm:text-base">
                    Explore our Silver accounts
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust us with your next mortgage deal */}
      <section className="py-12 sm:py-16 lg:py-20 bg-green-100">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg">
              <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
                <div className="p-6 sm:p-8 lg:p-12 order-2 lg:order-1">
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-6 sm:mb-8 leading-tight">
                    Trust us with your next mortgage deal
                  </h2>
                  
                  <Button asChild size="lg" className="bg-black text-white hover:bg-gray-800 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold">
                    <Link to="/remortgage">
                      Remortgage to us
                    </Link>
                  </Button>
                </div>
                
                <div className="relative h-64 sm:h-80 lg:h-96 xl:h-full order-1 lg:order-2">
                  <img 
                    src={happyWomanGreen} 
                    alt="Happy woman in green sweater" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Support Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Customer Support</h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="bg-primary rounded-2xl p-6 sm:p-8 text-white">
              <div className="flex items-center mb-4 sm:mb-6">
                <Phone className="w-6 h-6 sm:w-8 sm:h-8 mr-3 sm:mr-4 flex-shrink-0" />
                <h3 className="text-xl sm:text-2xl font-bold">Chat by phone</h3>
              </div>
              <p className="text-base sm:text-lg mb-4 sm:mb-6 opacity-90">
                Get in touch with our customer service team for support with your account, questions about our products or help with digital banking.
              </p>
              <div className="space-y-2 sm:space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center">
                  <span className="font-semibold sm:mr-2">Personal banking:</span>
                  <span>0345 602 1997</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center">
                  <span className="font-semibold sm:mr-2">Business banking:</span>
                  <span>0345 602 1998</span>
                </div>
              </div>
            </div>
            
            <div className="order-first lg:order-last">
              <img 
                src={customerSupportRep} 
                alt="Customer support representative" 
                className="w-full rounded-2xl"
              />
            </div>
          </div>
          
          {/* Contact options */}
          <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <div className="bg-gray-50 rounded-2xl p-6 sm:p-8">
              <div className="flex items-center mb-4">
                <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-primary mr-3 flex-shrink-0" />
                <h3 className="text-lg sm:text-xl font-bold">Live chat</h3>
              </div>
              <p className="text-sm sm:text-base text-gray-600 mb-4">
                Chat with our team online for quick answers to your questions.
              </p>
              <Button className="bg-primary text-white hover:bg-primary/90 text-sm sm:text-base">
                Start live chat
              </Button>
            </div>
            
            <div className="bg-gray-50 rounded-2xl p-6 sm:p-8">
              <div className="flex items-center mb-4">
                <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-primary mr-3 flex-shrink-0" />
                <h3 className="text-lg sm:text-xl font-bold">Email support</h3>
              </div>
              <p className="text-sm sm:text-base text-gray-600 mb-4">
                Send us a message and we'll get back to you within 24 hours.
              </p>
              <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 text-sm sm:text-base">
                Send email
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Independent service quality award results */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Independent service quality award results
            </h2>
            <p className="text-lg sm:text-xl text-gray-600">
              Recognised for our commitment to excellent customer service
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6 sm:space-y-8">
              <div>
                <div className="flex justify-between items-center mb-2 sm:mb-3">
                  <span className="text-sm sm:text-base lg:text-lg font-semibold">Personal current accounts</span>
                  <span className="text-sm sm:text-base lg:text-lg font-bold text-primary">85%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 sm:h-4">
                  <div className="bg-red-500 h-3 sm:h-4 rounded-full" style={{width: '85%'}}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2 sm:mb-3">
                  <span className="text-sm sm:text-base lg:text-lg font-semibold">Personal savings</span>
                  <span className="text-sm sm:text-base lg:text-lg font-bold text-primary">82%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 sm:h-4">
                  <div className="bg-orange-500 h-3 sm:h-4 rounded-full" style={{width: '82%'}}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2 sm:mb-3">
                  <span className="text-sm sm:text-base lg:text-lg font-semibold">Business banking</span>
                  <span className="text-sm sm:text-base lg:text-lg font-bold text-primary">78%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 sm:h-4">
                  <div className="bg-yellow-500 h-3 sm:h-4 rounded-full" style={{width: '78%'}}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2 sm:mb-3">
                  <span className="text-sm sm:text-base lg:text-lg font-semibold">Mortgages</span>
                  <span className="text-sm sm:text-base lg:text-lg font-bold text-primary">91%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 sm:h-4">
                  <div className="bg-green-500 h-3 sm:h-4 rounded-full" style={{width: '91%'}}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2 sm:mb-3">
                  <span className="text-sm sm:text-base lg:text-lg font-semibold">Home insurance</span>
                  <span className="text-sm sm:text-base lg:text-lg font-bold text-primary">89%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 sm:h-4">
                  <div className="bg-blue-500 h-3 sm:h-4 rounded-full" style={{width: '89%'}}></div>
                </div>
              </div>
            </div>
            
            <div className="mt-12 text-center">
              <p className="text-gray-600">
                Based on research by{" "}
                <span className="font-semibold">Fairer Finance</span> into customer satisfaction
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Authorised push payment scams rankings */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Authorised push payment (APP) scams rankings in 2023
            </h2>
            <p className="text-xl text-gray-600">
              How we compare to other major UK banks in preventing fraud
            </p>
          </div>
          
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {/* Left column - Gross rate per 10,000 payments */}
              <div className="bg-gray-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-6 text-center">
                  Gross rate per 10,000 payments
                </h3>
                
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-primary rounded mr-3"></div>
                      <span className="font-semibold">Lloyds</span>
                    </div>
                    <span className="text-2xl font-bold text-green-600">2.1</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-blue-600 rounded mr-3"></div>
                      <span className="font-semibold">Barclays</span>
                    </div>
                    <span className="text-2xl font-bold">3.4</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-red-600 rounded mr-3"></div>
                      <span className="font-semibold">Santander</span>
                    </div>
                    <span className="text-2xl font-bold">4.2</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-purple-600 rounded mr-3"></div>
                      <span className="font-semibold">NatWest</span>
                    </div>
                    <span className="text-2xl font-bold">4.8</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-black rounded mr-3"></div>
                      <span className="font-semibold">HSBC</span>
                    </div>
                    <span className="text-2xl font-bold">5.1</span>
                  </div>
                </div>
              </div>
              
              {/* Right column - Gross losses per 10,000 payments */}
              <div className="bg-gray-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-6 text-center">
                  Gross losses per 10,000 payments
                </h3>
                
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-primary rounded mr-3"></div>
                      <span className="font-semibold">Lloyds</span>
                    </div>
                    <span className="text-2xl font-bold text-green-600">£11.90</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-blue-600 rounded mr-3"></div>
                      <span className="font-semibold">Barclays</span>
                    </div>
                    <span className="text-2xl font-bold">£18.70</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-red-600 rounded mr-3"></div>
                      <span className="font-semibold">Santander</span>
                    </div>
                    <span className="text-2xl font-bold">£22.40</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-purple-600 rounded mr-3"></div>
                      <span className="font-semibold">NatWest</span>
                    </div>
                    <span className="text-2xl font-bold">£26.80</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-black rounded mr-3"></div>
                      <span className="font-semibold">HSBC</span>
                    </div>
                    <span className="text-2xl font-bold">£31.20</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <p className="text-gray-600">
                Source: Payment Systems Regulator (PSR) data. Lower numbers indicate better fraud prevention.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* We're here to help your business grow section */}

      {/* Dog in garden section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
                We're here to help your business grow
              </h2>
              <p className="text-lg sm:text-xl text-gray-600 mb-6 sm:mb-8">
                From starting up to expanding, we have the expertise and tools to support your business journey.
              </p>
              
              <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 mr-3 flex-shrink-0" />
                  <span className="text-sm sm:text-base">Business current accounts</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 mr-3 flex-shrink-0" />
                  <span className="text-sm sm:text-base">Business loans and overdrafts</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 mr-3 flex-shrink-0" />
                  <span className="text-sm sm:text-base">Commercial mortgages</span>
                </li>
              </ul>
              
              <Button asChild className="bg-primary text-white hover:bg-primary/90 text-sm sm:text-base">
                <Link to="/business">
                  Explore business banking
                </Link>
              </Button>
            </div>
            
            <div className="order-first lg:order-last">
              <img 
                src={dogGarden} 
                alt="Dog in garden" 
                className="w-full rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Banking online section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Banking online</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <div className="bg-primary rounded-2xl p-6 sm:p-8 text-white">
              <h3 className="text-xl sm:text-2xl font-bold mb-4">Mobile Banking app</h3>
              <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 mr-3 flex-shrink-0" />
                  <span className="text-sm sm:text-base">Manage your accounts on the go</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 mr-3 flex-shrink-0" />
                  <span className="text-sm sm:text-base">Make payments and transfers</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 mr-3 flex-shrink-0" />
                  <span className="text-sm sm:text-base">Set up savings goals</span>
                </li>
              </ul>
              <Button variant="secondary" className="bg-white text-primary hover:bg-gray-100 text-sm sm:text-base">
                Download the app
              </Button>
            </div>
            
            <div className="bg-gray-100 rounded-2xl p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold mb-4 text-gray-900">Online Banking</h3>
              <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6 text-gray-700">
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 mr-3 text-green-600 flex-shrink-0" />
                  <span className="text-sm sm:text-base">24/7 access to your accounts</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 mr-3 text-green-600 flex-shrink-0" />
                  <span className="text-sm sm:text-base">Pay bills and manage standing orders</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 mr-3 text-green-600 flex-shrink-0" />
                  <span className="text-sm sm:text-base">View statements and transactions</span>
                </li>
              </ul>
              <Button className="bg-primary text-white hover:bg-primary/90 text-sm sm:text-base">
                Access Online Banking
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
            <div>
              <h3 className="font-bold mb-3 sm:mb-4 text-sm sm:text-base">Personal</h3>
              <ul className="space-y-2 sm:space-y-3">
                <li><Link to="/current-accounts" className="hover:text-primary transition-colors text-xs sm:text-sm">Current accounts</Link></li>
                <li><Link to="/savings" className="hover:text-primary transition-colors text-xs sm:text-sm">Savings</Link></li>
                <li><Link to="/mortgages" className="hover:text-primary transition-colors text-xs sm:text-sm">Mortgages</Link></li>
                <li><Link to="/loans" className="hover:text-primary transition-colors text-xs sm:text-sm">Loans</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-3 sm:mb-4 text-sm sm:text-base">Business</h3>
              <ul className="space-y-2 sm:space-y-3">
                <li><Link to="/business-accounts" className="hover:text-primary transition-colors text-xs sm:text-sm">Business accounts</Link></li>
                <li><Link to="/business-loans" className="hover:text-primary transition-colors text-xs sm:text-sm">Business loans</Link></li>
                <li><Link to="/merchant-services" className="hover:text-primary transition-colors text-xs sm:text-sm">Merchant services</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-3 sm:mb-4 text-sm sm:text-base">Support</h3>
              <ul className="space-y-2 sm:space-y-3">
                <li><Link to="/help" className="hover:text-primary transition-colors text-xs sm:text-sm">Help & support</Link></li>
                <li><Link to="/contact" className="hover:text-primary transition-colors text-xs sm:text-sm">Contact us</Link></li>
                <li><Link to="/security" className="hover:text-primary transition-colors text-xs sm:text-sm">Security</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-3 sm:mb-4 text-sm sm:text-base">About</h3>
              <ul className="space-y-2 sm:space-y-3">
                <li><Link to="/about" className="hover:text-primary transition-colors text-xs sm:text-sm">About us</Link></li>
                <li><Link to="/careers" className="hover:text-primary transition-colors text-xs sm:text-sm">Careers</Link></li>
                <li><Link to="/news" className="hover:text-primary transition-colors text-xs sm:text-sm">News</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 pt-6 sm:pt-8 text-center text-gray-400">
            <p className="text-xs sm:text-sm">&copy; 2024 Lloyds Banking Group. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;