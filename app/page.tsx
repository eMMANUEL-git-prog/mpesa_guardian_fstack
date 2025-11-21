import Link from "next/link";
import { Shield, TrendingUp, Bell, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#00a651] to-[#008542]">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center text-white mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            {/* <Shield className="w-16 h-16" /> */}
            <img src="/logo.webp" alt="" className="h-20" />
            <h1 className="text-5xl font-bold">M-Pesa Guardian</h1>
          </div>
          <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
            AI-powered fraud detection for M-Pesa transactions. Protect your
            business with real-time intelligence and analytics.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/register">
              <Button
                size="lg"
                className="bg-white text-[#00a651] hover:bg-white/90"
              >
                Get Started
              </Button>
            </Link>
            <Link href="/login">
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent text-white border-white hover:bg-white/10"
              >
                Sign In
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          <Card className="bg-white/95 backdrop-blur border-0">
            <CardHeader>
              <Shield className="w-10 h-10 text-[#00a651] mb-2" />
              <CardTitle>Real-time Protection</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Instant fraud detection on every M-Pesa transaction as it
                happens
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-white/95 backdrop-blur border-0">
            <CardHeader>
              <TrendingUp className="w-10 h-10 text-[#00a651] mb-2" />
              <CardTitle>AI-Powered Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Machine learning algorithms detect suspicious patterns and
                anomalies
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-white/95 backdrop-blur border-0">
            <CardHeader>
              <Bell className="w-10 h-10 text-[#00a651] mb-2" />
              <CardTitle>Smart Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Get notified immediately when high-risk transactions are
                detected
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="bg-white/95 backdrop-blur border-0">
            <CardHeader>
              <BarChart3 className="w-10 h-10 text-[#00a651] mb-2" />
              <CardTitle>Business Intelligence</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Comprehensive dashboards with insights on transactions and
                customers
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/20 mt-16 py-8">
        <div className="container mx-auto px-4 text-center text-white/80">
          <p>&copy; 2025 M-Pesa Guardian. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
