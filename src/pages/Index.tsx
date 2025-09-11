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
            
            <div className="relative animate-slide-in-right">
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

      {/* Section des statistiques */}
      <section className="py-16 section-gradient">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 stagger-animation">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">2M+</div>
              <div className="text-muted-foreground">Clients satisfaits</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">15+</div>
              <div className="text-muted-foreground">Années d'expertise</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">99.9%</div>
              <div className="text-muted-foreground">Disponibilité</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">4.8★</div>
              <div className="text-muted-foreground">Note moyenne</div>
            </div>
          </div>
        </div>
      </section>

      {/* Barre de services rapides améliorée */}
      <section className="bg-card border-y shadow-card">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Button asChild variant="ghost" className="h-24 flex-col space-y-3 hover:bg-accent/10 group card-premium rounded-xl">
              <Link to="/calculator">
                <Calculator className="h-8 w-8 text-primary group-hover:scale-110 transition-transform group-hover:text-primary-glow" />
                <span className="text-sm font-medium">Calculateur</span>
              </Link>
            </Button>
            <Button asChild variant="ghost" className="h-24 flex-col space-y-3 hover:bg-accent/10 group card-premium rounded-xl">
              <Link to="/login">
                <Shield className="h-8 w-8 text-primary group-hover:scale-110 transition-transform group-hover:text-primary-glow" />
                <span className="text-sm font-medium">Connexion</span>
              </Link>
            </Button>
            <Button asChild variant="ghost" className="h-24 flex-col space-y-3 hover:bg-accent/10 group card-premium rounded-xl">
              <Link to="/help">
                <HelpCircle className="h-8 w-8 text-primary group-hover:scale-110 transition-transform group-hover:text-primary-glow" />
                <span className="text-sm font-medium">Assistance</span>
              </Link>
            </Button>
            <Button asChild variant="ghost" className="h-24 flex-col space-y-3 hover:bg-accent/10 group card-premium rounded-xl">
              <Link to="/mobile-app">
                <Smartphone className="h-8 w-8 text-primary group-hover:scale-110 transition-transform group-hover:text-primary-glow" />
                <span className="text-sm font-medium">App mobile</span>
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Section des avantages avec images */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 section-fade-in">
            <h2 className="text-5xl font-bold mb-6">Pourquoi nous choisir ?</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Une banque moderne qui met la technologie au service de vos besoins financiers, 
              avec l'expertise et la confiance d'une institution reconnue.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 stagger-animation">
            <div className="text-center group card-premium bg-card rounded-2xl p-8">
              <div className="relative mb-8">
                <img 
                  src={securityIllustration} 
                  alt="Sécurité bancaire" 
                  className="w-full h-48 object-cover rounded-xl mb-4 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto -mt-8 relative z-10 shadow-elegant">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
              </div>
              <h3 className="text-2xl font-semibold mb-4">Sécurité maximale</h3>
              <p className="text-muted-foreground leading-relaxed">
                Chiffrement de niveau bancaire et authentification multi-facteurs pour protéger vos données. 
                Certification ISO 27001 et surveillance 24h/24.
              </p>
            </div>
            
            <div className="text-center group card-premium bg-card rounded-2xl p-8">
              <div className="relative mb-8">
                <img 
                  src={mobileBanking} 
                  alt="Banque mobile" 
                  className="w-full h-48 object-cover rounded-xl mb-4 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto -mt-8 relative z-10 shadow-elegant">
                  <Smartphone className="w-8 h-8 text-primary" />
                </div>
              </div>
              <h3 className="text-2xl font-semibold mb-4">100% Digital</h3>
              <p className="text-muted-foreground leading-relaxed">
                Gérez tous vos comptes depuis notre app primée, disponible 24h/24 et 7j/7. 
                Interface intuitive et fonctionnalités avancées.
              </p>
            </div>
            
            <div className="text-center group card-premium bg-card rounded-2xl p-8">
              <div className="relative mb-8">
                <img 
                  src={customerSupport} 
                  alt="Support client" 
                  className="w-full h-48 object-cover rounded-xl mb-4 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto -mt-8 relative z-10 shadow-elegant">
                  <Users className="w-8 h-8 text-primary" />
                </div>
              </div>
              <h3 className="text-2xl font-semibold mb-4">Support expert</h3>
              <p className="text-muted-foreground leading-relaxed">
                Une équipe de conseillers dédiés pour vous accompagner dans tous vos projets. 
                Réponse garantie sous 2h en semaine.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section innovation et technologie */}
      <section className="py-24 section-gradient">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="section-fade-in">
              <h2 className="text-4xl font-bold mb-6">Innovation au cœur de la banque</h2>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Nous investissons massivement dans les technologies de pointe pour vous offrir 
                une expérience bancaire unique et des services toujours plus performants.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-xl">
                    <Zap className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Virements instantanés</h4>
                    <p className="text-muted-foreground">Transferts d'argent en temps réel, 24h/24 et 7j/7</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-xl">
                    <Eye className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Intelligence artificielle</h4>
                    <p className="text-muted-foreground">Analyse prédictive pour optimiser vos finances</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-xl">
                    <Globe className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Réseau international</h4>
                    <p className="text-muted-foreground">Accès à votre argent dans plus de 180 pays</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative animate-slide-in-left">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-6">
                  <div className="card-premium bg-card p-6 rounded-2xl">
                    <TrendingUp className="w-8 h-8 text-primary mb-4" />
                    <h4 className="font-semibold mb-2">Croissance</h4>
                    <p className="text-2xl font-bold text-primary">+127%</p>
                    <p className="text-sm text-muted-foreground">Performance moyenne</p>
                  </div>
                  <div className="card-premium bg-card p-6 rounded-2xl">
                    <Lock className="w-8 h-8 text-primary mb-4" />
                    <h4 className="font-semibold mb-2">Sécurité</h4>
                    <p className="text-2xl font-bold text-primary">100%</p>
                    <p className="text-sm text-muted-foreground">Transactions protégées</p>
                  </div>
                </div>
                <div className="space-y-6 mt-12">
                  <div className="card-premium bg-card p-6 rounded-2xl">
                    <Star className="w-8 h-8 text-primary mb-4" />
                    <h4 className="font-semibold mb-2">Satisfaction</h4>
                    <p className="text-2xl font-bold text-primary">98%</p>
                    <p className="text-sm text-muted-foreground">Clients recommandent</p>
                  </div>
                  <div className="card-premium bg-card p-6 rounded-2xl">
                    <HeartHandshake className="w-8 h-8 text-primary mb-4" />
                    <h4 className="font-semibold mb-2">Confiance</h4>
                    <p className="text-2xl font-bold text-primary">2M+</p>
                    <p className="text-sm text-muted-foreground">Clients fidèles</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Produits et services améliorés */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 section-fade-in">
            <h2 className="text-5xl font-bold mb-6">Nos solutions</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Des produits adaptés à chaque étape de votre vie, avec des conditions privilégiées
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 stagger-animation">
            <Card className="group hover-lift border-0 bg-gradient-to-br from-card to-card/80 shadow-card overflow-hidden">
              <CardHeader className="pb-4">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-full h-48 rounded-xl mb-6 flex items-center justify-center relative overflow-hidden">
                  <Home className="w-16 h-16 text-white relative z-10" />
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/20"></div>
                  <div className="absolute top-4 right-4 bg-white/20 px-3 py-1 rounded-full">
                    <span className="text-white text-sm font-medium">dès 1,2%</span>
                  </div>
                </div>
                <CardTitle className="text-2xl">Crédit immobilier</CardTitle>
                <CardDescription className="text-base">
                  Taux attractifs dès 1,2% pour concrétiser votre projet immobilier
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-3 mb-6 text-sm">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-primary mr-3 flex-shrink-0" />
                    <span>Simulation en ligne gratuite</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-primary mr-3 flex-shrink-0" />
                    <span>Réponse sous 48h</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-primary mr-3 flex-shrink-0" />
                    <span>Accompagnement personnalisé</span>
                  </li>
                </ul>
                <Button asChild className="w-full hover-scale">
                  <Link to="/mortgages">Simuler mon prêt</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover-lift border-0 bg-gradient-to-br from-card to-card/80 shadow-card overflow-hidden">
              <CardHeader className="pb-4">
                <div className="bg-gradient-to-br from-green-500 to-green-600 w-full h-48 rounded-xl mb-6 flex items-center justify-center relative overflow-hidden">
                  <PiggyBank className="w-16 h-16 text-white relative z-10" />
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/20"></div>
                  <div className="absolute top-4 right-4 bg-white/20 px-3 py-1 rounded-full">
                    <span className="text-white text-sm font-medium">jusqu'à 4%</span>
                  </div>
                </div>
                <CardTitle className="text-2xl">Livrets d'épargne</CardTitle>
                <CardDescription className="text-base">
                  Faites fructifier votre épargne avec nos livrets rémunérés
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-3 mb-6 text-sm">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-primary mr-3 flex-shrink-0" />
                    <span>Taux jusqu'à 4% brut/an</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-primary mr-3 flex-shrink-0" />
                    <span>Disponibilité immédiate</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-primary mr-3 flex-shrink-0" />
                    <span>Sans frais ni commission</span>
                  </li>
                </ul>
                <Button asChild className="w-full hover-scale">
                  <Link to="/savings">Découvrir nos livrets</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover-lift border-0 bg-gradient-to-br from-card to-card/80 shadow-card overflow-hidden">
              <CardHeader className="pb-4">
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-full h-48 rounded-xl mb-6 flex items-center justify-center relative overflow-hidden">
                  <Building2 className="w-16 h-16 text-white relative z-10" />
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/20"></div>
                  <div className="absolute top-4 right-4 bg-white/20 px-3 py-1 rounded-full">
                    <span className="text-white text-sm font-medium">Premium</span>
                  </div>
                </div>
                <CardTitle className="text-2xl">Banque privée</CardTitle>
                <CardDescription className="text-base">
                  Services haut de gamme pour patrimoine supérieur à 500k€
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-3 mb-6 text-sm">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-primary mr-3 flex-shrink-0" />
                    <span>Conseiller dédié</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-primary mr-3 flex-shrink-0" />
                    <span>Gestion de patrimoine</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-primary mr-3 flex-shrink-0" />
                    <span>Services exclusifs</span>
                  </li>
                </ul>
                <Button asChild className="w-full hover-scale">
                  <Link to="/private-banking">En savoir plus</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Section CTA améliorée */}
      <section className="py-24 hero-background text-primary-foreground relative overflow-hidden">
        {/* Motifs de fond */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-20 h-20 border border-primary-foreground/30 rounded-full animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-32 h-32 border border-primary-foreground/20 rounded-lg rotate-45 animate-bounce-gentle"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-5xl font-bold mb-6">Prêt à commencer ?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto leading-relaxed">
            Rejoignez plus de 2 millions de clients qui ont choisi notre banque pour leurs projets financiers.
            Ouverture de compte en 5 minutes, 100% en ligne.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button asChild size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 hover-lift px-8">
              <Link to="/register">
                Ouvrir un compte gratuitement
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="glass-effect border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-8">
              <Link to="/contact">Prendre rendez-vous</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer amélioré */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold mb-4">Particuliers</h3>
              <ul className="space-y-3">
                <li><Link to="/current-accounts" className="hover:text-primary transition-colors story-link">Comptes courants</Link></li>
                <li><Link to="/savings" className="hover:text-primary transition-colors story-link">Épargne</Link></li>
                <li><Link to="/mortgages" className="hover:text-primary transition-colors story-link">Crédits immobiliers</Link></li>
                <li><Link to="/loans" className="hover:text-primary transition-colors story-link">Prêts personnels</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Support</h3>
              <ul className="space-y-3">
                <li><Link to="/help" className="hover:text-primary transition-colors story-link">Aide & support</Link></li>
                <li><Link to="/contact" className="hover:text-primary transition-colors story-link">Nous contacter</Link></li>
                <li><Link to="/security" className="hover:text-primary transition-colors story-link">Sécurité</Link></li>
                <li><Link to="/complaints" className="hover:text-primary transition-colors story-link">Réclamations</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">À propos</h3>
              <ul className="space-y-3">
                <li><Link to="/about" className="hover:text-primary transition-colors story-link">Qui sommes-nous</Link></li>
                <li><Link to="/careers" className="hover:text-primary transition-colors story-link">Carrières</Link></li>
                <li><Link to="/news" className="hover:text-primary transition-colors story-link">Actualités</Link></li>
                <li><Link to="/investors" className="hover:text-primary transition-colors story-link">Investisseurs</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Suivez-nous</h3>
              <div className="flex space-x-4">
                <Button variant="ghost" size="sm" className="hover-scale">Facebook</Button>
                <Button variant="ghost" size="sm" className="hover-scale">Twitter</Button>
                <Button variant="ghost" size="sm" className="hover-scale">LinkedIn</Button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-slate-700 pt-8 text-center text-slate-400">
            <p>&copy; 2024 Banque Moderne. Tous droits réservés. | Conditions générales | Politique de confidentialité</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;