import Footer from "@/components/main/footer";
import Header from "@/components/main/header";

export default function EnforcementPolicyPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <section className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Enforcement Policy</h1>
        <div className="prose max-w-none text-gray-700 space-y-4">
          <p>Violations may result in warnings, upload/group restrictions, or account bans.</p>
          <p>Enforcement decisions are made to protect users and the service. Banned accounts cannot sign in.</p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
