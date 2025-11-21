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
import { Badge } from "@/components/ui/badge";
import { api } from "@/lib/api";
import { AlertTriangle, Shield } from "lucide-react";

interface FraudAlert {
  id: number;
  trans_id: string;
  trans_amount: number;
  msisdn: string;
  first_name: string;
  last_name: string;
  trans_time: string;
  risk_level: string;
  fraud_score: number;
  flagged: boolean;
  detected_at: string;
}

export default function FraudPage() {
  const [alerts, setAlerts] = useState<FraudAlert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const data = await api.getFraudAlerts(1, 50);
        setAlerts(data);
      } catch (error) {
        console.error("Failed to fetch fraud alerts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAlerts();
  }, []);

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case "critical":
        return "bg-red-600";
      case "high":
        return "bg-orange-500";
      case "medium":
        return "bg-yellow-500";
      default:
        return "bg-green-600";
    }
  };

  return (
    <div className="flex h-screen bg-muted/40">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">Fraud Detection</h1>
              <p className="text-muted-foreground">
                Monitor and review flagged transactions
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Total Alerts
                  </CardTitle>
                  <AlertTriangle className="h-4 w-4 text-warning" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{alerts.length}</div>
                  <p className="text-xs text-muted-foreground">
                    Flagged transactions
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    High Risk
                  </CardTitle>
                  <AlertTriangle className="h-4 w-4 text-destructive" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-destructive">
                    {
                      alerts.filter(
                        (a) =>
                          a.risk_level === "high" || a.risk_level === "critical"
                      ).length
                    }
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Requires attention
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Detection Rate
                  </CardTitle>
                  <Shield className="h-4 w-4 text-success" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-success">98.5%</div>
                  <p className="text-xs text-muted-foreground">AI accuracy</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Fraud Alerts</CardTitle>
                <CardDescription>
                  Transactions flagged by the AI fraud detection engine
                </CardDescription>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div>Loading fraud alerts...</div>
                ) : alerts.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Shield className="h-12 w-12 mx-auto mb-4 text-success" />
                    <p>No fraud alerts. All transactions appear safe.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {alerts.map((alert) => (
                      <div
                        key={alert.id}
                        className="border rounded-lg p-4 space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-semibold">{`${alert.first_name} ${alert.last_name}`}</div>
                            <div className="text-sm text-muted-foreground">
                              {alert.msisdn}
                            </div>
                          </div>
                          <Badge className={getRiskColor(alert.risk_level)}>
                            {alert.risk_level.toUpperCase()} -{" "}
                            {alert.fraud_score}%
                          </Badge>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">
                              Amount:{" "}
                            </span>
                            <span className="font-semibold">
                              KSh {alert.trans_amount.toLocaleString()}
                            </span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">
                              Transaction ID:{" "}
                            </span>
                            <span className="font-mono text-xs">
                              {alert.trans_id}
                            </span>
                          </div>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Detected at{" "}
                          {new Date(alert.detected_at).toLocaleString()}
                        </div>
                      </div>
                    ))}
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
