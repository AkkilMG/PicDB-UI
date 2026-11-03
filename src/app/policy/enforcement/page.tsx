import Footer from "@/components/main/footer";
import Header from "@/components/main/header";

export default function EnforcementPolicyPage() {
  return (
    <main className="min-h-screen bg-surface">
      <Header />
      <section className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-3xl font-bold text-ink mb-6">Enforcement Policy</h1>
        <div className="prose max-w-none text-ink-soft space-y-4">
          <p>Violations may result in warnings, upload/group restrictions, or account bans.</p>
          <p>Enforcement decisions are made to protect users and the service. Banned accounts cannot sign in.</p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
