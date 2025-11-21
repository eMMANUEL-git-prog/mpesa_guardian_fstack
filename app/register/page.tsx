"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api } from "@/lib/api";

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [checkingExistingBusiness, setCheckingExistingBusiness] =
    useState(false);

  // User data
  const [userData, setUserData] = useState({
    email: "",
    password: "",
    full_name: "",
    phone_number: "",
  });

  const [businessData, setBusinessData] = useState({
    business_name: "",
    business_type: "",
    till_number: "",
    paybill_number: "",
  });

  useEffect(() => {
    const checkExistingBusiness = async () => {
      const token = localStorage.getItem("token");
      if (token && step === 2) {
        setCheckingExistingBusiness(true);
        try {
          const business = await api.getBusiness();
          // If business exists, redirect to dashboard
          if (business) {
            router.push("/dashboard");
          }
        } catch (err: any) {
          // If 404, user doesn't have a business yet, continue
          if (err.message.includes("404")) {
            // Continue with business setup
          }
        } finally {
          setCheckingExistingBusiness(false);
        }
      }
    };
    checkExistingBusiness();
  }, [step, router]);

  const handleUserSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await api.register(
        userData.email,
        userData.password,
        userData.full_name,
        userData.phone_number
      );

      // Save token
      localStorage.setItem("token", response.token);
      localStorage.setItem("user", JSON.stringify(response.user));

      // Move to business registration
      setStep(2);
    } catch (err: any) {
      setError(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const handleBusinessSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await api.createBusiness(businessData);

      // Redirect to dashboard
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message || "Failed to create business");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#00a651] to-[#008542] flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            {/* <Shield className="w-12 h-12 text-[#00a651]" /> */}
            <img src="/logo.webp" alt="" className="h-10" />
          </div>
          <CardTitle className="text-2xl">
            {step === 1 ? "Create Account" : "Setup Your Business"}
          </CardTitle>
          <CardDescription>
            {step === 1
              ? "Sign up for M-Pesa Guardian to protect your business"
              : "Tell us about your business to complete registration"}
          </CardDescription>
        </CardHeader>

        <CardContent>
          {error && (
            <div className="bg-destructive/10 text-destructive px-4 py-3 rounded-md mb-4 text-sm">
              {error}
            </div>
          )}

          {checkingExistingBusiness ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">Checking your account...</p>
            </div>
          ) : step === 1 ? (
            <form onSubmit={handleUserSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="full_name">Full Name</Label>
                <Input
                  id="full_name"
                  type="text"
                  required
                  value={userData.full_name}
                  onChange={(e) =>
                    setUserData({ ...userData, full_name: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={userData.email}
                  onChange={(e) =>
                    setUserData({ ...userData, email: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone_number">Phone Number</Label>
                <Input
                  id="phone_number"
                  type="tel"
                  placeholder="254712345678"
                  required
                  value={userData.phone_number}
                  onChange={(e) =>
                    setUserData({ ...userData, phone_number: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  required
                  value={userData.password}
                  onChange={(e) =>
                    setUserData({ ...userData, password: e.target.value })
                  }
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-[#00a651] hover:bg-[#008542]"
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Continue"}
              </Button>

              <p className="text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link href="/login" className="text-[#00a651] hover:underline">
                  Sign in
                </Link>
              </p>
            </form>
          ) : (
            <form onSubmit={handleBusinessSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="business_name">Business Name</Label>
                <Input
                  id="business_name"
                  type="text"
                  required
                  value={businessData.business_name}
                  onChange={(e) =>
                    setBusinessData({
                      ...businessData,
                      business_name: e.target.value,
                    })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="business_type">Business Type</Label>
                <Input
                  id="business_type"
                  type="text"
                  placeholder="e.g., Retail, Services, etc."
                  required
                  value={businessData.business_type}
                  onChange={(e) =>
                    setBusinessData({
                      ...businessData,
                      business_type: e.target.value,
                    })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="till_number">
                  M-Pesa Till Number (Optional)
                </Label>
                <Input
                  id="till_number"
                  type="text"
                  placeholder="123456"
                  value={businessData.till_number}
                  onChange={(e) =>
                    setBusinessData({
                      ...businessData,
                      till_number: e.target.value,
                    })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="paybill_number">
                  M-Pesa Paybill Number (Required)
                </Label>
                <Input
                  id="paybill_number"
                  type="text"
                  placeholder="123456"
                  required
                  value={businessData.paybill_number}
                  onChange={(e) =>
                    setBusinessData({
                      ...businessData,
                      paybill_number: e.target.value,
                    })
                  }
                />
                <p className="text-xs text-muted-foreground">
                  Note: Paybill 174379 is used by demo data
                </p>
              </div>

              <Button
                type="submit"
                className="w-full bg-[#00a651] hover:bg-[#008542]"
                disabled={loading}
              >
                {loading ? "Setting Up..." : "Complete Registration"}
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
