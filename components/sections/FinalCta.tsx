import { WaitlistForm } from "@/components/ui/WaitlistForm";

export function FinalCta() {
  return (
    <section id="waitlist" className="on-lime bg-lime py-20 text-ink sm:py-28">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <h2 className="display text-[clamp(2.9rem,14vw,7.4rem)]">Mauna ka sa pila.</h2>
          <p className="mt-6 max-w-[28rem] text-xl leading-snug font-medium">
            Sumali sa waitlist. Libre, at pwede kang magpatanggal kahit kailan.
          </p>
        </div>
        <WaitlistForm />
      </div>
    </section>
  );
}
