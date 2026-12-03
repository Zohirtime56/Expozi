import React, { useEffect, useMemo, useState } from "react";
import { ArrowDown, BookOpen, Crown, Eye, Hammer, Heart, Landmark, Lightbulb, MapPin, RotateCcw, Scale, Sparkles, Sprout, Users } from "lucide-react";
import acropolisUrl from "container:///mnt/data/src/assets/218c28790e310164-image_search_2_ancient_athens_acropolis_greece.png";
import platoUrl from "container:///mnt/data/src/assets/01c5c1352996e2f3-image_search_0_plato_philosopher_ancient_greek_statue_bust.png";
import voltaireUrl from "container:///mnt/data/src/assets/9cadcdc29e5fadc5-image_search_1_voltaire_french_philosopher_portrait.png";

const nav = [
  { href: "#question", label: "La Question" },
  { href: "#platon", label: "Platon" },
  { href: "#cite", label: "Cité idéale" },
  { href: "#eldorado", label: "Eldorado" },
  { href: "#comparaison", label: "Comparaison" },
  { href: "#quiz", label: "Quiz" },
  { href: "#conclusion", label: "Conclusion" },
];

const cities = [
  { icon: Hammer, title: "Producteurs", subtitle: "Paysans · Artisans", body: "Ils nourrissent la cité. Paysans, artisans et commerçants produisent la nourriture, les objets et les échanges qui permettent à la vie de tenir debout.", detail: "Sans eux, aucune cité ne mange, ne se loge, ne s’habille. Leur force n’est pas de commander, mais de faire.", number: "I" },
  { icon: Landmark, title: "Gardiens", subtitle: "Soldats · Protecteurs", body: "Ils protègent la cité. Courageux et disciplinés, ils défendent les frontières et l’ordre intérieur, sans chercher à s’enrichir.", detail: "Leur courage ne vaut que s’il reste au service de tous. Sinon, la force devient domination.", number: "II" },
  { icon: Crown, title: "Philosophes-Rois", subtitle: "Gouvernent · Pensent", body: "Ils gouvernent la cité. Ils cherchent la vérité et connaissent l’Idée du Bien : ce qui est vraiment juste, au-delà des intérêts particuliers.", detail: "Le riche gouverne pour devenir plus riche. Le soldat pour devenir plus fort. Le philosophe seul gouverne sans intérêt personnel.", number: "III" },
];

const compare = [
  { q: "Qui gouverne ?", platon: "Les philosophes-rois, parce qu’ils connaissent le Bien.", voltaire: "Un roi qui laisse libres : personne ne doit écraser l’autre." },
  { q: "Que vaut l’or ?", platon: "Un piège : il corrompt les gardiens et détourne de la justice.", voltaire: "Rien à Eldorado. L’or y est si commun que les enfants jouent avec." },
  { q: "Où est le bonheur ?", platon: "Dans l’harmonie : chacun à la place de son talent.", voltaire: "Dans le travail simple et utile, loin de la soif de pouvoir." },
  { q: "Quelle vision ?", platon: "Une cité construite par la raison, comme un corps en bonne santé.", voltaire: "Une cité découverte : le bonheur existe déjà quand on cesse de détruire." },
];

const quiz = [
  { q: "Qui doit gouverner selon Platon ?", options: ["Les plus riches", "Les philosophes-rois", "Les soldats les plus forts"], answer: 1, why: "Seuls les philosophes connaissent l’Idée du Bien. Ils gouvernent sans chercher à s’enrichir." },
  { q: "Que dit Candide à la fin du conte ?", options: ["« Il faut conquérir Eldorado. »", "« Il faut cultiver notre jardin. »", "« Il faut devenir roi. »"], answer: 1, why: "Le bonheur ne se trouve ni dans l’or ni dans le pouvoir, mais dans un travail simple et utile." },
  { q: "Que représente Eldorado ?", options: ["Un pays de guerre", "Une ville où l’or vaut plus que tout", "Une cité sans guerre, sans prison, sans pauvreté"], answer: 2, why: "Pas de guerre, pas de prison, pas de tribunal, pas de pauvreté. Le roi y dit : « Vous êtes libres. »" },
];

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-visible")), { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

export default function App() {
  const [progress, setProgress] = useState(0);
  const [city, setCity] = useState(2);
  const [view, setView] = useState<"comparer" | "platon" | "voltaire">("comparer");
  const [answers, setAnswers] = useState<(number | null)[]>([null, null, null]);
  const [finished, setFinished] = useState(false);
  const particles = useMemo(() => Array.from({ length: 26 }, (_, i) => ({ left: (i * 37) % 100, size: 3 + (i % 5), delay: (i % 9) * 1.2, duration: 9 + (i % 7) })), []);
  const score = answers.filter((a, i) => a === quiz[i].answer).length;
  const answered = answers.filter((a) => a !== null).length;

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? Math.min(100, (h.scrollTop / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const choose = (qi: number, oi: number) => {
    if (answers[qi] !== null) return;
    setAnswers((prev) => prev.map((v, i) => (i === qi ? oi : v)));
  };
  const restart = () => { setAnswers([null, null, null]); setFinished(false); };

  return (
    <div data-safe-area-inset-root style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)", minHeight: "100vh", background: "var(--night)" }} className="text-[var(--ink)] overflow-x-clip">
      {/* NAV */}
      <header data-safe-area-sticky-top style={{ top: "var(--safe-area-inset-top)" }} className="sticky z-50 border-b border-[rgba(212,175,55,0.22)] bg-[rgba(10,17,40,0.9)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="#accueil" className="flex items-center gap-2 min-w-0">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--gold)] text-[#0A1128] font-black">Φ</span>
            <span className="leading-tight"><span className="block text-[11px] tracking-[0.22em] uppercase text-[var(--gold-soft)]">Exposé de philosophie</span><span className="font-serif-display text-base sm:text-lg font-bold">La Cité Idéale</span></span>
          </a>
          <nav className="hidden lg:flex items-center gap-5 text-sm font-semibold text-[var(--muted)]" aria-label="Sections de l’exposé">
            {nav.map((n) => <a key={n.href} className="hover:text-[var(--gold-soft)]" href={n.href}>{n.label}</a>)}
          </nav>
          <a href="#quiz" className="btn-gold rounded-full px-4 py-2 text-sm font-extrabold">Tester la classe →</a>
        </div>
        <div className="h-[3px] bg-white/10"><div className="h-full bg-gradient-to-r from-[#F2D98C] via-[var(--gold)] to-[#9A7B24] transition-[width] duration-150" style={{ width: `${progress}%` }} /></div>
      </header>

      {/* HERO */}
      <section id="accueil" className="relative overflow-hidden">
        <img src={acropolisUrl} alt="L’Acropole d’Athènes au crépuscule, berceau de la pensée de Platon" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(10,17,40,0.68)] via-[rgba(10,17,40,0.72)] to-[var(--night)]" />
        <div className="absolute inset-0 starfield opacity-70" />
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">{particles.map((p, i) => <span key={i} className="particle" style={{ left: `${p.left}%`, width: p.size, height: p.size, animationDelay: `${p.delay}s`, animationDuration: `${p.duration}s` }} />)}</div>
        <div className="relative mx-auto flex min-h-[92svh] max-w-7xl flex-col justify-center px-4 py-16 sm:px-6 sm:py-20">
          <p className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-[rgba(212,175,55,0.45)] bg-black/30 px-4 py-2 text-xs font-bold tracking-[0.22em] uppercase text-[var(--gold-soft)]"><Sparkles size={15} /> De Platon à Voltaire</p>
          <p className="font-serif-display text-[clamp(1.7rem,5vw,3.4rem)] italic text-[var(--gold-soft)]">Exposé sur</p>
          <h1 className="font-serif-display max-w-5xl text-[clamp(2.9rem,8.5vw,7rem)] font-black leading-[0.92] tracking-tight">La République <span className="gold-text">&amp;</span> <br className="hidden sm:block" /> Eldorado</h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-xl">De Platon à Voltaire, un voyage à la recherche de la ville juste et heureuse. Deux philosophes, deux cités, une même obsession : comment bien vivre ensemble ?</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#question" className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-extrabold">Commencer le voyage <ArrowDown size={18} /></a>
            <a href="#conclusion" className="btn-ghost inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-bold">Voir la conclusion</a>
          </div>
          <div className="mt-14 grid max-w-4xl grid-cols-3 gap-2 sm:gap-4">
            {[{ n: "2", l: "philosophes" }, { n: "3", l: "cités à explorer" }, { n: "1", l: "question centrale" }].map((s) => <div key={s.l} className="glass rounded-2xl px-3 py-4 text-center sm:px-6"><div className="font-serif-display text-3xl font-black text-[var(--gold-soft)] sm:text-5xl">{s.n}</div><div className="mt-1 text-[10px] font-bold uppercase tracking-normal text-white/70 [overflow-wrap:anywhere] sm:text-sm">{s.l}</div></div>)}
          </div>
          <p className="mt-5 text-sm text-white/70"><strong className="text-white">La question :</strong> Qu’est-ce que la justice ?</p>
        </div>
      </section>

      {/* QUESTION */}
      <section id="question" className="relative px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-5xl text-center">
          <Reveal><span className="text-6xl font-black text-[var(--gold)]/20 sm:text-8xl">01</span><p className="mt-2 text-xs font-extrabold tracking-[0.3em] uppercase text-[var(--gold)]">La question</p></Reveal>
          <Reveal><div className="quote-mark" aria-hidden="true">“</div><blockquote className="font-serif-display -mt-8 text-[clamp(2.3rem,7vw,5.2rem)] font-bold leading-[1.05]">Qu’est-ce que <span className="gold-text italic">la justice ?</span></blockquote><div className="gold-line mx-auto mt-8 max-w-xs" /><p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">Tout l’exposé part d’ici. Platon cherche une réponse dans la raison. Voltaire la cherche dans une cité qui semble impossible. Et nous, que répondons-nous ?</p></Reveal>
          <Reveal className="mt-10 flex flex-wrap justify-center gap-3">{["La justice, est-ce obéir ?", "Est-ce partager ?", "Est-ce laisser chacun libre ?"].map((t) => <span key={t} className="chip rounded-full px-4 py-2 text-sm font-semibold">{t}</span>)}</Reveal>
        </div>
      </section>

      {/* PLATON */}
      <section id="platon" className="bg-[var(--surface-2)] px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-4"><div><span className="text-6xl font-black text-[var(--gold)]/20 sm:text-8xl">02</span><h2 className="font-serif-display text-[clamp(2.2rem,5vw,4rem)] font-black leading-none">Platon <span className="gold-text italic">et la cité malade</span></h2></div><p className="max-w-sm text-sm leading-relaxed text-[var(--muted)]">Athènes, vers 380 avant J.-C. Platon écrit <em>La République</em>, son livre le plus célèbre.</p></Reveal>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <Reveal><figure className="relative"><div className="absolute -inset-3 rounded-[2rem] border border-[rgba(212,175,55,0.35)]" /><img src={platoUrl} alt="Buste de Platon, philosophe grec" className="relative aspect-[4/5] w-full rounded-[2rem] object-cover shadow-2xl" /><figcaption className="mt-4 flex items-center gap-2 text-sm text-[var(--muted)]"><Eye size={16} className="text-[var(--gold)]" /> Buste de Platon — la pensée comme boussole de la cité.</figcaption></figure></Reveal>
            <Reveal><p className="font-serif-display text-2xl leading-snug sm:text-3xl">Après la mort de Socrate, Athènes est devenue <span className="text-[var(--gold-soft)]">injuste et corrompue</span>. Platon se demande : comment reconstruire une ville juste ?</p><p className="mt-5 leading-relaxed text-[var(--muted)]">Sa réponse est une image puissante : la justice fonctionne comme un corps. La tête pense, le cœur bat, les pieds marchent. Si les pieds veulent penser, le corps tombe malade. Pour la ville, c’est pareil : chacun doit faire le travail pour lequel il est doué.</p><div className="mt-7 rounded-2xl border border-[var(--line)] bg-[var(--night)] p-5"><p className="font-serif-display text-xl italic text-[var(--gold-soft)]">« La justice, c’est l’harmonie. »</p><p className="mt-2 text-sm text-[var(--muted)]">Quand chaque partie fait ce qu’elle sait faire, sans envahir la place des autres, la cité entière respire.</p></div></Reveal>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[{ icon: BookOpen, t: "Platon & Socrate", d: "Platon prolonge la pensée de son maître Socrate : chercher la vérité, même quand elle dérange." }, { icon: Heart, t: "Corps & Ville", d: "Tête, cœur, pieds : trois parties, un seul corps. Trois groupes, une seule cité juste." }, { icon: Scale, t: "Justice = Harmonie", d: "Être juste, ce n’est pas tout posséder. C’est être à sa juste place, au service de l’ensemble." }].map((c) => <Reveal key={c.t}><article className="card-3d h-full rounded-3xl bg-[var(--night)] p-6 shadow-xl"><c.icon className="text-[var(--gold)]" size={30} /><h3 className="font-serif-display mt-4 text-2xl font-bold">{c.t}</h3><p className="mt-2 leading-relaxed text-[var(--muted)]">{c.d}</p></article></Reveal>)}
          </div>
        </div>
      </section>

      {/* CITÉ IDÉALE */}
      <section id="cite" className="px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mx-auto mb-12 max-w-3xl text-center"><span className="text-6xl font-black text-[var(--gold)]/20 sm:text-8xl">03</span><h2 className="font-serif-display text-[clamp(2.2rem,5vw,4rem)] font-black leading-none">La cité <span className="gold-text italic">idéale</span></h2><p className="mt-4 leading-relaxed text-[var(--muted)]">Trois groupes, trois talents, un seul équilibre. Touchez une carte pour découvrir son rôle.</p></Reveal>
          <div className="grid gap-5 md:grid-cols-3">{cities.map((c, i) => <button key={c.title} onClick={() => setCity(i)} aria-pressed={city === i} className={`card-3d rounded-[1.8rem] p-6 text-left sm:p-7 ${city === i ? "bg-gradient-to-b from-[rgba(212,175,55,0.22)] to-[var(--surface-2)] shadow-[0_0_0_2px_var(--gold)]" : "glass"}`}><div className="flex items-start justify-between"><span className="grid h-14 w-14 place-items-center rounded-2xl bg-[var(--gold)] text-[#0A1128]"><c.icon size={28} /></span><span className="font-serif-display text-3xl text-[var(--gold)]/60">{c.number}</span></div><h3 className="font-serif-display mt-6 text-3xl font-bold">{c.title}</h3><p className="mt-1 text-sm font-bold uppercase tracking-wider text-[var(--gold-soft)]">{c.subtitle}</p><p className="mt-4 leading-relaxed text-[var(--muted)]">{c.body}</p>{city === i && <p className="mt-5 border-t border-[var(--line)] pt-4 font-medium text-[var(--ink)]">{c.detail}</p>}<span className="mt-5 inline-block text-sm font-extrabold text-[var(--gold)]">{city === i ? "Carte ouverte ↓" : "Découvrir →"}</span></button>)}</div>
          <Reveal className="mt-10 grid gap-4 md:grid-cols-3">{[{ t: "Le riche", d: "Il gouverne pour devenir plus riche : son intérêt personnel fausse la justice." }, { t: "Le soldat", d: "Il gouverne pour devenir plus fort : la force, seule, ne dit pas ce qui est juste." }, { t: "Le philosophe", d: "Il gouverne sans intérêt personnel : il cherche le Bien et le bien de toute la cité." }].map((x) => <article key={x.t} className="rounded-3xl border border-[var(--line)] bg-[var(--surface-2)] p-6"><h3 className="font-serif-display text-2xl font-bold text-[var(--gold-soft)]">{x.t}</h3><p className="mt-2 leading-relaxed text-[var(--muted)]">{x.d}</p></article>)}</Reveal>
          <Reveal className="mt-10 overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[var(--surface-2)] p-6 sm:p-9"><div className="grid items-center gap-6 md:grid-cols-[auto_1fr]"><span className="grid h-16 w-16 place-items-center rounded-full bg-[var(--gold)] text-3xl text-[#0A1128]">⚕</span><div><h3 className="font-serif-display text-2xl font-bold sm:text-3xl">L’analogie du médecin</h3><p className="mt-2 max-w-4xl leading-relaxed text-[var(--muted)]">Seul le médecin connaît la santé, donc seul lui peut soigner une ville malade. Pour Platon, seul le philosophe connaît le Bien, donc seul lui peut gouverner sans se servir lui-même.</p></div></div></Reveal>
        </div>
      </section>

      {/* ELDORADO */}
      <section id="eldorado" className="bg-[#070D20] px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4"><div><span className="text-6xl font-black text-[var(--gold)]/20 sm:text-8xl">04</span><h2 className="font-serif-display text-[clamp(2.2rem,5vw,4rem)] font-black leading-none">Eldorado, <span className="gold-text italic">le rêve d’or</span></h2></div><p className="max-w-md text-sm leading-relaxed text-[var(--muted)]">Dans <em>Candide</em>, Voltaire invente une cité qui semble impossible — et pourtant si simple.</p></Reveal>
          <Reveal><figure className="relative overflow-hidden rounded-[2rem] border border-[rgba(212,175,55,0.4)] bg-gradient-to-br from-[#F2D98C] via-[#D4AF37] to-[#4A3400] shadow-2xl"><div className="starfield absolute inset-0 opacity-60" /><div className="relative flex min-h-[300px] flex-col items-center justify-center px-6 py-16 text-center sm:min-h-[420px]"><p className="text-xs font-extrabold uppercase tracking-[0.35em] text-[#0A1128]/80">La cité dorée</p><p className="font-serif-display mt-3 text-[clamp(2.5rem,7vw,5.5rem)] font-black leading-none text-[#0A1128]">ELDORADO</p><p className="mt-4 max-w-xl text-base font-bold text-[#0A1128]/85 sm:text-lg">Là où l’or ne vaut rien, et où la liberté vaut tout.</p></div><figcaption className="relative bg-black/55 p-5 text-sm text-white/90 sm:p-6">Eldorado, la cité dorée — une utopie où la richesse ne fait plus la loi.</figcaption></figure></Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{["Pas de guerre", "Pas de prison", "Pas de tribunal", "Pas de pauvreté"].map((t) => <div key={t} className="glass rounded-2xl px-5 py-5 text-center font-serif-display text-xl font-bold">{t}</div>)}</div>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.35fr_1fr]">
            <Reveal><p className="text-lg leading-relaxed text-white/85 sm:text-xl">À Eldorado, l’or et les diamants n’ont aucune valeur. Ils sont si nombreux que les enfants jouent avec. Le roi y prononce une phrase révolutionnaire :</p><blockquote className="my-7 border-l-4 border-[var(--gold)] pl-5 font-serif-display text-3xl italic leading-tight text-[var(--gold-soft)] sm:text-4xl">« Vous êtes libres. »</blockquote><p className="leading-relaxed text-[var(--muted)]">Le bonheur n’est pas dans l’or ni dans le pouvoir, mais dans un travail simple. Voltaire ne rêve pas d’une cité parfaite gouvernée par des sages : il montre que la paix commence quand on cesse de se battre pour posséder.</p><div className="mt-8 rounded-3xl bg-[var(--gold)] p-6 text-[#0A1128] sm:p-8"><p className="text-xs font-extrabold uppercase tracking-[0.25em]">La phrase à retenir</p><p className="font-serif-display mt-2 text-3xl font-black leading-tight sm:text-4xl">« Il faut cultiver notre jardin. »</p><p className="mt-3 font-medium">Prendre soin de ce qui est à nous, ici, maintenant. Voilà la sagesse de Candide.</p></div></Reveal>
            <Reveal><article className="glass overflow-hidden rounded-[2rem]"><img src={voltaireUrl} alt="Portrait de Voltaire, auteur de Candide" className="aspect-[4/3] w-full object-cover" /><div className="p-6"><p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[var(--gold)]">Voltaire · 1694 – 1778</p><h3 className="font-serif-display mt-2 text-3xl font-bold">Le philosophe qui rit pour penser</h3><p className="mt-3 leading-relaxed text-[var(--muted)]">Écrivain et philosophe des Lumières, Voltaire dénonce l’intolérance et l’injustice avec humour. Dans <em>Candide</em> (1759), il invente Eldorado pour poser une question simple : et si le bonheur était déjà là, à condition de changer de regard ?</p><p className="mt-4 inline-flex items-center gap-2 rounded-full bg-[rgba(212,175,55,0.14)] px-3 py-2 text-sm font-bold text-[var(--gold-soft)]"><MapPin size={15} /> Paris · Ferney · Les Lumières</p></div></article></Reveal>
          </div>
        </div>
      </section>

      {/* COMPARAISON */}
      <section id="comparaison" className="px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal className="text-center"><span className="text-6xl font-black text-[var(--gold)]/20 sm:text-8xl">05</span><h2 className="font-serif-display text-[clamp(2.2rem,5vw,4rem)] font-black">Platon <span className="gold-text italic">ou</span> Voltaire ?</h2><p className="mx-auto mt-3 max-w-2xl text-[var(--muted)]">Deux réponses, deux tempéraments. Choisissez un regard pour éclairer le tableau.</p></Reveal>
          <Reveal className="mx-auto mt-8 flex w-fit flex-wrap justify-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface-2)] p-1.5">{([{ id: "comparer", label: "Comparer" }, { id: "platon", label: "Regard Platon" }, { id: "voltaire", label: "Regard Voltaire" }] as const).map((b) => <button key={b.id} onClick={() => setView(b.id)} className={`rounded-full px-4 py-2.5 text-sm font-extrabold sm:px-5 ${view === b.id ? "bg-[var(--gold)] text-[#0A1128]" : "text-[var(--muted)] hover:text-white"}`}>{b.label}</button>)}</Reveal>
          <Reveal className="mt-8 overflow-hidden rounded-3xl border border-[var(--line)]">
            <div className="grid grid-cols-[1fr_1.2fr_1.2fr] bg-[var(--surface-2)] text-left text-xs font-extrabold uppercase tracking-wider sm:text-sm"><div className="p-4 sm:p-5">La question</div><div className={`p-4 sm:p-5 ${view === "platon" ? "bg-[var(--gold)] text-[#0A1128]" : view === "voltaire" ? "opacity-45" : ""}`}>Platon</div><div className={`p-4 sm:p-5 ${view === "voltaire" ? "bg-[var(--gold)] text-[#0A1128]" : view === "platon" ? "opacity-45" : ""}`}>Voltaire</div></div>
            {compare.map((r) => <div key={r.q} className="grid grid-cols-[1fr_1.2fr_1.2fr] border-t border-[var(--line)]"><div className="p-4 font-serif-display font-bold sm:p-5 sm:text-lg">{r.q}</div><div className={`p-4 text-sm leading-relaxed text-[var(--muted)] sm:p-5 sm:text-base ${view === "platon" ? "bg-[rgba(212,175,55,0.10)] text-[var(--ink)]" : view === "voltaire" ? "opacity-45" : ""}`}>{r.platon}</div><div className={`p-4 text-sm leading-relaxed text-[var(--muted)] sm:p-5 sm:text-base ${view === "voltaire" ? "bg-[rgba(212,175,55,0.10)] text-[var(--ink)]" : view === "platon" ? "opacity-45" : ""}`}>{r.voltaire}</div></div>)}
          </Reveal>
          <Reveal className="mt-6 flex items-start gap-3 rounded-2xl bg-[rgba(212,175,55,0.10)] p-5"><Lightbulb className="mt-0.5 shrink-0 text-[var(--gold)]" /><p className="leading-relaxed"><strong>À retenir :</strong> Platon construit la justice par la raison et l’ordre. Voltaire la découvre dans la liberté et le travail simple. Deux chemins, une même exigence : ne pas laisser la soif de pouvoir détruire la vie commune.</p></Reveal>
        </div>
      </section>

      {/* QUIZ */}
      <section id="quiz" className="bg-[var(--surface-2)] px-4 py-20 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-4xl">
          <Reveal className="text-center"><span className="text-6xl font-black text-[var(--gold)]/20 sm:text-8xl">06</span><h2 className="font-serif-display text-[clamp(2.2rem,5vw,4rem)] font-black">Quiz <span className="gold-text italic">pour la classe</span></h2><p className="mt-3 text-[var(--muted)]">Trois questions, une réponse immédiate. {answered} / 3 répondues · Score : {score} / 3</p></Reveal>
          <div className="mt-10 space-y-5">{quiz.map((item, qi) => <Reveal key={item.q}><article className="rounded-3xl border border-[var(--line)] bg-[var(--night)] p-5 sm:p-7"><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--gold)] font-black text-[#0A1128]">{qi + 1}</span><h3 className="font-serif-display text-xl font-bold sm:text-2xl">{item.q}</h3></div><div className="mt-5 grid gap-2 sm:grid-cols-3">{item.options.map((opt, oi) => { const chosen = answers[qi] === oi; const correct = oi === item.answer; const show = answers[qi] !== null; return <button key={opt} onClick={() => choose(qi, oi)} className={`rounded-2xl border px-4 py-3 text-left text-sm font-bold leading-snug transition ${show && correct ? "border-emerald-400 bg-emerald-400/15 text-emerald-200" : show && chosen ? "border-rose-400 bg-rose-400/15 text-rose-200" : "border-white/15 bg-white/5 hover:border-[var(--gold)]"}`}>{show && correct ? "✓ " : show && chosen ? "✕ " : ""}{opt}</button>; })}</div>{answers[qi] !== null && <p className="mt-4 rounded-xl bg-[rgba(212,175,55,0.10)] p-4 text-sm leading-relaxed"><strong className="text-[var(--gold-soft)]">Pourquoi ?</strong> {item.why}</p>}</article></Reveal>)}</div>
          <Reveal className="mt-7 flex flex-col items-center gap-4 text-center">{answered === 3 && !finished && <button onClick={() => setFinished(true)} className="btn-gold rounded-full px-7 py-3 font-extrabold">Voir mon résultat</button>}{finished && <div className="w-full rounded-3xl bg-[var(--gold)] p-6 text-[#0A1128] sm:p-8"><p className="text-xs font-extrabold uppercase tracking-[0.25em]">Résultat</p><p className="font-serif-display mt-2 text-4xl font-black sm:text-5xl">{score} / 3</p><p className="mt-2 font-bold">{score === 3 ? "Parfait. La cité juste n’a plus de secret pour vous." : score === 2 ? "Très bien. Une dernière relecture, et c’est parfait." : "Bon début. Revenez aux sections Platon et Eldorado, puis rejouez."}</p></div>}<button onClick={restart} className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-5 py-2.5 font-bold text-[var(--gold-soft)]"><RotateCcw size={16} /> Rejouer</button></Reveal>
        </div>
      </section>

      {/* CONCLUSION */}
      <section id="conclusion" className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-28">
        <div className="absolute inset-0 starfield opacity-40" />
        <div className="relative mx-auto max-w-6xl">
          <Reveal className="text-center"><span className="text-6xl font-black text-[var(--gold)]/20 sm:text-8xl">07</span><h2 className="font-serif-display text-[clamp(2.4rem,6vw,5rem)] font-black leading-tight">La cité juste <span className="gold-text italic">commence ici.</span></h2><p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">Platon nous apprend à penser la justice comme une harmonie. Voltaire nous apprend à la vivre dans la liberté et le travail. À nous de choisir, chaque jour, la cité que nous voulons habiter.</p></Reveal>
          <Reveal className="relative mt-14 grid gap-8 sm:grid-cols-3"><div className="absolute left-4 right-4 top-5 hidden h-px bg-[var(--line)] sm:block" />{[{ date: "380 av. J.-C.", t: "Platon", d: "La République imagine une cité gouvernée par la sagesse." }, { date: "1759", t: "Voltaire", d: "Candide découvre Eldorado et cultive son jardin." }, { date: "Aujourd’hui", t: "Nous", d: "À nous de faire de la classe, de l’école, de la ville, un lieu plus juste." }].map((s) => <div key={s.date} className="relative"><span className="relative z-10 block h-10 w-10 rounded-full border-2 border-[var(--gold)] bg-[var(--night)] text-center font-serif-display text-lg font-black leading-9 text-[var(--gold)]">•</span><p className="mt-4 text-sm font-extrabold tracking-widest uppercase text-[var(--gold)]">{s.date}</p><h3 className="font-serif-display mt-1 text-2xl font-bold">{s.t}</h3><p className="mt-2 leading-relaxed text-[var(--muted)]">{s.d}</p></div>)}</Reveal>
          <Reveal className="mt-14 grid gap-4 sm:grid-cols-3">{[{ icon: Scale, t: "Penser juste" }, { icon: Users, t: "Vivre ensemble" }, { icon: Sprout, t: "Cultiver son jardin" }].map((c) => <div key={c.t} className="glass rounded-2xl p-5 text-center"><c.icon className="mx-auto text-[var(--gold)]" /><p className="font-serif-display mt-3 text-xl font-bold">{c.t}</p></div>)}</Reveal>
        </div>
      </section>

      <footer className="border-t border-[var(--line)] bg-[#070D20] px-4 py-10 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
          <div><p className="font-serif-display text-xl font-bold">Exposé de Philosophie • La Cité Idéale</p><p className="mt-1 text-sm text-[var(--muted)]">De Platon à Voltaire, à la recherche de la ville juste et heureuse.</p></div>
          <a href="#accueil" className="btn-gold rounded-full px-6 py-3 font-extrabold">Présenter depuis le début ↑</a>
        </div>
      </footer>
    </div>
  );
}
