import Pageheader from '@/components/Pageheader';
import Features1 from '@/components/Features1';
import Services from '@/components/Services';

export default function ProductPage() {
  return (
    <main className="min-h-screen">
      <section id="section-0" className="scroll-mt-16">
        <Pageheader />
      </section>
      <section id="section-1" className="scroll-mt-16">
        <Features1 />
      </section>
      <section id="section-2" className="scroll-mt-16">
        <Services />
      </section>
    </main>
  );
}