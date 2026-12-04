import type { Metadata } from "next";
import { Footer } from "@/components/sections/Footer";
import { Nav } from "@/components/sections/Nav";
import { PRIVACY_VERSION, site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Privacy Policy: ${site.name}`,
  description: "Anong data ang kinukuha ng Raket waitlist, bakit, at paano mo ito ipapabura.",
};

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-xl font-bold sm:text-2xl">{title}</h2>
      <div className="mt-3 space-y-3 text-lg leading-relaxed text-cream/90">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  const contact = (
    <a className="font-semibold underline decoration-lime decoration-2 underline-offset-4" href={`mailto:${site.contactEmail}`}>
      {site.contactEmail}
    </a>
  );

  return (
    <>
      <Nav />
      <main className="wrap pt-32 pb-16">
        <div className="max-w-[44rem]">
          <h1 className="display text-[clamp(2.4rem,10vw,4.5rem)]">Privacy Policy</h1>
          <p className="mt-5 text-lg text-ash-hi">Bersyon: {PRIVACY_VERSION}. Para ito sa waitlist ng {site.name}.</p>

          <Block title="Sino kami">
            <p>
              Ang {site.name} ay pag-aari at pinapatakbo ng {site.businessName}. Kami ang may hawak ng personal data mo (personal information
              controller) ayon sa Data Privacy Act of 2012 (RA 10173). Para sa kahit anong tanong sa privacy, mag-email sa{" "}
              {contact}.
            </p>
          </Block>
          <Block title="Ano ang kinukuha namin">
            <p>
              Email mo, kung seller, creator o business page ka (kung sinagutan mo), ang oras ng pag-sign up, at kung aling
              bersyon ng policy na ito ang sinang-ayunan mo. ’Yan lang ang nasa listahan namin.
            </p>
            <p>
              Ang hosting provider namin ay maaaring mag-log ng teknikal na impormasyon, tulad ng IP address, para gumana at
              maprotektahan ang site.
            </p>
          </Block>
          <Block title="Bakit">
            <p>
              Para balitaan ka tungkol sa beta at launch ng {site.name}. Base ito sa payag mo. Hindi namin ibebenta ang data mo.
            </p>
          </Block>
          <Block title="Saan ito naka-save">
            <p>
              Nasa database namin sa Supabase, at naka-host ang site sa Netlify. Maaaring nasa labas ng Pilipinas ang servers
              nila. Naka-lock ang listahan; server lang namin at mga awtorisadong tao ang may access.
            </p>
          </Block>
          <Block title="Gaano katagal">
            <p>
              Hanggang sa bawiin mo ang payag mo, o hanggang 12 buwan pagkatapos ng launch kung hindi ka naging customer.
              Pagkatapos, buburahin namin.
            </p>
            <p>Pwede mo ring ipabura ang data mo kahit kailan. Mag-email lang sa {contact}.</p>
          </Block>
          <Block title="Mga karapatan mo">
            <p>
              Pwede mong hingin ang kopya ng data mo, ipatama, ipabura, tutulan ang paggamit nito, o bawiin ang payag mo kahit
              kailan. Mag-email lang sa {contact}. Pwede ka ring magreklamo sa National Privacy Commission (privacy.gov.ph).
            </p>
          </Block>
          <Block title="Cookies at tracking">
            <p>Walang advertising cookies o analytics ang site na ito sa ngayon. Kapag nagbago ’yan, ia-update namin ang page na ito.</p>
          </Block>
        </div>
      </main>
      <Footer />
    </>
  );
}
