const STOPS = ["HM po?", "Pa-link", "May stock pa?", "Magkano shipping?", "COD pwede?", "Available pa?", "PM sent"];

function Run() {
  return (
    <ul className="flex shrink-0 items-center">
      {STOPS.map((s) => (
        <li key={s} className="display flex items-center text-2xl whitespace-nowrap sm:text-4xl">
          <span className="px-5 sm:px-8">{s}</span>
          <span className="size-3 rotate-45 bg-coral sm:size-4" />
        </li>
      ))}
    </ul>
  );
}

/** A jeepney-style signboard of the questions every seller gets all day. */
export function RouteBoard() {
  return (
    <div className="overflow-x-clip">
      <div aria-hidden className="over-3d -mx-4 -rotate-[1.6deg] overflow-hidden bg-cream py-4 text-ink sm:py-5">
        <div className="flex w-max animate-[route_34s_linear_infinite]">
          <Run />
          <Run />
        </div>
      </div>
    </div>
  );
}
