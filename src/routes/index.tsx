import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ChefHat, Clock, Leaf, Sparkles, Star } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { FoodCard } from "@/components/site/FoodCard";
import { supabase } from "@/integrations/supabase/client";
import type { Food } from "@/lib/foods";
import hero from "@/assets/hero-jollof.jpg";
import logo from "@/assets/logo.jpeg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Abi's Kitchen — Authentic Nigerian Takeaway in the UK" },
      { name: "description", content: "Pre-order jollof, fried rice, pepper chicken and more for fast pickup. Where every bite tells a story." },
      { property: "og:title", content: "Abi's Kitchen — Authentic Nigerian Takeaway" },
      { property: "og:description", content: "Pre-order jollof, fried rice, pepper chicken and more for fast pickup." },
    ],
  }),
  component: Index,
});

function Index() {
  const { data: foods = [] } = useQuery({
    queryKey: ["foods", "featured"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("foods")
        .select("*")
        .eq("is_available", true)
        .order("sort_order");
      if (error) throw error;
      return data as Food[];
    },
  });

  const featured = [
    foods.find(f => f.name === "Jollof Rice"),
    foods.find(f => f.name === "Fried Rice"),
    foods.find(f => f.name === "Pepper Chicken"),
    foods.find(f => f.name === "Puff Puff (4)"),
  ].filter(Boolean) as Food[];

  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_20%_20%,oklch(0.68_0.18_45_/_0.4),transparent_40%),radial-gradient(circle_at_80%_70%,oklch(0.62_0.16_155_/_0.35),transparent_45%)]" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24 lg:py-32 grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-background animate-float-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-background/80 backdrop-blur">
              <Sparkles className="size-3.5" /> Nigerian Takeaway · UK
            </div>
            <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] font-semibold">
              Where every bite <span className="italic text-primary">tells a story.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base sm:text-lg text-background/75">
              Slow-cooked jollof, smoky pepper chicken and the-best sides — pre-ordered ahead, ready when you arrive. Pay at pickup.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/menu" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow hover:translate-y-[-2px] transition">
                Order Now <ArrowRight className="size-4" />
              </Link>
              <Link to="/about" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium text-background hover:bg-white/10 transition">
                Our story
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-6 text-background/70 text-sm">
              <div className="flex -space-x-1 text-primary">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="size-4 fill-primary" />)}
              </div>
              <div>Loved by hundreds of customers across the UK</div>
            </div>
          </div>

          <div className="relative animate-scale-in">
            <div className="relative aspect-square rounded-3xl overflow-hidden shadow-card ring-1 ring-white/10">
              <img src={hero} alt="Nigerian jollof rice" width={1600} height={1200} className="h-full w-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden sm:flex items-center gap-3 rounded-2xl glass border border-white/20 px-4 py-3 shadow-card">
              <img src={logo} alt="" className="h-10 w-10 rounded-full object-cover" />
              <div className="text-sm">
                <div className="font-semibold">Abi's Kitchen</div>
                <div className="text-xs text-muted-foreground">Open today · pickup ready</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-primary">Crowd favourites</div>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl">Most loved dishes</h2>
          </div>
          <Link to="/menu" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all">
            See full menu <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map(f => <FoodCard key={f.id} food={f} />)}
        </div>
      </section>

      {/* WHY US */}
      <section className="bg-muted/40 border-y border-border">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs uppercase tracking-[0.2em] text-primary">Why Abi's</div>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl">Cooked with care, ready with speed</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: Leaf, title: "Fresh ingredients", text: "Sourced locally, prepared in small batches every day." },
              { icon: Clock, title: "Fast preparation", text: "Pre-order ahead and your meal is hot when you arrive." },
              { icon: ChefHat, title: "Authentic recipes", text: "Family recipes from generations of Nigerian cooks." },
              { icon: Sparkles, title: "Convenient pickup", text: "Pick your slot — pay simply at the counter on collection." },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl bg-card p-6 shadow-soft hover:shadow-card hover:-translate-y-1 transition-all">
                <div className="inline-flex items-center justify-center size-12 rounded-xl gradient-warm text-primary-foreground shadow-glow">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-4 font-display text-xl">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs uppercase tracking-[0.2em] text-primary">Reviews</div>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl">What our customers say</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: "Chiamaka O.", text: "The jollof took me straight back to Lagos. Best I've had in the UK — easily." },
            { name: "James W.", text: "Pre-ordered for a family pickup. Hot, packed beautifully, ready on the dot. 10/10." },
            { name: "Aisha B.", text: "Pepper chicken is unreal. Will be back every weekend, no question." },
          ].map(t => (
            <figure key={t.name} className="rounded-2xl bg-card p-6 shadow-soft">
              <div className="flex gap-0.5 text-primary mb-3">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="size-4 fill-primary" />)}
              </div>
              <blockquote className="text-foreground/85">"{t.text}"</blockquote>
              <figcaption className="mt-4 text-sm text-muted-foreground">— {t.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-20">
        <div className="relative overflow-hidden rounded-3xl gradient-warm p-10 sm:p-14 text-primary-foreground shadow-glow">
          <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_top_right,white,transparent_60%)]" />
          <div className="relative grid md:grid-cols-[1fr_auto] items-center gap-6">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl">Skip the queue. Pre-order in 60 seconds.</h2>
              <p className="mt-3 max-w-xl text-primary-foreground/85">Pick your dishes, choose a pickup time, pay when you arrive. Easy.</p>
            </div>
            <Link to="/menu" className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-semibold text-foreground hover:translate-y-[-2px] transition shadow-card">
              Browse menu <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
