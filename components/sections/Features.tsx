import { AutoReply } from "@/components/features/AutoReply";
import { Calendar } from "@/components/features/Calendar";
import { Captions } from "@/components/features/Captions";
import { Orders } from "@/components/features/Orders";
import { Report } from "@/components/features/Report";
import { Repurpose } from "@/components/features/Repurpose";

export function Features() {
  return (
    <section id="features" className="relative pb-32">
      <div className="wrap">
        <h2 className="display over-3d text-[clamp(2.4rem,11.5vw,8rem)]">
          Anim na trabaho. <span className="text-lime">Isang raket.</span>
        </h2>
      </div>
      <div className="mt-16 space-y-32 sm:mt-28 sm:space-y-48">
        <Captions />
        <Calendar />
        <Repurpose />
        <AutoReply />
        <Orders />
        <Report />
      </div>
    </section>
  );
}
