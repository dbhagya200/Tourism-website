import {
    ArrowRight, CalendarDays, Check, ChevronLeft, ChevronRight,
    Heart, MapPin, Mountain, Search, Sparkles, Users, X
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { DestinationItem } from "../../../GlobalData.ts";
import { destinations as destinationData } from "../../../GlobalData.ts";

const themes = [
  { badge: "bg-sky-400/15 text-sky-300", border: "border-sky-400/30", glow: "from-sky-500/20", accent: "text-sky-400" },
  { badge: "bg-amber-300/15 text-amber-200", border: "border-amber-300/30", glow: "from-amber-400/20", accent: "text-amber-300" },
  { badge: "bg-orange-400/15 text-orange-300", border: "border-orange-400/30", glow: "from-orange-400/20", accent: "text-orange-300" },
  { badge: "bg-blue-400/15 text-blue-300", border: "border-blue-400/30", glow: "from-blue-400/20", accent: "text-blue-300" },
  { badge: "bg-rose-400/15 text-rose-300", border: "border-rose-400/30", glow: "from-rose-400/20", accent: "text-rose-300" },
];

export default function DestinationExplorer() {
  const [destinations] = useState<DestinationItem[]>(destinationData);
  const [activeId, setActiveId] = useState(destinationData[0]?.id ?? "");
  const [photoIndex, setPhotoIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [toast, setToast] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (destinations.length > 0) {
      setActiveId(destinations[0].id);
    }
  }, [destinations]);

  const activeIndex = Math.max(0, destinations.findIndex((item) => item.id === activeId));
  const active = destinations[activeIndex] ?? destinations[0];
  const theme = themes[activeIndex % themes.length];
  const categories = useMemo(() => ["All", ...Array.from(new Set(destinations.map((item) => item.category)))], [destinations]);
  const filtered = destinations.filter((item) =>
    (selectedCategory === "All" || item.category === selectedCategory) &&
    `${item.title} ${item.subtitle}`.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => setPhotoIndex(0), [activeId]);

  const selectDestination = (id: string) => {
    setActiveId(id);
    setPhotoIndex(0);
  };

  const toggleWishlist = (id: string) => {
    setWishlist((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id]);
  };

  const openExperience = () => {
    setConfirmed(false);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-stone-100" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Playfair+Display:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap'); .font-display{font-family:'Playfair Display',serif}.font-script{font-family:'Caveat',cursive}`}</style>

      <section className="relative overflow-hidden border-b border-white/10 px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
        {active?.images[0] && <img src={active.images[0]} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" onError={(event) => { event.currentTarget.style.display = "none"; }} />}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/30" />
        <div className="relative mx-auto max-w-7xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-slate-900/60 px-4 py-2 text-xs font-bold tracking-wide text-sky-200 backdrop-blur-xl">
            <Sparkles size={14} className="text-amber-300" /> Ceylon Visit Tours • Highland Destination Guide
          </div>
          <div className="grid items-end gap-8 lg:grid-cols-[1fr_420px]">
            <div>
              <p className="font-script mb-2 text-3xl text-amber-300">Highlands in every heartbeat</p>
              <h1 className="font-display max-w-3xl text-5xl leading-[1.02] text-stone-100 sm:text-6xl lg:text-7xl">Ella <span className="text-sky-400">Destinations</span></h1>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4 backdrop-blur-xl">
                <p className="text-xs text-stone-400">Ella Gap Climate</p><p className="mt-2 font-bold text-sky-300">21°C • Cool Mountain Mist</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-4 backdrop-blur-xl">
                <p className="text-xs text-stone-400">Your Trip List</p><p className="mt-2 text-2xl font-black text-amber-300">{wishlist.length} <span className="text-sm font-medium text-stone-400">saved spots</span></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-10">
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-5">
          {destinations.map((item, index) => {
            const itemTheme = themes[index % themes.length];
            return <button key={item.id} onClick={() => selectDestination(item.id)} className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-bold transition ${activeId === item.id ? `${itemTheme.badge} ${itemTheme.border}` : "border-white/10 bg-white/5 text-stone-400 hover:text-white"}`}>{item.title}</button>;
          })}
        </div>

        {active && <section id="spotlight" className="grid gap-8 py-6 lg:grid-cols-[7fr_5fr]">
          <div>
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-slate-900 p-2 sm:p-3">
              <img key={active.images[photoIndex]} src={active.images[photoIndex]} alt={active.title} className="h-[320px] w-full rounded-[22px] object-cover sm:h-[440px] lg:h-[520px]" onError={(event) => { event.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='800'%3E%3Crect width='100%25' height='100%25' fill='%230f172a'/%3E%3Ctext x='50%25' y='50%25' fill='%23a8a29e' text-anchor='middle' font-size='28'%3EImage unavailable%3C/text%3E%3C/svg%3E"; }} />
              <div className="absolute left-5 top-5 rounded-full border border-white/15 bg-slate-950/80 px-3 py-2 text-xs font-bold backdrop-blur-md">Photo {photoIndex + 1} of {active.images.length}</div>
              <button onClick={() => toggleWishlist(active.id)} aria-label="Toggle wishlist" className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-slate-950/80 backdrop-blur-md">
                <Heart size={19} fill={wishlist.includes(active.id) ? "#f43f5e" : "none"} className={wishlist.includes(active.id) ? "text-rose-400" : "text-white"} />
              </button>
              {active.images.length > 1 && <><button onClick={() => setPhotoIndex((photoIndex - 1 + active.images.length) % active.images.length)} className="absolute left-5 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/50 backdrop-blur"><ChevronLeft /></button><button onClick={() => setPhotoIndex((photoIndex + 1) % active.images.length)} className="absolute right-5 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/50 backdrop-blur"><ChevronRight /></button></>}
            </div>
            <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto">
              {active.images.map((image, index) => <button key={`${image}-${index}`} onClick={() => setPhotoIndex(index)} className={`h-20 min-w-28 overflow-hidden rounded-xl border-2 sm:h-24 sm:min-w-32 ${photoIndex === index ? theme.border : "border-transparent opacity-60"}`}><img src={image} alt="" className="h-full w-full object-cover" /></button>)}
            </div>
          </div>

          <div className="flex flex-col justify-center rounded-[28px] border border-white/10 bg-slate-900 p-5 sm:p-8">
            <span className={`mb-5 w-fit rounded-full px-3 py-1.5 text-xs font-extrabold ${theme.badge}`}>{active.category}</span>
            <p className="font-script text-2xl text-amber-300">{active.subtitle}</p>
            <h2 className="font-display mt-2 text-4xl leading-tight text-stone-100 sm:text-5xl">{active.title}</h2>
            <p className="mt-5 leading-7 text-stone-300">{active.description}</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/10 bg-black/10 p-4"><CalendarDays size={18} className={theme.accent} /><p className="mt-2 text-xs text-stone-400">Best Time</p><p className="mt-1 text-sm font-bold">{active.bestTime}</p></div>
              <div className="rounded-2xl border border-white/10 bg-black/10 p-4"><Mountain size={18} className={theme.accent} /><p className="mt-2 text-xs text-stone-400">Elevation / Scale</p><p className="mt-1 text-sm font-bold">{active.elevation}</p></div>
              <div className="rounded-2xl border border-white/10 bg-black/10 p-4"><Users size={18} className={theme.accent} /><p className="mt-2 text-xs text-stone-400">Duration</p><p className="mt-1 text-sm font-bold">{active.duration}</p></div>
              <div className="rounded-2xl border border-white/10 bg-black/10 p-4"><MapPin size={18} className={theme.accent} /><p className="mt-2 text-xs text-stone-400">Location</p><p className="mt-1 text-sm font-bold">Ella Highlands</p></div>
            </div>
            <div className="mt-6">
              <h3 className="mb-3 text-sm font-extrabold uppercase tracking-widest text-sky-300">Unmissable Highlights</h3>
              <ul className="space-y-3">{active.highlights.map((highlight) => <li key={highlight} className="flex gap-3 text-sm text-stone-200"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sky-400/15"><Check size={13} className="text-sky-400" /></span>{highlight}</li>)}</ul>
            </div>
            <button onClick={openExperience} className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-blue-600 px-5 py-4 font-extrabold text-white shadow-lg shadow-sky-500/20 transition hover:shadow-sky-500/40 hover:scale-[1.02]">Book Guided Experience <ArrowRight size={18} /></button>
          </div>
        </section>}

        <section className="mt-14">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div><p className="font-script text-2xl text-amber-300">Explore the collection</p><h2 className="font-display text-4xl">All Destinations</h2></div>
            <label className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2.5"><Search size={16} className="text-stone-400" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search destinations" className="w-44 bg-transparent text-sm outline-none" /></label>
          </div>
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-5">{categories.map((category) => <button key={category} onClick={() => setSelectedCategory(category)} className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-bold ${selectedCategory === category ? "border-sky-400/30 bg-sky-400/15 text-sky-300" : "border-white/10 text-stone-400"}`}>{category}</button>)}</div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => { const index = destinations.findIndex((value) => value.id === item.id); const itemTheme = themes[index % themes.length]; return <article key={item.id} className="group overflow-hidden rounded-[24px] border border-white/10 bg-slate-900">
              <div className="relative h-56 overflow-hidden"><img src={item.images[0]} alt={item.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" onError={(event) => { event.currentTarget.style.display = "none"; }} /><div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" /><span className={`absolute left-4 top-4 rounded-full px-3 py-1.5 text-xs font-bold backdrop-blur ${itemTheme.badge}`}>{item.category}</span><button onClick={() => toggleWishlist(item.id)} className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-slate-950/70"><Heart size={17} fill={wishlist.includes(item.id) ? "#f43f5e" : "none"} className={wishlist.includes(item.id) ? "text-rose-400" : "text-white"} /></button></div>
              <div className="p-5"><p className="font-script text-xl text-amber-300">{item.subtitle}</p><h3 className="font-display mt-1 text-2xl">{item.title}</h3><p className="mt-3 line-clamp-2 text-sm leading-6 text-stone-400">{item.description}</p><div className="mt-5 flex items-center justify-between"><span className="text-xs font-bold text-sky-300">{item.duration}</span><button onClick={() => { selectDestination(item.id); document.getElementById("spotlight")?.scrollIntoView({ behavior: "smooth", block: "start" }); }} className="flex items-center gap-1 text-sm font-bold hover:text-sky-300">Inspect <ArrowRight size={15} /></button></div></div>
            </article>; })}
          </div>
        </section>

        <section className="mt-14 grid gap-3 rounded-[28px] border border-white/10 bg-white/[0.03] p-4 backdrop-blur md:grid-cols-3 sm:p-5">
          {[["Golden Hour Advantage", "Plan ridge hikes for sunrise and soft highland light."], ["Scenic Rail Timings", "Watch for train crossings near Nine Arch Bridge."], ["Certified Local Guides", "SLTDA-licensed guides and private local transfers."]].map(([title, text]) => <div key={title} className="rounded-2xl border border-white/5 p-5"><Sparkles size={18} className="text-amber-300" /><h3 className="mt-3 font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-stone-400">{text}</p></div>)}
        </section>
      </div>

      {modalOpen && <div className="fixed inset-0 z-[100] grid place-items-center bg-black/75 p-4 backdrop-blur-md" role="dialog" aria-modal="true"><div className="w-full max-w-lg rounded-[28px] border border-sky-400/20 bg-slate-900 p-5 shadow-2xl sm:p-7"><div className="flex items-start justify-between"><div><p className="font-script text-xl text-amber-300">Tailored highland experience</p><h2 className="font-display text-2xl">Book {active.title}</h2></div><button onClick={() => setModalOpen(false)} className="grid h-10 w-10 place-items-center rounded-full border border-white/10"><X size={18} /></button></div>
        {confirmed ? <div className="py-10 text-center"><div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-to-r from-sky-400 to-blue-600 text-white"><Check size={30} /></div><h3 className="font-display mt-5 text-3xl">Request Confirmed</h3><p className="mt-3 text-stone-400">Our Ella guide team will contact you shortly.</p><button onClick={() => setModalOpen(false)} className="mt-6 rounded-xl bg-gradient-to-r from-sky-400 to-blue-600 px-6 py-3 font-bold text-white">Done</button></div> : <form onSubmit={(event) => { event.preventDefault(); setConfirmed(true); setToast(true); window.setTimeout(() => setToast(false), 3500); }} className="mt-6 grid gap-4"><input required placeholder="Guest name" className="rounded-xl border border-white/10 bg-black/10 px-4 py-3 outline-none focus:border-sky-400" /><input required type="email" placeholder="Email / WhatsApp" className="rounded-xl border border-white/10 bg-black/10 px-4 py-3 outline-none focus:border-sky-400" /><div className="grid grid-cols-2 gap-3"><input required type="date" className="rounded-xl border border-white/10 bg-black/10 px-4 py-3 text-stone-300 outline-none focus:border-sky-400" /><select className="rounded-xl border border-white/10 bg-slate-900 px-4 py-3 outline-none"><option>1 Guest</option><option>2 Guests</option><option>3–4 Guests</option><option>5+ Guests</option></select></div><button type="submit" className="mt-2 rounded-xl bg-gradient-to-r from-sky-400 to-blue-600 px-5 py-4 font-extrabold text-white shadow-lg shadow-sky-500/20">Confirm Guided Experience</button></form>}
      </div></div>}
      {toast && <div className="fixed bottom-5 left-1/2 z-[110] -translate-x-1/2 rounded-full border border-sky-400/30 bg-slate-900 px-5 py-3 text-sm font-bold shadow-2xl">✓ Experience request received</div>}
    </div>
  );
}








// import {
//     ArrowRight, CalendarDays, Check, ChevronLeft, ChevronRight,
//     Heart, MapPin, Mountain, Search, Sparkles, Users, X
// } from "lucide-react";
// import { useEffect, useMemo, useState } from "react";
// import type { DestinationItem } from "../../../GlobalData.ts";
// import { destinations as destinationData } from "../../../GlobalData.ts";

// const themes = [
//   { badge: "bg-sky-400/15 text-sky-300", border: "border-sky-400/30", glow: "from-sky-500/20", accent: "text-sky-400" },
//   { badge: "bg-blue-400/15 text-blue-300", border: "border-blue-400/30", glow: "from-blue-500/20", accent: "text-blue-400" },
//   { badge: "bg-cyan-400/15 text-cyan-300", border: "border-cyan-400/30", glow: "from-cyan-500/20", accent: "text-cyan-400" },
//   { badge: "bg-indigo-400/15 text-indigo-300", border: "border-indigo-400/30", glow: "from-indigo-500/20", accent: "text-indigo-400" },
//   { badge: "bg-teal-400/15 text-teal-300", border: "border-teal-400/30", glow: "from-teal-500/20", accent: "text-teal-400" },
// ];

// export default function DestinationExplorer() {
//   const [destinations] = useState<DestinationItem[]>(destinationData);
//   const [activeId, setActiveId] = useState(destinationData[0]?.id ?? "");
//   const [photoIndex, setPhotoIndex] = useState(0);
//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const [wishlist, setWishlist] = useState<string[]>([]);
//   const [modalOpen, setModalOpen] = useState(false);
//   const [confirmed, setConfirmed] = useState(false);
//   const [toast, setToast] = useState(false);
//   const [query, setQuery] = useState("");

//   useEffect(() => {
//     if (destinations.length > 0) {
//       setActiveId(destinations[0].id);
//     }
//   }, [destinations]);

//   const activeIndex = Math.max(0, destinations.findIndex((item) => item.id === activeId));
//   const active = destinations[activeIndex] ?? destinations[0];
//   const theme = themes[activeIndex % themes.length];
//   const categories = useMemo(() => ["All", ...Array.from(new Set(destinations.map((item) => item.category)))], [destinations]);
//   const filtered = destinations.filter((item) =>
//     (selectedCategory === "All" || item.category === selectedCategory) &&
//     `${item.title} ${item.subtitle}`.toLowerCase().includes(query.toLowerCase())
//   );

//   useEffect(() => setPhotoIndex(0), [activeId]);

//   const selectDestination = (id: string) => {
//     setActiveId(id);
//     setPhotoIndex(0);
//   };

//   const toggleWishlist = (id: string) => {
//     setWishlist((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id]);
//   };

//   const openExperience = () => {
//     setConfirmed(false);
//     setModalOpen(true);
//   };

//   return (
//     <div className="min-h-screen bg-slate-950 text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
//       <style>{`@import url('https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Playfair+Display:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap'); .font-display{font-family:'Playfair Display',serif}.font-script{font-family:'Caveat',cursive}`}</style>

//       {/* Decorative background blobs */}
//       <div className="pointer-events-none fixed inset-0 overflow-hidden">
//         <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-sky-500/10 blur-3xl" />
//         <div className="absolute top-1/3 -left-40 w-[400px] h-[400px] rounded-full bg-blue-600/10 blur-3xl" />
//       </div>

//       <section className="relative overflow-hidden border-b border-white/10 px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
//         {active?.images[0] && <img src={active.images[0]} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" onError={(event) => { event.currentTarget.style.display = "none"; }} />}
//         <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/30" />
//         <div className="relative mx-auto max-w-7xl">
//           <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-950/50 px-4 py-2 text-xs font-bold tracking-wide text-sky-200 backdrop-blur-xl">
//             <Sparkles size={14} /> Ceylon Visit Tours • Destination Guide
//           </div>
//           <div className="grid items-end gap-8 lg:grid-cols-[1fr_420px]">
//             <div>
//               <p className="font-script mb-2 text-3xl text-sky-300">Highlands in every heartbeat</p>
//               <h1 className="font-display max-w-3xl text-5xl leading-[1.02] text-white sm:text-6xl lg:text-7xl">Ella <span className="bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent">Destinations</span></h1>
//             </div>
//             <div className="grid grid-cols-2 gap-3">
//               <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl">
//                 <p className="text-xs text-sky-200/50">Ella Gap Climate</p><p className="mt-2 font-bold text-sky-300">21°C • Cool Mountain Mist</p>
//               </div>
//               <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl">
//                 <p className="text-xs text-sky-200/50">Your Trip List</p><p className="mt-2 text-2xl font-black text-sky-300">{wishlist.length} <span className="text-sm font-medium text-sky-200/50">saved spots</span></p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-10">
//         <div className="no-scrollbar flex gap-2 overflow-x-auto pb-5">
//           {destinations.map((item, index) => {
//             const itemTheme = themes[index % themes.length];
//             return <button key={item.id} onClick={() => selectDestination(item.id)} className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-bold transition ${activeId === item.id ? `${itemTheme.badge} ${itemTheme.border}` : "border-white/10 bg-white/5 text-sky-200/60 hover:text-white"}`}>{item.title}</button>;
//           })}
//         </div>

//         {active && <section id="spotlight" className="grid gap-8 py-6 lg:grid-cols-[7fr_5fr]">
//           <div>
//             <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] p-2 sm:p-3 backdrop-blur-xl">
//               <img key={active.images[photoIndex]} src={active.images[photoIndex]} alt={active.title} className="h-[320px] w-full rounded-[22px] object-cover sm:h-[440px] lg:h-[520px]" onError={(event) => { event.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='800'%3E%3Crect width='100%25' height='100%25' fill='%230f172a'/%3E%3Ctext x='50%25' y='50%25' fill='%2394a3b8' text-anchor='middle' font-size='28'%3EImage unavailable%3C/text%3E%3C/svg%3E"; }} />
//               <div className="absolute left-5 top-5 rounded-full border border-white/15 bg-slate-900/80 px-3 py-2 text-xs font-bold backdrop-blur-md">Photo {photoIndex + 1} of {active.images.length}</div>
//               <button onClick={() => toggleWishlist(active.id)} aria-label="Toggle wishlist" className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-slate-900/80 backdrop-blur-md">
//                 <Heart size={19} fill={wishlist.includes(active.id) ? "#f43f5e" : "none"} className={wishlist.includes(active.id) ? "text-rose-400" : "text-white"} />
//               </button>
//               {active.images.length > 1 && <><button onClick={() => setPhotoIndex((photoIndex - 1 + active.images.length) % active.images.length)} className="absolute left-5 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/50 backdrop-blur"><ChevronLeft /></button><button onClick={() => setPhotoIndex((photoIndex + 1) % active.images.length)} className="absolute right-5 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/50 backdrop-blur"><ChevronRight /></button></>}
//             </div>
//             <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto">
//               {active.images.map((image, index) => <button key={`${image}-${index}`} onClick={() => setPhotoIndex(index)} className={`h-20 min-w-28 overflow-hidden rounded-xl border-2 sm:h-24 sm:min-w-32 ${photoIndex === index ? theme.border : "border-transparent opacity-60"}`}><img src={image} alt="" className="h-full w-full object-cover" /></button>)}
//             </div>
//           </div>

//           <div className="flex flex-col justify-center rounded-[28px] border border-white/10 bg-white/[0.03] p-5 sm:p-8 backdrop-blur-xl">
//             <span className={`mb-5 w-fit rounded-full px-3 py-1.5 text-xs font-extrabold ${theme.badge}`}>{active.category}</span>
//             <p className="font-script text-2xl text-sky-300">{active.subtitle}</p>
//             <h2 className="font-display mt-2 text-4xl leading-tight text-white sm:text-5xl">{active.title}</h2>
//             <p className="mt-5 leading-7 text-sky-100/70">{active.description}</p>
//             <div className="mt-6 grid grid-cols-2 gap-3">
//               <div className="rounded-2xl border border-white/10 bg-black/20 p-4"><CalendarDays size={18} className={theme.accent} /><p className="mt-2 text-xs text-sky-200/50">Best Time</p><p className="mt-1 text-sm font-bold">{active.bestTime}</p></div>
//               <div className="rounded-2xl border border-white/10 bg-black/20 p-4"><Mountain size={18} className={theme.accent} /><p className="mt-2 text-xs text-sky-200/50">Elevation / Scale</p><p className="mt-1 text-sm font-bold">{active.elevation}</p></div>
//               <div className="rounded-2xl border border-white/10 bg-black/20 p-4"><Users size={18} className={theme.accent} /><p className="mt-2 text-xs text-sky-200/50">Duration</p><p className="mt-1 text-sm font-bold">{active.duration}</p></div>
//               <div className="rounded-2xl border border-white/10 bg-black/20 p-4"><MapPin size={18} className={theme.accent} /><p className="mt-2 text-xs text-sky-200/50">Location</p><p className="mt-1 text-sm font-bold">Ella Highlands</p></div>
//             </div>
//             <div className="mt-6">
//               <h3 className="mb-3 text-sm font-extrabold uppercase tracking-widest text-sky-300">Unmissable Highlights</h3>
//               <ul className="space-y-3">{active.highlights.map((highlight) => <li key={highlight} className="flex gap-3 text-sm text-sky-100/90"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sky-400/15"><Check size={13} className="text-sky-400" /></span>{highlight}</li>)}</ul>
//             </div>
//             <button onClick={openExperience} className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-blue-600 px-5 py-4 font-extrabold text-white shadow-lg shadow-sky-500/30 transition hover:scale-[1.02] hover:shadow-sky-400/40">Book Guided Experience <ArrowRight size={18} /></button>
//           </div>
//         </section>}

//         <section className="mt-14">
//           <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
//             <div><p className="font-script text-2xl text-sky-300">Explore the collection</p><h2 className="font-display text-4xl">All Destinations</h2></div>
//             <label className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2.5"><Search size={16} className="text-sky-200/50" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search destinations" className="w-44 bg-transparent text-sm outline-none placeholder:text-sky-200/40" /></label>
//           </div>
//           <div className="no-scrollbar flex gap-2 overflow-x-auto pb-5">{categories.map((category) => <button key={category} onClick={() => setSelectedCategory(category)} className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-bold ${selectedCategory === category ? "border-sky-400/30 bg-sky-400/15 text-sky-300" : "border-white/10 text-sky-200/60"}`}>{category}</button>)}</div>
//           <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
//             {filtered.map((item) => { const index = destinations.findIndex((value) => value.id === item.id); const itemTheme = themes[index % themes.length]; return <article key={item.id} className="group overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.03] backdrop-blur-xl hover:border-sky-400/30 transition-all duration-300">
//               <div className="relative h-56 overflow-hidden"><img src={item.images[0]} alt={item.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" onError={(event) => { event.currentTarget.style.display = "none"; }} /><div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 to-transparent" /><span className={`absolute left-4 top-4 rounded-full px-3 py-1.5 text-xs font-bold backdrop-blur ${itemTheme.badge}`}>{item.category}</span><button onClick={() => toggleWishlist(item.id)} className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-slate-900/70 backdrop-blur"><Heart size={17} fill={wishlist.includes(item.id) ? "#f43f5e" : "none"} className={wishlist.includes(item.id) ? "text-rose-400" : "text-white"} /></button></div>
//               <div className="p-5"><p className="font-script text-xl text-sky-300">{item.subtitle}</p><h3 className="font-display mt-1 text-2xl">{item.title}</h3><p className="mt-3 line-clamp-2 text-sm leading-6 text-sky-100/60">{item.description}</p><div className="mt-5 flex items-center justify-between"><span className="text-xs font-bold text-sky-300">{item.duration}</span><button onClick={() => { selectDestination(item.id); document.getElementById("spotlight")?.scrollIntoView({ behavior: "smooth", block: "start" }); }} className="flex items-center gap-1 text-sm font-bold hover:text-sky-300">Inspect <ArrowRight size={15} /></button></div></div>
//             </article>; })}
//           </div>
//         </section>

//         <section className="mt-14 grid gap-3 rounded-[28px] border border-white/10 bg-white/[0.03] p-4 backdrop-blur md:grid-cols-3 sm:p-5">
//           {[["Golden Hour Advantage", "Plan ridge hikes for sunrise and soft highland light."], ["Scenic Rail Timings", "Watch for train crossings near Nine Arch Bridge."], ["Certified Local Guides", "SLTDA-licensed guides and private local transfers."]].map(([title, text]) => <div key={title} className="rounded-2xl border border-white/5 p-5 hover:border-sky-400/20 transition-colors"><Sparkles size={18} className="text-sky-400" /><h3 className="mt-3 font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-sky-100/60">{text}</p></div>)}
//         </section>
//       </div>

//       {modalOpen && <div className="fixed inset-0 z-[100] grid place-items-center bg-black/75 p-4 backdrop-blur-md" role="dialog" aria-modal="true"><div className="w-full max-w-lg rounded-[28px] border border-sky-400/20 bg-slate-900 p-5 shadow-2xl sm:p-7"><div className="flex items-start justify-between"><div><p className="font-script text-xl text-sky-300">Tailored highland experience</p><h2 className="font-display text-2xl">Book {active.title}</h2></div><button onClick={() => setModalOpen(false)} className="grid h-10 w-10 place-items-center rounded-full border border-white/10 hover:border-sky-400/30 transition-colors"><X size={18} /></button></div>
//         {confirmed ? <div className="py-10 text-center"><div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-to-r from-sky-400 to-blue-600 text-white shadow-lg shadow-sky-500/30"><Check size={30} /></div><h3 className="font-display mt-5 text-3xl">Request Confirmed</h3><p className="mt-3 text-sky-100/60">Our Ella guide team will contact you shortly.</p><button onClick={() => setModalOpen(false)} className="mt-6 rounded-xl bg-gradient-to-r from-sky-400 to-blue-600 px-6 py-3 font-bold text-white shadow-lg shadow-sky-500/30">Done</button></div> : <form onSubmit={(event) => { event.preventDefault(); setConfirmed(true); setToast(true); window.setTimeout(() => setToast(false), 3500); }} className="mt-6 grid gap-4"><input required placeholder="Guest name" className="rounded-xl border border-white/10 bg-black/20 px-4 py-3 outline-none focus:border-sky-400 placeholder:text-sky-200/40" /><input required type="email" placeholder="Email / WhatsApp" className="rounded-xl border border-white/10 bg-black/20 px-4 py-3 outline-none focus:border-sky-400 placeholder:text-sky-200/40" /><div className="grid grid-cols-2 gap-3"><input required type="date" className="rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sky-100 outline-none focus:border-sky-400" /><select className="rounded-xl border border-white/10 bg-slate-900 px-4 py-3 outline-none focus:border-sky-400"><option>1 Guest</option><option>2 Guests</option><option>3–4 Guests</option><option>5+ Guests</option></select></div><button type="submit" className="mt-2 rounded-xl bg-gradient-to-r from-sky-400 to-blue-600 px-5 py-4 font-extrabold text-white shadow-lg shadow-sky-500/30">Confirm Guided Experience</button></form>}
//       </div></div>}
//       {toast && <div className="fixed bottom-5 left-1/2 z-[110] -translate-x-1/2 rounded-full border border-sky-400/30 bg-slate-900 px-5 py-3 text-sm font-bold shadow-2xl">✓ Experience request received</div>}
//     </div>
//   );
// }