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
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { api } from "@/lib/api";

export default function SettingsPage() {
  const [business, setBusiness] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBusiness = async () => {
      try {
        const data = await api.getBusiness();
        setBusiness(data);
      } catch (error) {
        console.error("Failed to fetch business:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBusiness();
  }, []);

  if (loading) {
    return (
      <div className="flex h-screen bg-muted/40">
        <DashboardSidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <DashboardHeader />
          <main className="flex-1 overflow-y-auto p-6">
            <div>Loading settings...</div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-muted/40">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-2xl space-y-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">Settings</h1>
              <p className="text-muted-foreground">
                Manage your business profile and M-Pesa integration
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Business Information</CardTitle>
                <CardDescription>
                  Your registered business details
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Business Name</Label>
                  <Input value={business?.business_name || ""} disabled />
                </div>

                <div className="space-y-2">
                  <Label>Business Type</Label>
                  <Input value={business?.business_type || ""} disabled />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Paybill Number</Label>
                    <Input
                      value={business?.paybill_number || "Not set"}
                      disabled
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Till Number</Label>
                    <Input
                      value={business?.till_number || "Not set"}
                      disabled
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>M-Pesa Integration</CardTitle>
                <CardDescription>
                  Sandbox environment configuration
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-lg bg-muted p-4 space-y-2 text-sm">
                  <div>
                    <strong>Environment:</strong> Sandbox (Test Mode)
                  </div>
                  <div>
                    <strong>Callback URL:</strong> Configured for local testing
                    with ngrok
                  </div>
                  <div>
                    <strong>Status:</strong>{" "}
                    <span className="text-green-600">Active</span>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground">
                  To switch to production, update your environment variables in
                  the backend .env file with live M-Pesa credentials.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Account Information</CardTitle>
                <CardDescription>User account details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input
                    value={localStorage.getItem("userEmail") || ""}
                    disabled
                  />
                </div>

                <Button variant="outline" className="w-full bg-transparent">
                  Change Password
                </Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
