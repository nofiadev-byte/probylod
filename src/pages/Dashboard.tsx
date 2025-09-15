import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { User, Session } from "@supabase/supabase-js";
import { 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownLeft, 
  History, 
  Settings,
  LogOut,
  Eye,
  CreditCard,
  Banknote,
  TrendingUp,
  Search,
  Clock,
  CheckCircle2,
  Copy,
  Shield,
  Phone,
  MessageCircle
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Profile {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  status: string;
  balance: number;
  created_at: string;
}

interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'transfer';
  amount: number;
  status: 'pending' | 'in_progress' | 'completed' | 'rejected' | 'cancelled';
  progress_percentage: number;
  description: string;
  created_at: string;
  bank_name?: string;
  iban?: string;
}

const Dashboard = () => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [trackingId, setTrackingId] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        
        if (!session) {
          navigate("/auth");
        }
      }
    );

    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      
      if (!session) {
        navigate("/auth");
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  useEffect(() => {
    if (user) {
      fetchProfile();
      fetchTransactions();
      checkAdminRole();
    }
  }, [user]);

  const checkAdminRole = async () => {
    if (!user) return;
    
    try {
      const { data } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', user.id)
        .eq('role', 'admin')
        .single();
      
      setIsAdmin(!!data);
    } catch (error) {
      setIsAdmin(false);
    }
  };

  const fetchProfile = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user?.id)
        .single();

      if (error) throw error;
      setProfile(data);
    } catch (error) {
      console.error('Error fetching profile:', error);
      toast.error("Erreur lors du chargement du profil");
    } finally {
      setLoading(false);
    }
  };

  const fetchTransactions = async () => {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .eq('user_id', user?.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setTransactions(data || []);
    } catch (error) {
      console.error('Error fetching transactions:', error);
      toast.error("Erreur lors du chargement des transactions");
    }
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error("Erreur lors de la déconnexion");
    } else {
      navigate("/");
    }
  };

  const handleTrackTransaction = () => {
    if (!trackingId.trim()) {
      toast.error("Veuillez entrer un code de suivi");
      return;
    }

    // Rediriger vers la page de suivi dédiée
    navigate(`/track?code=${encodeURIComponent(trackingId.trim())}`);
  };

  const copyTransactionId = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.success("Code de suivi copié !");
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      pending: "outline",
      approved: "default",
      rejected: "destructive",
      suspended: "secondary"
    };
    
    const labels: Record<string, string> = {
      pending: "En attente",
      approved: "Approuvé",
      rejected: "Rejeté",
      suspended: "Suspendu"
    };
    
    return (
      <Badge variant={variants[status] || "outline"}>
        {labels[status] || status}
      </Badge>
    );
  };

  const getTransactionStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      pending: "outline",
      in_progress: "secondary",
      completed: "default",
      rejected: "destructive",
      cancelled: "destructive"
    };
    
    const labels: Record<string, string> = {
      pending: "En attente",
      in_progress: "En cours",
      completed: "Terminé",
      rejected: "Rejeté",
      cancelled: "Annulé"
    };
    
    return (
      <Badge variant={variants[status] || "outline"}>
        {labels[status] || status}
      </Badge>
    );
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'deposit':
        return <ArrowDownLeft className="w-4 h-4 text-green-600" />;
      case 'withdrawal':
        return <ArrowUpRight className="w-4 h-4 text-red-600" />;
      case 'transfer':
        return <CreditCard className="w-4 h-4 text-blue-600" />;
      default:
        return <DollarSign className="w-4 h-4" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Erreur</CardTitle>
            <CardDescription>Impossible de charger votre profil</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => navigate("/auth")} className="w-full">
              Retour à la connexion
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-primary">Banque Moderne</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                {profile.first_name} {profile.last_name}
              </span>
              {getStatusBadge(profile.status)}
              {isAdmin && (
                <Button 
                  onClick={() => navigate("/admin")} 
                  variant="outline" 
                  size="sm"
                  className="border-red-200 text-red-700 hover:bg-red-50"
                >
                  <Shield className="w-4 h-4 mr-2" />
                  Administration
                </Button>
              )}
              <Button onClick={handleLogout} variant="ghost" size="sm">
                <LogOut className="w-4 h-4 mr-2" />
                Déconnexion
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Account Status Warning */}
        {profile.status !== 'approved' && (
          <Card className="mb-6 border-yellow-200 bg-yellow-50">
            <CardContent className="pt-6">
              <div className="flex items-center">
                <Eye className="w-5 h-5 text-yellow-600 mr-3" />
                <div>
                  <h3 className="font-semibold text-yellow-800">Compte en cours de validation</h3>
                  <p className="text-sm text-yellow-700">
                    Votre compte est en cours de vérification. Certaines fonctionnalités peuvent être limitées.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Transaction Tracking Section - Very Visible */}
        <Card className="mb-8 border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50">
          <CardHeader>
            <CardTitle className="flex items-center text-blue-800">
              <Search className="w-6 h-6 mr-3 text-blue-600" />
              Suivre une transaction
            </CardTitle>
            <CardDescription className="text-blue-600">
              Entrez votre code de suivi pour vérifier l'état de votre transaction
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4 items-end">
              <div className="flex-1">
                <Input
                  placeholder="Entrez votre code de suivi (ex: PB-ABC123)..."
                  value={trackingId}
                  onChange={(e) => setTrackingId(e.target.value)}
                  className="text-lg h-12 border-blue-300 focus:border-blue-500"
                  onKeyPress={(e) => e.key === 'Enter' && handleTrackTransaction()}
                />
              </div>
              <Button 
                onClick={handleTrackTransaction}
                className="h-12 px-8 bg-blue-600 hover:bg-blue-700 text-white font-semibold"
              >
                <Search className="w-4 h-4 mr-2" />
                Suivre
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Balance Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center">
                  <DollarSign className="w-5 h-5 mr-2" />
                  Solde du compte
                </div>
                <Button 
                  onClick={() => navigate("/withdraw")}
                  size="sm" 
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  <ArrowUpRight className="w-4 h-4 mr-2" />
                  Retrait
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-primary mb-2">
                {profile.balance.toLocaleString('fr-FR', {
                  style: 'currency',
                  currency: 'EUR'
                })}
              </div>
              <p className="text-sm text-gray-600">Disponible immédiatement</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="w-5 h-5 mr-2" />
                Transactions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-2">{transactions.length}</div>
              <p className="text-sm text-gray-600">Total des transactions</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="transactions" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
            <TabsTrigger value="transfer">Nouveau virement</TabsTrigger>
            <TabsTrigger value="settings">Paramètres</TabsTrigger>
          </TabsList>

          <TabsContent value="transactions">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <History className="w-5 h-5 mr-2" />
                  Historique des transactions
                </CardTitle>
                <CardDescription>
                  Consultez toutes vos transactions récentes
                </CardDescription>
              </CardHeader>
              <CardContent>
                {transactions.length > 0 ? (
                  <div className="space-y-4">
                    {transactions.map((transaction) => (
                      <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="flex items-center space-x-4">
                          {getTransactionIcon(transaction.type)}
                          <div>
                            <div className="font-medium">
                              {transaction.type === 'deposit' && 'Dépôt'}
                              {transaction.type === 'withdrawal' && 'Retrait'}
                              {transaction.type === 'transfer' && 'Virement'}
                            </div>
                            <div className="text-sm text-gray-600">
                              {new Date(transaction.created_at).toLocaleDateString('fr-FR')}
                            </div>
                            <div className="flex items-center text-xs text-blue-600 mt-1 gap-2">
                              <span className="font-mono bg-blue-50 px-2 py-1 rounded">
                                {transaction.tracking_code || `PB-${transaction.id.slice(0, 6).toUpperCase()}`}
                              </span>
                              <button
                                onClick={() => navigate(`/track?code=${encodeURIComponent(transaction.tracking_code || transaction.id)}`)}
                                className="hover:bg-blue-100 p-1 rounded transition-colors"
                                title="Voir les détails de suivi"
                              >
                                <Search className="w-3 h-3" />
                              </button>
                              <button
                                onClick={() => copyTransactionId(transaction.tracking_code || transaction.id)}
                                className="hover:bg-blue-100 p-1 rounded transition-colors"
                                title="Copier le code de suivi"
                              >
                                <Copy className="w-3 h-3" />
                              </button>
                            </div>
                            {transaction.description && (
                              <div className="text-sm text-gray-500">{transaction.description}</div>
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">
                            {transaction.amount.toLocaleString('fr-FR', {
                              style: 'currency',
                              currency: 'EUR'
                            })}
                          </div>
                          {getTransactionStatusBadge(transaction.status)}
                          <div className="text-sm text-gray-600 mt-1">
                            Progression: {transaction.progress_percentage}%
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    Aucune transaction trouvée
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="transfer">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Banknote className="w-5 h-5 mr-2" />
                  Nouveau virement
                </CardTitle>
                <CardDescription>
                  Effectuer un virement vers votre compte bancaire externe
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <p className="text-gray-600 mb-4">
                    Cette fonctionnalité sera bientôt disponible
                  </p>
                  <Button disabled>
                    Créer un virement
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Settings className="w-5 h-5 mr-2" />
                  Paramètres du compte
                </CardTitle>
                <CardDescription>
                  Gérez vos informations personnelles
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Email</label>
                    <p className="text-gray-600">{profile.email}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Nom complet</label>
                    <p className="text-gray-600">{profile.first_name} {profile.last_name}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Statut du compte</label>
                    <div className="mt-1">{getStatusBadge(profile.status)}</div>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Date d'inscription</label>
                    <p className="text-gray-600">
                      {new Date(profile.created_at).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Support Client Card */}
            <Card className="mt-6 border-blue-200 bg-gradient-to-r from-blue-50 to-blue-100">
              <CardHeader>
                <CardTitle className="flex items-center text-blue-800">
                  <Phone className="w-5 h-5 mr-3" />
                  Besoin d'aide ?
                </CardTitle>
                <CardDescription>
                  Notre équipe support est là pour vous aider
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-white rounded-lg p-3 sm:p-4 border border-blue-200">
                    <div className="flex items-center mb-2">
                      <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 mr-2" />
                      <h4 className="font-semibold text-blue-800 text-sm sm:text-base">Service Client</h4>
                    </div>
                    <p className="text-xs sm:text-sm text-blue-700 mb-2">
                      Pour toute question ou réclamation
                    </p>
                    <a 
                      href="tel:+447853753349" 
                      className="text-lg sm:text-xl font-bold text-blue-600 hover:text-blue-800 transition-colors"
                    >
                      +44 7853 753 349
                    </a>
                  </div>
                  <div className="bg-white rounded-lg p-3 sm:p-4 border border-blue-200">
                    <div className="flex items-center mb-2">
                      <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 mr-2" />
                      <h4 className="font-semibold text-blue-800 text-sm sm:text-base">Support en ligne</h4>
                    </div>
                    <p className="text-xs sm:text-sm text-blue-700 mb-2">
                      Assistance 24h/24, 7j/7
                    </p>
                    <p className="text-sm font-medium text-blue-600">Chat disponible</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;