"use client";

import { useState } from "react";

const limbs = [
  "M454 520 Q430 420 458 330 Q460 230 435 140",
  "M449 400 Q365 330 264 298 Q172 260 103 190",
  "M451 350 Q530 280 625 250 Q727 205 789 125",
  "M449 295 Q365 220 305 105",
  "M465 260 Q520 180 555 70",
  "M266 298 Q212 205 225 115",
  "M625 250 Q652 160 640 92",
  "M175 259 Q100 268 55 224",
  "M530 290 Q636 328 790 281",
];
const crowns = [[104,175,76,54],[188,126,83,65],[280,90,92,60],[375,105,100,75],[460,75,95,65],[550,79,93,72],[650,97,91,68],[760,120,90,61],[810,211,67,65],[695,245,100,65],[585,178,87,62],[326,194,110,70],[170,242,97,56],[473,190,97,66]];
const colors = ["#153b24","#215532","#32683a","#438449","#62934a","#83aa57"];
// Deterministic foliage keeps server and client rendering identical.
const leaves = crowns.flatMap(([x,y,rx,ry],c) => Array.from({length:100},(_,i)=>{
  const a=i*2.399963+c; const r=Math.sqrt((i+.5)/100);
  return {x:x+Math.cos(a)*r*rx,y:y+Math.sin(a)*r*ry,rot:(i*47+c*19)%180,color:colors[(i*13+c)%colors.length],size:4+(i%7)};
}));

export function LivingFoundersTree() {
  const [pinned,setPinned]=useState(false);
  const [hovered,setHovered]=useState(false);
  const open=pinned||hovered;
  return <section aria-labelledby="living-tree-heading" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
    <h2 id="living-tree-heading" className="text-center text-3xl font-bold sm:text-4xl">The Living Founders Tree</h2>
    <p className="mx-auto mt-3 max-w-2xl text-center text-gray-300">Every branch honors a founding organization. Hover or tap a name to discover the people growing our mission.</p>
    <div className="relative mt-8 overflow-hidden rounded-3xl border border-green-900 bg-[#0b1a12]">
      <svg viewBox="0 0 900 580" className="block w-full" role="img" aria-label="Illustrated mature oak with spreading branches, green leaves and exposed roots">
        <defs>
          <linearGradient id="bark" x1="0" x2="1"><stop stopColor="#39291e"/><stop offset=".35" stopColor="#897052"/><stop offset=".62" stopColor="#59402c"/><stop offset="1" stopColor="#30251c"/></linearGradient>
          <radialGradient id="forest"><stop stopColor="#29472e"/><stop offset="1" stopColor="#09170f"/></radialGradient>
          <filter id="barkTexture"><feTurbulence type="fractalNoise" baseFrequency=".055 .018" numOctaves="3" seed="7" result="noise"/><feComposite in="noise" in2="SourceGraphic" operator="in" result="grain"/><feBlend in="SourceGraphic" in2="grain" mode="multiply"/></filter>
        </defs>
        <rect width="900" height="580" fill="url(#forest)"/>
        <ellipse cx="450" cy="545" rx="325" ry="25" fill="#08130c" opacity=".8"/>
        {crowns.map(([x,y,rx,ry],i)=><ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill="#163822" opacity=".85"/>)}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {limbs.map((d,i)=><path key={i} d={d} stroke="#30241c" strokeWidth={i===0?63:i<3?32:17}/>)}
          {limbs.map((d,i)=><path key={i} d={d} stroke="url(#bark)" strokeWidth={i===0?55:i<3?26:12}/>)}
        </g>
        <path d="M393 533 Q428 477 427 407 Q445 355 438 311 Q462 364 473 415 Q466 485 502 533 L541 550 Q486 542 459 555 Q426 541 358 553Z" fill="url(#bark)" filter="url(#barkTexture)"/>
        <g fill="none" strokeLinecap="round" stroke="url(#bark)"><path d="M438 521 Q378 534 302 552 L252 555" strokeWidth="15"/><path d="M465 525 Q540 536 611 554" strokeWidth="17"/><path d="M450 528 Q463 552 492 568" strokeWidth="10"/></g>
        <g opacity=".9">{leaves.map((l,i)=><ellipse key={i} cx={l.x} cy={l.y} rx={l.size} ry={l.size*.44} fill={l.color} transform={`rotate(${l.rot} ${l.x} ${l.y})`}/>)}</g>
        <g fill="none" stroke="#b29a73" opacity=".3" strokeWidth="2"><path d="M443 529 Q431 481 446 419 Q450 381 444 345"/><path d="M461 533 Q449 492 464 446"/><path d="M418 530 Q441 492 435 453"/><path d="M448 398 Q351 320 266 300 Q172 269 103 191"/></g>
      </svg>
      <div className="absolute left-[8%] top-[48%] z-10 max-w-[58%] sm:left-[12%]" onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>{}}>
        <button type="button" aria-expanded={open} aria-controls="arrowhead-profile" onFocus={()=>setHovered(true)} onClick={()=>{if(open && pinned){setPinned(false);setHovered(false);}else{setPinned(true);}}} onKeyDown={e=>{if(e.key==="Escape"){setPinned(false);setHovered(false);}}} className="rounded-lg border border-amber-300/70 bg-[#102017]/95 px-3 py-2 text-left text-xs font-semibold text-amber-100 shadow-lg focus-visible:outline-2 focus-visible:outline-green-300 sm:text-base">Arrowhead Reptile Rescue</button>
      </div>
      <p className="absolute bottom-3 left-0 right-0 text-center text-xs font-semibold text-green-100 sm:text-sm">Scales &amp; Tails Rescue • Our roots</p>
    </div>
    <div id="arrowhead-profile" hidden={!open} onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} onFocus={()=>setHovered(true)} onKeyDown={e=>{if(e.key==="Escape"){setPinned(false);setHovered(false);}}} className="mt-3 rounded-2xl border border-amber-300/30 bg-[#102017] p-5 sm:p-7">
      <div className="flex items-start justify-between gap-4"><div><p className="text-sm font-semibold text-amber-200">Founding Branch #001 • First founding rescue partner</p><h3 className="mt-2 text-2xl font-bold">Arrowhead Reptile Rescue</h3></div><button type="button" onClick={()=>{setPinned(false);setHovered(false);}} className="rounded border border-white/20 px-3 py-1">Close</button></div>
      <p className="mt-3 text-gray-300">Established in 1991, this volunteer-run nonprofit serves Greater Cincinnati and Dayton, Ohio, through reptile rescue, wildlife rehabilitation, foster care and public education.</p>
      <p className="mt-3 text-sm text-gray-300">Permanent founding recognition; no payment required. Visits by appointment only.</p>
      <div className="mt-5 flex flex-wrap gap-3">
        {[
          ["Official website","https://arrowheadreptilerescue.org/"],
          ["Contact & services","https://www.arrowheadreptilerescue.org/contact/"],
          ["YouTube","https://www.youtube.com/channel/UCYHwpMpqqnthcxVsM5Kc5Vw"],
          ["Email","mailto:admin@arrowheadreptilerescue.org"],
          ["Call (513) 442-4377","tel:+15134424377"],
        ].map(([name,href])=><a key={href} href={href} {...(href.startsWith("https:")?{target:"_blank",rel:"noopener noreferrer"}:{})} className="rounded-lg border border-green-500/40 px-3 py-2 text-sm text-green-200 hover:bg-green-900">{name}</a>)}
      </div>
      <p className="mt-4 text-xs text-gray-400">Organization details sourced from Arrowhead’s public website. For urgent rescue needs, follow its official contact instructions.</p>
    </div>
    <p className="mt-3 text-center text-sm text-gray-400">Branches honor organizations; leaves honor individual contributors. Founding recognition is separate from commercial sponsorship.</p>
  </section>;
}
