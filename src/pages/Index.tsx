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
  HeartHandshake
} from "lucide-react";

// Import des images
import bankingHero from "@/assets/banking-hero.jpg";
import securityIllustration from "@/assets/security-illustration.jpg";
import mobileBanking from "@/assets/mobile-banking.jpg";
import customerSupport from "@/assets/customer-support.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section Amélioré */}
      <section className="relative overflow-hidden">
        {/* Background avec gradient héro élégant */}
        <div className="absolute inset-0 hero-background"></div>
        
        {/* Motifs géométriques animés */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-32 h-32 border border-primary-foreground/30 rounded-full animate-bounce-gentle"></div>
          <div className="absolute top-40 right-20 w-24 h-24 border border-primary-foreground/20 rounded-lg rotate-45 animate-pulse"></div>
          <div className="absolute bottom-20 left-1/3 w-40 h-40 border border-primary-foreground/15 rounded-full animate-glow"></div>
          <div className="absolute top-1/2 right-1/3 w-16 h-16 border border-primary-foreground/25 rounded-full animate-bounce-gentle" style={{animationDelay: "1s"}}></div>
        </div>

        <div className="relative container mx-auto px-4 py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-primary-foreground animate-fade-in">
              <div className="inline-flex items-center px-4 py-2 glass-effect rounded-full mb-6">
                <Award className="w-4 h-4 mr-2 text-accent" />
                <span className="text-sm font-medium">Banque de l'année 2024</span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Votre avenir 
                <span className="block gradient-text">
                  financier
                </span>
                commence ici
              </h1>
              
              <p className="text-xl mb-8 opacity-90 leading-relaxed">
                Des solutions bancaires modernes et sécurisées pour accompagner vos projets. 
                Plus de 2 millions de clients nous font confiance.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold px-8 hover-lift">
                  <Link to="/register">
                    Ouvrir un compte
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="glass-effect border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  <Link to="/private-banking">Services Premium</Link>
                </Button>
              </div>
            </div>
            
            <div className="relative animate-fade-in">
              {/* Image Hero avec overlay élégant */}
              <div className="relative rounded-3xl overflow-hidden shadow-floating">
                <img 
                  src={bankingHero} 
                  alt="Interface bancaire moderne" 
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/20"></div>
                
                {/* Dashboard overlay moderne */}
                <div className="absolute bottom-6 left-6 right-6 glass-effect rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-primary-foreground/80 text-sm font-medium">Solde total</span>
                    <TrendingUp className="w-5 h-5 text-accent" />
                  </div>
                  <div className="text-3xl font-bold text-primary-foreground mb-2">24 567,80 €</div>
                  <div className="text-accent text-sm font-medium">+2.3% ce mois</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section des fonctionnalités modernes */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-primary/5 to-primary/10 hover:from-primary/10 hover:to-primary/20 transition-all duration-300 border border-primary/10">
              <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Sécurité bancaire</h3>
              <p className="text-sm text-muted-foreground">Protection maximale de vos données</p>
            </div>
            
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-accent/5 to-accent/10 hover:from-accent/10 hover:to-accent/20 transition-all duration-300 border border-accent/10">
              <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Zap className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-semibold mb-2">Virements instantanés</h3>
              <p className="text-sm text-muted-foreground">Transferts en temps réel 24h/24</p>
            </div>
            
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-blue-500/5 to-blue-500/10 hover:from-blue-500/10 hover:to-blue-500/20 transition-all duration-300 border border-blue-500/10">
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Smartphone className="w-6 h-6 text-blue-500" />
              </div>
              <h3 className="font-semibold mb-2">App mobile</h3>
              <p className="text-sm text-muted-foreground">Interface moderne et intuitive</p>
            </div>
            
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-green-500/5 to-green-500/10 hover:from-green-500/10 hover:to-green-500/20 transition-all duration-300 border border-green-500/10">
              <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-6 h-6 text-green-500" />
              </div>
              <h3 className="font-semibold mb-2">Investissements</h3>
              <p className="text-sm text-muted-foreground">Faites croître votre patrimoine</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section produits épurée */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Nos solutions bancaires</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Des produits conçus pour simplifier votre vie financière
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="group border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden bg-white/80 backdrop-blur-sm">
              <CardHeader className="pb-0">
                <div className="w-full h-40 bg-gradient-to-br from-primary to-primary-glow rounded-lg mb-6 flex items-center justify-center">
                  <CreditCard className="w-12 h-12 text-white" />
                </div>
                <CardTitle className="text-xl">Compte courant</CardTitle>
                <CardDescription>
                  Compte sans frais avec carte bancaire incluse
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full" variant="outline">
                  <Link to="/register">Ouvrir maintenant</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden bg-white/80 backdrop-blur-sm">
              <CardHeader className="pb-0">
                <div className="w-full h-40 bg-gradient-to-br from-green-500 to-green-600 rounded-lg mb-6 flex items-center justify-center">
                  <PiggyBank className="w-12 h-12 text-white" />
                </div>
                <CardTitle className="text-xl">Épargne</CardTitle>
                <CardDescription>
                  Livrets rémunérés jusqu'à 4% par an
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full" variant="outline">
                  <Link to="/savings">Découvrir</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden bg-white/80 backdrop-blur-sm">
              <CardHeader className="pb-0">
                <div className="w-full h-40 bg-gradient-to-br from-accent to-yellow-500 rounded-lg mb-6 flex items-center justify-center">
                  <Building2 className="w-12 h-12 text-white" />
                </div>
                <CardTitle className="text-xl">Services premium</CardTitle>
                <CardDescription>
                  Conseiller dédié et gestion de patrimoine
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full" variant="outline">
                  <Link to="/private-banking">En savoir plus</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Section CTA moderne */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-glow text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Rejoignez-nous dès aujourd'hui</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Ouverture de compte en 3 minutes, 100% digital et sécurisé
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90">
              <Link to="/register">
                Commencer maintenant
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10">
              <Link to="/contact">Prendre rendez-vous</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer minimal */}
      <footer className="py-12 bg-slate-50 border-t">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-3">Produits</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/current-accounts" className="hover:text-primary">Comptes</Link></li>
                <li><Link to="/savings" className="hover:text-primary">Épargne</Link></li>
                <li><Link to="/loans" className="hover:text-primary">Crédits</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/help" className="hover:text-primary">Aide</Link></li>
                <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
                <li><Link to="/security" className="hover:text-primary">Sécurité</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Entreprise</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/about" className="hover:text-primary">À propos</Link></li>
                <li><Link to="/careers" className="hover:text-primary">Carrières</Link></li>
                <li><Link to="/news" className="hover:text-primary">Actualités</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Légal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/terms" className="hover:text-primary">CGU</Link></li>
                <li><Link to="/privacy" className="hover:text-primary">Confidentialité</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Banque Moderne. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;