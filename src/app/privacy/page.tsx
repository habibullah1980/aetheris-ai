import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <Header />
      <main className="flex-1 pt-32 pb-20 max-w-4xl mx-auto px-6 w-full">
        <h1 className="text-4xl font-bold text-slate-900 mb-8">Privacy Policy</h1>
        
        <div className="prose prose-slate max-w-none prose-h2:text-2xl prose-h2:font-bold prose-h2:text-slate-900 prose-h2:mt-12 prose-h2:mb-4 prose-p:text-slate-600 prose-p:leading-relaxed">
          <p>Last updated: April 2025</p>
          
          <p>
            At Aetheris AI, we take your privacy seriously. This Privacy Policy explains how we collect, 
            use, disclose, and safeguard your information when you visit our website and use our SaaS platform.
          </p>

          <h2>1. Information We Collect</h2>
          <p>
            We collect information that you provide directly to us when you register for an account, 
            update your profile, use our interactive features, or communicate with us. This may include 
            your name, email address, company name, and payment information.
          </p>
          <p>
            When you use Aetheris AI, our servers automatically record information that your browser sends. 
            This data may include your IP address, browser type, device information, and usage patterns.
          </p>

          <h2>2. How We Use Your Information</h2>
          <p>
            We use the information we collect to provide, maintain, and improve our services. This includes 
            processing transactions, sending technical notices and support messages, responding to your 
            comments and questions, and developing new features driven by our AI models.
          </p>

          <h2>3. AI Data Processing</h2>
          <p>
            Aetheris AI uses artificial intelligence to help you manage projects. The data you input into 
            our platform (such as tasks, messages, and project details) may be processed by our AI models 
            to provide summaries, predictive modeling, and automated task generation. We do not use your 
            private project data to train our public foundational AI models without explicit consent.
          </p>

          <h2>4. Data Security</h2>
          <p>
            We implement appropriate technical and organizational security measures designed to protect the 
            security of any personal information we process. However, please also remember that we cannot 
            guarantee that the internet itself is 100% secure.
          </p>

          <h2>5. Contact Us</h2>
          <p>
            If you have questions or comments about this Privacy Policy, please contact us at: 
            privacy@aetheris.com.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
