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
  iban?: string;
  swift_code?: string;
  phone?: string;
  country?: string;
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
      const { data, error } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', user.id)
        .eq('role', 'admin')
        .maybeSingle();

      // If there's no error and data exists, user is admin
      setIsAdmin(!error && !!data);
    } catch (error) {
      console.log('Admin check failed (non-admin user):', error);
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
      toast.error("Error loading profile");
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
      toast.error("Error loading transactions");
    }
  };

  const handleLogout = async () => {
    try {
      // Sign out from Supabase first
      await supabase.auth.signOut({ scope: 'local' });

      // Clear all local storage and session storage
      localStorage.clear();
      sessionStorage.clear();

      toast.success("Successfully logged out");

      // Use React Router navigate instead of window.location to avoid 404
      navigate("/", { replace: true });
    } catch (err) {
      console.error("Logout exception:", err);
      // Even if there's an error, clear local data and redirect
      localStorage.clear();
      sessionStorage.clear();
      navigate("/", { replace: true });
    }
  };

  const handleTrackTransaction = () => {
    if (!trackingId.trim()) {
      toast.error("Please enter a tracking code");
      return;
    }

    // Rediriger vers la page de suivi dédiée
    navigate(`/track?code=${encodeURIComponent(trackingId.trim())}`);
  };

  const copyTransactionId = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.success("Tracking code copied!");
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied to clipboard!`);
  };

  const formatIBAN = (iban: string) => {
    // Format IBAN with spaces every 4 characters for readability
    return iban.replace(/(.{4})/g, '$1 ').trim();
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
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Error</CardTitle>
            <CardDescription>Unable to load your profile</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => navigate("/auth")} className="w-full">
              Back to login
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
          <div className="flex justify-between items-center h-16 gap-2">
            <div className="flex items-center flex-shrink-0">
              <h1 className="text-lg sm:text-2xl font-bold text-primary">Lloyds Bank</h1>
            </div>
            <div className="flex items-center gap-1 sm:gap-2 md:gap-4 flex-wrap justify-end">
              <span className="text-xs sm:text-sm text-gray-600 hidden md:inline">
                {profile.first_name} {profile.last_name}
              </span>
              <div className="hidden sm:block">{getStatusBadge(profile.status)}</div>
              {isAdmin && (
                <Button
                  onClick={() => navigate("/admin")}
                  variant="outline"
                  size="sm"
                  className="border-red-200 text-red-700 hover:bg-red-50 text-xs sm:text-sm px-2 sm:px-3"
                >
                  <Shield className="w-3 h-3 sm:w-4 sm:h-4 sm:mr-2" />
                  <span className="hidden sm:inline">Admin</span>
                </Button>
              )}
              <Button onClick={handleLogout} variant="ghost" size="sm" className="text-xs sm:text-sm px-2 sm:px-3">
                <LogOut className="w-3 h-3 sm:w-4 sm:h-4 sm:mr-2" />
                <span className="hidden sm:inline">Logout</span>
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
                  <h3 className="font-semibold text-yellow-800">Account pending validation</h3>
                  <p className="text-sm text-yellow-700">
                    Your account is being verified. Some features may be limited.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Transaction Tracking Section - Very Visible */}
        <Card className="mb-8 border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50">
          <CardHeader>
            <CardTitle className="flex items-center text-blue-800 text-base sm:text-lg">
              <Search className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3 text-blue-600 flex-shrink-0" />
              Track a Transaction
            </CardTitle>
            <CardDescription className="text-blue-600 text-sm">
              Enter your tracking code to check your transaction status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-end">
              <div className="flex-1">
                <Input
                  placeholder="Enter tracking code..."
                  value={trackingId}
                  onChange={(e) => setTrackingId(e.target.value)}
                  className="text-base sm:text-lg h-10 sm:h-12 border-blue-300 focus:border-blue-500"
                  onKeyPress={(e) => e.key === 'Enter' && handleTrackTransaction()}
                />
              </div>
              <Button
                onClick={handleTrackTransaction}
                className="h-10 sm:h-12 px-4 sm:px-8 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm sm:text-base w-full sm:w-auto"
              >
                <Search className="w-4 h-4 mr-2" />
                Track
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Balance Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <Card className="md:col-span-2">
            <CardHeader className="pb-3 sm:pb-6">
              <CardTitle className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center text-base sm:text-lg">
                  <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
                  Account Balance
                </div>
                <Button
                  onClick={() => navigate("/withdraw")}
                  size="sm"
                  className="bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm w-full sm:w-auto"
                >
                  <ArrowUpRight className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                  Withdraw
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-2">
                {profile.balance.toLocaleString('en-US', {
                  style: 'currency',
                  currency: 'EUR'
                })}
              </div>
              <p className="text-xs sm:text-sm text-gray-600">Available immediately</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3 sm:pb-6">
              <CardTitle className="flex items-center text-base sm:text-lg">
                <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />
                Transactions
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-xl sm:text-2xl font-bold mb-2">{transactions.length}</div>
              <p className="text-xs sm:text-sm text-gray-600">Total transactions</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="transactions" className="space-y-4 sm:space-y-6">
          <TabsList className="grid w-full grid-cols-3 h-auto">
            <TabsTrigger value="transactions" className="text-xs sm:text-sm px-2 sm:px-4 py-2">Transactions</TabsTrigger>
            <TabsTrigger value="transfer" className="text-xs sm:text-sm px-2 sm:px-4 py-2">Withdrawal</TabsTrigger>
            <TabsTrigger value="settings" className="text-xs sm:text-sm px-2 sm:px-4 py-2">Settings</TabsTrigger>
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
                            {transaction.amount.toLocaleString('en-US', {
                              style: 'currency',
                              currency: 'EUR'
                            })}
                          </div>
                          {getTransactionStatusBadge(transaction.status)}
                          <div className="text-sm text-gray-600 mt-1">
                            Progress: {transaction.progress_percentage}%
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    No transactions found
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
                  New Withdrawal
                </CardTitle>
                <CardDescription>
                  Withdraw funds to your external bank account
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <p className="text-gray-600 mb-6">
                    Click the button below to request a withdrawal from your account
                  </p>
                  <Button onClick={() => navigate("/withdraw")} className="bg-primary hover:bg-primary/90">
                    <Banknote className="w-4 h-4 mr-2" />
                    Make a Withdrawal
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings">
            {/* Banking Information Card */}
            <Card className="mb-6 border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
              <CardHeader>
                <CardTitle className="flex items-center text-primary">
                  <CreditCard className="w-5 h-5 mr-2" />
                  Banking Information
                </CardTitle>
                <CardDescription>
                  Your unique banking identifiers
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* IBAN */}
                  {profile.iban && (
                    <div className="bg-white rounded-lg p-4 border border-primary/20">
                      <label className="text-sm font-medium text-gray-700 block mb-2">
                        IBAN (International Bank Account Number)
                      </label>
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-lg font-mono font-semibold text-primary flex-1">
                          {formatIBAN(profile.iban)}
                        </p>
                        <Button
                          onClick={() => copyToClipboard(profile.iban!, "IBAN")}
                          variant="outline"
                          size="sm"
                          className="flex-shrink-0"
                        >
                          <Copy className="w-4 h-4 mr-2" />
                          Copy
                        </Button>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        Use this IBAN to receive international transfers
                      </p>
                    </div>
                  )}

                  {/* SWIFT */}
                  {profile.swift_code && (
                    <div className="bg-white rounded-lg p-4 border border-primary/20">
                      <label className="text-sm font-medium text-gray-700 block mb-2">
                        SWIFT/BIC Code
                      </label>
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-lg font-mono font-semibold text-primary flex-1">
                          {profile.swift_code}
                        </p>
                        <Button
                          onClick={() => copyToClipboard(profile.swift_code!, "SWIFT code")}
                          variant="outline"
                          size="sm"
                          className="flex-shrink-0"
                        >
                          <Copy className="w-4 h-4 mr-2" />
                          Copy
                        </Button>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        SWIFT code for international wire transfers
                      </p>
                    </div>
                  )}

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mt-4">
                    <p className="text-xs text-blue-800">
                      <Shield className="w-4 h-4 inline mr-1" />
                      You can also use your IBAN to sign in to your account
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Personal Information Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Settings className="w-5 h-5 mr-2" />
                  Personal Information
                </CardTitle>
                <CardDescription>
                  Your account details
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700">Full Name</label>
                      <p className="text-gray-900 mt-1">{profile.first_name} {profile.last_name}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">Email</label>
                      <p className="text-gray-900 mt-1">{profile.email}</p>
                    </div>
                    {profile.phone && (
                      <div>
                        <label className="text-sm font-medium text-gray-700">Phone</label>
                        <p className="text-gray-900 mt-1">{profile.phone}</p>
                      </div>
                    )}
                    {profile.country && (
                      <div>
                        <label className="text-sm font-medium text-gray-700">Country</label>
                        <p className="text-gray-900 mt-1">{profile.country}</p>
                      </div>
                    )}
                    <div>
                      <label className="text-sm font-medium text-gray-700">Account Status</label>
                      <div className="mt-1">{getStatusBadge(profile.status)}</div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">Member Since</label>
                      <p className="text-gray-900 mt-1">
                        {new Date(profile.created_at).toLocaleDateString('en-GB', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Customer Support Card */}
            <Card className="mt-6 border-blue-200 bg-gradient-to-r from-blue-50 to-blue-100">
              <CardHeader>
                <CardTitle className="flex items-center text-blue-800">
                  <Phone className="w-5 h-5 mr-3" />
                  Need Help?
                </CardTitle>
                <CardDescription>
                  Our support team is here to help you
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-white rounded-lg p-3 sm:p-4 border border-blue-200">
                    <div className="flex items-center mb-2">
                      <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 mr-2" />
                      <h4 className="font-semibold text-blue-800 text-sm sm:text-base">Customer Service</h4>
                    </div>
                    <p className="text-xs sm:text-sm text-blue-700 mb-2">
                      For any questions or complaints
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
                      <h4 className="font-semibold text-blue-800 text-sm sm:text-base">Online Support</h4>
                    </div>
                    <p className="text-xs sm:text-sm text-blue-700 mb-2">
                      Assistance 24/7
                    </p>
                    <p className="text-sm font-medium text-blue-600">Chat available</p>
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