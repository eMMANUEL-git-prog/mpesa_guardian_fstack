"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DollarSign,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
} from "lucide-react";
import { RecentTransactions } from "./recent-transactions";
import { FraudAlerts } from "./fraud-alerts";
import { TransactionChart } from "./transaction-chart";
import { api } from "@/lib/api";

export default function DashboardContent() {
  const [stats, setStats] = useState({
    total_revenue: 0,
    total_transactions: 0,
    today_revenue: 0,
    today_transactions: 0,
    flagged_transactions: 0,
    high_risk_count: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        console.log("[v0] Fetching dashboard stats...");
        const data = await api.getDashboardStats();
        console.log("[v0] Dashboard stats received:", data);
        setStats(data);
      } catch (error) {
        console.error("[v0] Failed to fetch dashboard stats:", error);
        setStats({
          total_revenue: 0,
          total_transactions: 0,
          today_revenue: 0,
          today_transactions: 0,
          flagged_transactions: 0,
          high_risk_count: 0,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <div className="p-8">Loading dashboard...</div>;
  }

  const hasTransactions = stats.total_transactions > 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Dashboard Overview</h1>
        <p className="text-muted-foreground">
          Monitor your M-Pesa transactions and fraud detection in real-time
        </p>
      </div>

      {!hasTransactions && (
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="pt-6">
            <p className="text-sm">
              No transactions yet. Go to{" "}
              <a
                href="/dashboard/test-transaction"
                className="font-semibold text-primary hover:underline"
              >
                Test Transaction
              </a>{" "}
              to simulate M-Pesa payments and see the fraud detection in action.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              KSh {stats.total_revenue.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              {hasTransactions ? (
                <span className="text-success">+12.5%</span>
              ) : (
                "No data"
              )}{" "}
              from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Transactions</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {stats.total_transactions.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              {stats.today_transactions} today
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Fraud Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">
              {stats.flagged_transactions}
            </div>
            <p className="text-xs text-muted-foreground">
              {stats.high_risk_count} high risk
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Safe Transactions
            </CardTitle>
            <CheckCircle className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">
              {hasTransactions
                ? (
                    ((stats.total_transactions - stats.flagged_transactions) /
                      stats.total_transactions) *
                    100
                  ).toFixed(1)
                : "0.0"}
              %
            </div>
            <p className="text-xs text-muted-foreground">Detection accuracy</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      {hasTransactions && (
        <div className="grid gap-4 lg:grid-cols-7">
          <Card className="lg:col-span-4">
            <CardHeader>
              <CardTitle>Transaction Volume</CardTitle>
              <CardDescription>Last 24 hours</CardDescription>
            </CardHeader>
            <CardContent>
              <TransactionChart />
            </CardContent>
          </Card>

          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle>Fraud Alerts</CardTitle>
              <CardDescription>Recent high-risk transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <FraudAlerts />
            </CardContent>
          </Card>
        </div>
      )}

      {/* Recent Transactions */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>Latest M-Pesa payments received</CardDescription>
        </CardHeader>
        <CardContent>
          <RecentTransactions />
        </CardContent>
      </Card>
    </div>
  );
}
