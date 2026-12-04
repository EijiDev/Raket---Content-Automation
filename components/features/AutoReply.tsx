import { Landing } from "@/components/ui/Landing";
import { FeatureText, Sample } from "./parts";

export function AutoReply() {
  return (
    <article className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
      <div>
        <Landing name="chat" className="-ml-3 w-52 sm:w-72 lg:w-[25rem]" />
        <FeatureText
          pain="Nawawala ang benta dahil late ako mag-&#8288;reply."
          title="Nasagot na ang “HM po?” kahit tulog ka pa."
          className="mt-2"
        >
          <p>
            Kapag may nag-comment ng HM, pa-link o shipping, may sagot at DM agad sila. Kapag kumplikado na ang tanong,
            ipapasa sa ’yo. Official Meta API lang ang gagamitin namin.
          </p>
        </FeatureText>
      </div>

      <div className="relative z-10 space-y-4 text-lg">
        <p className="text-base text-ash-hi">2:14 AM, comment sa post mo</p>
        <p className="rise w-fit max-w-[85%] rounded-3xl rounded-bl-md bg-charcoal px-5 py-3.5">
          HM po sa box ng 24? Nagde-&#8288;deliver po ba sa Pasig?
        </p>
        <div className="rise ml-auto w-fit max-w-[88%]">
          <p className="mb-1.5 text-right text-base text-ash-hi">Raket, auto-reply</p>
          <p className="rounded-3xl rounded-br-md bg-lime px-5 py-3.5 text-ink">
            Hi po! Na-DM na namin ang presyo at delivery details. Salamat sa pag-message!
          </p>
        </div>
        <p className="rise ml-auto w-fit max-w-[88%] rounded-3xl rounded-br-md bg-lime px-5 py-3.5 text-ink">
          Ito po ang listahan ng presyo. Opo, nagde-&#8288;deliver kami sa Pasig. Anong araw niyo po kailangan?
        </p>
        <p className="rise w-fit max-w-[85%] rounded-3xl rounded-bl-md bg-charcoal px-5 py-3.5">Sabado po, 2 box!</p>
        <p className="display rise w-fit -rotate-2 rounded-xl bg-coral px-4 py-2.5 text-base text-ink">
          Napunta na sa order tracker
        </p>
        <Sample />
      </div>
    </article>
  );
}
