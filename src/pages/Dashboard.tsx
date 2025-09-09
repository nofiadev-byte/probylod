import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Header from "@/components/Header";
import { ArrowUpRight, ArrowDownLeft, Eye, EyeOff, CreditCard, PiggyBank, User, Settings, Phone, Mail, MapPin } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [showBalance, setShowBalance] = useState(true);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationProgress, setVerificationProgress] = useState(0);
  const [transferCode, setTransferCode] = useState("");
  const [transferDetails, setTransferDetails] = useState(null);

  const navigate = useNavigate();

  const accounts = [
    {
      name: "Club Lloyds",
      type: "Current Account",
      balance: 935.68,
      available: 935.68,
      sortCode: "12-34-56",
      accountNumber: "12345678"
    },
    {
      name: "Lloyds Easy Saver",
      type: "Savings Account", 
      balance: 200.00,
      available: 200.00,
      sortCode: "12-34-56",
      accountNumber: "87654321"
    }
  ];

  const transactions = [
    { date: "Today", description: "Tesco Store 2341", amount: -15.67, type: "debit", reference: "CARD PAYMENT" },
    { date: "Today", description: "Salary Payment", amount: 2500.00, type: "credit", reference: "FASTER PAYMENT" },
    { date: "Yesterday", description: "Netflix Subscription", amount: -12.99, type: "debit", reference: "DIRECT DEBIT" },
    { date: "Yesterday", description: "Amazon Purchase", amount: -45.20, type: "debit", reference: "CARD PAYMENT" },
    { date: "2 days ago", description: "Cash Withdrawal", amount: -50.00, type: "debit", reference: "ATM WITHDRAWAL" },
    { date: "3 days ago", description: "Transfer to Savings", amount: -100.00, type: "debit", reference: "ONLINE TRANSFER" },
    { date: "4 days ago", description: "Refund - John Lewis", amount: 35.50, type: "credit", reference: "CARD REFUND" },
    { date: "5 days ago", description: "Utility Bill Payment", amount: -85.30, type: "debit", reference: "STANDING ORDER" }
  ];

  const userProfile = {
    name: "Alex Johnson",
    email: "alex.johnson@email.com",
    phone: "+44 7123 456789",
    address: "123 High Street, London, SW1A 1AA",
    customerSince: "March 2018",
    preferredBranch: "London Oxford Street"
  };

  const handleVerifyTransfer = () => {
    if (!transferCode.trim()) return;
    
    setIsVerifying(true);
    setVerificationProgress(0);
    
    // Simulate verification progress
    const interval = setInterval(() => {
      setVerificationProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsVerifying(false);
          setTransferDetails({
            status: "En cours",
            expediteur: "Alex Johnson",
            recepteur: "Marie Dupont",
            montant: "€250.00",
            date: "09 Jan 2025, 14:30",
            commission: "€2.50",
            devise: "EUR",
            reference: "TRF-2025-001234",
            tempsEstime: "2-3 heures ouvrables"
          });
          return 100;
        }
        return prev + 5;
      });
    }, 100);
  };

  useEffect(() => {
    if (!isVerifying && verificationProgress === 100) {
      setVerificationProgress(0);
    }
  }, [isVerifying]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8 animate-fade-in">
        {/* Welcome Section */}
        <div className="mb-8 animate-slide-in-left">
          <h1 className="text-3xl font-bold mb-2">Welcome back, Alex</h1>
          <p className="text-muted-foreground">Manage your accounts and view your activity</p>
        </div>

        <Tabs defaultValue="profil" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="profil" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              Profil
            </TabsTrigger>
            <TabsTrigger value="transfert" className="flex items-center gap-2">
              <ArrowUpRight className="h-4 w-4" />
              Transfert
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profil" className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Profile Information */}
              <div className="lg:col-span-2 space-y-6">
                <Card className="card-glow animate-scale-in">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="h-5 w-5" />
                      Informations personnelles
                    </CardTitle>
                    <CardDescription>Gérez vos informations de profil</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nom complet</Label>
                        <Input id="name" value={userProfile.name} readOnly />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4 text-muted-foreground" />
                          <Input id="email" value={userProfile.email} readOnly />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Téléphone</Label>
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <Input id="phone" value={userProfile.phone} readOnly />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="customer-since">Client depuis</Label>
                        <Input id="customer-since" value={userProfile.customerSince} readOnly />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="address">Adresse</Label>
                      <div className="flex items-start gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground mt-3" />
                        <Input id="address" value={userProfile.address} readOnly />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="branch">Agence préférée</Label>
                      <Input id="branch" value={userProfile.preferredBranch} readOnly />
                    </div>
                    <div className="flex gap-2 pt-4">
                      <Button variant="outline" className="hover-scale">
                        <Settings className="mr-2 h-4 w-4" />
                        Modifier le profil
                      </Button>
                      <Button variant="outline" className="hover-scale">
                        Changer le mot de passe
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Account Overview in Profile */}
                <Card className="card-glow animate-scale-in" style={{animationDelay: "0.1s"}}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Vos comptes</CardTitle>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowBalance(!showBalance)}
                      >
                        {showBalance ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        <span className="ml-2">{showBalance ? "Masquer" : "Afficher"} les soldes</span>
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {accounts.map((account, index) => (
                        <div key={index} className="border rounded-lg p-4 hover:bg-muted/20 transition-colors duration-200">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="font-medium">{account.name}</div>
                              <div className="text-sm text-muted-foreground">
                                {account.type} • {account.sortCode} • {account.accountNumber}
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-xl font-bold">
                                {showBalance ? `£${account.balance.toFixed(2)}` : "••••"}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                Disponible: {showBalance ? `£${account.available.toFixed(2)}` : "••••"}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Profile Actions Sidebar */}
              <div className="space-y-6">
                <Card className="animate-slide-in-right">
                  <CardHeader>
                    <CardTitle>Actions rapides</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button className="w-full justify-start hover-scale" variant="outline">
                      <Settings className="mr-2 h-4 w-4" />
                      Paramètres du compte
                    </Button>
                    <Button className="w-full justify-start hover-scale" variant="outline">
                      <CreditCard className="mr-2 h-4 w-4" />
                      Gérer les cartes
                    </Button>
                    <Button className="w-full justify-start hover-scale" variant="outline">
                      📧 Préférences notifications
                    </Button>
                    <Button className="w-full justify-start hover-scale" variant="outline">
                      🔒 Sécurité & confidentialité
                    </Button>
                  </CardContent>
                </Card>

                <Card className="animate-slide-in-right" style={{animationDelay: "0.1s"}}>
                  <CardHeader>
                    <CardTitle>Support</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button variant="outline" size="sm" className="w-full">
                      Contacter le support
                    </Button>
                    <Button variant="outline" size="sm" className="w-full">
                      FAQ & Aide
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="transfert" className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Transactions History */}
              <div className="lg:col-span-2 space-y-6">
                <Card className="card-glow animate-scale-in">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <ArrowUpRight className="h-5 w-5" />
                      Historique des transactions
                    </CardTitle>
                    <CardDescription>Toutes vos transactions récentes</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {transactions.map((transaction, index) => (
                        <div key={index} className="flex items-center justify-between py-3 border-b last:border-b-0 hover:bg-muted/20 transition-colors duration-200 rounded p-3 hover-lift animate-fade-in" style={{animationDelay: `${index * 0.05}s`}}>
                          <div className="flex items-center space-x-4">
                            <div className={`p-2 rounded-full ${
                              transaction.type === 'credit' 
                                ? 'bg-green-100 text-green-600' 
                                : 'bg-red-100 text-red-600'
                            }`}>
                              {transaction.type === 'credit' ? (
                                <ArrowDownLeft className="h-4 w-4" />
                              ) : (
                                <ArrowUpRight className="h-4 w-4" />
                              )}
                            </div>
                            <div>
                              <div className="font-medium">{transaction.description}</div>
                              <div className="text-sm text-muted-foreground">{transaction.date}</div>
                              <div className="text-xs text-muted-foreground">{transaction.reference}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className={`font-semibold ${
                              transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                            }`}>
                              {transaction.type === 'credit' ? '+' : '-'}£{Math.abs(transaction.amount).toFixed(2)}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-2 mt-6">
                      <Button variant="outline" className="flex-1">
                        Exporter en PDF
                      </Button>
                      <Button variant="outline" className="flex-1">
                        Filtrer par date
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Verify Transfer Section */}
              <div className="space-y-6">
                <Card className="animate-slide-in-right">
                  <CardHeader>
                    <CardTitle>Vérifier un transfert en cours</CardTitle>
                    <CardDescription>Suivez l'état de votre transfert avec le code de transaction</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="transaction-code">Code de transaction</Label>
                      <Input 
                        id="transaction-code" 
                        placeholder="Entrez votre code de transaction" 
                        className="font-mono"
                        value={transferCode}
                        onChange={(e) => setTransferCode(e.target.value)}
                      />
                    </div>
                    <Button 
                      className="w-full hover-scale" 
                      variant="default"
                      onClick={() => navigate(`/transfer/verify?code=${encodeURIComponent(transferCode.trim())}`)}
                      disabled={!transferCode.trim()}
                    >
                      Vérifier le transfert
                    </Button>
                    
                    {/* Progress Bar */}
                    {isVerifying && (
                      <div className="space-y-3 mt-6">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Vérification en cours...</span>
                          <span className="text-sm font-bold">{verificationProgress}%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-4 overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-primary to-primary-glow transition-all duration-300 ease-out"
                            style={{ width: `${verificationProgress}%` }}
                          />
                        </div>
                      </div>
                    )}
                    
                    {/* Transfer Details */}
                    {transferDetails && !isVerifying && (
                      <div className="mt-6 p-4 border rounded-lg bg-muted/20 animate-fade-in">
                        <h4 className="font-semibold mb-3 text-green-600">✓ Transfert trouvé</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Statut:</span>
                            <span className="font-medium">{transferDetails.status}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Expéditeur:</span>
                            <span className="font-medium">{transferDetails.expediteur}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Récepteur:</span>
                            <span className="font-medium">{transferDetails.recepteur}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Montant:</span>
                            <span className="font-medium text-lg">{transferDetails.montant}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Commission:</span>
                            <span className="font-medium">{transferDetails.commission}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Date:</span>
                            <span className="font-medium">{transferDetails.date}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Référence:</span>
                            <span className="font-mono text-xs">{transferDetails.reference}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Temps estimé:</span>
                            <span className="font-medium">{transferDetails.tempsEstime}</span>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    <div className="text-xs text-muted-foreground">
                      Le code de transaction vous a été envoyé par email lors de la confirmation de votre virement.
                    </div>
                  </CardContent>
                </Card>

                <Card className="animate-slide-in-right" style={{animationDelay: "0.1s"}}>
                  <CardHeader>
                    <CardTitle>Bénéficiaires récents</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="text-sm space-y-2">
                      <div className="flex justify-between">
                        <span className="font-medium">Marie Dupont</span>
                        <span className="text-muted-foreground">Il y a 2 jours</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">Pierre Martin</span>
                        <span className="text-muted-foreground">Il y a 1 semaine</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">Société ABC</span>
                        <span className="text-muted-foreground">Il y a 2 semaines</span>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" className="w-full">
                      Voir tous les bénéficiaires
                    </Button>
                  </CardContent>
                </Card>

                <Card className="animate-slide-in-right" style={{animationDelay: "0.2s"}}>
                  <CardHeader>
                    <CardTitle>Statistiques</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm">Ce mois</span>
                        <span className="text-sm font-medium">12 transactions</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Total envoyé</span>
                        <span className="text-sm font-medium">£2,847.50</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Total reçu</span>
                        <span className="text-sm font-medium">£2,535.50</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Dashboard;