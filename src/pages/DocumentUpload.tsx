import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { 
  Upload, 
  FileText, 
  CheckCircle, 
  XCircle, 
  ArrowLeft,
  AlertTriangle,
  Clock,
  Trash2,
  Phone,
  MessageCircle
} from "lucide-react";

interface Transaction {
  id: string;
  tracking_code: string;
  type: string;
  amount: number;
  status: string;
  progress_percentage: number;
  required_documents?: string;
  document_description?: string;
  document_deadline?: string;
  documents_submitted?: boolean;
}

interface DocumentUpload {
  id: string;
  document_name: string;
  document_type: string;
  file_url?: string;
  file_size?: number;
  uploaded_at: string;
  status: 'pending' | 'approved' | 'rejected';
  admin_comments?: string;
}

const DocumentUpload = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const transactionId = searchParams.get('transaction');
  const fromTracking = searchParams.get('from') === 'tracking';
  const trackingCode = searchParams.get('code');
  const { toast } = useToast();
  
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [uploads, setUploads] = useState<DocumentUpload[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState<string | null>(null);

  // Form states pour chaque document
  const [selectedDocType, setSelectedDocType] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadComment, setUploadComment] = useState("");

  useEffect(() => {
    if (transactionId) {
      loadTransactionData();
      loadDocumentUploads();
    }
  }, [transactionId]);

  const loadTransactionData = async () => {
    if (!transactionId) return;
    
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .eq('id', transactionId)
        .single();

      if (error) throw error;
      setTransaction(data);
    } catch (error) {
      console.error('Error loading transaction:', error);
      toast({
        title: "Erreur",
        description: "Impossible de charger la transaction",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const loadDocumentUploads = async () => {
    if (!transactionId) return;

    try {
      const { data, error } = await supabase
        .from('transaction_documents')
        .select('*')
        .eq('transaction_id', transactionId)
        .order('uploaded_at', { ascending: false });

      if (error) {
        console.error('Error loading documents:', error);
        return;
      }
      setUploads(data || []);
    } catch (error) {
      console.error('Error loading documents:', error);
      setUploads([]);
    }
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validation de la taille (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: "Fichier trop volumineux",
          description: "La taille maximale est de 5 MB",
          variant: "destructive"
        });
        return;
      }

      // Validation du type
      const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'];
      if (!allowedTypes.includes(file.type)) {
        toast({
          title: "Type de fichier non supporté",
          description: "Seuls les fichiers PDF, JPG et PNG sont acceptés",
          variant: "destructive"
        });
        return;
      }

      setSelectedFile(file);
    }
  };

  const uploadDocument = async () => {
    if (!selectedFile || !selectedDocType || !transaction) {
      toast({
        title: "Informations manquantes",
        description: "Veuillez sélectionner un fichier et un type de document",
        variant: "destructive"
      });
      return;
    }

    setUploading(selectedDocType);

    try {
      // Obtenir l'utilisateur actuel (optionnel si from tracking)
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      console.log('User authentication check:', { user: user?.id, error: userError, fromTracking });

      // Si l'utilisateur vient depuis tracking et n'est pas authentifié, on continue
      if (!fromTracking) {
        if (userError) {
          throw new Error(`Erreur d'authentification: ${userError.message}`);
        }

        if (!user) {
          throw new Error("Vous devez être connecté pour envoyer des documents. Veuillez vous reconnecter.");
        }
      }

      // Pour l'upload depuis tracking, on utilise un ID spécial si pas d'utilisateur
      const uploadUserId = user?.id || (fromTracking ? 'anonymous' : null);

      if (!uploadUserId) {
        throw new Error("Impossible d'identifier l'utilisateur pour l'upload.");
      }

      // 1. Vérifier que le bucket existe avant l'upload
      console.log('Checking bucket existence...');
      const { data: buckets, error: bucketError } = await supabase.storage.listBuckets();
      console.log('Available buckets:', buckets?.map(b => b.id));

      if (bucketError) {
        console.error('Bucket check error:', bucketError);
        throw new Error('Impossible de vérifier les permissions de stockage. Contactez le support.');
      }

      const bucketExists = buckets?.some(bucket => bucket.id === 'transaction-documents');
      if (!bucketExists) {
        throw new Error('Le système de stockage n\'est pas configuré. Contactez l\'administrateur (+44 7853 753 349).');
      }

      // 2. Upload du fichier vers Supabase Storage
      const fileExt = selectedFile.name.split('.').pop();
      // Pour les uploads depuis tracking, on utilise le tracking code comme préfixe
      const folderPrefix = fromTracking ? `tracking_${trackingCode}` : uploadUserId;
      const fileName = `${folderPrefix}/${selectedDocType.replace(/[^a-zA-Z0-9]/g, '_')}_${Date.now()}.${fileExt}`;

      console.log('Uploading file to storage:', fileName);

      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('transaction-documents')
        .upload(fileName, selectedFile, {
          cacheControl: '3600',
          upsert: false // Ne pas écraser si le fichier existe
        });

      if (uploadError) {
        console.error('Storage upload error details:', {
          error: uploadError,
          bucket: 'transaction-documents',
          fileName: fileName,
          fileSize: selectedFile.size,
          fileType: selectedFile.type,
          userID: user.id
        });

        // Messages d'erreur plus spécifiques et utiles
        if (uploadError.message.includes('not found') || uploadError.message.includes('does not exist')) {
          throw new Error('Le bucket de stockage n\'existe pas. Le script SQL "fix_document_upload_complete.sql" doit être exécuté sur Supabase.');
        } else if (uploadError.message.includes('policy') || uploadError.message.includes('permission') || uploadError.message.includes('RLS')) {
          throw new Error('Permissions insuffisantes pour l\'upload. Vérifiez les politiques RLS sur Supabase.');
        } else if (uploadError.message.includes('size')) {
          throw new Error('Le fichier est trop volumineux (max 5MB).');
        } else if (uploadError.message.includes('type') || uploadError.message.includes('mime')) {
          throw new Error('Type de fichier non autorisé. Utilisez PDF, JPG ou PNG uniquement.');
        } else {
          throw new Error(`Erreur de stockage: ${uploadError.message}. Contactez le support si le problème persiste.`);
        }
      }

      console.log('Upload successful:', uploadData);

      // 3. Obtenir l'URL publique du fichier
      const { data: { publicUrl } } = supabase.storage
        .from('transaction-documents')
        .getPublicUrl(fileName);

      console.log('Public URL generated:', publicUrl);

      if (!publicUrl) {
        throw new Error('Impossible de générer l\'URL du fichier.');
      }

      // 4. Enregistrer les métadonnées en base de données
      const documentData = {
        transaction_id: transaction.id,
        user_id: uploadUserId,
        document_name: selectedFile.name,
        document_type: selectedDocType,
        file_url: publicUrl,
        file_size: selectedFile.size,
        status: 'pending'
      };

      console.log('Inserting document metadata:', documentData);

      const { data: insertData, error: insertError } = await supabase
        .from('transaction_documents')
        .insert(documentData)
        .select('*');

      if (insertError) {
        console.error('Database insert error:', insertError);

        // Essayer de supprimer le fichier uploadé si l'insertion échoue
        try {
          await supabase.storage
            .from('transaction-documents')
            .remove([fileName]);
          console.log('Cleaned up uploaded file after DB error');
        } catch (cleanupError) {
          console.error('Failed to cleanup file:', cleanupError);
        }

        if (insertError.message.includes('foreign key') || insertError.message.includes('transaction_id')) {
          throw new Error('Transaction non trouvée. Revenez à la page de suivi et réessayez.');
        } else if (insertError.message.includes('permission') || insertError.message.includes('policy')) {
          throw new Error('Permissions insuffisantes pour enregistrer le document. Contactez l\'administrateur.');
        } else {
          throw new Error(`Erreur de base de données: ${insertError.message}`);
        }
      }

      console.log('Document successfully saved:', insertData);

      toast({
        title: "✅ Document envoyé avec succès!",
        description: `${selectedDocType} a été envoyé et est en attente de validation`,
      });

      // Reset le fichier pour permettre d'uploader un autre document
      setSelectedFile(null);

      // Recharger la liste des documents
      await loadDocumentUploads();

    } catch (error: any) {
      console.error('Complete upload error:', error);

      let errorMessage = "Une erreur inconnue s'est produite";

      if (error.message) {
        errorMessage = error.message;
      } else if (error.details) {
        errorMessage = error.details;
      } else if (error.hint) {
        errorMessage = error.hint;
      }

      toast({
        title: "❌ Erreur d'envoi",
        description: errorMessage,
        variant: "destructive"
      });
    } finally {
      setUploading(null);
    }
  };

  const deleteDocument = async (docId: string) => {
    try {
      const { error } = await supabase
        .from('transaction_documents')
        .delete()
        .eq('id', docId);

      if (error) throw error;

      toast({
        title: "Document supprimé",
        description: "Le document a été supprimé avec succès"
      });

      await loadDocumentUploads();
    } catch (error) {
      console.error('Delete error:', error);
      toast({
        title: "Erreur",
        description: "Impossible de supprimer le document",
        variant: "destructive"
      });
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="outline" className="text-yellow-700 border-yellow-300"><Clock className="w-3 h-3 mr-1" />En attente</Badge>;
      case 'approved':
        return <Badge variant="default" className="bg-green-100 text-green-800 border-green-300"><CheckCircle className="w-3 h-3 mr-1" />Approuvé</Badge>;
      case 'rejected':
        return <Badge variant="destructive"><XCircle className="w-3 h-3 mr-1" />Rejeté</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  if (!transaction) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 flex items-center justify-center">
        <Card className="max-w-md w-full">
          <CardHeader>
            <CardTitle className="flex items-center text-red-800">
              <AlertTriangle className="w-6 h-6 mr-3" />
              Transaction non trouvée
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">
              Impossible de charger les informations de la transaction.
            </p>
            <Button onClick={() => navigate('/dashboard')} className="w-full">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour au tableau de bord
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const requiredDocs = transaction.required_documents ? transaction.required_documents.split(/[,\n]/).map(doc => doc.trim()).filter(doc => doc) : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={() => {
              if (fromTracking && trackingCode) {
                navigate(`/transfer/verify?code=${trackingCode}`);
              } else {
                navigate(`/track?code=${transaction.tracking_code}`);
              }
            }}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {fromTracking ? 'Retour à la vérification' : 'Retour au suivi'}
          </Button>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            📋 Upload de Documents
          </h1>
          <p className="text-gray-600">
            Transaction {transaction.tracking_code} - Envoyez vos documents requis
          </p>
        </div>

        {/* Documents requis */}
        <Card className="mb-6 border-orange-300 bg-gradient-to-r from-orange-50 to-red-50">
          <CardHeader>
            <CardTitle className="text-orange-800">Documents à fournir</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3">
              {requiredDocs.map((doc, index) => {
                const hasUpload = uploads.find(upload => upload.document_type === doc);
                return (
                  <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg border">
                    <div className="flex items-center">
                      <FileText className="w-5 h-5 text-orange-600 mr-3" />
                      <span className="font-medium">{doc}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      {hasUpload ? (
                        <>
                          {getStatusBadge(hasUpload.status)}
                          {hasUpload.status === 'pending' && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => deleteDocument(hasUpload.id)}
                              className="text-red-600 border-red-300 hover:bg-red-50"
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          )}
                        </>
                      ) : (
                        <Badge variant="outline" className="text-gray-500">
                          <XCircle className="w-3 h-3 mr-1" />
                          Manquant
                        </Badge>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {transaction.document_description && (
              <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-2">💡 Instructions :</h4>
                <p className="text-blue-700 whitespace-pre-line text-sm">{transaction.document_description}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Upload form */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Upload className="w-6 h-6 mr-3 text-blue-600" />
              Envoyer un document
            </CardTitle>
            {/* Diagnostic d'aide en cas de problème */}
            <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded mt-2">
              💡 <strong>En cas de problème :</strong> Vérifiez que vous êtes bien connecté.
              Si l'erreur persiste, contactez le support au +44 7853 753 349 avec le code de transaction {transaction?.tracking_code}.
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="docType">Type de document *</Label>
              <select
                id="docType"
                value={selectedDocType}
                onChange={(e) => setSelectedDocType(e.target.value)}
                className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Sélectionner un type de document</option>
                {requiredDocs.map((doc, index) => {
                  const hasUpload = uploads.find(upload => upload.document_type === doc);
                  return (
                    <option key={index} value={doc}>
                      {doc} {hasUpload ? '(✅ déjà envoyé)' : ''}
                    </option>
                  );
                })}
              </select>
              {selectedDocType && uploads.find(upload => upload.document_type === selectedDocType) && (
                <p className="text-sm text-amber-600 mt-1">
                  ⚠️ Un document de ce type a déjà été envoyé. Vous pouvez en envoyer un nouveau pour le remplacer.
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="file">Fichier (PDF, JPG, PNG - Max 5MB) *</Label>
              <Input
                id="file"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleFileSelect}
                className="mt-1"
              />
              {selectedFile && (
                <p className="text-sm text-green-600 mt-1">
                  ✅ {selectedFile.name} ({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)
                </p>
              )}
            </div>

            <div className="flex gap-3">
              <Button 
                onClick={uploadDocument}
                disabled={!selectedFile || !selectedDocType || uploading !== null}
                className="flex-1 bg-blue-600 hover:bg-blue-700"
              >
                {uploading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4 mr-2" />
                    Envoyer le document
                  </>
                )}
              </Button>
              
              {selectedDocType && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setSelectedDocType("");
                    setSelectedFile(null);
                  }}
                  className="text-gray-600"
                >
                  Changer de type
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Documents uploadés */}
        {uploads.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Documents envoyés ({uploads.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {uploads.map((upload) => (
                  <div key={upload.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center">
                      <FileText className="w-5 h-5 text-gray-500 mr-3" />
                      <div>
                        <p className="font-medium">{upload.document_type}</p>
                        <p className="text-sm text-gray-500">{upload.document_name}</p>
                        <p className="text-xs text-gray-400">
                          {new Date(upload.uploaded_at).toLocaleDateString('fr-FR', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getStatusBadge(upload.status)}
                      {upload.status === 'pending' && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => deleteDocument(upload.id)}
                          className="text-red-600 border-red-300 hover:bg-red-50"
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Support Client Card */}
        <Card className="shadow-lg border-blue-200 bg-gradient-to-r from-blue-50 to-blue-100 mt-6">
          <CardHeader>
            <CardTitle className="flex items-center text-blue-800">
              <Phone className="w-5 h-5 mr-3" />
              Besoin d'aide avec vos documents ?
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
                  Problème avec l'upload ? Contactez-nous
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
                  Assistance technique 24h/24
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

export default DocumentUpload;