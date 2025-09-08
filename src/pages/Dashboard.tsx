import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/Header";
import { ArrowUpRight, ArrowDownLeft, Eye, EyeOff, CreditCard, PiggyBank } from "lucide-react";
import { useState } from "react";

const Dashboard = () => {
  const [showBalance, setShowBalance] = useState(true);

  const accounts = [
    {
      name: "Club Lloyds",
      type: "Current Account",
      balance: 935.68,
      available: 935.68,
      sortCode: "12-34-56",
      accountNumber: "12345678"
    },
    {
      name: "Lloyds Easy Saver",
      type: "Savings Account", 
      balance: 200.00,
      available: 200.00,
      sortCode: "12-34-56",
      accountNumber: "87654321"
    }
  ];

  const transactions = [
    { date: "Today", description: "Tesco Store 2341", amount: -15.67, type: "debit" },
    { date: "Today", description: "Salary Payment", amount: 2500.00, type: "credit" },
    { date: "Yesterday", description: "Netflix Subscription", amount: -12.99, type: "debit" },
    { date: "Yesterday", description: "Amazon Purchase", amount: -45.20, type: "debit" },
    { date: "2 days ago", description: "Cash Withdrawal", amount: -50.00, type: "debit" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8 animate-fade-in">
        {/* Welcome Section */}
        <div className="mb-8 animate-slide-in-left">
          <h1 className="text-3xl font-bold mb-2">Welcome back, Alex</h1>
          <p className="text-muted-foreground">Here's what's happening with your money today</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Accounts Overview */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">Your accounts</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowBalance(!showBalance)}
                >
                  {showBalance ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  <span className="ml-2">{showBalance ? "Hide" : "Show"} balances</span>
                </Button>
              </div>
              
              <div className="space-y-4">
                {accounts.map((account, index) => (
                  <Card key={index} className="hover:shadow-md transition-all duration-300 hover-lift card-glow animate-scale-in group" style={{animationDelay: `${index * 0.1}s`}}>
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-lg">{account.name}</CardTitle>
                          <CardDescription>
                            {account.type} • {account.sortCode} • {account.accountNumber}
                          </CardDescription>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold">
                            {showBalance ? `£${account.balance.toFixed(2)}` : "••••"}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Available: {showBalance ? `£${account.available.toFixed(2)}` : "••••"}
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" className="hover-scale">View statements</Button>
                        <Button size="sm" variant="outline" className="hover-scale">Transfer money</Button>
                        <Button size="sm" variant="outline" className="hover-scale">Pay bills</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Recent Transactions */}
            <Card className="card-glow animate-fade-in">
              <CardHeader>
                <CardTitle>Recent transactions</CardTitle>
                <CardDescription>Your latest account activity</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {transactions.map((transaction, index) => (
                    <div key={index} className="flex items-center justify-between py-2 border-b last:border-b-0 hover:bg-muted/20 transition-colors duration-200 rounded p-2 hover-lift" style={{animationDelay: `${index * 0.05}s`}}>
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-full ${
                          transaction.type === 'credit' 
                            ? 'bg-green-100 text-green-600' 
                            : 'bg-red-100 text-red-600'
                        }`}>
                          {transaction.type === 'credit' ? (
                            <ArrowDownLeft className="h-4 w-4" />
                          ) : (
                            <ArrowUpRight className="h-4 w-4" />
                          )}
                        </div>
                        <div>
                          <div className="font-medium">{transaction.description}</div>
                          <div className="text-sm text-muted-foreground">{transaction.date}</div>
                        </div>
                      </div>
                      <div className={`font-semibold ${
                        transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {transaction.type === 'credit' ? '+' : '-'}£{Math.abs(transaction.amount).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  View all transactions
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start" variant="outline">
                  <ArrowUpRight className="mr-2 h-4 w-4" />
                  Transfer money
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <CreditCard className="mr-2 h-4 w-4" />
                  Pay bills
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <PiggyBank className="mr-2 h-4 w-4" />
                  Set up savings goal
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  📊 View spending insights
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Your products</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm">
                  <div className="font-medium">Credit Card</div>
                  <div className="text-muted-foreground">£1,200 available</div>
                </div>
                <div className="text-sm">
                  <div className="font-medium">Mortgage</div>
                  <div className="text-muted-foreground">Next payment: £850</div>
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  View all products
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Security center</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Security score</span>
                    <span className="text-sm font-medium text-green-600">Excellent</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{width: "90%"}}></div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    Review settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;