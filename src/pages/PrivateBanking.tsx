import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Shield, TrendingUp, Users, Crown, Globe, Star } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";

const PrivateBanking = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-accent/5 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMGE2NTEiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iNCIvPjwvZz48L2c+PC9zdmc+')] opacity-30"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 animate-fade-in bg-primary/20 text-primary border-primary/30">
              <Crown className="w-4 h-4 mr-2" />
              Private Banking Excellence
            </Badge>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in animation-delay-100 bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
              Exclusive Banking with 
              <span className="block text-primary">Personalised Service</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 animate-fade-in animation-delay-200 max-w-2xl mx-auto leading-relaxed">
              Experience premium banking tailored to your wealth management needs with dedicated relationship managers and exclusive investment opportunities.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in animation-delay-300">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg hover-scale">
                <Shield className="w-5 h-5 mr-2" />
                Book Private Consultation
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              
              <Button variant="outline" size="lg" className="px-8 py-4 text-lg hover-scale border-primary/30 hover:bg-primary/5">
                View Investment Options
              </Button>
            </div>
            
            <p className="text-sm text-muted-foreground mt-6 animate-fade-in animation-delay-400">
              *Minimum investment threshold applies. Terms and conditions apply.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Access Cards */}
      <section className="py-2 bg-primary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
            <Link to="/wealth-management" className="block">
              <div className="bg-primary hover:bg-primary/90 text-primary-foreground p-6 text-center transition-all duration-300 hover-lift border-r border-primary-foreground/20">
                <TrendingUp className="w-6 h-6 mx-auto mb-2" />
                <span className="font-medium">Wealth Management</span>
                <ArrowRight className="w-4 h-4 ml-2 inline" />
              </div>
            </Link>
            
            <Link to="/investment-advisory" className="block">
              <div className="bg-primary hover:bg-primary/90 text-primary-foreground p-6 text-center transition-all duration-300 hover-lift border-r border-primary-foreground/20">
                <Globe className="w-6 h-6 mx-auto mb-2" />
                <span className="font-medium">Investment Advisory</span>
                <ArrowRight className="w-4 h-4 ml-2 inline" />
              </div>
            </Link>
            
            <Link to="/premium-support" className="block">
              <div className="bg-primary hover:bg-primary/90 text-primary-foreground p-6 text-center transition-all duration-300 hover-lift">
                <Users className="w-6 h-6 mx-auto mb-2" />
                <span className="font-medium">Premium Support</span>
                <ArrowRight className="w-4 h-4 ml-2 inline" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 animate-fade-in">Elevate your wealth with our private banking</h2>
            <p className="text-xl text-muted-foreground animate-fade-in animation-delay-100 max-w-2xl mx-auto">
              Access premium financial services designed for high-net-worth individuals and families.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card className="text-center hover-lift card-glow animate-fade-in">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Crown className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl">Exclusive Access</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Premium investment opportunities and exclusive financial products tailored to your portfolio.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover-lift card-glow animate-fade-in animation-delay-100">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl">Dedicated Team</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Personal relationship managers and wealth advisors available 24/7 for your financial needs.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover-lift card-glow animate-fade-in animation-delay-200">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Globe className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl">Global Reach</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  International banking services and investment opportunities across global markets.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center animate-fade-in animation-delay-300">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 hover-scale">
              <Link to="/contact">
                Schedule Private Consultation
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Showcase */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 animate-fade-in">Discover what we offer</h2>
          <p className="text-xl text-muted-foreground text-center mb-16 animate-fade-in animation-delay-100">
            Comprehensive wealth management solutions for discerning clients.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover-lift card-glow animate-fade-in">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Portfolio Management</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm mb-4">
                  Professional management of your investment portfolio with personalized strategies.
                </p>
                <Link to="/portfolio-management" className="text-primary hover:text-primary/80 text-sm font-medium story-link">
                  Learn more
                </Link>
              </CardContent>
            </Card>

            <Card className="hover-lift card-glow animate-fade-in animation-delay-100">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Wealth Preservation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm mb-4">
                  Protect and preserve your wealth for future generations with expert planning.
                </p>
                <Link to="/wealth-preservation" className="text-primary hover:text-primary/80 text-sm font-medium story-link">
                  Learn more
                </Link>
              </CardContent>
            </Card>

            <Card className="hover-lift card-glow animate-fade-in animation-delay-200">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
                  <Globe className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">International Banking</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm mb-4">
                  Global banking solutions for international investments and transactions.
                </p>
                <Link to="/international-banking" className="text-primary hover:text-primary/80 text-sm font-medium story-link">
                  Learn more
                </Link>
              </CardContent>
            </Card>

            <Card className="hover-lift card-glow animate-fade-in animation-delay-300">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
                  <Star className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Concierge Services</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm mb-4">
                  Premium lifestyle services and exclusive access to luxury experiences.
                </p>
                <Link to="/concierge-services" className="text-primary hover:text-primary/80 text-sm font-medium story-link">
                  Learn more
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-6 animate-fade-in">Ready to elevate your banking experience?</h2>
            <p className="text-xl mb-8 animate-fade-in animation-delay-100 opacity-90">
              Join our exclusive private banking community and discover personalized wealth management solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in animation-delay-200">
              <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90 px-8 py-4 text-lg hover-scale">
                <Crown className="w-5 h-5 mr-2" />
                Apply for Private Banking
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-4 text-lg hover-scale">
                Contact Our Team
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivateBanking;