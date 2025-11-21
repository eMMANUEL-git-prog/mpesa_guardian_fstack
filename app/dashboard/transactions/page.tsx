"use client";

import { useEffect, useState } from "react";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { api } from "@/lib/api";
import { Search } from "lucide-react";

interface Transaction {
  id: number;
  trans_id: string;
  trans_amount: number;
  msisdn: string;
  first_name: string;
  last_name: string;
  trans_time: string;
  risk_level?: string;
  fraud_score?: number;
  flagged?: boolean;
}

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const data = await api.getTransactions(1, 50);
        setTransactions(data);
      } catch (error) {
        console.error("Failed to fetch transactions:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  const filteredTransactions = transactions.filter(
    (t) =>
      (t.trans_id?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
      (t.msisdn || "").includes(searchTerm) ||
      `${t.first_name || ""} ${t.last_name || ""}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
  );

  const getRiskBadge = (riskLevel?: string, flagged?: boolean) => {
    if (!riskLevel) return <Badge variant="outline">Unknown</Badge>;
    if (flagged) {
      if (riskLevel === "critical")
        return <Badge className="bg-red-600">Critical</Badge>;
      if (riskLevel === "high")
        return <Badge className="bg-orange-500">High Risk</Badge>;
    }
    if (riskLevel === "medium")
      return <Badge className="bg-yellow-500">Medium</Badge>;
    return <Badge className="bg-green-600">Low Risk</Badge>;
  };

  return (
    <div className="flex h-screen bg-muted/40">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">Transactions</h1>
              <p className="text-muted-foreground">
                View and search all M-Pesa transactions
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>All Transactions</CardTitle>
                <CardDescription>
                  <div className="flex items-center gap-2 mt-2">
                    <Search className="h-4 w-4" />
                    <Input
                      placeholder="Search by transaction ID, phone, or customer name..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="max-w-md"
                    />
                  </div>
                </CardDescription>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div>Loading transactions...</div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left p-2">Transaction ID</th>
                          <th className="text-left p-2">Customer</th>
                          <th className="text-left p-2">Phone</th>
                          <th className="text-right p-2">Amount</th>
                          <th className="text-left p-2">Date</th>
                          <th className="text-left p-2">Risk Level</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredTransactions.map((transaction) => (
                          <tr
                            key={transaction.id}
                            className="border-b hover:bg-muted/50"
                          >
                            <td className="p-2 font-mono text-sm">
                              {transaction.trans_id || "N/A"}
                            </td>
                            <td className="p-2">{`${
                              transaction.first_name || ""
                            } ${transaction.last_name || ""}`}</td>
                            <td className="p-2">
                              {transaction.msisdn || "N/A"}
                            </td>
                            <td className="p-2 text-right font-semibold">
                              KSh {transaction.trans_amount.toLocaleString()}
                            </td>
                            <td className="p-2 text-sm text-muted-foreground">
                              {new Date(
                                transaction.trans_time
                              ).toLocaleString()}
                            </td>
                            <td className="p-2">
                              {getRiskBadge(
                                transaction.risk_level,
                                transaction.flagged
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {filteredTransactions.length === 0 && (
                      <div className="text-center py-8 text-muted-foreground">
                        {searchTerm
                          ? "No transactions found matching your search"
                          : "No transactions yet"}
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
