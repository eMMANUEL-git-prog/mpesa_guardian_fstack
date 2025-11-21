"use client";

import { useEffect, useState } from "react";
import { AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";

interface FraudAlert {
  id: number;
  trans_id: string;
  trans_amount: number;
  msisdn: string;
  first_name: string;
  last_name: string;
  risk_level: string;
  fraud_score: number;
  detected_at: string;
}

export function FraudAlerts() {
  const [alerts, setAlerts] = useState<FraudAlert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        console.log("[v0] Fetching fraud alerts...");
        const data = await api.getDashboardFraudAlerts(5);
        console.log("[v0] Fraud alerts received:", data);
        setAlerts(data);
      } catch (error) {
        console.error("[v0] Failed to fetch fraud alerts:", error);
        setAlerts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchAlerts();
  }, []);

  if (loading) {
    return (
      <div className="text-sm text-muted-foreground">Loading alerts...</div>
    );
  }

  if (alerts.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p className="text-sm">
          No fraud alerts. All transactions appear safe!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {alerts.map((alert) => (
        <div
          key={alert.id}
          className="p-4 border border-warning/20 rounded-lg bg-warning/5"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-warning mt-1 flex-shrink-0" />
            <div className="flex-1 space-y-2">
              <div className="flex items-center justify-between">
                <p className="font-medium">{`${alert.first_name} ${alert.last_name}`}</p>
                <Badge
                  className={
                    alert.risk_level === "critical"
                      ? "bg-risk-critical text-white"
                      : "bg-risk-high text-white"
                  }
                >
                  {alert.risk_level === "critical" ? "Critical" : "High Risk"}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">{alert.msisdn}</p>
              <p className="text-sm">
                <span className="font-semibold">
                  KSh {alert.trans_amount.toLocaleString()}
                </span>
                <span className="text-muted-foreground ml-2">
                  • Score: {Number(alert.fraud_score).toFixed(0)}%
                </span>
              </p>
              <p className="text-xs text-muted-foreground">
                Detected at {new Date(alert.detected_at).toLocaleString()}
              </p>
              <Button
                size="sm"
                variant="outline"
                className="w-full mt-2 bg-transparent"
              >
                Review Alert
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
