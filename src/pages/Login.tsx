import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/Header";
import { Link } from "react-router-dom";

const Login = () => {
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
    memorable: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login attempt:", credentials);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Log on to Internet Banking</CardTitle>
              <CardDescription>
                Enter your details to access your accounts
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="personal" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="personal">Personal</TabsTrigger>
                  <TabsTrigger value="business">Business</TabsTrigger>
                </TabsList>
                
                <TabsContent value="personal" className="space-y-4 mt-6">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="username">User ID</Label>
                      <Input
                        id="username"
                        value={credentials.username}
                        onChange={(e) => setCredentials(prev => ({ ...prev, username: e.target.value }))}
                        placeholder="Enter your User ID"
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <Input
                        id="password"
                        type="password"
                        value={credentials.password}
                        onChange={(e) => setCredentials(prev => ({ ...prev, password: e.target.value }))}
                        placeholder="Enter your password"
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="memorable">Memorable information</Label>
                      <Input
                        id="memorable"
                        value={credentials.memorable}
                        onChange={(e) => setCredentials(prev => ({ ...prev, memorable: e.target.value }))}
                        placeholder="Enter memorable information"
                        required
                      />
                    </div>
                    
                    <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                      Log on
                    </Button>
                  </form>
                  
                  <div className="text-center space-y-2 pt-4">
                    <Link to="/forgot-password" className="text-sm text-primary hover:underline">
                      Forgotten your log on details?
                    </Link>
                    <br />
                    <Link to="/register" className="text-sm text-primary hover:underline">
                      Register for Internet Banking
                    </Link>
                  </div>
                </TabsContent>
                
                <TabsContent value="business" className="space-y-4 mt-6">
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">Business banking login coming soon...</p>
                    <Button variant="outline" className="mt-4">
                      <Link to="/contact">Contact Business Banking</Link>
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Login;