"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Mail, MailSearch, CheckCircle2, XCircle, AlertTriangle, Loader2, SearchX } from "lucide-react";

type ValidationStatus = "idle" | "valid" | "invalid" | "suspicious" | "low-quality";

interface ValidationResult {
  status: ValidationStatus;
  message: string;
}

const DISPOSABLE_DOMAINS = [
  "mailinator.com",
  "guerrillamail.com",
  "tempmail.com",
  "yopmail.com",
];

const SUSPICIOUS_TLDS = [
    "xyz", "info", "bid", "top", "online", "club"
];

export default function Home() {
  const [email, setEmail] = useState("");
  const [result, setResult] = useState<ValidationResult>({ status: "idle", message: "" });
  const [isLoading, setIsLoading] = useState(false);

  const handleVerify = () => {
    if (!email) return;
    
    setResult({ status: 'idle', message: '' });
    setIsLoading(true);

    setTimeout(() => {
      const emailRegex = new RegExp(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );

      if (!emailRegex.test(email.toLowerCase())) {
        setResult({
          status: "invalid",
          message: "Error: Invalid email format. Please check the address.",
        });
      } else {
        const [localPart, domain] = email.split("@");
        if (DISPOSABLE_DOMAINS.includes(domain.toLowerCase())) {
          setResult({
            status: "suspicious",
            message: "⚠️ Disposable Spam",
          });
        } else {
          // Heuristic checks
          const tld = domain.substring(domain.lastIndexOf('.') + 1);
          const numericChars = localPart.match(/\d/g) || [];
          const numericRatio = numericChars.length / localPart.length;

          if (localPart.length < 4) {
             setResult({
                status: "low-quality",
                message: "🔎 Low Quality Heuristics Flagged (short username)",
             });
          } else if (numericRatio > 0.8) {
             setResult({
                status: "low-quality",
                message: "🔎 Low Quality Heuristics Flagged (mostly numeric username)",
             });
          } else if (SUSPICIOUS_TLDS.includes(tld.toLowerCase())) {
             setResult({
                status: "low-quality",
                message: "🔎 Low Quality Heuristics Flagged (suspicious TLD)",
             });
          } else {
            setResult({
              status: "valid",
              message: "Syntax Valid. Domain appears to be clean.",
            });
          }
        }
      }
      setIsLoading(false);
    }, 500);
  };
  
  const getResultComponent = () => {
    if (isLoading) return null;

    switch (result.status) {
      case "valid":
        return (
          <Alert variant="default" className="border-green-500/50 text-green-700 dark:border-green-500/60 dark:text-green-400 [&>svg]:text-green-700 dark:[&>svg]:text-green-400">
            <CheckCircle2 className="h-4 w-4" />
            <AlertTitle className="font-bold">Valid Email</AlertTitle>
            <AlertDescription>{result.message}</AlertDescription>
          </Alert>
        );
      case "invalid":
        return (
          <Alert variant="destructive">
            <XCircle className="h-4 w-4" />
            <AlertTitle className="font-bold">Invalid Format</AlertTitle>
            <AlertDescription>{result.message}</AlertDescription>
          </Alert>
        );
      case "suspicious":
        return (
          <Alert variant="default" className="border-yellow-500/50 text-yellow-700 dark:border-yellow-500/60 dark:text-yellow-400 [&>svg]:text-yellow-700 dark:[&_svg]:text-yellow-400">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle className="font-bold">Disposable Spam</AlertTitle>
            <AlertDescription>{result.message}</AlertDescription>
          </Alert>
        );
      case "low-quality":
        return (
          <Alert variant="default" className="border-purple-500/50 text-purple-700 dark:border-purple-500/60 dark:text-purple-400 [&>svg]:text-purple-700 dark:[&_svg]:text-purple-400">
            <SearchX className="h-4 w-4" />
            <AlertTitle className="font-bold">Low Quality</AlertTitle>
            <AlertDescription>{result.message}</AlertDescription>
          </Alert>
        );
      default:
        return null;
    }
  };

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg animate-in fade-in-50 zoom-in-95 duration-500">
        <CardHeader className="text-center p-6">
          <div className="flex justify-center items-center mb-4">
             <MailSearch size={48} className="text-primary" strokeWidth={1.5} />
          </div>
          <CardTitle className="text-2xl font-bold font-headline">TempMail Detective</CardTitle>
          <CardDescription className="pt-1">Check if an email is from a disposable provider.</CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={(e) => { e.preventDefault(); handleVerify(); }} className="space-y-6">
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="email"
                placeholder="you@example.com"
                className="pl-10 text-base h-12"
                value={email}
                onChange={(e) => {
                    setEmail(e.target.value);
                    if (result.status !== 'idle') {
                        setResult({ status: 'idle', message: '' });
                    }
                }}
                required
              />
            </div>
            <Button type="submit" className="w-full h-12 text-base font-semibold bg-accent hover:bg-accent/90 text-accent-foreground" disabled={isLoading}>
               {isLoading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : null}
               {isLoading ? 'Verifying...' : 'Verify Email'}
            </Button>
          </form>
          <div className="pt-6 min-h-[96px] flex items-center justify-center">
              {result.status !== 'idle' &&
                <div className="w-full animate-in fade-in-50 duration-500">
                    {getResultComponent()}
                </div>
              }
          </div>
        </CardContent>
      </Card>
      <footer className="text-center mt-8 text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} TempMail Detective.</p>
      </footer>
    </main>
  );
}
