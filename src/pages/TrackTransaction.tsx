import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { 
  Search, 
  CheckCircle, 
  Clock, 
  XCircle, 
  AlertTriangle,
  FileText,
  Upload,
  ArrowLeft,
  Calendar,
  CreditCard,
  Building2,
  User,
  DollarSign,
  Phone,
  MessageCircle
} from "lucide-react";

// Styles CSS pour les animations personnalisées
const customStyles = `
  @keyframes slide {
    0% { transform: translateX(-100px) skewX(-12deg); }
    100% { transform: translateX(300px) skewX(-12deg); }
  }
  
  @keyframes glow {
    0%, 100% { box-shadow: 0 0 5px rgba(59, 130, 246, 0.5); }
    50% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.8); }
  }
  
  @keyframes ripple {
    0% { transform: scale(1); opacity: 1; }
    100% { transform: scale(1.5); opacity: 0; }
  }
  
  .progress-bar-animate {
    animation: glow 2s ease-in-out infinite;
  }
  
  .progress-ripple::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 10px;
    height: 10px;
    background: rgba(59, 130, 246, 0.3);
    border-radius: 50%;
    transform: translate(-50%, -50%);
    animation: ripple 1.5s infinite;
  }
`;

interface Transaction {
  id: string;
  tracking_code: string;
  type: string;
  amount: number;
  status: 'pending' | 'in_progress' | 'completed' | 'rejected' | 'cancelled';
  progress_percentage: number;
  bank_name?: string;
  account_holder_name?: string;
  iban?: string;
  swift_code?: string;
  description?: string;
  admin_notes?: string;
  required_documents?: string;
  document_description?: string;
  document_deadline?: string;
  documents_submitted?: boolean;
  admin_document_notes?: string;
  created_at: string;
  updated_at: string;
  completed_at?: string;
}

const TrackTransaction = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [trackingCode, setTrackingCode] = useState(searchParams.get('code') || '');
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [loading, setLoading] = useState(false);
  const [animatedProgress, setAnimatedProgress] = useState(0);
  const { toast } = useToast();

  // Animation du progress bar
  useEffect(() => {
    if (transaction) {
      const targetProgress = transaction.progress_percentage;
      let currentProgress = 0;
      const increment = targetProgress / 50; // Animation sur 50 frames
      
      const animate = () => {
        currentProgress += increment;
        if (currentProgress <= targetProgress) {
          setAnimatedProgress(Math.min(currentProgress, targetProgress));
          requestAnimationFrame(animate);
        }
      };
      
      requestAnimationFrame(animate);
    }
  }, [transaction]);

  const searchTransaction = async () => {
    if (!trackingCode.trim()) {
      toast({
        title: "Code requis",
        description: "Veuillez entrer un code de suivi",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .eq('tracking_code', trackingCode.trim())
        .single();

      if (error) {
        throw error;
      }

      if (data) {
        setTransaction(data);
        toast({
          title: "Transaction trouvée",
          description: `Transaction ${data.tracking_code} chargée avec succès`
        });
      }
    } catch (error: any) {
      console.error('Error fetching transaction:', error);
      toast({
        title: "Transaction non trouvée",
        description: "Aucune transaction ne correspond à ce code de suivi",
        variant: "destructive"
      });
      setTransaction(null);
    } finally {
      setLoading(false);
    }
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'pending':
        return {
          icon: <Clock className="w-5 h-5" />,
          label: 'En attente',
          color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
          bgColor: 'bg-yellow-50'
        };
      case 'in_progress':
        return {
          icon: <AlertTriangle className="w-5 h-5 animate-pulse" />,
          label: 'En cours',
          color: 'bg-blue-100 text-blue-800 border-blue-200',
          bgColor: 'bg-blue-50'
        };
      case 'completed':
        return {
          icon: <CheckCircle className="w-5 h-5" />,
          label: 'Terminée',
          color: 'bg-green-100 text-green-800 border-green-200',
          bgColor: 'bg-green-50'
        };
      case 'rejected':
        return {
          icon: <XCircle className="w-5 h-5" />,
          label: 'Rejetée',
          color: 'bg-red-100 text-red-800 border-red-200',
          bgColor: 'bg-red-50'
        };
      case 'cancelled':
        return {
          icon: <XCircle className="w-5 h-5" />,
          label: 'Annulée',
          color: 'bg-gray-100 text-gray-800 border-gray-200',
          bgColor: 'bg-gray-50'
        };
      default:
        return {
          icon: <Clock className="w-5 h-5" />,
          label: 'Inconnu',
          color: 'bg-gray-100 text-gray-800 border-gray-200',
          bgColor: 'bg-gray-50'
        };
    }
  };

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(dateString));
  };

  const statusInfo = transaction ? getStatusInfo(transaction.status) : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <style dangerouslySetInnerHTML={{ __html: customStyles }} />
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/dashboard')}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour au tableau de bord
          </Button>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Suivi de Transaction
          </h1>
          <p className="text-gray-600">
            Suivez l'état de votre transaction en temps réel
          </p>
        </div>

        {/* Search Card */}
        <Card className="mb-6 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center text-blue-800">
              <Search className="w-6 h-6 mr-3" />
              Rechercher une transaction
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              <Input
                placeholder="Entrez votre code de suivi (ex: PB-ABC123)"
                value={trackingCode}
                onChange={(e) => setTrackingCode(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && searchTransaction()}
                className="flex-1"
              />
              <Button 
                onClick={searchTransaction}
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {loading ? 'Recherche...' : 'Rechercher'}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Transaction Results */}
        {transaction && (
          <div className="space-y-6">
            {/* Progress Card */}
            <Card className={`shadow-lg border-2 ${statusInfo?.bgColor}`}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center text-2xl">
                    {statusInfo?.icon}
                    <span className="ml-3">Transaction {transaction.tracking_code}</span>
                  </CardTitle>
                  <Badge className={`${statusInfo?.color} text-lg px-4 py-2`}>
                    {statusInfo?.label}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                {/* Barre de progression ultra-visible et animée */}
                <div className="mb-8 p-8 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-2xl border-3 border-blue-300 shadow-2xl animate-pulse">
                  <div className="flex justify-between items-center mb-8">
                    <span className="text-3xl font-black text-gray-800 animate-pulse">
                      🚀 Progression de la Transaction
                    </span>
                    <div className="flex items-center space-x-4 bg-white/80 rounded-full px-6 py-3 shadow-lg">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce delay-100"></div>
                        <div className="w-2 h-2 bg-blue-700 rounded-full animate-bounce delay-200"></div>
                      </div>
                      <span className="text-5xl font-black text-blue-600 animate-pulse">
                        {Math.round(animatedProgress)}%
                      </span>
                    </div>
                  </div>
                  
                  {/* Grande barre de progression ultra-animée */}
                  <div className="relative mb-6">
                    {/* Container principal avec glow effect */}
                    <div className="w-full h-12 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-full shadow-lg overflow-hidden progress-bar-animate">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-400 via-blue-500 via-blue-600 to-indigo-600 rounded-full transition-all duration-2000 ease-out relative overflow-hidden shadow-lg"
                        style={{ width: `${animatedProgress}%` }}
                      >
                        {/* Animation de vagues multiples */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
                        <div className="absolute inset-0 bg-gradient-to-r from-white/10 via-transparent to-white/10 animate-ping"></div>
                        
                        {/* Animation de brillance qui se déplace constamment */}
                        <div className="absolute inset-0 overflow-hidden">
                          <div className="h-full w-24 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-[slide_2s_linear_infinite] transform -skew-x-12"></div>
                        </div>
                        
                        {/* Particules animées */}
                        <div className="absolute inset-0">
                          <div className="h-2 w-2 bg-white/50 rounded-full absolute top-2 left-4 animate-bounce delay-100"></div>
                          <div className="h-1 w-1 bg-white/60 rounded-full absolute top-4 left-8 animate-ping delay-300"></div>
                          <div className="h-1.5 w-1.5 bg-white/40 rounded-full absolute top-6 left-16 animate-pulse delay-500"></div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Indicateur de position animé avec effet ripple */}
                    <div 
                      className="absolute top-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-2000 progress-ripple"
                      style={{ left: `${animatedProgress}%` }}
                    >
                      <div className="w-6 h-6 bg-blue-600 rounded-full shadow-xl animate-bounce border-3 border-white relative">
                        <div className="absolute inset-0 bg-blue-400 rounded-full animate-ping opacity-75"></div>
                      </div>
                    </div>
                    
                    {/* Ligne de progression secondaire (subtile) */}
                    <div className="absolute bottom-1 left-2 right-2">
                      <div className="h-1 bg-blue-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-blue-300 to-blue-400 rounded-full animate-pulse transition-all duration-1000"
                          style={{ width: `${animatedProgress * 0.8}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Étiquettes avec animations et émojis */}
                  <div className="flex justify-between text-lg font-bold px-4">
                    <div className={`flex flex-col items-center transition-all duration-500 ${animatedProgress >= 15 ? 'text-green-600 transform scale-110' : 'text-gray-400'}`}>
                      <div className="flex items-center mb-2">
                        {animatedProgress >= 15 ? (
                          <CheckCircle className="w-6 h-6 text-green-500 animate-spin mr-2" />
                        ) : (
                          <Clock className="w-6 h-6 mr-2" />
                        )}
                        <span className={animatedProgress >= 15 ? 'animate-pulse' : ''}>
                          {animatedProgress >= 15 ? '✅ Initié' : '⏳ En attente'}
                        </span>
                      </div>
                      {animatedProgress >= 15 && (
                        <div className="flex space-x-1">
                          <span className="w-1 h-1 bg-green-400 rounded-full animate-ping"></span>
                          <span className="w-1 h-1 bg-green-500 rounded-full animate-ping delay-100"></span>
                          <span className="w-1 h-1 bg-green-600 rounded-full animate-ping delay-200"></span>
                        </div>
                      )}
                    </div>
                    
                    <div className={`flex flex-col items-center transition-all duration-500 ${animatedProgress > 50 ? 'text-blue-600 transform scale-110' : 'text-gray-400'}`}>
                      <div className="flex items-center mb-2">
                        {animatedProgress > 50 ? (
                          <AlertTriangle className="w-6 h-6 text-blue-500 animate-pulse mr-2" />
                        ) : (
                          <Clock className="w-6 h-6 mr-2" />
                        )}
                        <span className={animatedProgress > 50 ? 'animate-bounce' : ''}>
                          {animatedProgress > 50 ? '⚡ En cours' : '⌛ En cours'}
                        </span>
                      </div>
                      {animatedProgress > 50 && (
                        <div className="flex space-x-1">
                          <span className="w-1 h-1 bg-blue-400 rounded-full animate-ping"></span>
                          <span className="w-1 h-1 bg-blue-500 rounded-full animate-ping delay-75"></span>
                          <span className="w-1 h-1 bg-blue-600 rounded-full animate-ping delay-150"></span>
                        </div>
                      )}
                    </div>
                    
                    <div className={`flex flex-col items-center transition-all duration-500 ${animatedProgress >= 100 ? 'text-green-600 transform scale-125' : 'text-gray-400'}`}>
                      <div className="flex items-center mb-2">
                        {animatedProgress >= 100 ? (
                          <CheckCircle className="w-6 h-6 text-green-500 animate-bounce mr-2" />
                        ) : (
                          <Clock className="w-6 h-6 mr-2" />
                        )}
                        <span className={animatedProgress >= 100 ? 'animate-bounce' : ''}>
                          {animatedProgress >= 100 ? '🎉 Terminé!' : '⭕ Terminé'}
                        </span>
                      </div>
                      {animatedProgress >= 100 && (
                        <div className="flex space-x-1">
                          <span className="text-xl animate-bounce">🎊</span>
                          <span className="text-xl animate-bounce delay-100">🎉</span>
                          <span className="text-xl animate-bounce delay-200">✨</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Document Request Card - Déplacée juste après la progression */}
            {transaction.required_documents && (
              <Card className="shadow-xl border-orange-300 bg-gradient-to-r from-orange-50 to-red-50">
                <CardHeader>
                  <CardTitle className="flex items-center text-orange-800">
                    <Upload className="w-6 h-6 mr-3 animate-bounce" />
                    📋 Documents Requis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Status */}
                    <div className="flex items-center justify-between p-3 bg-white rounded-lg border-2 border-orange-200">
                      <div className="flex items-center">
                        <div className={`w-3 h-3 rounded-full mr-3 ${transaction.documents_submitted ? 'bg-green-500 animate-pulse' : 'bg-red-500 animate-ping'}`}></div>
                        <span className={`font-semibold ${transaction.documents_submitted ? 'text-green-700' : 'text-red-700'}`}>
                          {transaction.documents_submitted ? '✅ Documents soumis' : '⏳ Documents en attente'}
                        </span>
                      </div>
                      {transaction.document_deadline && (
                        <div className="text-right">
                          <p className="text-xs text-gray-600">Échéance</p>
                          <p className={`text-sm font-semibold ${new Date(transaction.document_deadline) < new Date() ? 'text-red-600' : 'text-orange-600'}`}>
                            {new Date(transaction.document_deadline).toLocaleDateString('fr-FR')}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Documents requis */}
                    <div className="p-4 bg-white rounded-lg border border-orange-200">
                      <h4 className="font-semibold text-orange-800 mb-3">📄 Documents à fournir :</h4>
                      <div className="space-y-2">
                        {transaction.required_documents.split(/[,\n]/).map((doc, index) => (
                          <div key={index} className="flex items-center p-2 bg-orange-50 rounded border">
                            <FileText className="w-4 h-4 text-orange-600 mr-2" />
                            <span className="text-orange-800 font-medium">{doc.trim()}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Instructions */}
                    {transaction.document_description && (
                      <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <h4 className="font-semibold text-blue-800 mb-2">💡 Instructions :</h4>
                        <p className="text-blue-700 whitespace-pre-line">{transaction.document_description}</p>
                      </div>
                    )}

                    {/* Upload button */}
                    {!transaction.documents_submitted && (
                      <div className="p-3 sm:p-4 bg-gradient-to-r from-orange-100 to-red-100 rounded-lg border-2 border-dashed border-orange-300">
                        <div className="text-center space-y-2 sm:space-y-3">
                          <div className="flex justify-center">
                            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-200 rounded-full flex items-center justify-center animate-pulse">
                              <Upload className="w-5 h-5 sm:w-6 sm:h-6 text-orange-600" />
                            </div>
                          </div>
                          <div>
                            <h3 className="font-semibold text-orange-800 mb-1 text-sm sm:text-base">Action Requise</h3>
                            <p className="text-xs sm:text-sm text-orange-700 mb-2 sm:mb-3">
                              Soumettez les documents requis pour finaliser votre transaction.
                            </p>
                          </div>
                          <Button 
                            onClick={() => navigate(`/upload-documents?transaction=${transaction.id}`)}
                            className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-4 sm:px-8 py-2 sm:py-3 text-sm sm:text-lg w-full sm:w-auto"
                          >
                            <Upload className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />
                            <span className="hidden sm:inline">Télécharger les Documents</span>
                            <span className="sm:hidden">Upload Documents</span>
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Transaction Details */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="w-6 h-6 mr-3" />
                  Détails de la transaction
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <DollarSign className="w-5 h-5 mr-3 text-green-600" />
                      <div>
                        <p className="text-sm text-gray-500">Montant</p>
                        <p className="text-xl font-bold text-green-600">
                          {formatAmount(transaction.amount)}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <CreditCard className="w-5 h-5 mr-3 text-blue-600" />
                      <div>
                        <p className="text-sm text-gray-500">Type</p>
                        <p className="font-semibold capitalize">{transaction.type}</p>
                      </div>
                    </div>

                    <div className="flex items-center">
                      <Calendar className="w-5 h-5 mr-3 text-purple-600" />
                      <div>
                        <p className="text-sm text-gray-500">Date de création</p>
                        <p className="font-semibold">{formatDate(transaction.created_at)}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {transaction.bank_name && (
                      <div className="flex items-center">
                        <Building2 className="w-5 h-5 mr-3 text-blue-600" />
                        <div>
                          <p className="text-sm text-gray-500">Banque destinataire</p>
                          <p className="font-semibold">{transaction.bank_name}</p>
                        </div>
                      </div>
                    )}

                    {transaction.account_holder_name && (
                      <div className="flex items-center">
                        <User className="w-5 h-5 mr-3 text-green-600" />
                        <div>
                          <p className="text-sm text-gray-500">Bénéficiaire</p>
                          <p className="font-semibold">{transaction.account_holder_name}</p>
                        </div>
                      </div>
                    )}

                    {transaction.iban && (
                      <div>
                        <p className="text-sm text-gray-500">IBAN</p>
                        <p className="font-mono font-semibold text-sm bg-gray-100 p-2 rounded">
                          {transaction.iban}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {transaction.description && (
                  <>
                    <Separator />
                    <div>
                      <p className="text-sm text-gray-500 mb-2">Description</p>
                      <p className="text-gray-700">{transaction.description}</p>
                    </div>
                  </>
                )}

                {transaction.admin_notes && (
                  <>
                    <Separator />
                    <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
                      <p className="text-sm font-semibold text-blue-800 mb-2">Note de l'administrateur</p>
                      <p className="text-blue-700">{transaction.admin_notes}</p>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

          </div>
        )}

        {/* Support Client Card */}
        <Card className="shadow-lg border-blue-200 bg-gradient-to-r from-blue-50 to-blue-100 mt-6">
          <CardHeader>
            <CardTitle className="flex items-center text-blue-800">
              <Phone className="w-5 h-5 mr-3" />
              Besoin d'aide ?
            </CardTitle>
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
      </div>
    </div>
  );
};

export default TrackTransaction;