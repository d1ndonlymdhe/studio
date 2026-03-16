import { SurpriseGift } from '@/components/SurpriseGift';

export default function Home() {
  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center bg-background px-4 overflow-hidden font-headline">
      <div className="max-w-md w-full text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <h1 className="text-4xl font-bold text-foreground tracking-tight">
          You've Received a Special Gift!
        </h1>
        <p className="text-muted-foreground text-lg">
          Someone sent you a surprise box. Click below to see what's inside!
        </p>
        <div className="flex justify-center">
          <SurpriseGift />
        </div>
      </div>
      
      {/* Decorative floating elements */}
      <div className="fixed top-20 left-20 w-32 h-32 bg-primary/10 rounded-full blur-3xl -z-10" />
      <div className="fixed bottom-20 right-20 w-48 h-48 bg-accent/10 rounded-full blur-3xl -z-10" />
    </main>
  );
}
