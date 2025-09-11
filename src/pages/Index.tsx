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
  CheckCircle
} from "lucide-react";
import bankingHero from "@/assets/banking-hero.jpg";
import securityIllustration from "@/assets/security-illustration.jpg";
import mobileBanking from "@/assets/mobile-banking.jpg";
import customerSupport from "@/assets/customer-support.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden hero-gradient min-h-screen flex items-center">
        {/* Image d'arrière-plan avec overlay */}
        <div className="absolute inset-0">
          <img 
            src={bankingHero} 
            alt="Modern banking solutions" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 hero-gradient"></div>
        </div>
        
        {/* Motifs géométriques animés */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 border border-primary-foreground/20 rounded-full animate-bounce-gentle"></div>
          <div className="absolute top-40 right-20 w-24 h-24 border border-primary-foreground/15 rounded-lg rotate-45 animate-pulse"></div>
          <div className="absolute bottom-20 left-1/3 w-40 h-40 border border-primary-foreground/10 rounded-full animate-glow"></div>
        </div>

        <div className="relative container mx-auto px-4 py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-primary-foreground animate-fade-in">
              <div className="inline-flex items-center px-6 py-3 bg-primary-foreground/10 rounded-full mb-8 backdrop-blur-sm hover-scale">
                <Award className="w-5 h-5 mr-3 text-accent" />
                <span className="text-sm font-medium">Banque de l'année 2024</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold mb-8 leading-tight">
                Votre avenir 
                <span className="block text-gradient">
                  financier
                </span>
                commence ici
              </h1>
              
              <p className="text-xl lg:text-2xl mb-10 opacity-90 leading-relaxed max-w-lg">
                Des solutions bancaires modernes et sécurisées pour accompagner vos projets. 
                Plus de 2 millions de clients nous font confiance.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6">
                <Button asChild size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold px-10 py-4 text-lg hover-lift shadow-card">
                  <Link to="/register">
                    Ouvrir un compte
                    <ArrowRight className="ml-3 h-6 w-6" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 backdrop-blur-sm px-10 py-4 text-lg hover-scale">
                  <Link to="/private-banking">Services Premium</Link>
                </Button>
              </div>
            </div>
            
            <div className="relative animate-slide-in-right">
              {/* Dashboard mockup moderne avec image */}
              <div className="relative card-gradient backdrop-blur-lg rounded-3xl p-8 border border-primary-foreground/20 shadow-elegant hover-lift">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 bg-red-400 rounded-full animate-pulse"></div>
                    <div className="w-4 h-4 bg-yellow-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                    <div className="w-4 h-4 bg-green-400 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                  </div>
                  <div className="text-primary-foreground/60 text-sm font-medium">Dashboard Premium</div>
                </div>
                
                <div className="space-y-6">
                  <div className="bg-primary-foreground/10 rounded-2xl p-6 hover-scale">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-primary-foreground/80 text-sm">Solde total</span>
                      <TrendingUp className="w-5 h-5 text-green-400 animate-bounce-gentle" />
                    </div>
                    <div className="text-4xl font-bold text-primary-foreground mb-2">24 567,80 €</div>
                    <div className="text-green-400 text-sm font-medium">+2.3% ce mois</div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-primary-foreground/5 rounded-xl p-5 hover-lift">
                      <CreditCard className="w-7 h-7 text-primary-foreground/60 mb-3" />
                      <div className="text-sm text-primary-foreground/80">Compte courant</div>
                      <div className="font-semibold text-primary-foreground text-lg">3 245,50 €</div>
                    </div>
                    <div className="bg-primary-foreground/5 rounded-xl p-5 hover-lift">
                      <PiggyBank className="w-7 h-7 text-primary-foreground/60 mb-3" />
                      <div className="text-sm text-primary-foreground/80">Épargne</div>
                      <div className="font-semibold text-primary-foreground text-lg">21 322,30 €</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Barre de services rapides avec transition douce */}
      <section className="section-transition bg-card border-y shadow-card">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Button asChild variant="ghost" className="h-24 flex-col space-y-3 hover:bg-accent/50 group card-glow rounded-xl">
              <Link to="/calculator">
                <Calculator className="h-7 w-7 text-primary group-hover:scale-125 transition-all duration-300" />
                <span className="text-sm font-medium">Calculateur</span>
              </Link>
            </Button>
            <Button asChild variant="ghost" className="h-24 flex-col space-y-3 hover:bg-accent/50 group card-glow rounded-xl">
              <Link to="/login">
                <Shield className="h-7 w-7 text-primary group-hover:scale-125 transition-all duration-300" />
                <span className="text-sm font-medium">Connexion</span>
              </Link>
            </Button>
            <Button asChild variant="ghost" className="h-24 flex-col space-y-3 hover:bg-accent/50 group card-glow rounded-xl">
              <Link to="/help">
                <HelpCircle className="h-7 w-7 text-primary group-hover:scale-125 transition-all duration-300" />
                <span className="text-sm font-medium">Assistance</span>
              </Link>
            </Button>
            <Button asChild variant="ghost" className="h-24 flex-col space-y-3 hover:bg-accent/50 group card-glow rounded-xl">
              <Link to="/mobile-app">
                <Smartphone className="h-7 w-7 text-primary group-hover:scale-125 transition-all duration-300" />
                <span className="text-sm font-medium">App mobile</span>
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Section des avantages avec illustrations */}
      <section className="py-24 section-gradient section-transition">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 animate-in-view">
            <h2 className="text-5xl font-bold mb-6 text-gradient">Pourquoi nous choisir ?</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Une banque moderne qui met la technologie au service de vos besoins financiers
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center group animate-in-view hover-lift">
              <div className="relative mb-8">
                <img 
                  src={securityIllustration} 
                  alt="Sécurité bancaire maximale" 
                  className="w-full h-48 object-cover rounded-2xl mb-6 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl"></div>
                <div className="absolute bottom-4 left-4 bg-primary/20 backdrop-blur-sm w-16 h-16 rounded-full flex items-center justify-center">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
              </div>
              <h3 className="text-2xl font-semibold mb-4">Sécurité maximale</h3>
              <p className="text-muted-foreground leading-relaxed">
                Chiffrement de niveau bancaire et authentification multi-facteurs pour protéger vos données
              </p>
            </div>
            
            <div className="text-center group animate-in-view hover-lift" style={{animationDelay: '0.2s'}}>
              <div className="relative mb-8">
                <img 
                  src={mobileBanking} 
                  alt="Banking 100% digital" 
                  className="w-full h-48 object-cover rounded-2xl mb-6 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-accent/20 to-transparent rounded-2xl"></div>
                <div className="absolute bottom-4 left-4 bg-accent/20 backdrop-blur-sm w-16 h-16 rounded-full flex items-center justify-center">
                  <Smartphone className="w-8 h-8 text-accent" />
                </div>
              </div>
              <h3 className="text-2xl font-semibold mb-4">100% Digital</h3>
              <p className="text-muted-foreground leading-relaxed">
                Gérez tous vos comptes depuis notre app primée, disponible 24h/24 et 7j/7
              </p>
            </div>
            
            <div className="text-center group animate-in-view hover-lift" style={{animationDelay: '0.4s'}}>
              <div className="relative mb-8">
                <img 
                  src={customerSupport} 
                  alt="Support client expert" 
                  className="w-full h-48 object-cover rounded-2xl mb-6 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-variant/20 to-transparent rounded-2xl"></div>
                <div className="absolute bottom-4 left-4 bg-primary-variant/20 backdrop-blur-sm w-16 h-16 rounded-full flex items-center justify-center">
                  <Users className="w-8 h-8 text-primary-variant" />
                </div>
              </div>
              <h3 className="text-2xl font-semibold mb-4">Support expert</h3>
              <p className="text-muted-foreground leading-relaxed">
                Une équipe de conseillers dédiés pour vous accompagner dans tous vos projets
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Produits et services */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Nos solutions</h2>
            <p className="text-xl text-muted-foreground">
              Des produits adaptés à chaque étape de votre vie
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="group hover:shadow-2xl transition-all duration-500 border-0 bg-gradient-to-br from-card to-card/50 hover:-translate-y-1">
              <CardHeader className="pb-4">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-full h-48 rounded-xl mb-6 flex items-center justify-center relative overflow-hidden">
                  <Home className="w-16 h-16 text-white relative z-10" />
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/20"></div>
                </div>
                <CardTitle className="text-2xl">Crédit immobilier</CardTitle>
                <CardDescription className="text-base">
                  Taux attractifs dès 1,2% pour concrétiser votre projet immobilier
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2 mb-6 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-primary mr-2" />
                    Simulation en ligne gratuite
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-primary mr-2" />
                    Réponse sous 48h
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-primary mr-2" />
                    Accompagnement personnalisé
                  </li>
                </ul>
                <Button asChild className="w-full">
                  <Link to="/mortgages">Simuler mon prêt</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-500 border-0 bg-gradient-to-br from-card to-card/50 hover:-translate-y-1">
              <CardHeader className="pb-4">
                <div className="bg-gradient-to-br from-green-500 to-green-600 w-full h-48 rounded-xl mb-6 flex items-center justify-center relative overflow-hidden">
                  <PiggyBank className="w-16 h-16 text-white relative z-10" />
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/20"></div>
                </div>
                <CardTitle className="text-2xl">Livrets d'épargne</CardTitle>
                <CardDescription className="text-base">
                  Faites fructifier votre épargne avec nos livrets rémunérés
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2 mb-6 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-primary mr-2" />
                    Taux jusqu'à 4% brut/an
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-primary mr-2" />
                    Disponibilité immédiate
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-primary mr-2" />
                    Sans frais ni commission
                  </li>
                </ul>
                <Button asChild className="w-full">
                  <Link to="/savings">Découvrir nos livrets</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-500 border-0 bg-gradient-to-br from-card to-card/50 hover:-translate-y-1">
              <CardHeader className="pb-4">
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-full h-48 rounded-xl mb-6 flex items-center justify-center relative overflow-hidden">
                  <Building2 className="w-16 h-16 text-white relative z-10" />
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/20"></div>
                </div>
                <CardTitle className="text-2xl">Banque privée</CardTitle>
                <CardDescription className="text-base">
                  Services haut de gamme pour patrimoine supérieur à 500k€
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-2 mb-6 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-primary mr-2" />
                    Conseiller dédié
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-primary mr-2" />
                    Gestion de patrimoine
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-primary mr-2" />
                    Services exclusifs
                  </li>
                </ul>
                <Button asChild className="w-full">
                  <Link to="/private-banking">En savoir plus</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Section CTA avec gradient et animations */}
      <section className="py-24 hero-gradient text-primary-foreground relative overflow-hidden">
        {/* Motifs d'arrière-plan animés */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-1/4 w-20 h-20 border border-primary-foreground/30 rounded-full animate-bounce-gentle"></div>
          <div className="absolute bottom-10 right-1/4 w-16 h-16 border border-primary-foreground/20 rounded-lg rotate-45 animate-pulse"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative">
          <div className="animate-in-view">
            <h2 className="text-5xl lg:text-6xl font-bold mb-8">Prêt à commencer ?</h2>
            <p className="text-xl lg:text-2xl mb-12 opacity-90 max-w-3xl mx-auto leading-relaxed">
              Rejoignez plus de 2 millions de clients qui ont choisi notre banque pour leurs projets financiers
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button asChild size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-12 py-4 text-lg hover-lift shadow-elegant">
                <Link to="/register">
                  Ouvrir un compte gratuitement
                  <ArrowRight className="ml-3 h-6 w-6" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 backdrop-blur-sm px-12 py-4 text-lg hover-scale">
                <Link to="/contact">Prendre rendez-vous</Link>
              </Button>
            </div>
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
