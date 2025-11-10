import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Shield, Zap, Globe, Smartphone } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const Login = () => {
  const [credentials, setCredentials] = useState({
    emailOrIban: "",
    password: "",
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      let emailToUse = credentials.emailOrIban.trim();

      // Check if input looks like an IBAN (starts with FR and has numbers)
      const ibanPattern = /^FR\d{2}/i;
      if (ibanPattern.test(emailToUse.replace(/\s/g, ''))) {
        // It's an IBAN, we need to get the email first
        const { data: emailData, error: emailError } = await supabase.rpc(
          'get_user_email_by_iban' as any,
          { user_iban: emailToUse }
        ) as { data: string | null; error: any };

        if (emailError || !emailData) {
          toast({
            title: "Login error",
            description: "IBAN not found. Please check your credentials.",
            variant: "destructive",
          });
          setLoading(false);
          return;
        }

        emailToUse = emailData as string;
      }

      // Now authenticate with email
      const { error } = await supabase.auth.signInWithPassword({
        email: emailToUse,
        password: credentials.password,
      });

      if (error) {
        toast({
          title: "Login error",
          description: error.message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Login successful",
          description: "You are now logged in.",
        });
        navigate("/dashboard");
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
              Swift Money Transfer
            </h1>
            <p className="text-lg mb-8 text-white/90 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Swift and Secure Money Transfer to any bank account will become a breeze with Lloyds Bank.
            </p>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-center animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <Shield className="w-6 h-6 mr-4 text-white/80" />
              <div>
                <h3 className="font-semibold">Secure Transfers</h3>
                <p className="text-sm text-white/70">Industry-leading security protocols to keep your funds safe</p>
              </div>
            </div>
            
            <div className="flex items-center animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <Zap className="w-6 h-6 mr-4 text-white/80" />
              <div>
                <h3 className="font-semibold">Lightning Fast</h3>
                <p className="text-sm text-white/70">Send and receive money quickly to anyone, anywhere</p>
              </div>
            </div>
            
            <div className="flex items-center animate-fade-in" style={{ animationDelay: "0.4s" }}>
              <Globe className="w-6 h-6 mr-4 text-white/80" />
              <div>
                <h3 className="font-semibold">Global Access</h3>
                <p className="text-sm text-white/70">Manage your finances anytime, anywhere on any device</p>
              </div>
            </div>
            
            <div className="flex items-center animate-fade-in" style={{ animationDelay: "0.5s" }}>
              <Smartphone className="w-6 h-6 mr-4 text-white/80" />
              <div>
                <h3 className="font-semibold">Mobile Ready</h3>
                <p className="text-sm text-white/70">Full mobile banking experience with our responsive platform</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md space-y-6 animate-scale-in">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold text-foreground">Sign In to Lloyds Bank</h2>
            <p className="text-muted-foreground">
              Access the Lloyds Bank panel using your email and password.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="emailOrIban" className="text-foreground">Email or IBAN</Label>
              <div className="relative">
                <Input
                  id="emailOrIban"
                  type="text"
                  value={credentials.emailOrIban}
                  onChange={(e) => setCredentials(prev => ({ ...prev, emailOrIban: e.target.value }))}
                  placeholder="name@email.com or FR76..."
                  className="pl-10 h-12 border-input focus:border-primary transition-colors"
                  required
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                  </svg>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                You can sign in with your email address or your IBAN
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-foreground">Password</Label>
                <Link to="/forgot-password" className="text-sm text-primary hover:underline">
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={credentials.password}
                  onChange={(e) => setCredentials(prev => ({ ...prev, password: e.target.value }))}
                  placeholder="••••••••"
                  className="pl-10 pr-12 h-12 border-input focus:border-primary transition-colors"
                  required
                />
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="remember"
                checked={credentials.rememberMe}
                onCheckedChange={(checked) => setCredentials(prev => ({ ...prev, rememberMe: !!checked }))}
              />
              <Label htmlFor="remember" className="text-sm text-muted-foreground">
                Stay signed in for 30 days
              </Label>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold transition-all duration-200 hover:shadow-lg"
            >
              <span className="mr-2">→</span>
              {loading ? "Signing in..." : "Sign in"}
            </Button>
          </form>

          <div className="text-center pt-4">
            <p className="text-muted-foreground">
              <span className="mr-2">👤</span>
              Not enrolled?{" "}
              <Link to="/register" className="text-primary hover:underline font-medium">
                Create Account
              </Link>
            </p>
          </div>

          <div className="text-center text-xs text-muted-foreground pt-4 border-t">
            By signing in, you agree to our{" "}
            <Link to="/terms" className="text-primary hover:underline">Terms of Service</Link>
            {" "}and{" "}
            <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;