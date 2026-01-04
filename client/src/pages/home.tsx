import { GSTCalculator } from "@/components/gst-calculator";
import abstractBg from "@assets/generated_images/abstract_mesh_gradient_background_in_indigo_and_emerald.png";

export default function Home() {
  return (
    <div className="min-h-screen w-full relative overflow-x-hidden font-sans text-foreground bg-background">
      
      {/* Background Image Container */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-background/90 dark:bg-background/95 z-10 backdrop-blur-[2px]" />
        <img 
          src={abstractBg} 
          alt="Background" 
          className="w-full h-full object-cover opacity-40 dark:opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background z-20" />
      </div>

      {/* Content Container */}
      <div className="relative z-30 container mx-auto px-4 py-8 md:py-16 flex flex-col items-center">
        
        {/* Header */}
        <header className="mb-12 text-center space-y-4 max-w-2xl">
          <div className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wide uppercase mb-2">
            Finance Tools v1.0
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight text-foreground bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
            GST Calculator
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Instantly calculate Goods and Services Tax with precision. 
            Toggle between exclusive and inclusive rates effortlessly.
          </p>
        </header>

        {/* Calculator Component */}
        <GSTCalculator />

        {/* Footer */}
        <footer className="mt-20 text-center text-sm text-muted-foreground">
          <p>© 2026 Financial Tools. Designed for accuracy.</p>
        </footer>
      </div>
    </div>
  );
}
