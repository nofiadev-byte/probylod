import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle, Upload, FileText, Timer } from "lucide-react";

const TransferVerification = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCode = useMemo(() => searchParams.get("code") || "", [searchParams]);

  const [code, setCode] = useState(initialCode);
  const [isVerifying, setIsVerifying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [details, setDetails] = useState<null | {
    status: string;
    expediteur: string;
    recepteur: string;
    montant: string;
    date: string;
    commission: string;
    devise: string;
    reference: string;
    tempsEstime: string;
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

  const startVerification = (value?: string) => {
    const c = (value ?? code).trim();
    if (!c) return;

    // reflect code in URL for refresh/share
    setSearchParams({ code: c });

    setIsVerifying(true);
    setProgress(0);
    setDetails(null);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsVerifying(false);
          setDetails({
            status: "En cours",
            expediteur: "Alex Johnson",
            recepteur: "Marie Dupont",
            montant: "€250.00",
            date: new Date().toLocaleString("fr-FR", {
              day: "2-digit",
              month: "short",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            }),
            commission: "€2.50",
            devise: "EUR",
            reference: `TRF-${new Date().getFullYear()}-001234`,
            tempsEstime: "2-3 heures ouvrables",
          });
          return 100;
        }
        return prev + 5;
      });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Sticky top progress bar - stays visible during verification */}
      {(isVerifying || progress > 0) && (
        <div className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
          <div className="container mx-auto px-4 py-3">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Timer className="h-4 w-4" />
                <span>Vérification du transfert</span>
              </div>
              <span className="text-sm font-semibold">{progress}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-primary-glow transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      )}

      <main className="container mx-auto px-4 py-8 space-y-6">
        <div className="mb-4">
          <h1 className="text-3xl font-bold">Vérifier un transfert</h1>
          <p className="text-muted-foreground">Entrez votre code de transaction pour suivre l'état et fournir des documents si nécessaire.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: verification form and result */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Code de transaction</CardTitle>
                <CardDescription>Votre code vous a été envoyé par email lors de la confirmation.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
                  <div className="md:col-span-2 space-y-2">
                    <Label htmlFor="tx-code">Code</Label>
                    <Input
                      id="tx-code"
                      className="font-mono"
                      placeholder="Ex: TRF-2025-001234"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                    />
                  </div>
                  <Button
                    className="w-full md:w-auto"
                    onClick={() => startVerification()}
                    disabled={!code.trim() || isVerifying}
                  >
                    {isVerifying ? "Vérification..." : "Vérifier"}
                  </Button>
                </div>

                {/* Result details */}
                {details && !isVerifying && (
                  <div className="mt-6 p-4 border rounded-lg bg-muted/20">
                    <h4 className="font-semibold mb-3 text-green-600 flex items-center gap-2">
                      <CheckCircle className="h-4 w-4" /> Transfert trouvé
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between"><span className="text-muted-foreground">Statut:</span><span className="font-medium">{details.status}</span></div>
                      <div className="flex justify-between"><span className="text-muted-foreground">Expéditeur:</span><span className="font-medium">{details.expediteur}</span></div>
                      <div className="flex justify-between"><span className="text-muted-foreground">Récepteur:</span><span className="font-medium">{details.recepteur}</span></div>
                      <div className="flex justify-between"><span className="text-muted-foreground">Montant:</span><span className="font-medium text-lg">{details.montant}</span></div>
                      <div className="flex justify-between"><span className="text-muted-foreground">Commission:</span><span className="font-medium">{details.commission}</span></div>
                      <div className="flex justify-between"><span className="text-muted-foreground">Date:</span><span className="font-medium">{details.date}</span></div>
                      <div className="flex justify-between"><span className="text-muted-foreground">Référence:</span><span className="font-mono text-xs">{details.reference}</span></div>
                      <div className="flex justify-between"><span className="text-muted-foreground">Temps estimé:</span><span className="font-medium">{details.tempsEstime}</span></div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right: documents request */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Documents requis (si nécessaire)</CardTitle>
                <CardDescription>Pendant la vérification, il se peut que des documents soient demandés.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <FileText className="h-4 w-4" /> Formats acceptés: PDF, JPG, PNG (max 10 Mo)
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="doc-file">Ajouter des documents</Label>
                  <Input id="doc-file" type="file" multiple />
                  <Button variant="outline" className="justify-start">
                    <Upload className="mr-2 h-4 w-4" /> Envoyer les documents
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  Astuce: Masquez toute information sensible inutile avant l'envoi.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TransferVerification;
