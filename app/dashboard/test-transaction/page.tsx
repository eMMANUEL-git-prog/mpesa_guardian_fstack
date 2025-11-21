"use client";

import type React from "react";

import { useState } from "react";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertCircle, CheckCircle2, Smartphone } from "lucide-react";

export default function TestTransactionPage() {
  const [c2bFormData, setC2bFormData] = useState({
    TransID: `TEST${Date.now()}`,
    TransAmount: "1000",
    MSISDN: "254712345678",
    FirstName: "John",
    MiddleName: "Doe",
    LastName: "Smith",
  });

  const [stkFormData, setStkFormData] = useState({
    phoneNumber: "254708374149",
    amount: "1000",
    accountReference: "INV001",
    transactionDesc: "Test Payment",
  });

  const [c2bLoading, setC2bLoading] = useState(false);
  const [stkLoading, setStkLoading] = useState(false);
  const [c2bResult, setC2bResult] = useState<{
    success: boolean;
    message: string;
  } | null>(null);
  const [stkResult, setStkResult] = useState<any>(null);
  const [checkoutRequestId, setCheckoutRequestId] = useState("");

  const handleC2bSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setC2bLoading(true);
    setC2bResult(null);

    try {
      const response = await fetch("http://localhost:3001/api/mpesa/callback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          TransactionType: "Pay Bill",
          TransID: c2bFormData.TransID,
          TransTime: new Date()
            .toISOString()
            .replace(/[^0-9]/g, "")
            .slice(0, 14),
          TransAmount: c2bFormData.TransAmount,
          BusinessShortCode: "174379",
          BillRefNumber: "TestAccount",
          InvoiceNumber: "",
          OrgAccountBalance: "",
          ThirdPartyTransID: "",
          MSISDN: c2bFormData.MSISDN,
          FirstName: c2bFormData.FirstName,
          MiddleName: c2bFormData.MiddleName,
          LastName: c2bFormData.LastName,
        }),
      });

      if (response.ok) {
        setC2bResult({
          success: true,
          message:
            "Test transaction created successfully! Check the dashboard for fraud analysis.",
        });
        // Reset transaction ID for next test
        setC2bFormData({ ...c2bFormData, TransID: `TEST${Date.now()}` });
      } else {
        const error = await response.json();
        setC2bResult({
          success: false,
          message: error.error || "Failed to create transaction",
        });
      }
    } catch (error) {
      setC2bResult({
        success: false,
        message: "Network error. Make sure the backend is running.",
      });
    } finally {
      setC2bLoading(false);
    }
  };

  const handleStkPush = async (e: React.FormEvent) => {
    e.preventDefault();
    setStkLoading(true);
    setStkResult(null);

    try {
      const response = await fetch("http://localhost:3001/api/mpesa/stk-push", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(stkFormData),
      });

      const data = await response.json();

      if (response.ok && data.ResponseCode === "0") {
        setStkResult({
          success: true,
          message:
            "STK Push sent successfully! The customer will receive a payment prompt.",
          data: data,
        });
        setCheckoutRequestId(data.CheckoutRequestID);
      } else {
        setStkResult({
          success: false,
          message:
            data.errorMessage ||
            data.ResponseDescription ||
            "Failed to initiate STK push",
          data: data,
        });
      }
    } catch (error) {
      setStkResult({
        success: false,
        message: "Network error. Make sure the backend is running.",
      });
    } finally {
      setStkLoading(false);
    }
  };

  const handleQueryStatus = async () => {
    if (!checkoutRequestId) return;

    setStkLoading(true);

    try {
      const response = await fetch(
        "http://localhost:3001/api/mpesa/stk-query",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ checkoutRequestId }),
        }
      );

      const data = await response.json();
      setStkResult({
        success: data.ResultCode === "0",
        message:
          data.ResultCode === "0"
            ? "Payment completed successfully!"
            : data.ResultDesc || "Payment still pending or failed",
        data: data,
      });
    } catch (error) {
      setStkResult({
        success: false,
        message: "Failed to query status",
      });
    } finally {
      setStkLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-muted/40">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-2xl space-y-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">Test Transaction</h1>
              <p className="text-muted-foreground">
                Simulate M-Pesa transactions to test fraud detection
              </p>
            </div>

            <Tabs defaultValue="c2b" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="c2b">C2B Simulation</TabsTrigger>
                <TabsTrigger value="stk">STK Push</TabsTrigger>
              </TabsList>

              <TabsContent value="c2b">
                <Card>
                  <CardHeader>
                    <CardTitle>Create Test Transaction</CardTitle>
                    <CardDescription>
                      This will simulate an M-Pesa callback and trigger the
                      fraud detection engine
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleC2bSubmit} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="TransID">Transaction ID</Label>
                        <Input
                          id="TransID"
                          value={c2bFormData.TransID}
                          onChange={(e) =>
                            setC2bFormData({
                              ...c2bFormData,
                              TransID: e.target.value,
                            })
                          }
                          required
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="TransAmount">Amount (KSh)</Label>
                          <Input
                            id="TransAmount"
                            type="number"
                            value={c2bFormData.TransAmount}
                            onChange={(e) =>
                              setC2bFormData({
                                ...c2bFormData,
                                TransAmount: e.target.value,
                              })
                            }
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="MSISDN">Phone Number</Label>
                          <Input
                            id="MSISDN"
                            value={c2bFormData.MSISDN}
                            onChange={(e) =>
                              setC2bFormData({
                                ...c2bFormData,
                                MSISDN: e.target.value,
                              })
                            }
                            placeholder="254712345678"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="FirstName">First Name</Label>
                          <Input
                            id="FirstName"
                            value={c2bFormData.FirstName}
                            onChange={(e) =>
                              setC2bFormData({
                                ...c2bFormData,
                                FirstName: e.target.value,
                              })
                            }
                            required
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="MiddleName">Middle Name</Label>
                          <Input
                            id="MiddleName"
                            value={c2bFormData.MiddleName}
                            onChange={(e) =>
                              setC2bFormData({
                                ...c2bFormData,
                                MiddleName: e.target.value,
                              })
                            }
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="LastName">Last Name</Label>
                          <Input
                            id="LastName"
                            value={c2bFormData.LastName}
                            onChange={(e) =>
                              setC2bFormData({
                                ...c2bFormData,
                                LastName: e.target.value,
                              })
                            }
                            required
                          />
                        </div>
                      </div>

                      <Button
                        type="submit"
                        disabled={c2bLoading}
                        className="w-full"
                      >
                        {c2bLoading
                          ? "Creating Transaction..."
                          : "Create Test Transaction"}
                      </Button>
                    </form>

                    {c2bResult && (
                      <div
                        className={`mt-4 p-4 rounded-lg flex items-start gap-3 ${
                          c2bResult.success
                            ? "bg-green-50 text-green-800 border border-green-200"
                            : "bg-red-50 text-red-800 border border-red-200"
                        }`}
                      >
                        {c2bResult.success ? (
                          <CheckCircle2 className="h-5 w-5 flex-shrink-0 mt-0.5" />
                        ) : (
                          <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                        )}
                        <p>{c2bResult.message}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="stk">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Smartphone className="h-5 w-5" />
                      STK Push (Lipa Na M-Pesa)
                    </CardTitle>
                    <CardDescription>
                      Send a payment prompt directly to the customer's phone
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleStkPush} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="stkPhone">Phone Number</Label>
                          <Input
                            id="stkPhone"
                            value={stkFormData.phoneNumber}
                            onChange={(e) =>
                              setStkFormData({
                                ...stkFormData,
                                phoneNumber: e.target.value,
                              })
                            }
                            placeholder="254708374149"
                            required
                          />
                          <p className="text-xs text-muted-foreground">
                            Sandbox test number: 254708374149
                          </p>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="stkAmount">Amount (KSh)</Label>
                          <Input
                            id="stkAmount"
                            type="number"
                            value={stkFormData.amount}
                            onChange={(e) =>
                              setStkFormData({
                                ...stkFormData,
                                amount: e.target.value,
                              })
                            }
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="accountRef">Account Reference</Label>
                        <Input
                          id="accountRef"
                          value={stkFormData.accountReference}
                          onChange={(e) =>
                            setStkFormData({
                              ...stkFormData,
                              accountReference: e.target.value,
                            })
                          }
                          placeholder="INV001, Order123, etc."
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="transDesc">
                          Transaction Description
                        </Label>
                        <Input
                          id="transDesc"
                          value={stkFormData.transactionDesc}
                          onChange={(e) =>
                            setStkFormData({
                              ...stkFormData,
                              transactionDesc: e.target.value,
                            })
                          }
                          placeholder="Payment for goods/services"
                        />
                      </div>

                      <div className="flex gap-2">
                        <Button
                          type="submit"
                          disabled={stkLoading}
                          className="flex-1"
                        >
                          {stkLoading ? "Processing..." : "Initiate STK Push"}
                        </Button>
                        {checkoutRequestId && (
                          <Button
                            type="button"
                            variant="outline"
                            onClick={handleQueryStatus}
                            disabled={stkLoading}
                          >
                            Query Status
                          </Button>
                        )}
                      </div>
                    </form>

                    {stkResult && (
                      <div
                        className={`mt-4 p-4 rounded-lg ${
                          stkResult.success
                            ? "bg-green-50 text-green-800 border border-green-200"
                            : "bg-red-50 text-red-800 border border-red-200"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          {stkResult.success ? (
                            <CheckCircle2 className="h-5 w-5 flex-shrink-0 mt-0.5" />
                          ) : (
                            <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                          )}
                          <div className="flex-1">
                            <p className="font-medium">{stkResult.message}</p>
                            {stkResult.data && (
                              <div className="mt-2 text-sm">
                                <p>
                                  <strong>Merchant Request ID:</strong>{" "}
                                  {stkResult.data.MerchantRequestID}
                                </p>
                                {stkResult.data.CheckoutRequestID && (
                                  <p>
                                    <strong>Checkout Request ID:</strong>{" "}
                                    {stkResult.data.CheckoutRequestID}
                                  </p>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            <Card>
              <CardHeader>
                <CardTitle>Tips for Testing Fraud Detection</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div>
                  <strong>High-value transactions:</strong> Try amounts over
                  50,000 KSh to trigger amount-based flags
                </div>
                <div>
                  <strong>Rapid transactions:</strong> Submit multiple
                  transactions quickly from the same phone number
                </div>
                <div>
                  <strong>Round amounts:</strong> Use round numbers like 10,000
                  or 50,000
                </div>
                <div>
                  <strong>Late-night transactions:</strong> The system detects
                  unusual timing patterns
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
