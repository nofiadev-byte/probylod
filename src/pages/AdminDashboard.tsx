import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { User, Session } from "@supabase/supabase-js";
import {
  Shield,
  Users,
  CreditCard,
  Bell,
  LogOut,
  Check,
  X,
  Trash2,
  DollarSign,
  FileText,
  Clock,
  AlertCircle,
  Search,
  Plus,
  Eye,
  Download,
  Filter,
  ArrowLeftRight,
  Building2,
  Copy,
  CheckCircle
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface AdminUser {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  phone: string;
  country: string;
  status: string;
  balance: number;
  created_at: string;
}

interface AdminTransaction {
  id: string;
  user_id: string;
  type: string;
  amount: number;
  status: string;
  progress_percentage: number;
  description: string;
  bank_name: string;
  iban: string;
  account_holder_name: string;
  created_at: string;
  tracking_code?: string;
  required_documents?: string;
  document_description?: string;
  document_deadline?: string;
  documents_submitted?: boolean;
  admin_document_notes?: string;
  user_profile: {
    first_name: string;
    last_name: string;
    email: string;
  };
}

interface AdminNotification {
  id: string;
  type: string;
  title: string;
  message: string;
  user_id: string;
  transaction_id: string;
  is_read: boolean;
  created_at: string;
  user_profile?: {
    first_name: string;
    last_name: string;
  };
}

interface DocumentSubmission {
  id: string;
  transaction_id: string;
  user_id: string;
  document_name: string;
  document_type: string;
  file_url: string;
  file_size: number;
  uploaded_at: string;
  status: string;
  admin_comments?: string;
  user_profile: {
    first_name: string;
    last_name: string;
    email: string;
  };
  transaction: {
    type: string;
    amount: number;
    tracking_code?: string;
  };
}

const AdminDashboard = () => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  
  // Data states
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [transactions, setTransactions] = useState<AdminTransaction[]>([]);
  const [notifications, setNotifications] = useState<AdminNotification[]>([]);
  const [documents, setDocuments] = useState<DocumentSubmission[]>([]);
  
  // UI states
  const [activeTab, setActiveTab] = useState("notifications");
  const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);
  const [topUpAmount, setTopUpAmount] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  
  // Document request states
  const [selectedTransactionForDocs, setSelectedTransactionForDocs] = useState<AdminTransaction | null>(null);
  const [requiredDocuments, setRequiredDocuments] = useState("");
  const [documentDescription, setDocumentDescription] = useState("");
  const [documentDeadline, setDocumentDeadline] = useState("");
  const [showDocumentDialog, setShowDocumentDialog] = useState(false);
  
  // Document review states
  const [selectedDocument, setSelectedDocument] = useState<DocumentSubmission | null>(null);
  const [adminComments, setAdminComments] = useState("");
  const [showDocumentReviewDialog, setShowDocumentReviewDialog] = useState(false);
  const [documentStatusFilter, setDocumentStatusFilter] = useState("all");
  
  // Progress control states
  const [selectedTransactionForProgress, setSelectedTransactionForProgress] = useState<AdminTransaction | null>(null);
  const [progressPercentage, setProgressPercentage] = useState([0]);
  const [manualPercentage, setManualPercentage] = useState("");
  const [showProgressDialog, setShowProgressDialog] = useState(false);
  
  // Manual transfer states
  const [senderAccountId, setSenderAccountId] = useState("");
  const [receiverAccountId, setReceiverAccountId] = useState("");
  const [transferAmount, setTransferAmount] = useState("");
  const [transferDescription, setTransferDescription] = useState("");
  const [senderBankName, setSenderBankName] = useState("");
  const [senderIban, setSenderIban] = useState("");
  const [receiverBankName, setReceiverBankName] = useState("");
  const [receiverIban, setReceiverIban] = useState("");
  const [isCreatingTransfer, setIsCreatingTransfer] = useState(false);

  // Copy tracking code state
  const [copiedTrackingCode, setCopiedTrackingCode] = useState<string | null>(null);
  
  const navigate = useNavigate();

  useEffect(() => {
    checkAdminAuth();
  }, []);

  const checkAdminAuth = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      setSession(session);
      setUser(session?.user ?? null);
      
      if (!session) {
        navigate("/login");
        return;
      }

      // Check if user is admin
      const { data: roleData, error: roleError } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', session.user.id)
        .eq('role', 'admin')
        .single();

      if (roleError || !roleData) {
        toast.error("Accès refusé - Droits administrateur requis");
        navigate("/dashboard");
        return;
      }

      setIsAdmin(true);
      await loadAdminData();
    } catch (error) {
      console.error('Error checking admin auth:', error);
      navigate("/login");
    } finally {
      setLoading(false);
    }
  };

  const loadAdminData = async () => {
    await Promise.all([
      loadUsers(),
      loadTransactions(),
      loadNotifications(),
      loadDocuments()
    ]);
  };

  const loadUsers = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setUsers(data || []);
    } catch (error) {
      console.error('Error loading users:', error);
      toast.error("Erreur lors du chargement des utilisateurs");
    }
  };

  const loadTransactions = async () => {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select(`
          *,
          user_profile:profiles(first_name, last_name, email)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setTransactions(data || []);
    } catch (error) {
      console.error('Error loading transactions:', error);
      toast.error("Erreur lors du chargement des transactions");
    }
  };

  const loadNotifications = async () => {
    try {
      const { data, error } = await supabase
        .from('admin_notifications')
        .select(`
          *,
          user_profile:profiles(first_name, last_name)
        `)
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) throw error;
      setNotifications(data || []);
    } catch (error) {
      console.error('Error loading notifications:', error);
      toast.error("Erreur lors du chargement des notifications");
    }
  };

  const loadDocuments = async () => {
    try {
      const { data, error } = await supabase
        .from('transaction_documents')
        .select(`
          *,
          user_profile:profiles(first_name, last_name, email),
          transaction:transactions(type, amount, tracking_code)
        `)
        .order('uploaded_at', { ascending: false });

      if (error) throw error;
      setDocuments(data || []);
    } catch (error) {
      console.error('Error loading documents:', error);
      toast.error("Erreur lors du chargement des documents");
    }
  };

  const updateUserStatus = async (userId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ status: newStatus })
        .eq('id', userId);

      if (error) throw error;
      
      toast.success(`Statut utilisateur mis à jour: ${newStatus}`);
      await loadUsers();
    } catch (error) {
      console.error('Error updating user status:', error);
      toast.error("Erreur lors de la mise à jour du statut");
    }
  };

  const topUpUserBalance = async () => {
    if (!selectedUser || !topUpAmount) {
      toast.error("Veuillez sélectionner un utilisateur et entrer un montant");
      return;
    }

    try {
      const amount = parseFloat(topUpAmount);
      const newBalance = selectedUser.balance + amount;

      const { error } = await supabase
        .from('profiles')
        .update({ balance: newBalance })
        .eq('id', selectedUser.id);

      if (error) throw error;
      
      toast.success(`Solde rechargé: +${amount}€`);
      setTopUpAmount("");
      setSelectedUser(null);
      await loadUsers();
    } catch (error) {
      console.error('Error topping up balance:', error);
      toast.error("Erreur lors de la recharge du solde");
    }
  };

  const updateTransactionProgress = async (transactionId: string, progress: number, status?: string) => {
    try {
      const updates: any = { progress_percentage: progress };
      if (status) updates.status = status;

      const { error } = await supabase
        .from('transactions')
        .update(updates)
        .eq('id', transactionId);

      if (error) throw error;
      
      toast.success(`Transaction mise à jour: ${progress}%`);
      await loadTransactions();
    } catch (error) {
      console.error('Error updating transaction:', error);
      toast.error("Erreur lors de la mise à jour de la transaction");
    }
  };

  const updateTransactionWithDocuments = async (
    transactionId: string, 
    progress: number, 
    status?: string,
    requiredDocuments?: string,
    documentDescription?: string,
    documentDeadline?: string
  ) => {
    try {
      const updates: any = { progress_percentage: progress };
      if (status) updates.status = status;
      if (requiredDocuments) updates.required_documents = requiredDocuments;
      if (documentDescription) updates.document_description = documentDescription;
      if (documentDeadline) updates.document_deadline = documentDeadline;

      // Mettre à jour la transaction
      const { error: transactionError } = await supabase
        .from('transactions')
        .update(updates)
        .eq('id', transactionId);

      if (transactionError) throw transactionError;
      
      // Si des documents sont demandés, créer des enregistrements dans transaction_documents
      if (requiredDocuments && requiredDocuments.trim()) {
        // Supprimer les anciennes demandes de documents pour cette transaction
        await supabase
          .from('transaction_documents')
          .delete()
          .eq('transaction_id', transactionId);

        // Créer de nouveaux enregistrements pour chaque type de document demandé
        // L'admin peut écrire n'importe quel type de document, séparé par des virgules
        const documentTypes = requiredDocuments.split(',').map(doc => doc.trim());
        const documentInserts = [];

        // Get the transaction to find user_id
        const currentTransaction = transactions.find(t => t.id === transactionId);
        if (!currentTransaction) {
          throw new Error('Transaction not found');
        }

        for (const docType of documentTypes) {
          if (!docType) continue; // Skip empty entries

          documentInserts.push({
            transaction_id: transactionId,
            user_id: currentTransaction.user_id,
            document_name: docType, // Nom du document demandé
            document_type: docType, // Type du document (texte libre)
            status: 'pending'
          });
        }

        if (documentInserts.length > 0) {
          console.log('Inserting documents:', documentInserts);

          const { data: insertedDocs, error: documentsError } = await supabase
            .from('transaction_documents')
            .insert(documentInserts)
            .select();

          if (documentsError) {
            console.error('❌ Document insertion error:', documentsError);
            console.error('Error details:', {
              message: documentsError.message,
              code: documentsError.code,
              details: documentsError.details,
              hint: documentsError.hint
            });
            throw documentsError;
          }

          console.log('✅ Documents inserted successfully:', insertedDocs);
        }
      }
      
      toast.success(`Transaction mise à jour: ${progress}%${requiredDocuments ? ' - Documents requis' : ''}`);
      await loadTransactions();
    } catch (error) {
      console.error('Error updating transaction with documents:', error);
      toast.error("Erreur lors de la mise à jour de la transaction");
    }
  };

  const openDocumentRequestDialog = (transaction: AdminTransaction) => {
    setSelectedTransactionForDocs(transaction);
    setRequiredDocuments(transaction.required_documents || "");
    setDocumentDescription(transaction.document_description || "");
    setDocumentDeadline(transaction.document_deadline ? transaction.document_deadline.split('T')[0] : "");
    setShowDocumentDialog(true);
  };

  const handleDocumentRequestSubmit = async () => {
    if (!selectedTransactionForDocs) return;

    await updateTransactionWithDocuments(
      selectedTransactionForDocs.id,
      selectedTransactionForDocs.progress_percentage,
      selectedTransactionForDocs.status,
      requiredDocuments,
      documentDescription,
      documentDeadline ? new Date(documentDeadline).toISOString() : undefined
    );

    setShowDocumentDialog(false);
    setSelectedTransactionForDocs(null);
    setRequiredDocuments("");
    setDocumentDescription("");
    setDocumentDeadline("");
  };

  const openDocumentReviewDialog = (document: DocumentSubmission) => {
    setSelectedDocument(document);
    setAdminComments(document.admin_comments || "");
    setShowDocumentReviewDialog(true);
  };

  const updateDocumentStatus = async (documentId: string, status: string, comments?: string) => {
    try {
      const updates: any = { status };
      if (comments) updates.admin_comments = comments;

      const { error } = await supabase
        .from('transaction_documents')
        .update(updates)
        .eq('id', documentId);

      if (error) throw error;
      
      toast.success(`Document ${status === 'approved' ? 'approuvé' : 'rejeté'}`);
      await loadDocuments();
    } catch (error) {
      console.error('Error updating document status:', error);
      toast.error("Erreur lors de la mise à jour du document");
    }
  };

  const handleDocumentReviewSubmit = async () => {
    if (!selectedDocument) return;

    // Close dialog first
    setShowDocumentReviewDialog(false);
    
    // Then update with current admin comments
    await updateDocumentStatus(selectedDocument.id, selectedDocument.status, adminComments);
    
    setSelectedDocument(null);
    setAdminComments("");
  };

  const openProgressDialog = (transaction: AdminTransaction) => {
    setSelectedTransactionForProgress(transaction);
    setProgressPercentage([transaction.progress_percentage]);
    setManualPercentage(transaction.progress_percentage.toString());
    setShowProgressDialog(true);
  };

  const handleProgressUpdate = async () => {
    if (!selectedTransactionForProgress) return;

    const finalPercentage = progressPercentage[0];
    let newStatus = selectedTransactionForProgress.status;
    
    // Auto-update status based on percentage
    if (finalPercentage === 100) {
      newStatus = 'completed';
    } else if (finalPercentage === 0) {
      newStatus = 'rejected';
    } else if (finalPercentage > 0) {
      newStatus = 'in_progress';
    }

    await updateTransactionProgress(selectedTransactionForProgress.id, finalPercentage, newStatus);
    
    setShowProgressDialog(false);
    setSelectedTransactionForProgress(null);
    setProgressPercentage([0]);
    setManualPercentage("");
  };

  const handleSliderChange = (value: number[]) => {
    setProgressPercentage(value);
    setManualPercentage(value[0].toString());
  };

  const handleManualPercentageChange = (value: string) => {
    setManualPercentage(value);
    const numValue = parseInt(value) || 0;
    const clampedValue = Math.min(Math.max(numValue, 0), 100);
    setProgressPercentage([clampedValue]);
  };

  const createManualTransfer = async () => {
    if (!senderBankName || !receiverBankName || !transferAmount || !senderIban || !receiverIban) {
      toast.error("Veuillez remplir tous les champs obligatoires (banques et IBAN)");
      return;
    }

    if (senderIban === receiverIban) {
      toast.error("Les IBAN expéditeur et destinataire ne peuvent pas être identiques");
      return;
    }

    const amount = parseFloat(transferAmount);
    if (isNaN(amount) || amount <= 0) {
      toast.error("Le montant doit être un nombre positif");
      return;
    }

    setIsCreatingTransfer(true);
    
    try {
      // Générer un code de suivi unique
      const trackingCode = `TM-${Date.now().toString().slice(-8)}`;
      
      // Créer le transfert dans la base de données
      const { data, error } = await supabase
        .from('transactions')
        .insert({
          user_id: null,
          type: 'manual_transfer',
          amount: amount,
          status: 'pending',
          progress_percentage: 0,
          tracking_code: trackingCode,
          description: transferDescription || `Transfert manuel de ${senderBankName} vers ${receiverBankName}`,
          // Informations du destinataire
          receiver_bank_name: receiverBankName,
          receiver_account_holder_name: receiverAccountId || `Compte ${receiverBankName}`,
          receiver_iban: receiverIban,
          // Informations de l'expéditeur  
          sender_bank_name: senderBankName,
          sender_account_holder_name: senderAccountId || `Compte ${senderBankName}`,
          sender_iban: senderIban,
          swift_code: null,
          admin_notes: `Transfert manuel créé par l'administrateur. Expéditeur: ${senderBankName} (${senderIban}) → Destinataire: ${receiverBankName} (${receiverIban}). Montant: €${amount}`
        })
        .select()
        .single();

      if (error) throw error;

      toast.success(`Transfert créé avec succès! Code de suivi: ${trackingCode}`);
      
      // Réinitialiser le formulaire
      setSenderAccountId("");
      setReceiverAccountId("");
      setTransferAmount("");
      setTransferDescription("");
      setSenderBankName("");
      setSenderIban("");
      setReceiverBankName("");
      setReceiverIban("");
      
      // Recharger les transactions
      await loadTransactions();
      
    } catch (error: any) {
      console.error('Erreur lors de la création du transfert:', error);
      toast.error("Erreur lors de la création du transfert");
    } finally {
      setIsCreatingTransfer(false);
    }
  };

  const markNotificationAsRead = async (notificationId: string) => {
    try {
      const { error } = await supabase
        .from('admin_notifications')
        .update({ is_read: true })
        .eq('id', notificationId);

      if (error) throw error;
      await loadNotifications();
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  const copyTrackingCode = async (trackingCode: string) => {
    try {
      await navigator.clipboard.writeText(trackingCode);
      setCopiedTrackingCode(trackingCode);
      toast.success("Code de suivi copié dans le presse-papier!");

      // Reset the copied state after 2 seconds
      setTimeout(() => {
        setCopiedTrackingCode(null);
      }, 2000);
    } catch (error) {
      console.error('Error copying tracking code:', error);
      toast.error("Erreur lors de la copie du code de suivi");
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

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      pending: "outline",
      approved: "default",
      rejected: "destructive",
      suspended: "secondary",
      in_progress: "secondary",
      completed: "default",
      cancelled: "destructive"
    };
    
    const labels: Record<string, string> = {
      pending: "En attente",
      approved: "Approuvé",
      rejected: "Rejeté",
      suspended: "Suspendu",
      in_progress: "En cours",
      completed: "Terminé",
      cancelled: "Annulé"
    };
    
    return (
      <Badge variant={variants[status] || "outline"}>
        {labels[status] || status}
      </Badge>
    );
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || user.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const unreadNotifications = notifications.filter(n => !n.is_read).length;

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

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Accès refusé</CardTitle>
            <CardDescription>Vous n'avez pas les droits d'administration</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => navigate("/dashboard")} className="w-full">
              Retour au tableau de bord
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
              <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-red-600 mr-2 sm:mr-3" />
              <h1 className="text-lg sm:text-2xl font-bold text-gray-900">Admin</h1>
            </div>
            <div className="flex items-center gap-2 sm:gap-4">
              <div className="relative">
                <Bell className={`w-5 h-5 sm:w-6 sm:h-6 ${unreadNotifications > 0 ? 'text-red-500' : 'text-gray-400'}`} />
                {unreadNotifications > 0 && (
                  <span className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 bg-red-500 text-white text-xs rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center">
                    {unreadNotifications}
                  </span>
                )}
              </div>
              <Button onClick={handleLogout} variant="ghost" size="sm" className="text-xs sm:text-sm px-2 sm:px-3">
                <LogOut className="w-3 h-3 sm:w-4 sm:h-4 sm:mr-2" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4 md:gap-6 mb-6 sm:mb-8">
          <Card>
            <CardContent className="p-3 sm:p-4 md:p-6">
              <div className="flex items-center">
                <Users className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-blue-600 flex-shrink-0" />
                <div className="ml-2 sm:ml-3 md:ml-4">
                  <p className="text-xs sm:text-sm font-medium text-gray-600">Users</p>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">{users.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-3 sm:p-4 md:p-6">
              <div className="flex items-center">
                <CreditCard className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-green-600 flex-shrink-0" />
                <div className="ml-2 sm:ml-3 md:ml-4">
                  <p className="text-xs sm:text-sm font-medium text-gray-600">Transactions</p>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">{transactions.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-3 sm:p-4 md:p-6">
              <div className="flex items-center">
                <FileText className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-purple-600 flex-shrink-0" />
                <div className="ml-2 sm:ml-3 md:ml-4">
                  <p className="text-xs sm:text-sm font-medium text-gray-600">Docs</p>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">
                    {documents.filter(d => d.status === 'pending').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-3 sm:p-4 md:p-6">
              <div className="flex items-center">
                <Clock className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-orange-600 flex-shrink-0" />
                <div className="ml-2 sm:ml-3 md:ml-4">
                  <p className="text-xs sm:text-sm font-medium text-gray-600">Pending</p>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">
                    {transactions.filter(t => t.status === 'pending').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-3 sm:p-4 md:p-6">
              <div className="flex items-center">
                <Bell className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-red-600 flex-shrink-0" />
                <div className="ml-2 sm:ml-3 md:ml-4">
                  <p className="text-xs sm:text-sm font-medium text-gray-600">Notifs</p>
                  <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">{unreadNotifications}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="flex w-full overflow-x-auto md:grid md:grid-cols-6 gap-1">
            <TabsTrigger value="notifications" className="relative flex-shrink-0">
              <Bell className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Notifications</span>
              {unreadNotifications > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {unreadNotifications}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="documents" className="relative flex-shrink-0">
              <FileText className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Documents</span>
              {documents.filter(d => d.status === 'pending').length > 0 && (
                <span className="absolute -top-1 -right-1 bg-purple-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {documents.filter(d => d.status === 'pending').length}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="transfers" className="flex-shrink-0">
              <ArrowLeftRight className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Transferts</span>
            </TabsTrigger>
            <TabsTrigger value="users" className="flex-shrink-0">
              <Users className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Utilisateurs</span>
            </TabsTrigger>
            <TabsTrigger value="transactions" className="flex-shrink-0">
              <CreditCard className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Transactions</span>
            </TabsTrigger>
            <TabsTrigger value="balance" className="flex-shrink-0">
              <DollarSign className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Recharge</span>
            </TabsTrigger>
          </TabsList>

          {/* Notifications Tab */}
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle>Notifications administrateur</CardTitle>
                <CardDescription>
                  Gérez toutes les notifications système
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {notifications.map((notification) => (
                    <div 
                      key={notification.id} 
                      className={`p-4 border rounded-lg ${
                        !notification.is_read ? 'bg-blue-50 border-blue-200' : 'bg-white'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center mb-2">
                            <AlertCircle className="w-4 h-4 text-orange-500 mr-2" />
                            <h4 className="font-semibold">{notification.title}</h4>
                            {!notification.is_read && (
                              <Badge variant="secondary" className="ml-2">Nouveau</Badge>
                            )}
                          </div>
                          <p className="text-gray-600 mb-2">{notification.message}</p>
                          {notification.user_profile && (
                            <p className="text-sm text-gray-500">
                              Utilisateur: {notification.user_profile.first_name} {notification.user_profile.last_name}
                            </p>
                          )}
                          <p className="text-xs text-gray-400 mt-2">
                            {new Date(notification.created_at).toLocaleString('fr-FR')}
                          </p>
                        </div>
                        {!notification.is_read && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => markNotificationAsRead(notification.id)}
                          >
                            <Check className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                  {notifications.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      Aucune notification
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Documents Review Tab */}
          <TabsContent value="documents">
            <Card>
              <CardHeader>
                <CardTitle>Révision des documents</CardTitle>
                <CardDescription>
                  Consulter et approuver/rejeter les documents soumis par les utilisateurs
                </CardDescription>
                <div className="flex gap-4 items-center mt-4">
                  <Select value={documentStatusFilter} onValueChange={setDocumentStatusFilter}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Statut" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous</SelectItem>
                      <SelectItem value="pending">En attente</SelectItem>
                      <SelectItem value="approved">Approuvé</SelectItem>
                      <SelectItem value="rejected">Rejeté</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {documents
                    .filter(doc => documentStatusFilter === "all" || doc.status === documentStatusFilter)
                    .map((document) => (
                    <div key={document.id} className="p-3 sm:p-4 border rounded-lg">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4 space-y-3 sm:space-y-0">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center flex-wrap gap-2 mb-2">
                            <h4 className="font-semibold text-sm sm:text-base truncate">{document.document_name}</h4>
                            {getStatusBadge(document.status)}
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-4 text-xs sm:text-sm">
                            <div>
                              <p className="text-gray-600 mb-1 truncate">
                                <strong>Utilisateur:</strong> {document.user_profile?.first_name} {document.user_profile?.last_name}
                              </p>
                              <p className="text-gray-600 mb-1 truncate">
                                <strong>Email:</strong> {document.user_profile?.email}
                              </p>
                              <p className="text-gray-600 mb-1">
                                <strong>Type:</strong> {document.document_type}
                              </p>
                            </div>
                            <div>
                              <p className="text-gray-600 mb-1 break-words">
                                <strong>Transaction:</strong> {document.transaction?.type} - {document.transaction?.amount?.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                              </p>
                              <p className="text-gray-600 mb-1 break-all">
                                <strong>Code suivi:</strong> {document.transaction?.tracking_code || 'N/A'}
                              </p>
                              <p className="text-gray-600 mb-1">
                                <strong>Taille:</strong> {(document.file_size / 1024 / 1024).toFixed(2)} MB
                              </p>
                            </div>
                          </div>
                          <p className="text-xs text-gray-400 mt-2">
                            Soumis le {new Date(document.uploaded_at).toLocaleString('fr-FR')}
                          </p>
                          {document.admin_comments && (
                            <div className="mt-2 p-2 bg-gray-50 rounded text-xs sm:text-sm break-words">
                              <strong>Commentaires admin:</strong> {document.admin_comments}
                            </div>
                          )}
                        </div>
                        <div className="flex sm:flex-col gap-2 sm:ml-4">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => window.open(document.file_url, '_blank')}
                            className="flex-1 sm:flex-none whitespace-nowrap"
                          >
                            <Eye className="w-4 h-4 sm:mr-1" />
                            <span className="hidden sm:inline">Voir</span>
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              const link = document.createElement('a');
                              link.href = document.file_url;
                              link.download = document.document_name;
                              link.click();
                            }}
                            className="flex-1 sm:flex-none whitespace-nowrap"
                          >
                            <Download className="w-4 h-4 sm:mr-1" />
                            <span className="hidden sm:inline">Télécharger</span>
                          </Button>
                        </div>
                      </div>
                      
                      {/* Actions for pending documents */}
                      {document.status === 'pending' && (
                        <div className="flex gap-2 pt-3 border-t">
                          <Button
                            size="sm"
                            onClick={() => updateDocumentStatus(document.id, 'approved')}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <Check className="w-4 h-4 mr-1" />
                            Approuver
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateDocumentStatus(document.id, 'rejected')}
                          >
                            <X className="w-4 h-4 mr-1" />
                            Rejeter
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => openDocumentReviewDialog(document)}
                          >
                            <FileText className="w-4 h-4 mr-1" />
                            Ajouter commentaire
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                  {documents.filter(doc => documentStatusFilter === "all" || doc.status === documentStatusFilter).length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      {documentStatusFilter === "all" ? "Aucun document soumis" : `Aucun document ${documentStatusFilter}`}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Manual Transfers Tab */}
          <TabsContent value="transfers">
            <Card>
              <CardHeader>
                <CardTitle>Transferts Manuels</CardTitle>
                <CardDescription>
                  Créer des transferts entre comptes avec suivi complet
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Informations du compte expéditeur */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold flex items-center">
                      <ArrowLeftRight className="w-5 h-5 mr-2 text-blue-600" />
                      Compte Expéditeur
                    </h3>
                    <div className="p-4 border rounded-lg bg-blue-50">
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="senderAccountId">ID du compte expéditeur *</Label>
                          <Input
                            id="senderAccountId"
                            placeholder="ex: user-id-12345"
                            value={senderAccountId}
                            onChange={(e) => setSenderAccountId(e.target.value)}
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label htmlFor="senderBankName">Nom de la banque expéditrice</Label>
                          <Input
                            id="senderBankName"
                            placeholder="ex: Banque ABC"
                            value={senderBankName}
                            onChange={(e) => setSenderBankName(e.target.value)}
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label htmlFor="senderIban">IBAN expéditeur</Label>
                          <Input
                            id="senderIban"
                            placeholder="ex: FR76 1234 5678 9012 3456 78"
                            value={senderIban}
                            onChange={(e) => setSenderIban(e.target.value)}
                            className="mt-1"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Informations du compte destinataire */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold flex items-center">
                      <Building2 className="w-5 h-5 mr-2 text-green-600" />
                      Compte Destinataire
                    </h3>
                    <div className="p-4 border rounded-lg bg-green-50">
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="receiverAccountId">ID du compte destinataire *</Label>
                          <Input
                            id="receiverAccountId"
                            placeholder="ex: user-id-67890"
                            value={receiverAccountId}
                            onChange={(e) => setReceiverAccountId(e.target.value)}
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label htmlFor="receiverBankName">Nom de la banque destinataire</Label>
                          <Input
                            id="receiverBankName"
                            placeholder="ex: Banque XYZ"
                            value={receiverBankName}
                            onChange={(e) => setReceiverBankName(e.target.value)}
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label htmlFor="receiverIban">IBAN destinataire</Label>
                          <Input
                            id="receiverIban"
                            placeholder="ex: FR76 9876 5432 1098 7654 32"
                            value={receiverIban}
                            onChange={(e) => setReceiverIban(e.target.value)}
                            className="mt-1"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Détails du transfert */}
                <div className="mt-8 space-y-4">
                  <h3 className="text-lg font-semibold flex items-center">
                    <DollarSign className="w-5 h-5 mr-2 text-purple-600" />
                    Détails du Transfert
                  </h3>
                  <div className="p-4 border rounded-lg bg-purple-50">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="transferAmount">Montant (€) *</Label>
                        <Input
                          id="transferAmount"
                          type="number"
                          placeholder="ex: 1500.00"
                          value={transferAmount}
                          onChange={(e) => setTransferAmount(e.target.value)}
                          className="mt-1"
                          min="0"
                          step="0.01"
                        />
                      </div>
                      <div>
                        <Label htmlFor="transferDescription">Description</Label>
                        <Input
                          id="transferDescription"
                          placeholder="ex: Transfert pour achat immobilier"
                          value={transferDescription}
                          onChange={(e) => setTransferDescription(e.target.value)}
                          className="mt-1"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Récapitulatif et actions */}
                <div className="mt-8 p-6 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50">
                  <h3 className="text-lg font-semibold mb-4">Récapitulatif</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-6">
                    <div>
                      <span className="text-gray-600">De:</span>
                      <p className="font-medium">{senderAccountId ? `${senderAccountId.slice(0, 12)}...` : "Non défini"}</p>
                      <p className="text-xs text-gray-500">{senderBankName || "Banque non spécifiée"}</p>
                    </div>
                    <div className="flex items-center justify-center">
                      <ArrowLeftRight className="w-6 h-6 text-gray-400" />
                    </div>
                    <div>
                      <span className="text-gray-600">Vers:</span>
                      <p className="font-medium">{receiverAccountId ? `${receiverAccountId.slice(0, 12)}...` : "Non défini"}</p>
                      <p className="text-xs text-gray-500">{receiverBankName || "Banque non spécifiée"}</p>
                    </div>
                  </div>
                  
                  {transferAmount && (
                    <div className="mb-6">
                      <span className="text-gray-600">Montant:</span>
                      <p className="text-2xl font-bold text-green-600">
                        {parseFloat(transferAmount).toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                      </p>
                    </div>
                  )}

                  <div className="flex gap-4">
                    <Button
                      onClick={createManualTransfer}
                      disabled={!senderAccountId || !receiverAccountId || !transferAmount || isCreatingTransfer}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      {isCreatingTransfer ? (
                        <>
                          <Clock className="w-4 h-4 mr-2 animate-spin" />
                          Création en cours...
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4 mr-2" />
                          Créer le Transfert
                        </>
                      )}
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSenderAccountId("");
                        setReceiverAccountId("");
                        setTransferAmount("");
                        setTransferDescription("");
                        setSenderBankName("");
                        setSenderIban("");
                        setReceiverBankName("");
                        setReceiverIban("");
                      }}
                    >
                      Réinitialiser
                    </Button>
                  </div>
                </div>

                {/* Instructions */}
                <div className="mt-6 p-4 bg-blue-100 border border-blue-200 rounded-lg">
                  <h4 className="font-semibold text-blue-800 mb-2">Instructions</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Les champs marqués d'un * sont obligatoires</li>
                    <li>• Un code de suivi unique sera généré automatiquement (format: TM-xxxxxxxx)</li>
                    <li>• Le transfert sera créé avec un statut "En attente" et 0% de progression</li>
                    <li>• Vous pourrez ensuite gérer la progression depuis l'onglet "Transactions"</li>
                    <li>• Les utilisateurs pourront suivre le transfert depuis la page d'accueil</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Users Management Tab */}
          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>Gestion des utilisateurs</CardTitle>
                <CardDescription>
                  Approuver, suspendre ou gérer les comptes utilisateurs
                </CardDescription>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center mt-4">
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Rechercher..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-full sm:w-40">
                      <SelectValue placeholder="Statut" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous</SelectItem>
                      <SelectItem value="pending">En attente</SelectItem>
                      <SelectItem value="approved">Approuvé</SelectItem>
                      <SelectItem value="suspended">Suspendu</SelectItem>
                      <SelectItem value="rejected">Rejeté</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredUsers.map((user) => (
                    <div key={user.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 sm:p-4 border rounded-lg space-y-3 sm:space-y-0">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center flex-wrap gap-2 mb-2">
                          <h4 className="font-semibold text-sm sm:text-base truncate">{user.first_name} {user.last_name}</h4>
                          {getStatusBadge(user.status)}
                        </div>
                        <p className="text-gray-600 text-xs sm:text-sm truncate">{user.email}</p>
                        <p className="text-gray-500 text-xs sm:text-sm">
                          Solde: {user.balance.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                        </p>
                        <p className="text-xs text-gray-400">
                          Inscrit le {new Date(user.created_at).toLocaleDateString('fr-FR')}
                        </p>
                      </div>
                      <div className="flex gap-2 flex-wrap">
                        {user.status === 'pending' && (
                          <>
                            <Button
                              size="sm"
                              onClick={() => updateUserStatus(user.id, 'approved')}
                              className="bg-green-600 hover:bg-green-700 flex-1 sm:flex-none"
                            >
                              <Check className="w-4 h-4 sm:mr-1" />
                              <span className="hidden sm:inline">Approuver</span>
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateUserStatus(user.id, 'rejected')}
                              className="flex-1 sm:flex-none"
                            >
                              <X className="w-4 h-4 sm:mr-1" />
                              <span className="hidden sm:inline">Rejeter</span>
                            </Button>
                          </>
                        )}
                        {user.status === 'approved' && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateUserStatus(user.id, 'suspended')}
                            className="w-full sm:w-auto"
                          >
                            <X className="w-4 h-4 sm:mr-1" />
                            <span className="hidden sm:inline">Suspendre</span>
                          </Button>
                        )}
                        {user.status === 'suspended' && (
                          <Button
                            size="sm"
                            onClick={() => updateUserStatus(user.id, 'approved')}
                            className="bg-green-600 hover:bg-green-700 w-full sm:w-auto"
                          >
                            <Check className="w-4 h-4 sm:mr-1" />
                            <span className="hidden sm:inline">Réactiver</span>
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                  {filteredUsers.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      Aucun utilisateur trouvé
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Transactions Management Tab */}
          <TabsContent value="transactions">
            <Card>
              <CardHeader>
                <CardTitle>Gestion des transactions</CardTitle>
                <CardDescription>
                  Suivre et valider les transactions utilisateurs
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {transactions.map((transaction) => (
                    <div key={transaction.id} className="p-3 sm:p-4 border rounded-lg">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4 space-y-2 sm:space-y-0">
                        <div className="flex-1">
                          <div className="flex items-center flex-wrap gap-2 mb-2">
                            <h4 className="font-semibold text-sm sm:text-base">
                              {transaction.type === 'withdrawal' ? 'Retrait' :
                               transaction.type === 'deposit' ? 'Dépôt' :
                               transaction.type === 'manual_transfer' ? 'Transfert manuel' : 'Virement'}
                            </h4>
                            {getStatusBadge(transaction.status)}
                          </div>
                          <p className="text-sm sm:text-base text-gray-600 truncate">
                            {transaction.user_profile?.first_name} {transaction.user_profile?.last_name}
                          </p>
                          <p className="text-base sm:text-lg font-bold">
                            {transaction.amount.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                          </p>

                          {/* Tracking Code Section */}
                          {transaction.tracking_code && (
                            <div className="mt-3 p-2 sm:p-3 bg-blue-50 border border-blue-200 rounded-lg">
                              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                <div className="min-w-0">
                                  <p className="text-xs sm:text-sm font-medium text-blue-800 mb-1">Code de suivi</p>
                                  <p className="text-sm sm:text-lg font-mono font-bold text-blue-900 break-all">
                                    {transaction.tracking_code}
                                  </p>
                                </div>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => copyTrackingCode(transaction.tracking_code!)}
                                  className={`flex-shrink-0 ${
                                    copiedTrackingCode === transaction.tracking_code
                                      ? 'bg-green-100 border-green-300 text-green-700'
                                      : 'hover:bg-blue-100 border-blue-300 text-blue-700'
                                  }`}
                                >
                                  {copiedTrackingCode === transaction.tracking_code ? (
                                    <>
                                      <CheckCircle className="w-4 h-4 mr-1" />
                                      <span className="hidden sm:inline">Copié!</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-4 h-4 mr-1" />
                                      <span className="hidden sm:inline">Copier</span>
                                    </>
                                  )}
                                </Button>
                              </div>
                            </div>
                          )}
                        </div>
                        <div className="text-left sm:text-right sm:ml-4 flex-shrink-0">
                          <p className="text-xs sm:text-sm text-gray-500">
                            {new Date(transaction.created_at).toLocaleDateString('fr-FR')}
                          </p>
                          {transaction.bank_name && (
                            <p className="text-xs sm:text-sm text-gray-600 truncate max-w-[200px]">
                              Vers: {transaction.bank_name}
                            </p>
                          )}
                        </div>
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">Progression</span>
                          <span className="text-sm">{transaction.progress_percentage}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${transaction.progress_percentage}%` }}
                          ></div>
                        </div>
                      </div>

                      {/* Progress Updates */}
                      <div className="flex gap-2 mb-4 flex-wrap">
                        {/* Quick Actions */}
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateTransactionProgress(transaction.id, 25)}
                        >
                          25%
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateTransactionProgress(transaction.id, 50)}
                        >
                          50%
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateTransactionProgress(transaction.id, 75)}
                        >
                          75%
                        </Button>
                        
                        {/* Precise Control Button */}
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => openProgressDialog(transaction)}
                          className="border-blue-300 text-blue-600 hover:bg-blue-50"
                        >
                          <AlertCircle className="w-4 h-4 mr-1" />
                          Précis
                        </Button>
                        
                        {/* Final Actions */}
                        <Button
                          size="sm"
                          onClick={() => updateTransactionProgress(transaction.id, 100, 'completed')}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <Check className="w-4 h-4 mr-1" />
                          Terminer
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateTransactionProgress(transaction.id, 0, 'rejected')}
                        >
                          <X className="w-4 h-4 mr-1" />
                          Rejeter
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => openDocumentRequestDialog(transaction)}
                          className="bg-orange-50 border-orange-300 text-orange-700 hover:bg-orange-100"
                        >
                          <FileText className="w-4 h-4 mr-1" />
                          Demander Documents
                        </Button>
                      </div>

                      {/* Document Request Status */}
                      {transaction.required_documents && (
                        <div className="mb-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h5 className="font-semibold text-orange-800 mb-2">📋 Documents requis</h5>
                              <p className="text-sm text-orange-700 mb-2">
                                <strong>Documents :</strong> {transaction.required_documents}
                              </p>
                              {transaction.document_description && (
                                <p className="text-sm text-orange-700 mb-2">
                                  <strong>Description :</strong> {transaction.document_description}
                                </p>
                              )}
                              {transaction.document_deadline && (
                                <p className="text-sm text-orange-700">
                                  <strong>Échéance :</strong> {new Date(transaction.document_deadline).toLocaleDateString('fr-FR')}
                                </p>
                              )}
                            </div>
                            <div className="ml-4 flex items-center space-x-2">
                              {transaction.documents_submitted ? (
                                <span className="inline-flex items-center px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                                  ✅ Reçus
                                </span>
                              ) : (
                                <span className="inline-flex items-center px-2 py-1 bg-red-100 text-red-800 text-xs font-medium rounded-full">
                                  ⏳ En attente
                                </span>
                              )}
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => window.open(`/upload-documents?transaction=${transaction.id}`, '_blank')}
                                className="text-xs"
                              >
                                <Eye className="w-3 h-3 mr-1" />
                                Voir Documents
                              </Button>
                            </div>
                          </div>
                        </div>
                      )}

                      {transaction.description && (
                        <p className="text-sm text-gray-600 mt-2">
                          <strong>Description:</strong> {transaction.description}
                        </p>
                      )}
                    </div>
                  ))}
                  {transactions.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      Aucune transaction
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Balance Top-up Tab */}
          <TabsContent value="balance">
            <Card>
              <CardHeader>
                <CardTitle>Recharge de solde</CardTitle>
                <CardDescription>
                  Rechargez le solde des comptes utilisateurs
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Sélectionner un utilisateur
                      </label>
                      <Select 
                        value={selectedUser?.id || ""} 
                        onValueChange={(value) => {
                          const user = users.find(u => u.id === value);
                          setSelectedUser(user || null);
                        }}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Choisir un utilisateur" />
                        </SelectTrigger>
                        <SelectContent>
                          {users.map((user) => (
                            <SelectItem key={user.id} value={user.id}>
                              {user.first_name} {user.last_name} - {user.email}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Montant à ajouter (€)
                      </label>
                      <Input
                        type="number"
                        step="0.01"
                        min="0"
                        value={topUpAmount}
                        onChange={(e) => setTopUpAmount(e.target.value)}
                        placeholder="100.00"
                      />
                    </div>
                  </div>
                  
                  {selectedUser && (
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <h4 className="font-semibold mb-2">Résumé de la recharge</h4>
                      <p><strong>Utilisateur:</strong> {selectedUser.first_name} {selectedUser.last_name}</p>
                      <p><strong>Solde actuel:</strong> {selectedUser.balance.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}</p>
                      {topUpAmount && (
                        <p><strong>Nouveau solde:</strong> {(selectedUser.balance + parseFloat(topUpAmount || "0")).toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}</p>
                      )}
                    </div>
                  )}
                  
                  <Button 
                    onClick={topUpUserBalance}
                    disabled={!selectedUser || !topUpAmount}
                    className="w-full"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Recharger le solde
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Dialog pour demander des documents */}
        <Dialog open={showDocumentDialog} onOpenChange={setShowDocumentDialog}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center">
                <FileText className="w-6 h-6 mr-3 text-orange-600" />
                Demander des documents
              </DialogTitle>
            </DialogHeader>
            
            {selectedTransactionForDocs && (
              <div className="space-y-6">
                {/* Info transaction */}
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h3 className="font-semibold mb-2">Transaction sélectionnée</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <strong>Type :</strong> {selectedTransactionForDocs.type}
                    </div>
                    <div>
                      <strong>Montant :</strong> {selectedTransactionForDocs.amount.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                    </div>
                    <div>
                      <strong>Client :</strong> {selectedTransactionForDocs.user_profile?.first_name} {selectedTransactionForDocs.user_profile?.last_name}
                    </div>
                    <div>
                      <strong>Progression :</strong> {selectedTransactionForDocs.progress_percentage}%
                    </div>
                  </div>
                </div>

                {/* Formulaire de demande de documents */}
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="documents">Liste des documents requis *</Label>
                    <Textarea
                      id="documents"
                      placeholder="Ex: Pièce d'identité, Justificatif de domicile, RIB..."
                      value={requiredDocuments}
                      onChange={(e) => setRequiredDocuments(e.target.value)}
                      rows={3}
                      className="mt-1"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Séparez chaque document par une virgule ou un retour à la ligne
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="description">Description et instructions</Label>
                    <Textarea
                      id="description"
                      placeholder="Précisez les exigences particulières, format requis, qualité des photos, etc."
                      value={documentDescription}
                      onChange={(e) => setDocumentDescription(e.target.value)}
                      rows={4}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="deadline">Date limite de soumission (optionnel)</Label>
                    <Input
                      id="deadline"
                      type="date"
                      value={documentDeadline}
                      onChange={(e) => setDocumentDeadline(e.target.value)}
                      className="mt-1 max-w-xs"
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-3 pt-4 border-t">
                  <Button
                    variant="outline"
                    onClick={() => setShowDocumentDialog(false)}
                  >
                    Annuler
                  </Button>
                  <Button
                    onClick={handleDocumentRequestSubmit}
                    disabled={!requiredDocuments.trim()}
                    className="bg-orange-600 hover:bg-orange-700"
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Envoyer la demande
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Dialog pour révision de documents */}
        <Dialog open={showDocumentReviewDialog} onOpenChange={setShowDocumentReviewDialog}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center">
                <FileText className="w-6 h-6 mr-3 text-purple-600" />
                Révision du document
              </DialogTitle>
            </DialogHeader>
            
            {selectedDocument && (
              <div className="space-y-6">
                {/* Info document */}
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h3 className="font-semibold mb-2">Document sélectionné</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <strong>Fichier:</strong> {selectedDocument.document_name}
                    </div>
                    <div>
                      <strong>Type:</strong> {selectedDocument.document_type}
                    </div>
                    <div>
                      <strong>Utilisateur:</strong> {selectedDocument.user_profile?.first_name} {selectedDocument.user_profile?.last_name}
                    </div>
                    <div>
                      <strong>Taille:</strong> {(selectedDocument.file_size / 1024 / 1024).toFixed(2)} MB
                    </div>
                  </div>
                  <div className="mt-2 flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => window.open(selectedDocument.file_url, '_blank')}
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      Prévisualiser
                    </Button>
                  </div>
                </div>

                {/* Formulaire de commentaires */}
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="adminComments">Commentaires administrateur</Label>
                    <Textarea
                      id="adminComments"
                      placeholder="Ajoutez vos commentaires sur ce document..."
                      value={adminComments}
                      onChange={(e) => setAdminComments(e.target.value)}
                      rows={4}
                      className="mt-1"
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="flex justify-between gap-3 pt-4 border-t">
                  <div className="flex gap-2">
                    <Button
                      onClick={() => {
                        updateDocumentStatus(selectedDocument.id, 'approved', adminComments);
                        setShowDocumentReviewDialog(false);
                        setSelectedDocument(null);
                        setAdminComments("");
                      }}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <Check className="w-4 h-4 mr-2" />
                      Approuver
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        updateDocumentStatus(selectedDocument.id, 'rejected', adminComments);
                        setShowDocumentReviewDialog(false);
                        setSelectedDocument(null);
                        setAdminComments("");
                      }}
                    >
                      <X className="w-4 h-4 mr-2" />
                      Rejeter
                    </Button>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setShowDocumentReviewDialog(false);
                        setSelectedDocument(null);
                        setAdminComments("");
                      }}
                    >
                      Annuler
                    </Button>
                    <Button
                      onClick={handleDocumentReviewSubmit}
                    >
                      <FileText className="w-4 h-4 mr-2" />
                      Enregistrer commentaires
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Dialog pour contrôle précis de progression */}
        <Dialog open={showProgressDialog} onOpenChange={setShowProgressDialog}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center">
                <AlertCircle className="w-6 h-6 mr-3 text-blue-600" />
                Contrôle précis de la progression
              </DialogTitle>
            </DialogHeader>
            
            {selectedTransactionForProgress && (
              <div className="space-y-6">
                {/* Info transaction */}
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h3 className="font-semibold mb-2">Transaction sélectionnée</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <strong>Type:</strong> {selectedTransactionForProgress.type}
                    </div>
                    <div>
                      <strong>Montant:</strong> {selectedTransactionForProgress.amount.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                    </div>
                    <div>
                      <strong>Client:</strong> {selectedTransactionForProgress.user_profile?.first_name} {selectedTransactionForProgress.user_profile?.last_name}
                    </div>
                    <div>
                      <strong>Statut actuel:</strong> {selectedTransactionForProgress.status}
                    </div>
                  </div>
                </div>

                {/* Contrôles de progression */}
                <div className="space-y-6">
                  <div>
                    <Label className="text-base font-semibold">Progression: {progressPercentage[0]}%</Label>
                    <div className="mt-4">
                      <Slider
                        value={progressPercentage}
                        onValueChange={handleSliderChange}
                        max={100}
                        min={0}
                        step={1}
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-gray-500 mt-2">
                        <span>0%</span>
                        <span>25%</span>
                        <span>50%</span>
                        <span>75%</span>
                        <span>100%</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="manualPercentage">Ou saisissez manuellement</Label>
                    <div className="flex gap-2 items-center mt-2">
                      <Input
                        id="manualPercentage"
                        type="number"
                        min="0"
                        max="100"
                        value={manualPercentage}
                        onChange={(e) => handleManualPercentageChange(e.target.value)}
                        className="w-24"
                        placeholder="0-100"
                      />
                      <span className="text-gray-500">%</span>
                    </div>
                  </div>

                  {/* Aperçu du statut */}
                  <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <h4 className="font-semibold text-blue-800 mb-2">Aperçu du changement</h4>
                    <div className="text-sm">
                      <div className="flex justify-between">
                        <span>Progression:</span>
                        <span className="font-medium">{selectedTransactionForProgress.progress_percentage}% → {progressPercentage[0]}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Statut:</span>
                        <span className="font-medium">
                          {selectedTransactionForProgress.status} → 
                          {progressPercentage[0] === 100 ? ' completed' : 
                           progressPercentage[0] === 0 ? ' rejected' : 
                           progressPercentage[0] > 0 ? ' in_progress' : ' pending'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex justify-between gap-3 pt-4 border-t">
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setProgressPercentage([0]);
                        setManualPercentage("0");
                      }}
                    >
                      Réinitialiser (0%)
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setProgressPercentage([100]);
                        setManualPercentage("100");
                      }}
                    >
                      Terminer (100%)
                    </Button>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      onClick={() => setShowProgressDialog(false)}
                    >
                      Annuler
                    </Button>
                    <Button
                      onClick={handleProgressUpdate}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      <Check className="w-4 h-4 mr-2" />
                      Appliquer les changements
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default AdminDashboard;