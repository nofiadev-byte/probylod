import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { CheckCircle, Upload, FileText, Timer, Phone, MessageCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const TransferVerification = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const initialCode = useMemo(() => searchParams.get("code") || "", [searchParams]);

  const [code, setCode] = useState(initialCode);
  const [isVerifying, setIsVerifying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [details, setDetails] = useState<null | {
    id: string;
    status: string;
    expediteur: string;
    recepteur: string;
    montant: string;
    date: string;
    commission: string;
    devise: string;
    reference: string;
    tempsEstime: string;
    expediteur_banque?: string;
    expediteur_iban?: string;
    recepteur_banque?: string;
    recepteur_iban?: string;
    type: string;
    progress_percentage: number;
    has_document_requests: boolean;
    document_requests?: any[];
    required_documents_text?: string;
  }>(null);

  useEffect(() => {
    document.title = "Vérifier un transfert | Mon Espace";
  }, []);

  useEffect(() => {
    if (initialCode && !isVerifying && !details) {
      startVerification(initialCode);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialCode]);

  const startVerification = async (value?: string) => {
    const c = (value ?? code).trim();
    if (!c) return;

    // reflect code in URL for refresh/share
    setSearchParams({ code: c });

    setIsVerifying(true);
    setProgress(0);
    setDetails(null);

    try {
      // Rechercher le transfert et les documents requis dans la base de données
      const { data: transaction, error } = await supabase
        .from('transactions')
        .select(`
          *,
          transaction_documents(*)
        `)
        .eq('tracking_code', c)
        .single();

      if (error) {
        console.error("Transaction lookup error:", error);

        // Check if it's an auth error
        if (error.code === 'PGRST301' || error.message?.includes('JWT')) {
          toast.error("Transaction tracking is currently available only for logged-in users. Please sign in to track your transaction.");
        } else if (error.code === '42501') {
          toast.error("You need to be logged in to track transactions. Please sign in.");
        } else {
          toast.error("Transaction code not found. Please verify your tracking code.");
        }

        setIsVerifying(false);
        return;
      }

      // Mapper les statuts
      const statusMap: { [key: string]: string } = {
        pending: "En attente",
        in_progress: "En cours",
        completed: "Terminé",
        rejected: "Rejeté",
        cancelled: "Annulé"
      };

      // Debug: afficher les données de transaction pour diagnostiquer
      console.log('Transaction récupérée:', transaction);
      console.log('transaction_documents:', transaction.transaction_documents);
      console.log('required_documents (ancienne méthode):', transaction.required_documents);
      
      // Récupérer le pourcentage réel de la base de données
      const realProgress = transaction.progress_percentage || 0;
      
      // Vérifier les demandes de documents (nouvelle méthode + fallback pour ancienne méthode)
      const hasDocumentRequests = (transaction.transaction_documents && transaction.transaction_documents.length > 0) || 
                                  (transaction.required_documents && transaction.required_documents.trim() !== '');

      // Animation de la progression vers le vrai pourcentage
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= realProgress) {
            clearInterval(interval);
            setIsVerifying(false);
            
            setDetails({
              id: transaction.id,
              status: statusMap[transaction.status] || transaction.status,
              expediteur: transaction.sender_account_holder_name || transaction.sender_bank_name || "Expéditeur",
              recepteur: transaction.receiver_account_holder_name || transaction.receiver_bank_name || "Destinataire",
              montant: `€${parseFloat(transaction.amount).toFixed(2)}`,
              date: new Date(transaction.created_at).toLocaleString("fr-FR", {
                day: "2-digit",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              }),
              commission: "€2.50", // À ajuster selon votre logique métier
              devise: "EUR",
              reference: transaction.tracking_code,
              tempsEstime: transaction.status === 'completed' ? 'Terminé' : "2-3 heures ouvrables",
              expediteur_banque: transaction.sender_bank_name,
              expediteur_iban: transaction.sender_iban,
              recepteur_banque: transaction.receiver_bank_name,
              recepteur_iban: transaction.receiver_iban,
              type: transaction.type,
              progress_percentage: realProgress,
              has_document_requests: hasDocumentRequests,
              document_requests: transaction.transaction_documents,
              // Fallback pour l'ancienne méthode
              required_documents_text: transaction.required_documents
            });
            return realProgress;
          }
          // Animation fluide vers le pourcentage réel
          const diff = realProgress - prev;
          const increment = Math.max(1, Math.ceil(diff / 10));
          return Math.min(prev + increment, realProgress);
        });
      }, 100);
      
    } catch (error) {
      console.error('Erreur lors de la vérification:', error);
      toast.error("Erreur lors de la vérification du transfert");
      setIsVerifying(false);
    }
  };

  const handleDocumentUpload = () => {
    if (!details) {
      toast.error("Aucune transaction trouvée");
      return;
    }

    // Rediriger vers la page d'upload avec l'ID de la transaction
    navigate(`/upload-documents?transaction=${details.id}&from=tracking&code=${details.reference}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Loading indicator for verification */}
      {isVerifying && (
        <div className="sticky top-0 z-50 w-full bg-primary/95 backdrop-blur border-b border-white/20">
          <div className="container mx-auto px-2 sm:px-4 py-2 sm:py-3">
            <div className="flex items-center justify-center gap-2 text-white">
              <div className="relative">
                <Timer className="h-4 w-4 sm:h-5 sm:w-5 animate-spin" />
                <div className="absolute -inset-1 bg-white/20 rounded-full animate-ping"></div>
              </div>
              <span className="font-medium">Recherche du transfert en cours...</span>
            </div>
          </div>
        </div>
      )}

      <main className="container mx-auto px-4 py-4 sm:py-8 space-y-4 sm:space-y-6">
        <div className="mb-3 sm:mb-4">
          <h1 className="text-2xl sm:text-3xl font-bold">Track a transfer</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Enter your transaction code to track status and provide documents if needed.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Left: verification form and result */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Transaction Code</CardTitle>
                <CardDescription>Your code was sent to you by email upon confirmation.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
                  <div className="md:col-span-2 space-y-2">
                    <Label htmlFor="tx-code">Code</Label>
                    <Input
                      id="tx-code"
                      className="font-mono"
                      placeholder="Ex: TM-12345678"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && code.trim() && !isVerifying) {
                          startVerification();
                        }
                      }}
                    />
                  </div>
                  <Button
                    className="w-full md:w-auto"
                    onClick={() => startVerification()}
                    disabled={!code.trim() || isVerifying}
                  >
                    {isVerifying ? "Verifying..." : "Verify"}
                  </Button>
                </div>

                {/* Info banner for non-authenticated users */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0">
                      <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-blue-900 mb-1">Transaction tracking</h4>
                      <p className="text-sm text-blue-800">
                        If you're unable to track your transaction, please{" "}
                        <a href="/login" className="font-semibold underline hover:text-blue-900">
                          sign in to your account
                        </a>
                        {" "}for full access to transaction tracking and details.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Result details */}
                {details && !isVerifying && (
                  <div className="mt-6 space-y-4">
                    {/* Transfer Progress Bar - MAIN FEATURE */}
                    <div className="p-6 border-2 border-primary/20 rounded-xl bg-gradient-to-r from-primary/5 to-primary-glow/10">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                          <Timer className="h-6 w-6" />
                          Progression du transfert
                        </h3>
                        <div className="flex items-center gap-3">
                          <span className="text-2xl font-bold text-primary">{details.progress_percentage}%</span>
                          {details.progress_percentage === 100 && (
                            <CheckCircle className="h-6 w-6 text-green-500 animate-bounce" />
                          )}
                        </div>
                      </div>
                      
                      {/* Large progress bar */}
                      <div className="relative mb-4">
                        <div className="w-full bg-gray-200 rounded-full h-6 overflow-hidden shadow-inner">
                          <div
                            className="h-full bg-gradient-to-r from-primary via-primary-glow to-green-400 transition-all duration-1000 ease-out relative overflow-hidden shadow-lg"
                            style={{ width: `${details.progress_percentage}%` }}
                          >
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
                          </div>
                        </div>
                        
                        {/* Progress milestones */}
                        <div className="absolute -bottom-6 w-full flex justify-between text-xs text-muted-foreground">
                          <span className={`${details.progress_percentage >= 0 ? 'text-primary font-medium' : ''}`}>Initié</span>
                          <span className={`${details.progress_percentage >= 25 ? 'text-primary font-medium' : ''}`}>Vérifié</span>
                          <span className={`${details.progress_percentage >= 50 ? 'text-primary font-medium' : ''}`}>En cours</span>
                          <span className={`${details.progress_percentage >= 75 ? 'text-primary font-medium' : ''}`}>Finalisé</span>
                          <span className={`${details.progress_percentage >= 100 ? 'text-green-600 font-bold' : ''}`}>Terminé</span>
                        </div>
                      </div>
                      
                      {/* Status message */}
                      <div className="text-center mt-8">
                        <p className="text-lg font-medium text-gray-700">
                          {details.progress_percentage === 0 && "🔄 Transfert en attente de traitement"}
                          {details.progress_percentage > 0 && details.progress_percentage < 25 && "📋 Vérification des informations..."}
                          {details.progress_percentage >= 25 && details.progress_percentage < 50 && "🏦 Traitement par la banque émettrice..."}
                          {details.progress_percentage >= 50 && details.progress_percentage < 75 && "💸 Transfert en cours d'exécution..."}
                          {details.progress_percentage >= 75 && details.progress_percentage < 100 && "✅ Finalisation du transfert..."}
                          {details.progress_percentage === 100 && "🎉 Transfert terminé avec succès !"}
                        </p>
                      </div>
                    </div>

                    <div className="p-4 border rounded-lg bg-muted/20">
                      <h4 className="font-semibold mb-3 text-green-600 flex items-center gap-2">
                        <CheckCircle className="h-4 w-4" /> Transfert trouvé
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div className="space-y-2">
                          <div className="flex justify-between"><span className="text-muted-foreground">Statut:</span><span className="font-medium">{details.status}</span></div>
                          <div className="flex justify-between"><span className="text-muted-foreground">Montant:</span><span className="font-medium text-lg">{details.montant}</span></div>
                          <div className="flex justify-between"><span className="text-muted-foreground">Commission:</span><span className="font-medium">{details.commission}</span></div>
                          <div className="flex justify-between"><span className="text-muted-foreground">Date:</span><span className="font-medium">{details.date}</span></div>
                          <div className="flex justify-between"><span className="text-muted-foreground">Référence:</span><span className="font-mono text-xs">{details.reference}</span></div>
                          <div className="flex justify-between"><span className="text-muted-foreground">Temps estimé:</span><span className="font-medium">{details.tempsEstime}</span></div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between"><span className="text-muted-foreground">Type:</span><span className="font-medium">{details.type === 'manual_transfer' ? 'Transfert manuel' : 'Transfert'}</span></div>
                        </div>
                      </div>
                    </div>

                    {/* Informations détaillées expéditeur/destinataire */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Expéditeur */}
                      <div className="p-4 border rounded-lg bg-blue-50/50">
                        <h5 className="font-semibold mb-3 text-blue-600 flex items-center gap-2">
                          <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                          Expéditeur
                        </h5>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Nom/Compte:</span> 
                            <span className="font-medium">{details.expediteur}</span>
                          </div>
                          {details.expediteur_banque && (
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Banque:</span> 
                              <span className="font-medium">{details.expediteur_banque}</span>
                            </div>
                          )}
                          {details.expediteur_iban && (
                            <div className="flex flex-col gap-1">
                              <span className="text-muted-foreground">IBAN:</span> 
                              <span className="font-mono text-xs bg-white p-2 rounded border">{details.expediteur_iban}</span>
                            </div>
                          )}
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Date d'émission:</span> 
                            <span className="font-medium">{details.date}</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Destinataire */}
                      <div className="p-4 border rounded-lg bg-green-50/50">
                        <h5 className="font-semibold mb-3 text-green-600 flex items-center gap-2">
                          <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                          Destinataire
                        </h5>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Nom/Compte:</span> 
                            <span className="font-medium">{details.recepteur}</span>
                          </div>
                          {details.recepteur_banque && (
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Banque:</span> 
                              <span className="font-medium">{details.recepteur_banque}</span>
                            </div>
                          )}
                          {details.recepteur_iban && (
                            <div className="flex flex-col gap-1">
                              <span className="text-muted-foreground">IBAN:</span> 
                              <span className="font-mono text-xs bg-white p-2 rounded border">{details.recepteur_iban}</span>
                            </div>
                          )}
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Devise:</span> 
                            <span className="font-medium">{details.devise}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right: documents request - only if admin requested documents */}
          {details && details.has_document_requests && (
            <div className="space-y-4 sm:space-y-6">
              <Card className="border-orange-200 bg-orange-50/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-orange-800">
                    <FileText className="h-5 w-5" />
                    Documents requis
                  </CardTitle>
                  <CardDescription>
                    L'administrateur a demandé des documents pour poursuivre le traitement de votre transfert.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* List requested documents */}
                  {details.document_requests && details.document_requests.length > 0 ? (
                    details.document_requests.map((doc: any, index: number) => (
                    <div key={index} className="p-3 bg-white rounded-lg border border-orange-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-sm">
                          {doc.document_type === 'identity_card' && 'Carte d\'identité'}
                          {doc.document_type === 'passport' && 'Passeport'}
                          {doc.document_type === 'proof_of_address' && 'Justificatif de domicile'}
                          {doc.document_type === 'bank_statement' && 'Relevé bancaire'}
                          {doc.document_type === 'other' && 'Autre document'}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          doc.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          doc.status === 'approved' ? 'bg-green-100 text-green-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {doc.status === 'pending' && 'En attente'}
                          {doc.status === 'approved' && 'Approuvé'}
                          {doc.status === 'rejected' && 'Rejeté'}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600">
                        Demandé à {doc.requested_at_percentage}% de progression
                      </p>
                    </div>
                  ))
                  ) : (
                    // Fallback pour l'ancienne méthode (required_documents dans transaction)
                    <div className="p-3 bg-white rounded-lg border border-orange-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-sm">Documents requis</span>
                        <span className="text-xs px-2 py-1 rounded-full bg-yellow-100 text-yellow-800">
                          En attente
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 mb-2">
                        <strong>Documents demandés :</strong> {details.required_documents_text || 'Documents requis pour continuer le traitement'}
                      </p>
                    </div>
                  )}
                  
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <FileText className="h-4 w-4" /> Formats acceptés: PDF, JPG, PNG (max 10 Mo)
                  </div>
                  <div className="grid gap-3">
                    <Label htmlFor="doc-file">Ajouter des documents</Label>
                    <Input id="doc-file" type="file" multiple />
                    <Button
                      onClick={handleDocumentUpload}
                      variant="default"
                      className="justify-start bg-orange-600 hover:bg-orange-700"
                    >
                      <Upload className="mr-2 h-4 w-4" /> Envoyer les documents
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Astuce: Masquez toute information sensible inutile avant l'envoi.
                  </p>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Support Client Card */}
          <Card className="shadow-lg border-blue-200 bg-gradient-to-r from-blue-50 to-blue-100 mt-4 sm:mt-6">
            <CardHeader>
              <CardTitle className="flex items-center text-blue-800 text-sm sm:text-base">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3" />
                Besoin d'aide ?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="bg-white rounded-lg p-2 sm:p-3 border border-blue-200">
                  <div className="flex items-center mb-1 sm:mb-2">
                    <Phone className="w-3 h-3 sm:w-4 sm:h-4 text-blue-600 mr-2" />
                    <h4 className="font-semibold text-blue-800 text-xs sm:text-sm">Service Client</h4>
                  </div>
                  <p className="text-xs text-blue-700 mb-1 sm:mb-2">
                    Question sur votre transfert ?
                  </p>
                  <a 
                    href="tel:+447853753349" 
                    className="text-sm sm:text-lg font-bold text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    +44 7853 753 349
                  </a>
                </div>
                <div className="bg-white rounded-lg p-2 sm:p-3 border border-blue-200">
                  <div className="flex items-center mb-1 sm:mb-2">
                    <MessageCircle className="w-3 h-3 sm:w-4 sm:h-4 text-blue-600 mr-2" />
                    <h4 className="font-semibold text-blue-800 text-xs sm:text-sm">Support en ligne</h4>
                  </div>
                  <p className="text-xs text-blue-700 mb-1 sm:mb-2">
                    Chat 24h/24, 7j/7
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-blue-600">Chat disponible</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default TransferVerification;
