import { Landing } from "@/components/ui/Landing";
import { OrdersTrack } from "./OrdersTrack";
import { FeatureText } from "./parts";

export function Orders() {
  return (
    <article>
      <div className="wrap grid items-center gap-4 lg:grid-cols-[1.25fr_0.75fr]">
        <FeatureText pain="Nagkakagulo ang orders ko." title="Mula kalat na DMs, hanggang malinis na listahan.">
          <p>
            Bawat order sa DM, diretso sa isang table: sino, ano, kailan, bayad na ba. Wala nang scroll-scroll para
            hanapin kung sino ang nauna.
          </p>
        </FeatureText>
        <Landing name="tag" className="order-first w-40 sm:w-52 lg:order-none lg:w-[21rem] lg:justify-self-center" />
      </div>

      <OrdersTrack />
    </article>
  );
}
