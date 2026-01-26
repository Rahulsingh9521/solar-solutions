import { Navbar } from "@/components/Navbar";
import { Link } from "wouter";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { 
  Sun, DollarSign, Zap, PiggyBank, Briefcase, Home, MapPin, Smartphone, ReceiptIndianRupee 
} from "lucide-react";
import { motion } from "framer-motion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { cn } from "@/lib/utils";

interface CalculatorFormData {
  zipCode: string;
  state: string;
  monthlyBill: number;
  roofArea?: number;
  phone: string;
  isWhatsapp: boolean;
  type: "Residential" | "Commercial";
}

const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", 
  "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", 
  "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", 
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", 
  "West Bengal", "Delhi"
];

export default function Calculator() {
  const [result, setResult] = useState<{ 
    size: number; 
    savings: number; 
    units: number; 
    subsidy: number;
    netCost: number;
  } | null>(null);

  const form = useForm<CalculatorFormData>({
    defaultValues: {
      zipCode: "",
      state: "",
      monthlyBill: 0,
      roofArea: undefined,
      phone: "",
      isWhatsapp: false,
      type: "Residential"
    }
  });

  const onSubmit = (data: CalculatorFormData) => {
    // Static Calculation Logic for Mockup
    // Avg Tariff: ₹8/kWh
    const tariff = 8;
    const monthlyUnits = data.monthlyBill / tariff;
    const productionPerKW = 120; // 120 units per kW per month
    
    // System Size
    const systemSize = Math.round((monthlyUnits / productionPerKW) * 10) / 10;
    
    // Annual Savings = Monthly Bill * 12 (approx)
    const annualSavings = Math.round(data.monthlyBill * 12); 
    
    // Mock Subsidy (e.g., ₹30k/kW up to 2kW, then ₹18k/kW, capped at 3kW residential)
    // Simplified for demo:
    const subsidy = data.type === "Residential" ? Math.min(78000, systemSize * 18000 + 12000) : 0; 
    
    // Mock Net Cost (Approx ₹50k/kW install cost - subsidy)
    const totalCost = systemSize * 50000;
    const netCost = Math.max(0, totalCost - subsidy);

    setResult({
      size: systemSize,
      savings: annualSavings,
      units: Math.round(monthlyUnits),
      subsidy: Math.round(subsidy),
      netCost: Math.round(netCost)
    });
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar variant="light" />
      
      <div className="container mx-auto px-4 max-w-6xl pt-32 pb-20">
        
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-secondary font-display">
            zunsolar Solar Calculator
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
          
          {/* Left Column: Input Form */}
          <div className="space-y-8">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                
                {/* Residential / Commercial Toggle */}
                <FormField
                  control={form.control}
                  name="type"
                  render={({ field }) => (
                     <Tabs 
                       defaultValue="Residential" 
                       onValueChange={(val) => field.onChange(val)} 
                       className="w-full"
                     >
                      <TabsList className="grid w-full grid-cols-2 h-12 bg-white border border-input rounded-full p-1">
                        <TabsTrigger 
                          value="Residential" 
                          className="rounded-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-muted-foreground text-base h-full"
                        >
                          <Home className="w-4 h-4 mr-2" /> Residential
                        </TabsTrigger>
                        <TabsTrigger 
                          value="Commercial"
                          className="rounded-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-muted-foreground text-base h-full"
                        >
                           <Briefcase className="w-4 h-4 mr-2" /> Commercial
                        </TabsTrigger>
                      </TabsList>
                    </Tabs>
                  )}
                />

                {/* Form Fields - using pure input with icons wrapper for look */}
                <div className="space-y-4">
                  
                  {/* PIN Code */}
                  <FormField
                    control={form.control}
                    name="zipCode"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <div className="relative">
                            <MapPin className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                            <Input placeholder="PIN Code" className="pl-10 h-11 border-input rounded-xl" {...field} />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* State Select */}
                  <FormField
                    control={form.control}
                    name="state"
                    render={({ field }) => (
                      <FormItem>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="h-11 rounded-xl border-input pl-10 relative">
                              <ReceiptIndianRupee className="absolute left-3 top-3 h-5 w-5 text-muted-foreground opacity-0" /> {/* Spacer */}
                              <div className="absolute left-3 top-3 h-5 w-5 text-muted-foreground flex items-center justify-center">
                                {/* SVG or Icon for State/Map could go here, using generic 'Map' or just text alignment */}
                                <MapPin className="h-5 w-5 text-muted-foreground" />
                              </div>
                              <SelectValue placeholder="-- Select State --" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {INDIAN_STATES.map(s => (
                              <SelectItem key={s} value={s}>{s}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Average Monthly Bill */}
                  <FormField
                    control={form.control}
                    name="monthlyBill"
                    rules={{ required: "Required", min: 1 }}
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <div className="relative">
                            <ReceiptIndianRupee className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                            <Input 
                              type="number" 
                              placeholder="Average Monthly Bill" 
                              className="pl-10 h-11 border-input rounded-xl" 
                              {...field}
                              onChange={e => field.onChange(Number(e.target.value))}
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Rooftop Area */}
                  <FormField
                    control={form.control}
                    name="roofArea"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <div className="relative">
                            <Home className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                            <Input 
                              type="number" 
                              placeholder="Rooftop Area (in sq. ft.)" 
                              className="pl-10 h-11 border-input rounded-xl" 
                              {...field}
                              onChange={e => field.onChange(Number(e.target.value))}
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Mobile Number */}
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <div className="relative">
                            <Smartphone className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                            <Input type="tel" placeholder="Mobile Number" className="pl-10 h-11 border-input rounded-xl" {...field} />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                </div>

                {/* Checkbox */}
                <FormField
                  control={form.control}
                  name="isWhatsapp"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md p-2">
                      <FormControl>
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} className="data-[state=checked]:bg-primary border-primary" />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <label
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-secondary font-bold"
                        >
                          We can get in touch over WhatsApp!
                        </label>
                      </div>
                    </FormItem>
                  )}
                />

                <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 text-white rounded-full h-12 text-lg">
                  Calculate
                </Button>

              </form>
            </Form>
          </div>

          {/* Right Column: Results */}
          <div className="space-y-6">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Recommended System Size */}
                <div className="bg-primary rounded-xl p-6 text-white min-h-[140px] flex flex-col justify-between shadow-lg">
                  <div className="flex items-start space-x-3">
                    <Sun className="w-8 h-8 opacity-90" />
                    <div>
                      <p className="font-medium text-sm text-white/90">Recommended <br/> System Size</p>
                    </div>
                  </div>
                  <p className="text-3xl font-bold mt-2">
                    {result ? `${result.size} kW` : "-----"}
                  </p>
                </div>

                {/* Monthly Units */}
                <div className="bg-primary rounded-xl p-6 text-white min-h-[140px] flex flex-col justify-between shadow-lg">
                  <div className="flex items-start space-x-3">
                    <Zap className="w-8 h-8 opacity-90" />
                    <div>
                      <p className="font-medium text-sm text-white/90">Monthly Units <br/> Generated*</p>
                    </div>
                  </div>
                  <p className="text-3xl font-bold mt-2">
                    {result ? result.units : "-----"}
                  </p>
                </div>

                {/* Annual Savings */}
                <div className="bg-primary rounded-xl p-6 text-white min-h-[140px] flex flex-col justify-between shadow-lg">
                  <div className="flex items-start space-x-3">
                    <ReceiptIndianRupee className="w-8 h-8 opacity-90" />
                    <div>
                      <p className="font-medium text-sm text-white/90">Annual <br/> Savings*</p>
                    </div>
                  </div>
                  <p className="text-3xl font-bold mt-2">
                    {result ? result.savings.toLocaleString('en-IN') : "-----"}
                  </p>
                </div>

                {/* Subsidy Amount */}
                <div className="bg-primary rounded-xl p-6 text-white min-h-[140px] flex flex-col justify-between shadow-lg">
                  <div className="flex items-start space-x-3">
                    <PiggyBank className="w-8 h-8 opacity-90" />
                    <div>
                      <p className="font-medium text-sm text-white/90">Subsidy <br/> Amount*</p>
                    </div>
                  </div>
                  <p className="text-3xl font-bold mt-2">
                    {result ? result.subsidy.toLocaleString('en-IN') : "-----"}
                  </p>
                </div>

             </div>

             {/* Net Cost Card */}
             <div className="bg-secondary rounded-xl p-8 text-white text-center shadow-xl space-y-2 border-t-4 border-accent">
                <div className="flex justify-center mb-4">
                  <div className="bg-white/10 p-3 rounded-full">
                    <ReceiptIndianRupee className="w-8 h-8 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-medium text-white/90">Net Cost After Subsidy*</h3>
                <p className="text-4xl lg:text-5xl font-bold py-2 text-accent">
                   {result ? `₹ ${result.netCost.toLocaleString('en-IN')}` : "-----------"}
                </p>
             </div>

             <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-white rounded-full h-14 text-xl font-medium shadow-lg">
               Book Free Site Assessment
             </Button>

          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
}
