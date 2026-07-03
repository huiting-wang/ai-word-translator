import { TranslatorDashboard } from '@/components/translator-dashboard';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <TranslatorDashboard />
      </div>
    </main>
  );
}
