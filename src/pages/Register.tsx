import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, ArrowLeft, ArrowRight, Shield, User, Mail, Phone, CreditCard, Lock } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const Register = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Personal Info
    firstName: "",
    secondName: "",
    lastName: "",
    username: "",
    
    // Contact Details
    email: "",
    phone: "",
    country: "",
    
    // Account Setup
    accountType: "",
    transactionCode: "",
    
    // Security
    password: "",
    confirmPassword: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    // Check if user is already logged in
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        navigate("/dashboard");
      }
    };
    checkAuth();
  }, [navigate]);

  const totalSteps = 4;
  const stepTitles = ["Personal Info", "Contact Details", "Account Setup", "Security"];
  const stepIcons = [User, Mail, CreditCard, Lock];

  const handleNext = () => {
    if (!validateCurrentStep()) {
      toast({
        title: "Required fields missing",
        description: getStepErrorMessage(),
        variant: "destructive",
      });
      return;
    }

    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Error",
        description: "Passwords do not match.",
        variant: "destructive",
      });
      return;
    }

    if (formData.password.length < 8) {
      toast({
        title: "Error",
        description: "Password must be at least 8 characters long.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      const redirectUrl = `${window.location.origin}/auth/confirmation`;
      
      // Debug: Log the data being sent
      console.log('Registration data:', {
        email: formData.email,
        data: {
          first_name: formData.firstName,
          second_name: formData.secondName,
          last_name: formData.lastName,
          username: formData.username,
          phone: formData.phone,
          country: formData.country,
          account_type: formData.accountType,
          transaction_code: formData.transactionCode,
        }
      });
      
      const { error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          emailRedirectTo: redirectUrl,
          data: {
            first_name: formData.firstName,
            second_name: formData.secondName,
            last_name: formData.lastName,
            username: formData.username,
            phone: formData.phone,
            country: formData.country,
            account_type: formData.accountType,
            transaction_code: formData.transactionCode,
          }
        }
      });

      if (error) {
        toast({
          title: "Registration error",
          description: error.message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Registration successful",
          description: "Check your email to confirm your account.",
        });
        navigate("/auth/confirmation");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return formData.firstName.trim() !== "" &&
               formData.lastName.trim() !== "" &&
               formData.secondName.trim() !== "";
      case 2:
        return formData.email.trim() !== "" && 
               formData.phone.trim() !== "" && 
               formData.country !== "";
      case 3:
        return formData.accountType !== "" && 
               formData.transactionCode.trim() !== "";
      case 4:
        return formData.password.length >= 8 && 
               formData.confirmPassword !== "" &&
               formData.password === formData.confirmPassword;
      default:
        return false;
    }
  };

  const getStepErrorMessage = () => {
    switch (currentStep) {
      case 1:
        if (!formData.firstName.trim()) return "First name is required";
        if (!formData.lastName.trim()) return "Last name is required";
        if (!formData.secondName.trim()) return "Date of birth is required";
        break;
      case 2:
        if (!formData.email.trim()) return "Email is required";
        if (!formData.phone.trim()) return "Phone number is required";
        if (!formData.country) return "Country is required";
        break;
      case 3:
        if (!formData.accountType) return "Account type is required";
        if (!formData.transactionCode.trim()) return "Transaction code is required";
        break;
      case 4:
        if (formData.password.length < 8) return "Password must be at least 8 characters long";
        if (!formData.confirmPassword) return "Password confirmation is required";
        if (formData.password !== formData.confirmPassword) return "Passwords do not match";
        break;
    }
    return "";
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Personal Information</h3>
              <p className="text-muted-foreground">Please provide your legal name as it appears on official documents</p>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="firstName">Legal First Name *</Label>
              <Input
                id="firstName"
                value={formData.firstName}
                onChange={(e) => updateFormData("firstName", e.target.value)}
                placeholder="John"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="lastName">Legal Last Name *</Label>
              <Input
                id="lastName"
                value={formData.lastName}
                onChange={(e) => updateFormData("lastName", e.target.value)}
                placeholder="Smith"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="secondName">Date of Birth *</Label>
              <Input
                id="secondName"
                type="date"
                value={formData.secondName}
                onChange={(e) => updateFormData("secondName", e.target.value)}
                required
              />
            </div>
          </div>
        );
      
      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Contact Information</h3>
              <p className="text-muted-foreground">We'll use these details to communicate with you about your account</p>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <div className="relative">
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateFormData("email", e.target.value)}
                    placeholder="john.smith@example.com"
                    className="pl-10"
                    required
                  />
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <div className="relative">
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => updateFormData("phone", e.target.value)}
                    placeholder="+1 (234) 567-8901"
                    className="pl-10"
                    required
                  />
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="country">Country *</Label>
                <Select value={formData.country} onValueChange={(value) => updateFormData("country", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your country" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="af">🇦🇫 Afghanistan</SelectItem>
                    <SelectItem value="al">🇦🇱 Albania</SelectItem>
                    <SelectItem value="dz">🇩🇿 Algeria</SelectItem>
                    <SelectItem value="ad">🇦🇩 Andorra</SelectItem>
                    <SelectItem value="ao">🇦🇴 Angola</SelectItem>
                    <SelectItem value="ag">🇦🇬 Antigua and Barbuda</SelectItem>
                    <SelectItem value="ar">🇦🇷 Argentina</SelectItem>
                    <SelectItem value="am">🇦🇲 Armenia</SelectItem>
                    <SelectItem value="au">🇦🇺 Australia</SelectItem>
                    <SelectItem value="at">🇦🇹 Austria</SelectItem>
                    <SelectItem value="az">🇦🇿 Azerbaijan</SelectItem>
                    <SelectItem value="bs">🇧🇸 Bahamas</SelectItem>
                    <SelectItem value="bh">🇧🇭 Bahrain</SelectItem>
                    <SelectItem value="bd">🇧🇩 Bangladesh</SelectItem>
                    <SelectItem value="bb">🇧🇧 Barbados</SelectItem>
                    <SelectItem value="by">🇧🇾 Belarus</SelectItem>
                    <SelectItem value="be">🇧🇪 Belgium</SelectItem>
                    <SelectItem value="bz">🇧🇿 Belize</SelectItem>
                    <SelectItem value="bj">🇧🇯 Benin</SelectItem>
                    <SelectItem value="bt">🇧🇹 Bhutan</SelectItem>
                    <SelectItem value="bo">🇧🇴 Bolivia</SelectItem>
                    <SelectItem value="ba">🇧🇦 Bosnia and Herzegovina</SelectItem>
                    <SelectItem value="bw">🇧🇼 Botswana</SelectItem>
                    <SelectItem value="br">🇧🇷 Brazil</SelectItem>
                    <SelectItem value="bn">🇧🇳 Brunei</SelectItem>
                    <SelectItem value="bg">🇧🇬 Bulgaria</SelectItem>
                    <SelectItem value="bf">🇧🇫 Burkina Faso</SelectItem>
                    <SelectItem value="bi">🇧🇮 Burundi</SelectItem>
                    <SelectItem value="kh">🇰🇭 Cambodia</SelectItem>
                    <SelectItem value="cm">🇨🇲 Cameroon</SelectItem>
                    <SelectItem value="ca">🇨🇦 Canada</SelectItem>
                    <SelectItem value="cv">🇨🇻 Cape Verde</SelectItem>
                    <SelectItem value="cf">🇨🇫 Central African Republic</SelectItem>
                    <SelectItem value="td">🇹🇩 Chad</SelectItem>
                    <SelectItem value="cl">🇨🇱 Chile</SelectItem>
                    <SelectItem value="cn">🇨🇳 China</SelectItem>
                    <SelectItem value="co">🇨🇴 Colombia</SelectItem>
                    <SelectItem value="km">🇰🇲 Comoros</SelectItem>
                    <SelectItem value="cg">🇨🇬 Congo</SelectItem>
                    <SelectItem value="cr">🇨🇷 Costa Rica</SelectItem>
                    <SelectItem value="hr">🇭🇷 Croatia</SelectItem>
                    <SelectItem value="cu">🇨🇺 Cuba</SelectItem>
                    <SelectItem value="cy">🇨🇾 Cyprus</SelectItem>
                    <SelectItem value="cz">🇨🇿 Czech Republic</SelectItem>
                    <SelectItem value="dk">🇩🇰 Denmark</SelectItem>
                    <SelectItem value="dj">🇩🇯 Djibouti</SelectItem>
                    <SelectItem value="dm">🇩🇲 Dominica</SelectItem>
                    <SelectItem value="do">🇩🇴 Dominican Republic</SelectItem>
                    <SelectItem value="ec">🇪🇨 Ecuador</SelectItem>
                    <SelectItem value="eg">🇪🇬 Egypt</SelectItem>
                    <SelectItem value="sv">🇸🇻 El Salvador</SelectItem>
                    <SelectItem value="gq">🇬🇶 Equatorial Guinea</SelectItem>
                    <SelectItem value="er">🇪🇷 Eritrea</SelectItem>
                    <SelectItem value="ee">🇪🇪 Estonia</SelectItem>
                    <SelectItem value="et">🇪🇹 Ethiopia</SelectItem>
                    <SelectItem value="fj">🇫🇯 Fiji</SelectItem>
                    <SelectItem value="fi">🇫🇮 Finland</SelectItem>
                    <SelectItem value="fr">🇫🇷 France</SelectItem>
                    <SelectItem value="ga">🇬🇦 Gabon</SelectItem>
                    <SelectItem value="gm">🇬🇲 Gambia</SelectItem>
                    <SelectItem value="ge">🇬🇪 Georgia</SelectItem>
                    <SelectItem value="de">🇩🇪 Germany</SelectItem>
                    <SelectItem value="gh">🇬🇭 Ghana</SelectItem>
                    <SelectItem value="gr">🇬🇷 Greece</SelectItem>
                    <SelectItem value="gd">🇬🇩 Grenada</SelectItem>
                    <SelectItem value="gt">🇬🇹 Guatemala</SelectItem>
                    <SelectItem value="gn">🇬🇳 Guinea</SelectItem>
                    <SelectItem value="gw">🇬🇼 Guinea-Bissau</SelectItem>
                    <SelectItem value="gy">🇬🇾 Guyana</SelectItem>
                    <SelectItem value="ht">🇭🇹 Haiti</SelectItem>
                    <SelectItem value="hn">🇭🇳 Honduras</SelectItem>
                    <SelectItem value="hu">🇭🇺 Hungary</SelectItem>
                    <SelectItem value="is">🇮🇸 Iceland</SelectItem>
                    <SelectItem value="in">🇮🇳 India</SelectItem>
                    <SelectItem value="id">🇮🇩 Indonesia</SelectItem>
                    <SelectItem value="ir">🇮🇷 Iran</SelectItem>
                    <SelectItem value="iq">🇮🇶 Iraq</SelectItem>
                    <SelectItem value="ie">🇮🇪 Ireland</SelectItem>
                    <SelectItem value="il">🇮🇱 Israel</SelectItem>
                    <SelectItem value="it">🇮🇹 Italy</SelectItem>
                    <SelectItem value="jm">🇯🇲 Jamaica</SelectItem>
                    <SelectItem value="jp">🇯🇵 Japan</SelectItem>
                    <SelectItem value="jo">🇯🇴 Jordan</SelectItem>
                    <SelectItem value="kz">🇰🇿 Kazakhstan</SelectItem>
                    <SelectItem value="ke">🇰🇪 Kenya</SelectItem>
                    <SelectItem value="ki">🇰🇮 Kiribati</SelectItem>
                    <SelectItem value="kw">🇰🇼 Kuwait</SelectItem>
                    <SelectItem value="kg">🇰🇬 Kyrgyzstan</SelectItem>
                    <SelectItem value="la">🇱🇦 Laos</SelectItem>
                    <SelectItem value="lv">🇱🇻 Latvia</SelectItem>
                    <SelectItem value="lb">🇱🇧 Lebanon</SelectItem>
                    <SelectItem value="ls">🇱🇸 Lesotho</SelectItem>
                    <SelectItem value="lr">🇱🇷 Liberia</SelectItem>
                    <SelectItem value="ly">🇱🇾 Libya</SelectItem>
                    <SelectItem value="li">🇱🇮 Liechtenstein</SelectItem>
                    <SelectItem value="lt">🇱🇹 Lithuania</SelectItem>
                    <SelectItem value="lu">🇱🇺 Luxembourg</SelectItem>
                    <SelectItem value="mg">🇲🇬 Madagascar</SelectItem>
                    <SelectItem value="mw">🇲🇼 Malawi</SelectItem>
                    <SelectItem value="my">🇲🇾 Malaysia</SelectItem>
                    <SelectItem value="mv">🇲🇻 Maldives</SelectItem>
                    <SelectItem value="ml">🇲🇱 Mali</SelectItem>
                    <SelectItem value="mt">🇲🇹 Malta</SelectItem>
                    <SelectItem value="mh">🇲🇭 Marshall Islands</SelectItem>
                    <SelectItem value="mr">🇲🇷 Mauritania</SelectItem>
                    <SelectItem value="mu">🇲🇺 Mauritius</SelectItem>
                    <SelectItem value="mx">🇲🇽 Mexico</SelectItem>
                    <SelectItem value="fm">🇫🇲 Micronesia</SelectItem>
                    <SelectItem value="md">🇲🇩 Moldova</SelectItem>
                    <SelectItem value="mc">🇲🇨 Monaco</SelectItem>
                    <SelectItem value="mn">🇲🇳 Mongolia</SelectItem>
                    <SelectItem value="me">🇲🇪 Montenegro</SelectItem>
                    <SelectItem value="ma">🇲🇦 Morocco</SelectItem>
                    <SelectItem value="mz">🇲🇿 Mozambique</SelectItem>
                    <SelectItem value="mm">🇲🇲 Myanmar</SelectItem>
                    <SelectItem value="na">🇳🇦 Namibia</SelectItem>
                    <SelectItem value="nr">🇳🇷 Nauru</SelectItem>
                    <SelectItem value="np">🇳🇵 Nepal</SelectItem>
                    <SelectItem value="nl">🇳🇱 Netherlands</SelectItem>
                    <SelectItem value="nz">🇳🇿 New Zealand</SelectItem>
                    <SelectItem value="ni">🇳🇮 Nicaragua</SelectItem>
                    <SelectItem value="ne">🇳🇪 Niger</SelectItem>
                    <SelectItem value="ng">🇳🇬 Nigeria</SelectItem>
                    <SelectItem value="kp">🇰🇵 North Korea</SelectItem>
                    <SelectItem value="mk">🇲🇰 North Macedonia</SelectItem>
                    <SelectItem value="no">🇳🇴 Norway</SelectItem>
                    <SelectItem value="om">🇴🇲 Oman</SelectItem>
                    <SelectItem value="pk">🇵🇰 Pakistan</SelectItem>
                    <SelectItem value="pw">🇵🇼 Palau</SelectItem>
                    <SelectItem value="pa">🇵🇦 Panama</SelectItem>
                    <SelectItem value="pg">🇵🇬 Papua New Guinea</SelectItem>
                    <SelectItem value="py">🇵🇾 Paraguay</SelectItem>
                    <SelectItem value="pe">🇵🇪 Peru</SelectItem>
                    <SelectItem value="ph">🇵🇭 Philippines</SelectItem>
                    <SelectItem value="pl">🇵🇱 Poland</SelectItem>
                    <SelectItem value="pt">🇵🇹 Portugal</SelectItem>
                    <SelectItem value="qa">🇶🇦 Qatar</SelectItem>
                    <SelectItem value="ro">🇷🇴 Romania</SelectItem>
                    <SelectItem value="ru">🇷🇺 Russia</SelectItem>
                    <SelectItem value="rw">🇷🇼 Rwanda</SelectItem>
                    <SelectItem value="kn">🇰🇳 Saint Kitts and Nevis</SelectItem>
                    <SelectItem value="lc">🇱🇨 Saint Lucia</SelectItem>
                    <SelectItem value="vc">🇻🇨 Saint Vincent and the Grenadines</SelectItem>
                    <SelectItem value="ws">🇼🇸 Samoa</SelectItem>
                    <SelectItem value="sm">🇸🇲 San Marino</SelectItem>
                    <SelectItem value="st">🇸🇹 Sao Tome and Principe</SelectItem>
                    <SelectItem value="sa">🇸🇦 Saudi Arabia</SelectItem>
                    <SelectItem value="sn">🇸🇳 Senegal</SelectItem>
                    <SelectItem value="rs">🇷🇸 Serbia</SelectItem>
                    <SelectItem value="sc">🇸🇨 Seychelles</SelectItem>
                    <SelectItem value="sl">🇸🇱 Sierra Leone</SelectItem>
                    <SelectItem value="sg">🇸🇬 Singapore</SelectItem>
                    <SelectItem value="sk">🇸🇰 Slovakia</SelectItem>
                    <SelectItem value="si">🇸🇮 Slovenia</SelectItem>
                    <SelectItem value="sb">🇸🇧 Solomon Islands</SelectItem>
                    <SelectItem value="so">🇸🇴 Somalia</SelectItem>
                    <SelectItem value="za">🇿🇦 South Africa</SelectItem>
                    <SelectItem value="kr">🇰🇷 South Korea</SelectItem>
                    <SelectItem value="ss">🇸🇸 South Sudan</SelectItem>
                    <SelectItem value="es">🇪🇸 Spain</SelectItem>
                    <SelectItem value="lk">🇱🇰 Sri Lanka</SelectItem>
                    <SelectItem value="sd">🇸🇩 Sudan</SelectItem>
                    <SelectItem value="sr">🇸🇷 Suriname</SelectItem>
                    <SelectItem value="se">🇸🇪 Sweden</SelectItem>
                    <SelectItem value="ch">🇨🇭 Switzerland</SelectItem>
                    <SelectItem value="sy">🇸🇾 Syria</SelectItem>
                    <SelectItem value="tw">🇹🇼 Taiwan</SelectItem>
                    <SelectItem value="tj">🇹🇯 Tajikistan</SelectItem>
                    <SelectItem value="tz">🇹🇿 Tanzania</SelectItem>
                    <SelectItem value="th">🇹🇭 Thailand</SelectItem>
                    <SelectItem value="tl">🇹🇱 Timor-Leste</SelectItem>
                    <SelectItem value="tg">🇹🇬 Togo</SelectItem>
                    <SelectItem value="to">🇹🇴 Tonga</SelectItem>
                    <SelectItem value="tt">🇹🇹 Trinidad and Tobago</SelectItem>
                    <SelectItem value="tn">🇹🇳 Tunisia</SelectItem>
                    <SelectItem value="tr">🇹🇷 Turkey</SelectItem>
                    <SelectItem value="tm">🇹🇲 Turkmenistan</SelectItem>
                    <SelectItem value="tv">🇹🇻 Tuvalu</SelectItem>
                    <SelectItem value="ug">🇺🇬 Uganda</SelectItem>
                    <SelectItem value="ua">🇺🇦 Ukraine</SelectItem>
                    <SelectItem value="ae">🇦🇪 United Arab Emirates</SelectItem>
                    <SelectItem value="uk">🇬🇧 United Kingdom</SelectItem>
                    <SelectItem value="us">🇺🇸 United States</SelectItem>
                    <SelectItem value="uy">🇺🇾 Uruguay</SelectItem>
                    <SelectItem value="uz">🇺🇿 Uzbekistan</SelectItem>
                    <SelectItem value="vu">🇻🇺 Vanuatu</SelectItem>
                    <SelectItem value="va">🇻🇦 Vatican City</SelectItem>
                    <SelectItem value="ve">🇻🇪 Venezuela</SelectItem>
                    <SelectItem value="vn">🇻🇳 Vietnam</SelectItem>
                    <SelectItem value="ye">🇾🇪 Yemen</SelectItem>
                    <SelectItem value="zm">🇿🇲 Zambia</SelectItem>
                    <SelectItem value="zw">🇿🇼 Zimbabwe</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );
      
      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Account Setup</h3>
              <p className="text-muted-foreground">Choose your account type and set up your transaction PIN</p>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-3">
                <Label>Account Type *</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div 
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      formData.accountType === "checking" 
                        ? "border-primary bg-primary/5" 
                        : "border-border hover:border-primary/50"
                    }`}
                    onClick={() => updateFormData("accountType", "checking")}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <CreditCard className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold">Checking Account</h4>
                        <p className="text-sm text-muted-foreground">Perfect for daily transactions and bill payments</p>
                      </div>
                    </div>
                  </div>
                  
                  <div 
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      formData.accountType === "savings" 
                        ? "border-primary bg-primary/5" 
                        : "border-border hover:border-primary/50"
                    }`}
                    onClick={() => updateFormData("accountType", "savings")}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <Shield className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold">Savings Account</h4>
                        <p className="text-sm text-muted-foreground">Earn interest on your deposits</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="transactionCode">Transaction Code *</Label>
                <Input
                  id="transactionCode"
                  type="text"
                  value={formData.transactionCode}
                  onChange={(e) => updateFormData("transactionCode", e.target.value)}
                  placeholder="Enter your transaction code"
                  required
                />
                <p className="text-xs text-muted-foreground">This code will be used to identify your transactions</p>
              </div>
            </div>
          </div>
        );
      
      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Security</h3>
              <p className="text-muted-foreground">Create a strong password to secure your account</p>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="password">Password *</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => updateFormData("password", e.target.value)}
                    placeholder="••••••••"
                    className="pr-12"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password *</Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={formData.confirmPassword}
                    onChange={(e) => updateFormData("confirmPassword", e.target.value)}
                    placeholder="••••••••"
                    className="pr-12"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="font-medium mb-2">Password Requirements:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• At least 8 characters long</li>
                  <li>• Include uppercase and lowercase letters</li>
                  <li>• Include at least one number</li>
                  <li>• Include at least one special character</li>
                </ul>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Promotional Content */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary to-primary/80 relative overflow-hidden">
        {/* Geometric Background */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-64 h-64 bg-white/10 rounded-full animate-bounce-gentle"></div>
          <div className="absolute bottom-32 right-32 w-48 h-48 bg-white/5 rounded-full"></div>
          <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-white/15 rounded-full animate-pulse"></div>
        </div>
        
        <div className="relative z-10 flex flex-col justify-center p-16 text-white">
          <div className="mb-8">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mr-4">
                <span className="text-xl font-bold">L</span>
              </div>
              <span className="text-xl font-semibold">LLOYDS</span>
            </div>
            
            <h1 className="text-4xl font-bold mb-6 animate-fade-in">
              Start Banking with Us
            </h1>
            <p className="text-lg mb-8 text-white/90 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Create your Lloyds Bank account in just a few steps and enjoy our full range of banking services.
            </p>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-center animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="w-6 h-6 mr-4 text-white/80 flex items-center justify-center">
                ✓
              </div>
              <div>
                <h3 className="font-semibold">Secure Banking Platform</h3>
                <p className="text-sm text-white/70">Industry-leading security protocols to keep your funds safe</p>
              </div>
            </div>
            
            <div className="flex items-center animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <div className="w-6 h-6 mr-4 text-white/80 flex items-center justify-center">
                ✓
              </div>
              <div>
                <h3 className="font-semibold">Fast Transfers</h3>
                <p className="text-sm text-white/70">Send and receive money quickly to anyone, anywhere</p>
              </div>
            </div>
            
            <div className="flex items-center animate-fade-in" style={{ animationDelay: "0.4s" }}>
              <div className="w-6 h-6 mr-4 text-white/80 flex items-center justify-center">
                ✓
              </div>
              <div>
                <h3 className="font-semibold">24/7 Account Access</h3>
                <p className="text-sm text-white/70">Manage your finances anytime, anywhere on any device</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Registration Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md space-y-6 animate-scale-in">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold text-foreground">Create Your Account</h2>
            <p className="text-muted-foreground">Step {currentStep} of {totalSteps}</p>
          </div>

          {/* Progress Indicator */}
          <div className="flex items-center justify-between mb-8">
            {Array.from({ length: totalSteps }, (_, i) => {
              const stepNumber = i + 1;
              const isActive = stepNumber === currentStep;
              const isCompleted = stepNumber < currentStep;
              const IconComponent = stepIcons[i];
              
              return (
                <div key={stepNumber} className="flex flex-col items-center">
                  <div 
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                      isActive 
                        ? 'bg-primary text-primary-foreground' 
                        : isCompleted 
                        ? 'bg-primary/20 text-primary' 
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <span className={`text-xs mt-2 ${isActive ? 'text-primary font-medium' : 'text-muted-foreground'}`}>
                    {stepTitles[i]}
                  </span>
                  {stepNumber < totalSteps && (
                    <div 
                      className={`w-16 h-0.5 mt-2 transition-colors ${
                        isCompleted ? 'bg-primary' : 'bg-muted'
                      }`} 
                    />
                  )}
                </div>
              );
            })}
          </div>

          <form onSubmit={currentStep === totalSteps ? handleSubmit : (e) => e.preventDefault()}>
            {renderStepContent()}

            <div className="flex justify-between pt-6">
              <Button
                type="button"
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 1}
                className="flex items-center disabled:opacity-50"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>

              {currentStep === totalSteps ? (
                <Button
                  type="submit"
                  disabled={loading}
                  className="flex items-center bg-primary hover:bg-primary/90"
                >
                  {loading ? "Creating account..." : "Create account"}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={handleNext}
                  disabled={!validateCurrentStep()}
                  className="flex items-center bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </form>

          <div className="text-center pt-4">
            <p className="text-muted-foreground text-sm">
              Already have an account?{" "}
              <Link to="/login" className="text-primary hover:underline font-medium">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;