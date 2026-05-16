import { useParams } from 'react-router-dom';

export default function StaticPage() {
  const { slug } = useParams();
  
  const contentMap: any = {
    'privacy': { title: 'Privacy Policy', date: 'April 22, 2026' },
    'terms': { title: 'Terms & Conditions', date: 'April 22, 2026' },
    'refund': { title: 'Refund Policy', date: 'April 22, 2026' },
    'faq': { title: 'Frequently Asked Questions', date: 'April 22, 2026' },
  };

  const content = contentMap[slug || ''] || { title: 'Static Page', date: '' };

  return (
    <div className="pt-40 pb-24 bg-white min-h-screen">
      <div className="container mx-auto px-6 max-w-4xl">
        <h1 className="text-4xl font-serif font-medium mb-4">{content.title}</h1>
        <p className="text-xs text-gray-400 uppercase tracking-widest mb-12">Last Updated: {content.date}</p>
        
        <div className="prose prose-sm max-w-none text-gray-600 space-y-8 font-light leading-relaxed">
          <section>
            <h2 className="text-lg font-bold text-primary uppercase tracking-widest mb-4">Introduction</h2>
            <p>Welcome to Tiara Collections. Your privacy and trust are paramount to us. This page outlines our commitment to excellence and transparent business practices.</p>
          </section>
          
          <section>
            <h2 className="text-lg font-bold text-primary uppercase tracking-widest mb-4">Policies</h2>
            <p>We strive to provide the best possible experience for our customers. All our policies are designed with your convenience and security in mind. From order processing to delivery and returns, we maintain the highest standards of the ethnic fashion industry.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-primary uppercase tracking-widest mb-4">Contact</h2>
            <p>If you have any questions regarding our terms or policies, please reach out directly to our support team at <strong>orders@tiaracollections.in</strong>.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
