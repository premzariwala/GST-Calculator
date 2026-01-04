import { useState, useEffect } from "react";
import { Calculator, RefreshCcw, Percent, IndianRupee, ArrowRight, Info } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

type GSTType = "exclusive" | "inclusive";

interface CalculationResult {
  netAmount: number;
  gstAmount: number;
  totalAmount: number;
}

export function GSTCalculator() {
  const [amount, setAmount] = useState<string>("");
  const [rate, setRate] = useState<number>(18);
  const [type, setType] = useState<GSTType>("exclusive");
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [customRate, setCustomRate] = useState<boolean>(false);

  // Standard GST slabs in India
  const rates = [5, 12, 18, 28];

  useEffect(() => {
    calculateGST();
  }, [amount, rate, type]);

  const calculateGST = () => {
    const principal = parseFloat(amount);
    if (isNaN(principal) || principal === 0) {
      setResult(null);
      return;
    }

    let net = 0;
    let gst = 0;
    let total = 0;

    if (type === "exclusive") {
      gst = (principal * rate) / 100;
      total = principal + gst;
      net = principal;
    } else {
      gst = principal - (principal * (100 / (100 + rate)));
      net = principal - gst;
      total = principal;
    }

    setResult({
      netAmount: net,
      gstAmount: gst,
      totalAmount: total,
    });
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(val);
  };

  return (
    <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Input Section */}
      <Card className="lg:col-span-7 shadow-xl border-border/50 bg-card/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <Calculator className="w-6 h-6 text-primary" />
            GST Calculator
          </CardTitle>
          <CardDescription>
            Calculate Goods & Service Tax for your business instantly.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          
          {/* Amount Input */}
          <div className="space-y-3">
            <Label htmlFor="amount" className="text-base font-medium">Total Amount</Label>
            <div className="relative group">
              <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input
                id="amount"
                type="number"
                placeholder="0.00"
                className="pl-10 h-14 text-lg font-mono tracking-tight bg-background/50 focus:bg-background transition-all border-border/50 hover:border-primary/30 focus:border-primary focus:ring-4 focus:ring-primary/10 shadow-sm"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                data-testid="input-amount"
              />
            </div>
          </div>

          {/* Tax Type Toggle */}
          <div className="space-y-3">
            <Label className="text-base font-medium">Tax Type</Label>
            <div className="grid grid-cols-2 p-1 bg-muted/50 rounded-lg border border-border/50">
              <button
                onClick={() => setType("exclusive")}
                className={cn(
                  "py-2.5 px-4 rounded-md text-sm font-medium transition-all duration-200",
                  type === "exclusive" 
                    ? "bg-primary text-primary-foreground shadow-md" 
                    : "text-muted-foreground hover:bg-background/50"
                )}
                data-testid="btn-exclusive"
              >
                Exclusive of GST
              </button>
              <button
                onClick={() => setType("inclusive")}
                className={cn(
                  "py-2.5 px-4 rounded-md text-sm font-medium transition-all duration-200",
                  type === "inclusive" 
                    ? "bg-primary text-primary-foreground shadow-md" 
                    : "text-muted-foreground hover:bg-background/50"
                )}
                data-testid="btn-inclusive"
              >
                Inclusive of GST
              </button>
            </div>
            <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-2">
              <Info className="w-3.5 h-3.5" />
              {type === "exclusive" 
                ? "Add GST to the base amount" 
                : "Calculate GST included in the total"}
            </p>
          </div>

          {/* GST Rate Selection */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <Label className="text-base font-medium">GST Rate</Label>
              <span className="text-2xl font-display font-bold text-primary">{rate}%</span>
            </div>
            
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
              {rates.map((r) => (
                <button
                  key={r}
                  onClick={() => { setRate(r); setCustomRate(false); }}
                  className={cn(
                    "h-12 rounded-xl border font-display font-medium text-lg transition-all hover:scale-105 active:scale-95",
                    rate === r && !customRate
                      ? "border-primary bg-primary/10 text-primary ring-2 ring-primary/20"
                      : "border-border bg-background hover:border-primary/50 text-muted-foreground"
                  )}
                  data-testid={`rate-${r}`}
                >
                  {r}%
                </button>
              ))}
              <button
                 onClick={() => setCustomRate(true)}
                 className={cn(
                  "h-12 rounded-xl border font-medium text-sm transition-all hover:scale-105 active:scale-95",
                  customRate
                    ? "border-primary bg-primary/10 text-primary ring-2 ring-primary/20"
                    : "border-border bg-background hover:border-primary/50 text-muted-foreground"
                )}
              >
                Custom
              </button>
            </div>

            {/* Custom Rate Slider */}
            {customRate && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="pt-4 px-2"
              >
                <Slider
                  defaultValue={[rate]}
                  max={100}
                  step={0.1}
                  onValueChange={(vals) => setRate(vals[0])}
                  className="w-full"
                />
              </motion.div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Results Section */}
      <div className="lg:col-span-5 space-y-6">
        <AnimatePresence mode="wait">
          {result ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Main Total Card */}
              <Card className="bg-gradient-to-br from-primary to-blue-600 text-white border-none shadow-2xl overflow-hidden relative">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  <Percent className="w-32 h-32 rotate-12" />
                </div>
                <CardHeader className="relative z-10 pb-2">
                  <CardTitle className="text-blue-100 font-medium text-sm uppercase tracking-wider">Total Amount</CardTitle>
                </CardHeader>
                <CardContent className="relative z-10">
                  <div className="text-4xl sm:text-5xl font-display font-bold tracking-tight">
                    {formatCurrency(result.totalAmount)}
                  </div>
                  <div className="mt-4 pt-4 border-t border-white/20 flex justify-between items-center text-blue-50">
                    <span className="text-sm">Rate Applied</span>
                    <span className="font-mono font-medium">{rate}%</span>
                  </div>
                </CardContent>
              </Card>

              {/* Breakdown Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Card className="border-border/50 shadow-sm hover:shadow-md transition-shadow">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Net Amount</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-display font-semibold text-foreground">
                      {formatCurrency(result.netAmount)}
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="border-emerald-500/20 bg-emerald-50/50 dark:bg-emerald-950/20 shadow-sm hover:shadow-md transition-shadow">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-emerald-600 dark:text-emerald-400">GST Amount</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-display font-semibold text-emerald-700 dark:text-emerald-300">
                      +{formatCurrency(result.gstAmount)}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Summary Text */}
              <div className="bg-muted/30 rounded-lg p-4 text-sm text-muted-foreground leading-relaxed border border-border/50">
                <p>
                  For a net amount of <span className="font-semibold text-foreground">{formatCurrency(result.netAmount)}</span>, 
                  GST at <span className="font-semibold text-foreground">{rate}%</span> adds <span className="font-semibold text-emerald-600 dark:text-emerald-400">{formatCurrency(result.gstAmount)}</span> 
                  to make a total of <span className="font-semibold text-foreground">{formatCurrency(result.totalAmount)}</span>.
                </p>
              </div>

            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="h-full min-h-[300px] flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-border rounded-xl bg-card/30"
            >
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                <Calculator className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-medium text-foreground mb-2">Ready to Calculate</h3>
              <p className="text-muted-foreground max-w-xs mx-auto">
                Enter an amount and select a tax rate to see the detailed breakdown.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
