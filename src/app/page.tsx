import { SurpriseGift } from '@/components/SurpriseGift';

export default function Home() {
  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-background px-4 overflow-hidden font-headline">
      <div className="max-w-md w-full text-center">
        <SurpriseGift />
      </div>
      
      {/* Decorative floating elements */}
      <div className="fixed top-20 left-20 w-32 h-32 bg-primary/10 rounded-full blur-3xl -z-10" />
      <div className="fixed bottom-20 right-20 w-48 h-48 bg-accent/10 rounded-full blur-3xl -z-10" />
    </main>
  );
}