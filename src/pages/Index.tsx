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

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background avec gradient élégant */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-primary/80"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-background/5 via-transparent to-background/10"></div>
        
        {/* Motifs géométriques subtils */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 border border-primary-foreground/20 rounded-full"></div>
          <div className="absolute top-40 right-20 w-24 h-24 border border-primary-foreground/15 rounded-lg rotate-45"></div>
          <div className="absolute bottom-20 left-1/3 w-40 h-40 border border-primary-foreground/10 rounded-full"></div>
        </div>

        <div className="relative container mx-auto px-4 py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-primary-foreground animate-fade-in">
              <div className="inline-flex items-center px-4 py-2 bg-primary-foreground/10 rounded-full mb-6 backdrop-blur-sm">
                <Award className="w-4 h-4 mr-2" />
                <span className="text-sm font-medium">Banque de l'année 2024</span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Votre avenir 
                <span className="block bg-gradient-to-r from-accent via-accent-foreground to-accent bg-clip-text text-transparent">
                  financier
                </span>
                commence ici
              </h1>
              
              <p className="text-xl mb-8 opacity-90 leading-relaxed">
                Des solutions bancaires modernes et sécurisées pour accompagner vos projets. 
                Plus de 2 millions de clients nous font confiance.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold px-8">
                  <Link to="/register">
                    Ouvrir un compte
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 backdrop-blur-sm">
                  <Link to="/private-banking">Services Premium</Link>
                </Button>
              </div>
            </div>
            
            <div className="relative animate-slide-in-right">
              {/* Dashboard mockup moderne */}
              <div className="relative bg-primary-foreground/10 backdrop-blur-lg rounded-3xl p-8 border border-primary-foreground/20">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  </div>
                  <div className="text-primary-foreground/60 text-sm">Dashboard</div>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-primary-foreground/10 rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-primary-foreground/80 text-sm">Solde total</span>
                      <TrendingUp className="w-4 h-4 text-green-400" />
                    </div>
                    <div className="text-3xl font-bold text-primary-foreground">24 567,80 €</div>
                    <div className="text-green-400 text-sm">+2.3% ce mois</div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-primary-foreground/5 rounded-xl p-4">
                      <CreditCard className="w-6 h-6 text-primary-foreground/60 mb-2" />
                      <div className="text-sm text-primary-foreground/80">Compte courant</div>
                      <div className="font-semibold text-primary-foreground">3 245,50 €</div>
                    </div>
                    <div className="bg-primary-foreground/5 rounded-xl p-4">
                      <PiggyBank className="w-6 h-6 text-primary-foreground/60 mb-2" />
                      <div className="text-sm text-primary-foreground/80">Épargne</div>
                      <div className="font-semibold text-primary-foreground">21 322,30 €</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Barre de services rapides */}
      <section className="bg-card border-y">
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button asChild variant="ghost" className="h-20 flex-col space-y-2 hover:bg-accent group">
              <Link to="/calculator">
                <Calculator className="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium">Calculateur</span>
              </Link>
            </Button>
            <Button asChild variant="ghost" className="h-20 flex-col space-y-2 hover:bg-accent group">
              <Link to="/login">
                <Shield className="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium">Connexion</span>
              </Link>
            </Button>
            <Button asChild variant="ghost" className="h-20 flex-col space-y-2 hover:bg-accent group">
              <Link to="/help">
                <HelpCircle className="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium">Assistance</span>
              </Link>
            </Button>
            <Button asChild variant="ghost" className="h-20 flex-col space-y-2 hover:bg-accent group">
              <Link to="/mobile-app">
                <Smartphone className="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium">App mobile</span>
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Section des avantages */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Pourquoi nous choisir ?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Une banque moderne qui met la technologie au service de vos besoins financiers
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Sécurité maximale</h3>
              <p className="text-muted-foreground">
                Chiffrement de niveau bancaire et authentification multi-facteurs pour protéger vos données
              </p>
            </div>
            
            <div className="text-center group">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Smartphone className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">100% Digital</h3>
              <p className="text-muted-foreground">
                Gérez tous vos comptes depuis notre app primée, disponible 24h/24 et 7j/7
              </p>
            </div>
            
            <div className="text-center group">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Support expert</h3>
              <p className="text-muted-foreground">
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

      {/* Section CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Prêt à commencer ?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Rejoignez plus de 2 millions de clients qui ont choisi notre banque pour leurs projets financiers
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
              <Link to="/register">
                Ouvrir un compte gratuitement
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              <Link to="/contact">Prendre rendez-vous</Link>
            </Button>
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
