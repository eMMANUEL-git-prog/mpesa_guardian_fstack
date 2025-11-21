"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { api } from "@/lib/api";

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

const getRiskBadge = (riskLevel?: string, flagged?: boolean) => {
  if (!riskLevel) return <Badge variant="outline">Unknown</Badge>;
  if (flagged) {
    if (riskLevel === "critical")
      return <Badge className="bg-risk-critical text-white">Critical</Badge>;
    if (riskLevel === "high")
      return <Badge className="bg-risk-high text-white">High Risk</Badge>;
  }
  if (riskLevel === "medium")
    return <Badge className="bg-risk-medium text-white">Medium</Badge>;
  return <Badge className="bg-risk-low text-white">Low Risk</Badge>;
};

export function RecentTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        console.log("[v0] Fetching recent transactions...");
        const data = await api.getRecentTransactions(10);
        console.log("[v0] Recent transactions received:", data);
        setTransactions(data);
      } catch (error) {
        console.error("[v0] Failed to fetch transactions:", error);
        setTransactions([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  if (loading) {
    return (
      <div className="text-sm text-muted-foreground">
        Loading transactions...
      </div>
    );
  }

  if (transactions.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p>
          No transactions yet. Use the Test Transaction page to create sample
          data.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {transactions.map((transaction) => (
        <div
          key={transaction.id}
          className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
        >
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <p className="font-medium">
                {transaction.first_name} {transaction.last_name}
              </p>
              {getRiskBadge(transaction.risk_level, transaction.flagged)}
            </div>
            <p className="text-sm text-muted-foreground">
              {transaction.msisdn}
            </p>
            <p className="text-xs text-muted-foreground">
              {transaction.trans_id}
            </p>
          </div>

          <div className="text-right">
            <p className="font-bold text-lg">
              KSh {transaction.trans_amount.toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground">
              {new Date(transaction.trans_time).toLocaleTimeString()}
            </p>
            {transaction.fraud_score && (
              <p className="text-xs text-muted-foreground">
                Score:{" "}
                {typeof transaction.fraud_score === "number"
                  ? transaction.fraud_score.toFixed(0)
                  : Number(transaction.fraud_score).toFixed(0)}
                %
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
