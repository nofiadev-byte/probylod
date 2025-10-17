import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { 
  ArrowLeft, 
  ArrowUpRight, 
  Building2, 
  CreditCard, 
  DollarSign,
  AlertCircle,
  CheckCircle,
  Copy,
  ExternalLink
} from "lucide-react";
import { User, Session } from "@supabase/supabase-js";

interface Profile {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  balance: number;
}

const Withdraw = () => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [trackingCode, setTrackingCode] = useState<string | null>(null);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    amount: "",
    beneficiaryName: "",
    bankName: "",
    iban: "",
    swift: "",
    country: "",
    description: "",
    transferType: "standard"
  });

  useEffect(() => {
    // Check authentication
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setSession(session);
      setUser(session?.user ?? null);
      
      if (!session) {
        navigate("/login");
        return;
      }
      
      // Fetch profile
      const { data: profileData, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', session.user.id)
        .single();

      if (error) {
        toast.error("Error loading profile");
        navigate("/dashboard");
        return;
      }

      setProfile(profileData);
      
      // Pre-fill amount with full balance
      setFormData(prev => ({
        ...prev,
        amount: profileData.balance.toString()
      }));
      
      setLoading(false);
    };

    checkAuth();
  }, [navigate]);

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const copyTrackingCode = () => {
    if (trackingCode) {
      navigator.clipboard.writeText(trackingCode);
      toast.success("Tracking code copied!");
    }
  };

  const validateForm = () => {
    const amount = parseFloat(formData.amount);
    
    if (!formData.amount || amount <= 0) {
      toast.error("Please enter a valid amount");
      return false;
    }
    
    if (!profile || amount > profile.balance) {
      toast.error("Insufficient balance in your account");
      return false;
    }
    
    if (!formData.beneficiaryName.trim()) {
      toast.error("Beneficiary name is required");
      return false;
    }
    
    if (!formData.bankName.trim()) {
      toast.error("Bank name is required");
      return false;
    }
    
    if (formData.bankName.trim().length < 3) {
      toast.error("Bank name must contain at least 3 characters");
      return false;
    }
    
    if (!formData.iban.trim()) {
      toast.error("IBAN is required");
      return false;
    }
    
    if (!formData.country) {
      toast.error("Country is required");
      return false;
    }
    
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm() || !user || !profile) return;
    
    setSubmitting(true);
    
    try {
      const amount = parseFloat(formData.amount);

      // Generate tracking code on client side
      const generateTrackingCode = () => {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const numbers = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
        const letters = chars.charAt(Math.floor(Math.random() * 26)) + chars.charAt(Math.floor(Math.random() * 26));
        return `TRK${numbers}${letters}`;
      };

      const generatedTrackingCode = generateTrackingCode();

      // Prepare transaction data with the tracking code
      const transactionData = {
        user_id: user.id,
        type: 'withdrawal',
        amount: amount,
        status: 'pending',
        progress_percentage: 15, // Automatically starts at 15%
        description: formData.description || `Withdrawal to ${formData.bankName}`,
        bank_name: formData.bankName,
        iban: formData.iban,
        account_holder_name: formData.beneficiaryName,
        swift_code: formData.swift || null,
        beneficiary_name: formData.beneficiaryName,
        country: formData.country,
        transfer_type: formData.transferType,
        tracking_code: generatedTrackingCode
      };

      console.log('Transaction data to insert:', transactionData);

      // Create transaction record
      try {
        console.log('Attempting to insert transaction...');

        const { data: insertedData, error: transactionError } = await supabase
          .from('transactions')
          .insert(transactionData)
          .select('*')
          .single();

        console.log('Supabase response:', { data: insertedData, error: transactionError });

        if (transactionError) {
          console.error('❌ TRANSACTION ERROR DETAILS:');
          console.error('Message:', transactionError.message);
          console.error('Code:', transactionError.code);
          console.error('Hint:', transactionError.hint);
          console.error('Details:', transactionError.details);
          console.error('Full error object:', JSON.stringify(transactionError, null, 2));

          toast.error(`Database Error: ${transactionError.message}`, {
            duration: 10000,
            description: transactionError.hint || transactionError.details
          });

          setSubmitting(false);
          return; // Stop here - don't show success message
        }

        console.log('✅ Transaction created successfully:', insertedData);

        // Set the tracking code (same one we sent to DB)
        setTrackingCode(generatedTrackingCode);
        toast.success("Transaction saved to database");
        toast.success("Withdrawal request created successfully");

      } catch (dbError) {
        console.error('Catch block - Database error:', dbError);
        toast.error(`Network error: ${dbError instanceof Error ? dbError.message : String(dbError)}`);
        setSubmitting(false);
        return;
      }
      
    } catch (error) {
      console.error('Error creating withdrawal:', error);
      toast.error("An unexpected error occurred");
    } finally {
      setSubmitting(false);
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
            <Button onClick={() => navigate("/dashboard")} className="w-full">
              Back to Dashboard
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
              <Button 
                onClick={() => navigate("/dashboard")} 
                variant="ghost" 
                size="sm"
                className="mr-4"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <h1 className="text-2xl font-bold text-primary">Withdraw Funds</h1>
            </div>
            <div className="text-sm text-gray-600">
              Available Balance: {profile.balance.toLocaleString('en-US', {
                style: 'currency',
                currency: 'EUR'
              })}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Success Message with Tracking Code */}
        {trackingCode && (
          <Card className="mb-8 border-2 border-green-200 bg-gradient-to-r from-green-50 to-emerald-50">
            <CardHeader>
              <CardTitle className="flex items-center text-green-800">
                <CheckCircle className="w-6 h-6 mr-3 text-green-600" />
                Transaction created successfully!
              </CardTitle>
              <CardDescription className="text-green-600">
                Your withdrawal request has been submitted for validation. Initial progress: 15%
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-white p-4 rounded-lg border border-green-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Your Tracking Code
                  </h3>
                  <div className="flex gap-2">
                    <Button
                      onClick={copyTrackingCode}
                      variant="outline"
                      size="sm"
                      className="border-green-300 text-green-700 hover:bg-green-50"
                    >
                      <Copy className="w-4 h-4 mr-2" />
                      Copy
                    </Button>
                    <Button
                      onClick={() => navigate("/dashboard")}
                      size="sm"
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Track Transaction
                    </Button>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-3 rounded-lg border-2 border-dashed border-gray-300">
                  <p className="text-center text-2xl font-mono font-bold text-gray-900 tracking-wider">
                    {trackingCode}
                  </p>
                </div>
                
                {/* Initial progress bar */}
                <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-blue-800">Initial Progress</span>
                    <span className="text-lg font-bold text-blue-600">15%</span>
                  </div>
                  <div className="w-full h-3 bg-blue-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full animate-pulse transition-all duration-1000" style={{ width: '15%' }}></div>
                  </div>
                  <p className="text-xs text-blue-600 mt-2">✅ Transaction initialized and being processed</p>
                </div>
                
                <div className="mt-4 space-y-2">
                  <div className="bg-gray-100 p-3 rounded-lg">
                    <p className="text-sm font-semibold text-gray-700">Withdrawal Details:</p>
                    <p className="text-sm text-gray-600">
                      <strong>Amount:</strong> {formData.amount ? parseFloat(formData.amount).toLocaleString('en-US', { style: 'currency', currency: 'EUR' }) : '€0.00'}
                    </p>
                    {formData.bankName && (
                      <p className="text-sm text-gray-600">
                        <strong>Recipient Bank:</strong> {formData.bankName}
                      </p>
                    )}
                    {formData.beneficiaryName && (
                      <p className="text-sm text-gray-600">
                        <strong>Beneficiary:</strong> {formData.beneficiaryName}
                      </p>
                    )}
                  </div>

                  <div className="text-sm text-gray-600">
                    <p><strong>💡 Tip:</strong> Keep this code safe.</p>
                    <p>You can use it in the "Track a Transaction" section of your dashboard to check your withdrawal status.</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          {!trackingCode && (
            <div className="lg:col-span-2">
              <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <ArrowUpRight className="w-5 h-5 mr-2" />
                  New Withdrawal
                </CardTitle>
                <CardDescription>
                  Transfer funds to your external bank account
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Amount */}
                  <div className="space-y-2">
                    <Label htmlFor="amount">Amount to Withdraw *</Label>
                    <div className="relative">
                      <Input
                        id="amount"
                        type="number"
                        step="0.01"
                        min="0.01"
                        max={profile.balance}
                        value={formData.amount}
                        onChange={(e) => updateFormData("amount", e.target.value)}
                        placeholder="0.00"
                        className="pl-10"
                        required
                      />
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Maximum: {profile.balance.toLocaleString('en-US', { style: 'currency', currency: 'EUR' })}
                    </p>
                  </div>

                  {/* Transfer Type */}
                  <div className="space-y-2">
                    <Label>Transfer Type *</Label>
                    <Select value={formData.transferType} onValueChange={(value) => updateFormData("transferType", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="standard">Standard (1-3 days) - Free</SelectItem>
                        <SelectItem value="express">Express (Same day) - €5</SelectItem>
                        <SelectItem value="instant">Instant - €10</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Beneficiary Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold flex items-center">
                      <Building2 className="w-5 h-5 mr-2" />
                      Beneficiary Information
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="beneficiaryName">Beneficiary Name *</Label>
                        <Input
                          id="beneficiaryName"
                          value={formData.beneficiaryName}
                          onChange={(e) => updateFormData("beneficiaryName", e.target.value)}
                          placeholder="Full name"
                          required
                        />
                      </div>

                      <div className="space-y-2 p-4 border-2 border-blue-200 rounded-lg bg-blue-50/30">
                        <Label htmlFor="bankName" className="text-sm font-semibold flex items-center">
                          <Building2 className="w-4 h-4 mr-2 text-blue-600" />
                          Recipient Bank Name *
                        </Label>
                        <div className="relative">
                          <Input
                            id="bankName"
                            value={formData.bankName}
                            onChange={(e) => updateFormData("bankName", e.target.value)}
                            placeholder="e.g., BNP Paribas, Credit Agricole, Societe Generale, HSBC..."
                            className="pl-10 border-blue-300 focus:border-blue-500 bg-white text-lg font-medium"
                            required
                          />
                          <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-blue-500" />
                        </div>
                        <p className="text-xs text-blue-700 font-medium">
                          💡 Enter the exact and complete name of your recipient bank
                        </p>
                        <p className="text-xs text-gray-600">
                          This name will appear in the summary and transaction documents
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="iban">IBAN *</Label>
                        <div className="relative">
                          <Input
                            id="iban"
                            value={formData.iban}
                            onChange={(e) => updateFormData("iban", e.target.value.toUpperCase())}
                            placeholder="FR76 1234 5678 9012 3456 78"
                            className="pl-10"
                            required
                          />
                          <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="swift">SWIFT Code (optional)</Label>
                        <Input
                          id="swift"
                          value={formData.swift}
                          onChange={(e) => updateFormData("swift", e.target.value.toUpperCase())}
                          placeholder="ABCDFRPP"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="country">Country *</Label>
                      <Select value={formData.country} onValueChange={(value) => updateFormData("country", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select country" />
                        </SelectTrigger>
                        <SelectContent>
                          {/* Europe */}
                          <SelectItem value="FR">🇫🇷 France</SelectItem>
                          <SelectItem value="DE">🇩🇪 Germany</SelectItem>
                          <SelectItem value="GB">🇬🇧 United Kingdom</SelectItem>
                          <SelectItem value="ES">🇪🇸 Spain</SelectItem>
                          <SelectItem value="IT">🇮🇹 Italy</SelectItem>
                          <SelectItem value="BE">🇧🇪 Belgium</SelectItem>
                          <SelectItem value="NL">🇳🇱 Netherlands</SelectItem>
                          <SelectItem value="CH">🇨🇭 Switzerland</SelectItem>
                          <SelectItem value="AT">🇦🇹 Austria</SelectItem>
                          <SelectItem value="PT">🇵🇹 Portugal</SelectItem>
                          <SelectItem value="IE">🇮🇪 Ireland</SelectItem>
                          <SelectItem value="SE">🇸🇪 Sweden</SelectItem>
                          <SelectItem value="NO">🇳🇴 Norway</SelectItem>
                          <SelectItem value="DK">🇩🇰 Denmark</SelectItem>
                          <SelectItem value="FI">🇫🇮 Finland</SelectItem>
                          <SelectItem value="PL">🇵🇱 Poland</SelectItem>
                          <SelectItem value="CZ">🇨🇿 Czech Republic</SelectItem>
                          <SelectItem value="HU">🇭🇺 Hungary</SelectItem>
                          <SelectItem value="GR">🇬🇷 Greece</SelectItem>
                          <SelectItem value="RO">🇷🇴 Romania</SelectItem>
                          <SelectItem value="BG">🇧🇬 Bulgaria</SelectItem>
                          <SelectItem value="HR">🇭🇷 Croatia</SelectItem>
                          <SelectItem value="SK">🇸🇰 Slovakia</SelectItem>
                          <SelectItem value="SI">🇸🇮 Slovenia</SelectItem>
                          <SelectItem value="LT">🇱🇹 Lithuania</SelectItem>
                          <SelectItem value="LV">🇱🇻 Latvia</SelectItem>
                          <SelectItem value="EE">🇪🇪 Estonia</SelectItem>
                          <SelectItem value="LU">🇱🇺 Luxembourg</SelectItem>
                          <SelectItem value="MT">🇲🇹 Malta</SelectItem>
                          <SelectItem value="CY">🇨🇾 Cyprus</SelectItem>
                          <SelectItem value="IS">🇮🇸 Iceland</SelectItem>
                          <SelectItem value="AL">🇦🇱 Albania</SelectItem>
                          <SelectItem value="RS">🇷🇸 Serbia</SelectItem>
                          <SelectItem value="BA">🇧🇦 Bosnia and Herzegovina</SelectItem>
                          <SelectItem value="MK">🇲🇰 North Macedonia</SelectItem>
                          <SelectItem value="ME">🇲🇪 Montenegro</SelectItem>
                          <SelectItem value="MD">🇲🇩 Moldova</SelectItem>
                          <SelectItem value="UA">🇺🇦 Ukraine</SelectItem>
                          <SelectItem value="BY">🇧🇾 Belarus</SelectItem>
                          <SelectItem value="RU">🇷🇺 Russia</SelectItem>
                          <SelectItem value="GE">🇬🇪 Georgia</SelectItem>
                          <SelectItem value="AM">🇦🇲 Armenia</SelectItem>
                          <SelectItem value="AZ">🇦🇿 Azerbaijan</SelectItem>

                          {/* Americas */}
                          <SelectItem value="US">🇺🇸 United States</SelectItem>
                          <SelectItem value="CA">🇨🇦 Canada</SelectItem>
                          <SelectItem value="MX">🇲🇽 Mexico</SelectItem>
                          <SelectItem value="BR">🇧🇷 Brazil</SelectItem>
                          <SelectItem value="AR">🇦🇷 Argentina</SelectItem>
                          <SelectItem value="CL">🇨🇱 Chile</SelectItem>
                          <SelectItem value="CO">🇨🇴 Colombia</SelectItem>
                          <SelectItem value="PE">🇵🇪 Peru</SelectItem>
                          <SelectItem value="UY">🇺🇾 Uruguay</SelectItem>
                          <SelectItem value="EC">🇪🇨 Ecuador</SelectItem>
                          <SelectItem value="VE">🇻🇪 Venezuela</SelectItem>
                          <SelectItem value="BO">🇧🇴 Bolivia</SelectItem>
                          <SelectItem value="PY">🇵🇾 Paraguay</SelectItem>
                          <SelectItem value="CR">🇨🇷 Costa Rica</SelectItem>
                          <SelectItem value="PA">🇵🇦 Panama</SelectItem>
                          <SelectItem value="GT">🇬🇹 Guatemala</SelectItem>
                          <SelectItem value="HN">🇭🇳 Honduras</SelectItem>
                          <SelectItem value="NI">🇳🇮 Nicaragua</SelectItem>
                          <SelectItem value="SV">🇸🇻 El Salvador</SelectItem>
                          <SelectItem value="CU">🇨🇺 Cuba</SelectItem>
                          <SelectItem value="DO">🇩🇴 Dominican Republic</SelectItem>
                          <SelectItem value="HT">🇭🇹 Haiti</SelectItem>
                          <SelectItem value="JM">🇯🇲 Jamaica</SelectItem>
                          <SelectItem value="TT">🇹🇹 Trinidad and Tobago</SelectItem>
                          <SelectItem value="BS">🇧🇸 Bahamas</SelectItem>
                          <SelectItem value="BB">🇧🇧 Barbados</SelectItem>
                          <SelectItem value="BZ">🇧🇿 Belize</SelectItem>
                          <SelectItem value="GY">🇬🇾 Guyana</SelectItem>
                          <SelectItem value="SR">🇸🇷 Suriname</SelectItem>

                          {/* Asia */}
                          <SelectItem value="JP">🇯🇵 Japan</SelectItem>
                          <SelectItem value="CN">🇨🇳 China</SelectItem>
                          <SelectItem value="KR">🇰🇷 South Korea</SelectItem>
                          <SelectItem value="IN">🇮🇳 India</SelectItem>
                          <SelectItem value="SG">🇸🇬 Singapore</SelectItem>
                          <SelectItem value="HK">🇭🇰 Hong Kong</SelectItem>
                          <SelectItem value="TH">🇹🇭 Thailand</SelectItem>
                          <SelectItem value="MY">🇲🇾 Malaysia</SelectItem>
                          <SelectItem value="ID">🇮🇩 Indonesia</SelectItem>
                          <SelectItem value="PH">🇵🇭 Philippines</SelectItem>
                          <SelectItem value="VN">🇻🇳 Vietnam</SelectItem>
                          <SelectItem value="TW">🇹🇼 Taiwan</SelectItem>
                          <SelectItem value="KH">🇰🇭 Cambodia</SelectItem>
                          <SelectItem value="LA">🇱🇦 Laos</SelectItem>
                          <SelectItem value="MM">🇲🇲 Myanmar</SelectItem>
                          <SelectItem value="BN">🇧🇳 Brunei</SelectItem>
                          <SelectItem value="BD">🇧🇩 Bangladesh</SelectItem>
                          <SelectItem value="PK">🇵🇰 Pakistan</SelectItem>
                          <SelectItem value="AF">🇦🇫 Afghanistan</SelectItem>
                          <SelectItem value="LK">🇱🇰 Sri Lanka</SelectItem>
                          <SelectItem value="NP">🇳🇵 Nepal</SelectItem>
                          <SelectItem value="BT">🇧🇹 Bhutan</SelectItem>
                          <SelectItem value="MV">🇲🇻 Maldives</SelectItem>
                          <SelectItem value="MN">🇲🇳 Mongolia</SelectItem>
                          <SelectItem value="KZ">🇰🇿 Kazakhstan</SelectItem>
                          <SelectItem value="UZ">🇺🇿 Uzbekistan</SelectItem>
                          <SelectItem value="TM">🇹🇲 Turkmenistan</SelectItem>
                          <SelectItem value="KG">🇰🇬 Kyrgyzstan</SelectItem>
                          <SelectItem value="TJ">🇹🇯 Tajikistan</SelectItem>

                          {/* Middle East */}
                          <SelectItem value="AE">🇦🇪 United Arab Emirates</SelectItem>
                          <SelectItem value="SA">🇸🇦 Saudi Arabia</SelectItem>
                          <SelectItem value="QA">🇶🇦 Qatar</SelectItem>
                          <SelectItem value="KW">🇰🇼 Kuwait</SelectItem>
                          <SelectItem value="BH">🇧🇭 Bahrain</SelectItem>
                          <SelectItem value="OM">🇴🇲 Oman</SelectItem>
                          <SelectItem value="JO">🇯🇴 Jordan</SelectItem>
                          <SelectItem value="LB">🇱🇧 Lebanon</SelectItem>
                          <SelectItem value="IL">🇮🇱 Israel</SelectItem>
                          <SelectItem value="TR">🇹🇷 Turkey</SelectItem>
                          <SelectItem value="IR">🇮🇷 Iran</SelectItem>
                          <SelectItem value="IQ">🇮🇶 Iraq</SelectItem>
                          <SelectItem value="SY">🇸🇾 Syria</SelectItem>
                          <SelectItem value="YE">🇾🇪 Yemen</SelectItem>
                          <SelectItem value="PS">🇵🇸 Palestine</SelectItem>

                          {/* Africa */}
                          <SelectItem value="ZA">🇿🇦 South Africa</SelectItem>
                          <SelectItem value="NG">🇳🇬 Nigeria</SelectItem>
                          <SelectItem value="EG">🇪🇬 Egypt</SelectItem>
                          <SelectItem value="KE">🇰🇪 Kenya</SelectItem>
                          <SelectItem value="GH">🇬🇭 Ghana</SelectItem>
                          <SelectItem value="TN">🇹🇳 Tunisia</SelectItem>
                          <SelectItem value="MA">🇲🇦 Morocco</SelectItem>
                          <SelectItem value="DZ">🇩🇿 Algeria</SelectItem>
                          <SelectItem value="SN">🇸🇳 Senegal</SelectItem>
                          <SelectItem value="CI">🇨🇮 Ivory Coast</SelectItem>
                          <SelectItem value="CM">🇨🇲 Cameroon</SelectItem>
                          <SelectItem value="UG">🇺🇬 Uganda</SelectItem>
                          <SelectItem value="TZ">🇹🇿 Tanzania</SelectItem>
                          <SelectItem value="ET">🇪🇹 Ethiopia</SelectItem>
                          <SelectItem value="BF">🇧🇫 Burkina Faso</SelectItem>
                          <SelectItem value="ML">🇲🇱 Mali</SelectItem>
                          <SelectItem value="NE">🇳🇪 Niger</SelectItem>
                          <SelectItem value="TD">🇹🇩 Chad</SelectItem>
                          <SelectItem value="RW">🇷🇼 Rwanda</SelectItem>
                          <SelectItem value="BJ">🇧🇯 Benin</SelectItem>
                          <SelectItem value="TG">🇹🇬 Togo</SelectItem>
                          <SelectItem value="MW">🇲🇼 Malawi</SelectItem>
                          <SelectItem value="ZM">🇿🇲 Zambia</SelectItem>
                          <SelectItem value="ZW">🇿🇼 Zimbabwe</SelectItem>
                          <SelectItem value="BW">🇧🇼 Botswana</SelectItem>
                          <SelectItem value="NA">🇳🇦 Namibia</SelectItem>
                          <SelectItem value="MZ">🇲🇿 Mozambique</SelectItem>
                          <SelectItem value="AO">🇦🇴 Angola</SelectItem>
                          <SelectItem value="MG">🇲🇬 Madagascar</SelectItem>
                          <SelectItem value="MU">🇲🇺 Mauritius</SelectItem>
                          <SelectItem value="LY">🇱🇾 Libya</SelectItem>
                          <SelectItem value="SD">🇸🇩 Sudan</SelectItem>
                          <SelectItem value="DJ">🇩🇯 Djibouti</SelectItem>
                          <SelectItem value="SO">🇸🇴 Somalia</SelectItem>
                          <SelectItem value="ER">🇪🇷 Eritrea</SelectItem>
                          <SelectItem value="SS">🇸🇸 South Sudan</SelectItem>
                          <SelectItem value="GA">🇬🇦 Gabon</SelectItem>
                          <SelectItem value="CG">🇨🇬 Republic of the Congo</SelectItem>
                          <SelectItem value="CD">🇨🇩 DR Congo</SelectItem>
                          <SelectItem value="CF">🇨🇫 Central African Republic</SelectItem>
                          <SelectItem value="GQ">🇬🇶 Equatorial Guinea</SelectItem>
                          <SelectItem value="ST">🇸🇹 São Tomé and Príncipe</SelectItem>
                          <SelectItem value="GM">🇬🇲 Gambia</SelectItem>
                          <SelectItem value="GW">🇬🇼 Guinea-Bissau</SelectItem>
                          <SelectItem value="GN">🇬🇳 Guinea</SelectItem>
                          <SelectItem value="SL">🇸🇱 Sierra Leone</SelectItem>
                          <SelectItem value="LR">🇱🇷 Liberia</SelectItem>
                          <SelectItem value="MR">🇲🇷 Mauritania</SelectItem>
                          <SelectItem value="LS">🇱🇸 Lesotho</SelectItem>
                          <SelectItem value="SZ">🇸🇿 Eswatini</SelectItem>
                          <SelectItem value="KM">🇰🇲 Comoros</SelectItem>
                          <SelectItem value="SC">🇸🇨 Seychelles</SelectItem>
                          <SelectItem value="CV">🇨🇻 Cape Verde</SelectItem>

                          {/* Oceania */}
                          <SelectItem value="AU">🇦🇺 Australia</SelectItem>
                          <SelectItem value="NZ">🇳🇿 New Zealand</SelectItem>
                          <SelectItem value="FJ">🇫🇯 Fiji</SelectItem>
                          <SelectItem value="PG">🇵🇬 Papua New Guinea</SelectItem>
                          <SelectItem value="SB">🇸🇧 Solomon Islands</SelectItem>
                          <SelectItem value="VU">🇻🇺 Vanuatu</SelectItem>
                          <SelectItem value="NC">🇳🇨 New Caledonia</SelectItem>
                          <SelectItem value="PF">🇵🇫 French Polynesia</SelectItem>
                          <SelectItem value="WS">🇼🇸 Samoa</SelectItem>
                          <SelectItem value="TO">🇹🇴 Tonga</SelectItem>
                          <SelectItem value="KI">🇰🇮 Kiribati</SelectItem>
                          <SelectItem value="FM">🇫🇲 Micronesia</SelectItem>
                          <SelectItem value="MH">🇲🇭 Marshall Islands</SelectItem>
                          <SelectItem value="PW">🇵🇼 Palau</SelectItem>
                          <SelectItem value="NR">🇳🇷 Nauru</SelectItem>
                          <SelectItem value="TV">🇹🇻 Tuvalu</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">Description (optional)</Label>
                      <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) => updateFormData("description", e.target.value)}
                        placeholder="Transfer reason..."
                        rows={3}
                      />
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    disabled={submitting}
                    className="w-full bg-red-600 hover:bg-red-700"
                  >
                    {submitting ? "Processing..." : "Confirm Withdrawal"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
          )}

          {/* Summary */}
          {!trackingCode && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-2" />
                    Résumé
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span>Montant:</span>
                    <span className="font-semibold">
                      {formData.amount ? `${parseFloat(formData.amount).toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}` : "0,00 €"}
                    </span>
                  </div>
                  
                  {formData.bankName && (
                    <div className="flex justify-between">
                      <span>Banque destinataire:</span>
                      <span className="font-semibold">{formData.bankName}</span>
                    </div>
                  )}
                  
                  <div className="flex justify-between">
                    <span>Frais:</span>
                    <span className="font-semibold">
                      {formData.transferType === 'express' ? '5,00 €' : 
                       formData.transferType === 'instant' ? '10,00 €' : 'Gratuit'}
                    </span>
                  </div>
                  <hr />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total:</span>
                    <span>
                      {formData.amount ?
                        (parseFloat(formData.amount) +
                         (formData.transferType === 'express' ? 5 : formData.transferType === 'instant' ? 10 : 0)
                        ).toLocaleString('en-US', { style: 'currency', currency: 'EUR' })
                        : "€0.00"}
                    </span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-amber-600">
                    <AlertCircle className="w-5 h-5 mr-2" />
                    Important
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-gray-600">
                  <p>• Withdrawals are processed during business hours</p>
                  <p>• Carefully verify banking information</p>
                  <p>• Fees may vary depending on the recipient bank</p>
                  <p>• This transfer will be verified by our team</p>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Withdraw;