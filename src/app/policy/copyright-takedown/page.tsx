import Footer from "@/components/main/footer";
import Header from "@/components/main/header";

export default function CopyrightTakedownPolicyPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <section className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Copyright & Takedown Policy</h1>
        <div className="prose max-w-none text-gray-700 space-y-4">
          <p>If you believe content on PicDB infringes your copyright, send a takedown notice with sufficient details to support.</p>
          <p>We may remove or restrict content and apply account enforcement as appropriate.</p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
