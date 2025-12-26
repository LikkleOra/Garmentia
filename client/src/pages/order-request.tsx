import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft, Check, Upload } from "lucide-react";

const STEPS = ["Garment", "Measurements", "Design", "Details"];

export default function OrderRequest() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    garmentType: "",
    sizeType: "standard",
    standardSize: "",
    measurements: {},
    fabric: "",
    fit: "",
    deadline: "",
    requests: ""
  });

  const nextStep = () => setStep(s => Math.min(s + 1, STEPS.length - 1));
  const prevStep = () => setStep(s => Math.max(s - 1, 0));

  const handleSubmit = () => {
    // Mock submission
    setLocation("/dashboard");
  };

  return (
    <div className="min-h-screen bg-secondary/10 pt-20 pb-12 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="mb-12">
          <div className="flex justify-between mb-4">
            {STEPS.map((s, i) => (
              <div key={i} className={`flex flex-col items-center gap-2 ${i <= step ? 'text-primary' : 'text-muted-foreground'}`}>
                <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-bold ${i < step ? 'bg-primary text-white border-primary' : i === step ? 'border-primary' : 'border-muted'}`}>
                  {i < step ? <Check className="w-5 h-5" /> : i + 1}
                </div>
                <span className="text-xs font-medium uppercase tracking-wider">{s}</span>
              </div>
            ))}
          </div>
          <div className="h-1 bg-muted rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${(step / (STEPS.length - 1)) * 100}%` }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="p-8 shadow-xl border-none">
              {step === 0 && (
                <div className="space-y-6">
                  <h2 className="text-3xl font-display font-bold">What are we crafting?</h2>
                  <div className="grid grid-cols-2 gap-4">
                    {["Jeans", "Jacket", "Shirt", "Shorts"].map(type => (
                      <button
                        key={type}
                        onClick={() => setFormData({ ...formData, garmentType: type })}
                        className={`p-6 rounded-xl border-2 transition-all text-left ${formData.garmentType === type ? 'border-primary bg-primary/5 ring-4 ring-primary/10' : 'border-muted hover:border-primary/50'}`}
                        data-testid={`button-select-${type.toLowerCase()}`}
                      >
                        <span className="text-xl font-bold">{type}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-6">
                  <h2 className="text-3xl font-display font-bold">The Perfect Fit</h2>
                  <div className="flex gap-4 p-1 bg-muted rounded-lg">
                    {["standard", "custom"].map(type => (
                      <button
                        key={type}
                        onClick={() => setFormData({ ...formData, sizeType: type })}
                        className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${formData.sizeType === type ? 'bg-white shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
                      >
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </button>
                    ))}
                  </div>

                  {formData.sizeType === "standard" ? (
                    <div className="space-y-4">
                      <Label>Standard Size</Label>
                      <Select 
                        value={formData.standardSize} 
                        onValueChange={v => setFormData({ ...formData, standardSize: v })}
                      >
                        <SelectTrigger data-testid="select-standard-size">
                          <SelectValue placeholder="Choose a size" />
                        </SelectTrigger>
                        <SelectContent>
                          {["XS", "S", "M", "L", "XL", "XXL"].map(s => (
                            <SelectItem key={s} value={s}>{s}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-4">
                      {["Waist", "Inseam", "Hips", "Thigh"].map(field => (
                        <div key={field} className="space-y-2">
                          <Label>{field} (inches)</Label>
                          <Input type="number" placeholder="0.0" data-testid={`input-measure-${field.toLowerCase()}`} />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <h2 className="text-3xl font-display font-bold">Design Choices</h2>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Fabric Type</Label>
                      <Select onValueChange={v => setFormData({ ...formData, fabric: v })}>
                        <SelectTrigger data-testid="select-fabric">
                          <SelectValue placeholder="Select fabric" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="raw">Raw Denim (14oz)</SelectItem>
                          <SelectItem value="stretch">Stretch Selvedge (12oz)</SelectItem>
                          <SelectItem value="vintage">Vintage Wash (13oz)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Fit Preference</Label>
                      <Select onValueChange={v => setFormData({ ...formData, fit: v })}>
                        <SelectTrigger data-testid="select-fit">
                          <SelectValue placeholder="Select fit" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="skinny">Skinny</SelectItem>
                          <SelectItem value="slim">Slim</SelectItem>
                          <SelectItem value="straight">Straight</SelectItem>
                          <SelectItem value="relaxed">Relaxed</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <h2 className="text-3xl font-display font-bold">Final Touches</h2>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Desired Deadline</Label>
                      <Input type="date" data-testid="input-deadline" />
                    </div>
                    <div className="space-y-2">
                      <Label>Special Requests</Label>
                      <Textarea 
                        placeholder="Any specific pocket designs, thread colors, or embroidery?" 
                        className="h-32"
                        data-testid="textarea-requests"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Reference Images</Label>
                      <div className="border-2 border-dashed border-muted rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer group">
                        <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground group-hover:text-primary" />
                        <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-between mt-12">
                <Button variant="ghost" onClick={prevStep} disabled={step === 0} className="gap-2">
                  <ChevronLeft className="w-4 h-4" /> Back
                </Button>
                {step === STEPS.length - 1 ? (
                  <Button onClick={handleSubmit} className="px-8" data-testid="button-submit-order">Complete Order</Button>
                ) : (
                  <Button onClick={nextStep} className="gap-2 px-8" data-testid="button-next-step">
                    Next <ChevronRight className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}