import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Mail, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const AuthConfirmation = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-white to-accent/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Back to home button */}
        <div className="mb-6">
          <Button asChild variant="ghost" className="text-gray-600 hover:text-gray-900">
            <Link to="/" className="flex items-center">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to home
            </Link>
          </Button>
        </div>

        <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="text-center pb-4">
            <div className="mx-auto mb-4 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <CardTitle className="text-3xl font-bold text-gray-900">
              Registration Successful!
            </CardTitle>
            <CardDescription className="text-gray-600">
              Your account is pending validation
            </CardDescription>
          </CardHeader>

          <CardContent className="text-center space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-3 text-gray-700">
                <Mail className="w-5 h-5 text-primary" />
                <span>You will receive an email after validation</span>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-2">Next steps:</h3>
                <ul className="text-sm text-blue-800 space-y-1 text-left">
                  <li>• Your application is under review</li>
                  <li>• Our team will verify your information</li>
                  <li>• You will receive a confirmation email</li>
                  <li>• Access to your account after validation</li>
                </ul>
              </div>

              <p className="text-sm text-gray-600">
                This process may take 24 to 48 hours. Thank you for your patience.
              </p>
            </div>

            <div className="space-y-3">
              <Button asChild className="w-full">
                <Link to="/login">
                  Sign in
                </Link>
              </Button>

              <Button asChild variant="outline" className="w-full">
                <Link to="/">
                  Back to home
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AuthConfirmation;