import Footer from "@/components/main/footer";
import Header from "@/components/main/header";

export default function AcceptableUsePolicyPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <section className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Acceptable Use Policy</h1>
        <div className="prose max-w-none text-gray-700 space-y-4">
          <p>Use PicDB responsibly. Do not upload, share, or distribute content that is illegal, harmful, abusive, harassing, hateful, or infringing on intellectual property rights.</p>
          <p>Do not abuse quotas, bypass restrictions, or attempt to gain unauthorized access to systems.</p>
          <p>We may enforce restrictions, warnings, or bans for violations of this policy.</p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
