import Footer from "@/components/main/footer";
import Header from "@/components/main/header";

export default function DataSecurityPolicyPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <section className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Data Security Policy</h1>
        <div className="prose max-w-none text-gray-700 space-y-4">
          <p>We take reasonable measures to protect account data, session information, and uploaded content.</p>
          <p>Access is controlled by authentication and policy enforcement. Some security signals (IP, device, and approximate location) may be recorded for account safety.</p>
          <p>Report suspected security issues to our support channels.</p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
