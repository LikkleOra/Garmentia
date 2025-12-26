import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Scissors, Ruler, PenTool, CheckCircle } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-display font-bold tracking-tighter">DENIM FORGE</div>
        <div className="flex gap-8 items-center font-medium">
          <Link href="/dashboard" className="hover:text-primary transition-colors">My Orders</Link>
          <Link href="/order">
            <Button data-testid="button-place-order">Place Order</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-7xl font-display font-bold leading-[1.1] mb-6">
              Your Body.<br />Your Style.<br /><span className="text-primary italic">Perfectly</span> Fitted.
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-lg">
              Bespoke denim craftsmanship combined with modern technology. Get the perfect fit without the compromise.
            </p>
            <div className="flex gap-4">
              <Link href="/order">
                <Button size="lg" className="h-14 px-8 text-lg" data-testid="button-hero-order">Start Your Order</Button>
              </Link>
              <Button variant="outline" size="lg" className="h-14 px-8 text-lg">View Gallery</Button>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="aspect-[4/5] rounded-2xl bg-muted overflow-hidden relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-8 left-8 text-white">
              <p className="text-sm font-medium uppercase tracking-widest opacity-80">Featured Piece</p>
              <h3 className="text-3xl font-display font-bold">Raw Indigo Selvedge</h3>
            </div>
            {/* Placeholder for image */}
            <div className="w-full h-full bg-linear-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
              <Scissors className="w-24 h-24 text-primary opacity-20" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 bg-secondary/30 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-display font-bold text-center mb-16">The Process</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: PenTool, title: "Design", desc: "Choose your garment, fabric, and details." },
              { icon: Ruler, title: "Measure", desc: "Select a standard size or enter custom dimensions." },
              { icon: Scissors, title: "Craft", desc: "Our artisans hand-cut and sew your piece." },
              { icon: CheckCircle, title: "Deliver", desc: "Receive your custom garment in 14-21 days." },
            ].map((step, i) => (
              <div key={i} className="text-center group">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <step.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}