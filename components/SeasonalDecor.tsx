import type { SeasonId } from "@/lib/seasons";

type Corner = "top-left" | "top-right" | "bottom-left" | "bottom-right";

function Snowflake({ x = 0, y = 0, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} className="art-snow-line">
    {[0, 60, 120].map(angle => <g key={angle} transform={`rotate(${angle} 12 12)`}>
      <path d="M12 1V23M8 4l4 4 4-4M8 20l4-4 4 4" />
    </g>)}
  </g>;
}
function Pine({ transform = "" }: { transform?: string }) {
  return <g transform={transform} className="art-pine">
    <path d="M4 41Q27 27 53 5" className="art-stem" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${9 + i * 5} ${38 - i * 4}l-5 -12m5 12 12 -2`} />)}
  </g>;
}
function Flower({ x = 0, y = 0, scale = 1, sunflower = false }: { x?: number; y?: number; scale?: number; sunflower?: boolean }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`} className={sunflower ? "art-sunflower" : "art-flower"}>
    {Array.from({ length: sunflower ? 10 : 5 }, (_, i) => <ellipse key={i} cx="15" cy="7" rx={sunflower ? 3.6 : 5.8} ry="7" transform={`rotate(${i * (sunflower ? 36 : 72)} 15 15)`} />)}
    <circle cx="15" cy="15" r="4.5" className="art-center" />
  </g>;
}
function Leaf({ transform = "", maple = false }: { transform?: string; maple?: boolean }) {
  return <g transform={transform} className={maple ? "art-maple" : "art-leaf"}>
    <path d={maple ? "M19 31 5 25 11 20 2 11 14 14 18 2 23 14 34 10 28 21 36 25 21 31Z" : "M3 27Q6 4 32 3 31 24 3 27Z"} />
    <path d="M1 34 20 15M12 24l-1-8m7 2 9 1" className="art-vein" />
  </g>;
}
function SunArt() {
  return <g className="art-sun"><circle cx="35" cy="35" r="16" />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d="M35 6v8" transform={`rotate(${i * 36} 35 35)`} />)}
  </g>;
}
function Pot({ flower = false }: { flower?: boolean }) {
  return <g>
    <path d="M34 61Q39 38 46 25M40 48Q22 46 21 34M41 43Q56 42 64 31" className="art-stem" />
    <Leaf transform="translate(12 24) rotate(24 18 18) scale(.7)" />
    <Leaf transform="translate(47 23) rotate(-12 18 18) scale(.7)" />
    {flower ? <Flower x={29} y={7} scale={1.05} sunflower /> : <Leaf transform="translate(33 12) rotate(-35 18 18) scale(.8)" />}
    <path className="art-clay" d="M23 60h38l-5 26H29Z" /><rect className="art-clay" x="20" y="55" width="44" height="8" rx="3" />
  </g>;
}
function WinterArt({ corner }: { corner: Corner }) {
  if (corner === "top-left" || corner === "top-right") return <>
    <g className="season-floater"><Snowflake x={8} y={3} scale={1.05} /><Snowflake x={54} y={8} scale={.7} /></g>
    {corner === "top-right" && <Pine transform="translate(42 18) scale(.9)" />}
  </>;
  if (corner === "bottom-left") return <g transform="translate(-16 -24) scale(1.35)">
    <ellipse className="art-ground" cx="46" cy="88" rx="32" ry="5" />
    <path className="art-twig" d="M29 58 16 47 10 47m6 0-2-7m47 18 14-13 7-1m-7 1 3-7" />
    <circle className="art-snow" cx="46" cy="64" r="21" /><circle className="art-snow" cx="46" cy="34" r="15" />
    <path className="art-winter-hat" d="M30 23q14-24 31 0l-1 5H31Z" /><path className="art-winter-scarf" d="M29 44q16 7 33 0l-2 8-10 1 4 14-9 1-4-15-11-2Z" />
    <g className="art-eye"><circle cx="41" cy="33" r="1.6" /><circle cx="51" cy="33" r="1.6" /><circle cx="47" cy="60" r="1.8" /><circle cx="47" cy="73" r="2" /></g>
    <path className="art-clay" d="m46 36 10 3-10 2Z" />
  </g>;
  return <>
    <Pine transform="translate(42 51) scale(.9)" />
    <rect className="art-scarf" x="13" y="46" width="43" height="36" rx="4" />
    <rect className="art-hat" x="10" y="39" width="49" height="10" rx="3" />
    <path className="art-ribbon" d="M31 40v42h7V40m-4 0q-21-3-15-12 8-6 15 12 9-19 17-12 6 9-17 12Z" />
    <g className="art-berry"><circle cx="72" cy="68" r="4" /><circle cx="80" cy="72" r="4" /><circle cx="75" cy="78" r="3" /></g>
  </>;
}
function SpringArt({ corner }: { corner: Corner }) {
  if (corner === "top-left") return <>
    <path className="art-stem" d="M8 65Q27 34 66 24" /><Leaf transform="translate(8 40) scale(.7)" />
    <Flower x={13} y={17} scale={.9} /><Flower x={42} y={10} scale={1.05} />
    <g className="season-floater art-butterfly"><path d="M75 22q-14-18-17-5 0 10 16 10-12 3-9 9 5 5 11-8m1-6q14-18 17-5 0 10-16 10 12 3 9 9-5 5-11-8" /></g>
  </>;
  if (corner === "top-right") return <>
    <path className="art-stem" d="M6 56Q42 50 83 16" />
    <Leaf transform="translate(12 30) rotate(15 18 18) scale(.8)" /><Leaf transform="translate(40 10) rotate(8 18 18)" />
    <g className="season-floater"><Flower x={64} y={22} scale={.65} /><path className="art-snow-line" d="m83 4 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" /></g>
  </>;
  if (corner === "bottom-left") return <><Pot /><Flower x={67} y={70} scale={.55} /></>;
  return <>
    <path className="art-stem" d="M48 75Q66 53 88 38" /><Leaf transform="translate(61 35) scale(.8)" />
    <path className="art-hat" d="M15 52h35l-3 25q-15 9-29 0Z M49 58l19-12 4 6-24 18Z" />
    <path className="art-vein" d="M17 56Q3 45 7 62q2 8 11 9" /><path className="art-hat" d="m66 44 9 4-3 7-7-4Z" />
    <Flower x={65} y={62} scale={.65} />
  </>;
}
function SummerArt({ corner }: { corner: Corner }) {
  if (corner === "top-right") return <>
    <g className="art-sun"><path d="m23 21 3 9 9 3-9 3-3 9-3-9-9-3 9-3Zm33 23 2 6 7 2-7 2-2 7-2-7-7-2 7-2Z" /></g>
    <g className="art-palm"><path d="M49 14Q70 22 84 55M66 28Q44 16 39 31q13-5 27-3-12 8-13 18 9-11 13-18 2-19 15-22-9 13-15 22 18-5 24 9-10-6-24-9Z" /></g>
  </>;
  if (corner === "top-left") return <>
    <g className="season-floater" transform="translate(4 1)"><SunArt /></g>
    <g className="art-palm"><path d="M61 68Q74 43 77 25M77 25Q61 10 48 23q18-3 29 2-17 1-22 16 14-10 22-16 13-18 24-10-12 2-24 10 18-5 24 8-14-6-24-8Z" /></g>
  </>;
  if (corner === "bottom-left") return <>
    <Pot flower /><g className="art-sun" transform="translate(64 64)"><circle cx="13" cy="13" r="12" /><path d="M13 2v22M2 13h22M5 5l16 16M21 5 5 21" /></g>
  </>;
  return <>
    <path className="art-scarf" d="M5 40Q16 8 46 9 75 12 85 40 73 34 62 40 51 34 43 40 31 34 21 40 12 35 5 40Z" />
    <path className="art-vein" d="M45 9Q28 19 21 40M45 9Q59 22 62 40M45 9v69" />
    <g className="art-hat"><circle cx="43" cy="79" r="10" /><circle cx="68" cy="79" r="10" /></g>
    <path className="art-vein" d="M53 78q3-4 5 0M33 76l-8-4m53 4 7-4" />
  </>;
}
function FallArt({ corner }: { corner: Corner }) {
  if (corner === "top-right") return <>
    <path className="art-stem" d="M8 10Q42 26 84 76M38 32l-5-18m22 33 3-23m9 37 18-15" />
    <Leaf maple transform="translate(6 0) rotate(-20 18 18) scale(.8)" />
    <Leaf maple transform="translate(24 13) rotate(-34 18 18) scale(.8)" />
    <Leaf maple transform="translate(43 17) rotate(18 18 18) scale(.7)" />
    <Leaf maple transform="translate(47 40) rotate(50 18 18) scale(.8)" />
    <Leaf maple transform="translate(67 43) rotate(24 18 18) scale(.7)" />
  </>;
  if (corner === "top-left") return <g className="season-floater">
    <Leaf maple transform="translate(5 10) rotate(-18 18 18) scale(1.15)" />
    <Leaf maple transform="translate(43 25) rotate(24 18 18) scale(.85)" />
    <Leaf transform="translate(61 4) rotate(18 18 18) scale(.75)" />
  </g>;
  if (corner === "bottom-left") return <>
    <ellipse className="art-ground" cx="42" cy="84" rx="31" ry="5" />
    <g className="art-maple"><ellipse cx="42" cy="62" rx="28" ry="22" /><ellipse cx="42" cy="62" rx="14" ry="22" /></g>
    <path className="art-pine" d="M38 41q-1-10 8-13l4 4-7 10Z" /><Leaf maple transform="translate(64 61) rotate(20 18 18) scale(.7)" />
  </>;
  return <>
    <Leaf maple transform="translate(1 20) rotate(-24 18 18) scale(1.1)" />
    <Leaf maple transform="translate(27 43) rotate(24 18 18) scale(.9)" />
    <path className="art-clay" d="M54 59q-8 16 7 24 17-7 11-24Z" />
    <path className="art-pine" d="M52 60q1-14 12-14 11 3 11 14Z" />
    <g className="art-clay"><ellipse cx="81" cy="51" rx="9" ry="15" /><path className="art-vein" d="m74 44 13 7-13 5 12 6m-11-22 10 4" /></g>
  </>;
}

const art = { winter: WinterArt, spring: SpringArt, summer: SummerArt, fall: FallArt };
const corners: Corner[] = ["top-left", "top-right", "bottom-left", "bottom-right"];

function CornerDetails({ season }: { season: SeasonId }) {
  return <>
    {(["left", "right"] as const).map(side => <svg key={side} className={"season-crown crown-" + side}
      viewBox="0 0 140 48" focusable="false">
      {season === "winter" ? <g className="season-floater">
        <Snowflake x={12} y={8} scale={1.3} /><Snowflake x={79} y={15} scale={.8} />
      </g> : season === "spring" ? <g className="season-floater">
        <Flower x={12} y={7} scale={.85} /><Flower x={70} y={17} scale={.55} />
        <path className="art-flower" d="M113 12q12-10 15 0-7 8-15 0Z" />
      </g> : season === "summer" ? <g className="art-sun">
        <path d="m25 4 3 10 10 3-10 3-3 10-3-10-10-3 10-3Zm58 14 2 7 8 2-8 2-2 7-2-7-8-2 8-2Z" />
      </g> : <g className="season-floater">
        <Leaf maple transform="translate(10 1) rotate(-18 18 18)" />
        <Leaf transform="translate(72 12) rotate(22 18 18) scale(.7)" />
      </g>}
    </svg>)}
    {( ["left", "right"] as const).map(side => <svg key={side} className={"season-sprinkles sprinkles-" + side}
      viewBox="0 0 100 140" focusable="false">
      {season === "winter" ? <>
        <g className="season-floater"><Snowflake x={12} y={12} scale={1.05} /><Snowflake x={59} y={34} scale={.65} />
          <Snowflake x={25} y={87} scale={.55} /></g>
      </> : season === "spring" ? <>
        <g className="season-floater"><Flower x={12} y={12} scale={.8} /><Flower x={57} y={40} scale={.6} />
          <path className="art-flower" d="M18 75q10-8 12 1-7 7-12-1ZM63 100q9-9 12 0-6 6-12 0Z" /></g>
      </> : season === "summer" ? <>
        <g className="art-sun"><path d="m18 18 4 10 10 4-10 4-4 10-4-10-10-4 10-4Zm50 48 3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" /></g>
        <g className="art-palm"><path d="M10 116Q29 83 49 75M49 75Q25 73 19 92q17-9 30-17-10 14-8 26 5-14 8-26 17-14 34-8-21 0-34 8Z" /></g>
      </> : <>
        <g className="season-floater"><Leaf maple transform="translate(12 8) rotate(-20 18 18)" />
          <Leaf transform="translate(56 40) rotate(25 18 18) scale(.7)" />
          <Leaf maple transform="translate(17 85) rotate(20 18 18) scale(.65)" /></g>
      </>}
    </svg>)}
    {season === "winter" && (["left", "right"] as const).map(side =>
      <svg key={side} className={"season-snow-cap snow-cap-" + side} viewBox="0 0 90 24" focusable="false">
        <path className="art-snow" d="M2 23Q4 12 15 13q9-12 24-8 16 3 28 1 14-2 20 8-14-3-25 2-20 4-34 2-14-1-26 5Z" />
      </svg>)}
  </>;
}

export function SeasonalDecor({ season, variant }: { season: SeasonId; variant: "desk" | "journey" }) {
  // Semua ilustrasi tersedia saat SSR agar pilihan bootstrap langsung cocok sebelum hydration.
  return <div className={"seasonal-decor decor-" + variant} data-resolved-season={season} aria-hidden="true">
    {(Object.keys(art) as SeasonId[]).map(id => {
      const Art = art[id];
      return <div key={id} className="season-art-set" data-art-season={id}>
        <CornerDetails season={id} />
        {corners.map(corner => <svg key={corner} className={"season-corner corner-" + corner} viewBox="0 0 100 100" focusable="false">
          <Art corner={corner} />
        </svg>)}
      </div>;
    })}
  </div>;
}
