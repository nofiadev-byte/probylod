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
import heroHomeDog from "@/assets/hero-home-dog.jpg";
import mobileAppMockup from "@/assets/mobile-app-mockup.png";
import mortgageCouple from "@/assets/mortgage-couple.jpg";
import savingsPiggy from "@/assets/savings-piggy.jpg";
import seniorBanking from "@/assets/senior-banking.jpg";
import happyWomanGreen from "@/assets/happy-woman-green.jpg";
import securityIllustration from "@/assets/security-illustration.jpg";
import mobileBanking from "@/assets/mobile-banking.jpg";
import customerSupport from "@/assets/customer-support.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section inspiré de Lloyds */}
      <section className="relative h-screen overflow-hidden">
        {/* Image de fond */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${heroHomeDog})`
          }}
        />
        
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl text-white">
            <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Votre première maison est plus proche que vous ne le pensez
            </h1>
            
            <p className="text-xl mb-8 opacity-90">
              Seulement 5% d'apport nécessaire. L'octroi de crédit est soumis à l'étude de votre dossier.
            </p>
            
            <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold px-8">
              <Link to="/mortgages">
                Prêts primo-accédants
              </Link>
            </Button>
          </div>
        </div>

        {/* Barre de services en bas */}
        <div className="absolute bottom-0 left-0 right-0 bg-primary/95 backdrop-blur-sm">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4">
              <Button asChild variant="ghost" className="h-16 text-white hover:bg-white/10 rounded-none border-r border-white/20">
                <Link to="/calculator" className="flex items-center space-x-3">
                  <Calculator className="w-5 h-5" />
                  <span>Calculateur de prêt</span>
                </Link>
              </Button>
              
              <Button asChild variant="ghost" className="h-16 text-white hover:bg-white/10 rounded-none border-r border-white/20">
                <Link to="/help" className="flex items-center space-x-3">
                  <HelpCircle className="w-5 h-5" />
                  <span>Aide financière</span>
                </Link>
              </Button>
              
              <Button asChild variant="ghost" className="h-16 text-white hover:bg-white/10 rounded-none border-r border-white/20">
                <Link to="/security" className="flex items-center space-x-3">
                  <Shield className="w-5 h-5" />
                  <span>Protection contre la fraude</span>
                </Link>
              </Button>
              
              <Button asChild variant="ghost" className="h-16 text-white hover:bg-white/10 rounded-none">
                <Link to="/login" className="flex items-center space-x-3">
                  <Users className="w-5 h-5" />
                  <span>Se connecter</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Section Your bank in your pocket */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
                Votre banque dans votre poche
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Rejoignez les 10 millions de clients qui utilisent déjà notre application très bien notée.
              </p>
              
              <div className="space-y-6 mb-8">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Smartphone className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Gestion quotidienne</h4>
                    <p className="text-gray-600">Suivez vos finances avec nos outils et insights</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                    <PiggyBank className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Épargne & Investissement</h4>
                    <p className="text-gray-600">Construisez votre avenir financier</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <CreditCard className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Emprunter</h4>
                    <p className="text-gray-600">Vérifiez votre score de crédit et vos options</p>
                  </div>
                </div>
              </div>
              
              <Button asChild variant="link" className="text-primary hover:text-primary-glow p-0 h-auto font-semibold text-lg">
                <Link to="/app" className="flex items-center">
                  En savoir plus sur notre app
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            
            <div className="relative">
              <div className="relative z-10">
                <img 
                  src={mobileAppMockup} 
                  alt="Interface de l'application bancaire mobile" 
                  className="w-full max-w-md mx-auto"
                />
              </div>
              {/* Éléments décoratifs */}
              <div className="absolute -top-4 -right-4 w-32 h-32 bg-primary/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-accent/10 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Our Products */}
      <section className="py-0 bg-gray-50">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 min-h-[600px]">
            {/* Côté gauche vert avec titre */}
            <div className="bg-primary flex items-center justify-center p-12">
              <h2 className="text-4xl lg:text-5xl font-bold text-white text-center">
                Nos Produits
              </h2>
            </div>
            
            {/* Cartes de produits */}
            <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3">
              {/* Carte Mortgages */}
              <div className="bg-white p-0 flex flex-col h-full">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={mortgageCouple} 
                    alt="Couple planning mortgage" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">Prêts immobiliers</h3>
                  <p className="text-gray-600 mb-6 flex-1 leading-relaxed">
                    Trouvez l'offre de prêt immobilier qui correspond le mieux à vos besoins. 
                    Explorez et comparez nos taux de prêt immobilier, ou demandez un prêt immobilier en ligne ou dans notre app.
                  </p>
                  <Button variant="outline" className="self-start border-gray-300 text-gray-700 hover:bg-gray-50">
                    Découvrir nos offres de prêt
                  </Button>
                </div>
              </div>

              {/* Carte Savings */}
              <div className="bg-white p-0 flex flex-col h-full border-l border-gray-200">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={savingsPiggy} 
                    alt="Savings concept" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">Épargne</h3>
                  <p className="text-gray-600 mb-6 flex-1 leading-relaxed">
                    Quel que soit votre objectif d'épargne, notre gamme de comptes d'épargne peut vous aider. 
                    Trouvez le bon compte pour vous.
                  </p>
                  <Button variant="outline" className="self-start border-gray-300 text-gray-700 hover:bg-gray-50">
                    Voir nos produits d'épargne
                  </Button>
                </div>
              </div>

              {/* Carte Silver accounts */}
              <div className="bg-white p-0 flex flex-col h-full border-l border-gray-200">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={seniorBanking} 
                    alt="Senior banking" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">Comptes Silver</h3>
                  <p className="text-gray-600 mb-6 flex-1 leading-relaxed">
                    Notre compte qui offre une gamme d'avantages d'assurance et sans frais 
                    lors de l'utilisation de votre carte de débit à l'étranger, pour 11,50€ par mois. 
                    Conditions générales applicables.
                  </p>
                  <Button variant="outline" className="self-start border-gray-300 text-gray-700 hover:bg-gray-50">
                    Explorer nos comptes Silver
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Remortgage */}
      <section className="py-20 bg-green-100">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="bg-white rounded-3xl overflow-hidden shadow-lg">
              <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
                {/* Côté gauche avec le texte */}
                <div className="p-12">
                  <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-8 leading-tight">
                    Faites-nous confiance pour votre prochain prêt immobilier
                  </h2>
                  
                  <Button asChild size="lg" className="bg-black text-white hover:bg-gray-800 px-8 py-4 text-lg font-semibold">
                    <Link to="/remortgage">
                      Renégocier avec nous
                    </Link>
                  </Button>
                </div>
                
                {/* Côté droit avec l'image */}
                <div className="relative h-96 lg:h-full">
                  <img 
                    src={happyWomanGreen} 
                    alt="Femme souriante en pull vert" 
                    className="w-full h-full object-cover"
                  />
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