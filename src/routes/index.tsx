import { useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock,
  Image as ImageIcon,
  Video,
  Lightbulb,
  MessageSquareQuote,
  PenLine,
  Play,
  Sparkles,
  TrendingUp,
  Wallet,
} from "lucide-react";

import { SiteHeader, BizAILogo } from "@/components/landing/SiteHeader";
import { LegalLinks } from "@/components/landing/LegalLinks";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PLANS } from "@/lib/plans";
import heroImage from "@/assets/hero-bizai.jpg";
import featurePostsImage from "@/assets/feature-posts.jpg";
import featureCalendarImage from "@/assets/feature-calendrier.jpg";
import featureReviewsImage from "@/assets/feature-avis.jpg";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: "BizAI — Posts Instagram et réponses aux avis pour restaurants",
      description:
        "Tes posts Instagram et tes réponses aux avis Google prêts en 30 secondes, pensés pour les restaurants.",
      path: "/",
      image: "https://bizai-smart-content.lovable.app/og-bizai.jpg",
    }),
  component: Landing,
});

const benefits = [
  {
    icon: Clock,
    title: "Gagne des heures chaque semaine",
    text: "Ce qui te prenait une soirée se fait maintenant en deux minutes, entre deux clients.",
  },
  {
    icon: TrendingUp,
    title: "Une communication régulière",
    text: "Publie sans interruption et reste visible auprès de tes clients locaux.",
  },
  {
    icon: Sparkles,
    title: "Un ton toujours professionnel",
    text: "Des textes clairs, soignés et adaptés à ton métier, sans faute et sans blocage.",
  },
  {
    icon: Wallet,
    title: "Moins cher qu'une agence",
    text: "Le prix d'un abonnement, pas d'un prestataire mensuel.",
  },
];

const demoPost = [
  { label: "ACCROCHE", text: "Une pause midi gourmande et sans chichi, ça vous dit ? 🍽️" },
  {
    label: "TEXTE DU POST",
    text: "On a une super nouvelle pour égayer vos déjeuners de la semaine ! Venez découvrir notre toute nouvelle formule midi à 14€ seulement. Au menu : des plats réconfortants cuisinés avec amour et notre délicieux dessert maison pour terminer sur une touche bien sucrée. Que ce soit pour un break rapide entre deux réunions ou un moment convivial entre collègues, on vous accueille avec grand plaisir.",
  },
  {
    label: "APPEL À L'ACTION",
    text: "Envie de tester ? Réservez votre table en quelques clics via le lien en bio ou contactez-nous en message privé !",
  },
  { label: "HASHTAGS", text: "#restaurant #formulemidi #pausemidi #dejeuner #dessertmaison #faitmaison #bonplanfood #instafood" },
];

const steps = [
  {
    number: "01",
    title: "Décris ton activité",
    text: "Ton métier, ton style, ta ville. Une fois pour toutes.",
  },
  {
    number: "02",
    title: "Choisis un outil",
    text: "Publication, réponse à un avis, idée de contenu ou calendrier.",
  },
  {
    number: "03",
    title: "Publie",
    text: "Tu récupères un texte prêt à l'emploi, que tu peux ajuster en un clic.",
  },
];

const features = [
  {
    icon: PenLine,
    title: "Générateur de posts",
    text: "Des publications Instagram, Facebook ou Google adaptées à ton commerce et à tes offres.",
  },
  {
    icon: MessageSquareQuote,
    title: "Réponses aux avis",
    text: "Réponds avec justesse aux avis positifs comme aux critiques, sans y passer la journée.",
  },
  {
    icon: Lightbulb,
    title: "Idées de contenu",
    text: "Une réserve d'idées pertinentes pour ton métier, prêtes à être transformées en posts.",
  },
  {
    icon: CalendarDays,
    title: "Calendrier marketing",
    text: "Vois ton mois d'un coup d'œil et planifie tes temps forts sans rien oublier.",
  },
  {
    icon: ImageIcon,
    title: "Créateur d'images",
    text: "Un visuel pour ton plat du jour ou ta promo, créé à partir d'une simple description.",
  },
  {
    icon: Video,
    title: "Créateur de vidéos",
    text: "De courtes vidéos pour mettre en avant tes offres sur les réseaux.",
  },
];

const plans = PLANS.map((plan) => ({
  id: plan.id,
  name: plan.name.toUpperCase(),
  price: plan.priceLabel,
  generations: `${plan.generations.toLocaleString("fr-FR")} générations par mois`,
  highlight: Boolean(plan.highlight),
  perks: plan.features,
}));

const faq = [
  {
    q: "Est-ce que je dois savoir écrire ou utiliser l'IA ?",
    a: "Non. Tu réponds à deux ou trois questions simples sur ton activité et BizAI rédige à ta place. Aucune compétence technique n'est nécessaire.",
  },
  {
    q: "Est-ce que ça marche pour mon métier ?",
    a: "BizAI est conçu pour les petites entreprises de proximité : restaurants, coiffeurs, barbiers, garages, boutiques, agences immobilières et artisans.",
  },
  {
    q: "Qu'est-ce qu'une génération ?",
    a: "Chaque texte ou image créé compte pour une génération : une publication, une réponse à un avis, une série d'idées ou un visuel. Les vidéos ont leur propre quota.",
  },
  {
    q: "Puis-je changer de plan ou arrêter ?",
    a: "Oui, tu peux changer d'offre ou arrêter quand tu le souhaites, sans engagement de durée.",
  },
  {
    q: "Les textes m'appartiennent-ils ?",
    a: "Oui, tout ce que tu génères est à toi et tu peux le modifier librement avant publication.",
  },
];

const businessProfiles = [
  {
    case: "Cas d'usage : gérante d'un salon de coiffure",
    example:
      "Entre deux rendez-vous, elle prépare la semaine de publications en quelques minutes : BizAI propose les textes, elle ajuste et publie. Plus jamais de page blanche.",
  },
  {
    case: "Cas d'usage : restaurateur indépendant",
    example:
      "Chaque nouvel avis Google reçoit une réponse proposée par BizAI, dans le ton du restaurant. Il relit, ajuste si besoin, et publie — même les soirs de rush.",
  },
  {
    case: "Cas d'usage : créatrice et commerçante",
    example:
      "Elle planifie son mois de contenu d'un coup : le calendrier de BizAI lui montre quoi publier chaque semaine pour faire venir ses clientes en boutique.",
  },
];

function Landing() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8%", threshold: 0.12 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-primary-soft/60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="hero-drift pointer-events-none absolute -right-20 top-16 h-44 w-72 rotate-12 rounded-[3rem] border border-primary/15 bg-primary-soft/30" />
        <div className="hero-drift-delayed pointer-events-none absolute -left-24 bottom-16 h-32 w-64 -rotate-12 rounded-[3rem] border border-primary/10 bg-background/50" />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-8 md:py-16 lg:gap-12 lg:py-20">
          <div className="min-w-0 animate-fade-in-up text-center md:text-left">
            <Badge variant="secondary" className="mb-6 rounded-full px-3 py-1 text-xs font-semibold">
              Assistant IA pour les restaurants
            </Badge>
            <h1 className="text-4xl font-extrabold leading-[1.08] sm:text-5xl md:text-4xl lg:text-5xl xl:text-6xl">
              Tes posts Instagram et tes réponses aux avis Google,{" "}
              <span className="text-gradient-hero">prêts en 30 secondes.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg md:mx-0">
              Pour les restaurants, brasseries, pizzerias, kebabs et boulangeries : tu tapes ton
              idée, BizAI écrit ton post et répond à tes clients. Toi, tu restes en cuisine.
            </p>
            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row md:items-start">
              <Button asChild size="lg" className="w-full rounded-full px-7 shadow-lift sm:w-auto">
                <Link to="/inscription">
                  Commencer gratuitement
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full rounded-full px-7 sm:w-auto">
                <a href="#fonctionnalites">
                  <Play className="size-4" /> Voir les outils
                </a>
              </Button>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Gratuit : 5 textes ou images par mois + 1 vidéo offerte · Sans carte bancaire
            </p>
          </div>

          <div className="relative min-w-0 animate-fade-in-up [animation-delay:120ms]">
            <div className="overflow-hidden rounded-3xl border border-border/70 bg-card p-2 shadow-lift">
              <img
                src={heroImage}
                alt="Restauratrice utilisant BizAI pour préparer une publication marketing"
                width={1600}
                height={1008}
                fetchPriority="high"
                className="aspect-[16/10] w-full rounded-[1.25rem] object-cover"
              />
            </div>
            <div className="absolute -bottom-7 left-3 right-3 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-border/70 bg-background/95 p-3 shadow-lift backdrop-blur sm:left-8 sm:right-8 sm:p-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft">
                <Sparkles className="size-4 text-primary" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">Publication Instagram prête</p>
                <p className="truncate text-xs text-muted-foreground">Ton professionnel · 3 variantes générées</p>
              </div>
              <span className="shrink-0 rounded-full bg-primary-soft px-2.5 py-1 text-xs font-semibold text-primary">
                Terminé
              </span>
            </div>
          </div>
        </div>

        <div className="relative mx-auto flex w-full max-w-6xl flex-wrap items-center justify-center gap-x-7 gap-y-3 px-5 pb-8 pt-3 text-xs font-semibold text-muted-foreground md:justify-start md:pt-0">
          <span className="text-foreground">Pensé pour</span>
          <span>Restaurants</span>
          <span>Brasseries</span>
          <span>Pizzerias</span>
          <span>Boulangeries</span>
          <span className="font-normal">Marche aussi pour salons, garages, boutiques et artisans</span>
        </div>
      </section>

      {/* Démo réelle */}
      <section className="bg-background py-14 sm:py-16">
        <div className="mx-auto w-full max-w-3xl px-5">
          <div data-reveal className="text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">Regarde ce que BizAI génère</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Exemple de génération · Restaurant · Instagram · Ton amical
            </p>
          </div>
          <p data-reveal className="mt-8 rounded-2xl bg-muted px-4 py-3 text-sm">
            <span className="font-semibold">Sujet saisi :</span> Nouvelle formule déjeuner à 14€ avec dessert maison
          </p>
          <Card data-reveal className="mt-4 rounded-3xl border-border/70 shadow-lift">
            <CardContent className="space-y-5 p-5 sm:p-7">
              {demoPost.map((b) => (
                <div key={b.label}>
                  <p className="text-xs font-bold tracking-wider text-primary">{b.label}</p>
                  <p className="mt-1.5 text-sm leading-relaxed sm:text-base">{b.text}</p>
                </div>
              ))}
            </CardContent>
          </Card>
          <div className="mt-8 flex justify-center">
            <Button asChild size="lg" className="w-full rounded-full px-7 shadow-lift sm:w-auto">
              <Link to="/inscription">
                Essaie avec ton restaurant
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Problème résolu */}
      <section id="produit" className="border-t border-border/70 bg-wash-a py-14 sm:py-16">
        <div className="mx-auto grid w-full max-w-6xl gap-7 px-5 md:grid-cols-2 md:items-center md:gap-9">
          <div data-reveal>
            <h2 className="text-3xl font-bold sm:text-4xl">
              Tu gères ton entreprise. Pas une agence de communication.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Trouver quoi publier, écrire un texte correct, répondre à un avis délicat, tenir un
              rythme régulier : c'est du temps que tu n'as pas. Résultat, la communication passe
              après tout le reste, et les clients ne voient plus rien de ton activité.
            </p>
            <p className="mt-3 text-muted-foreground">
              BizAI comble ce vide. Tu décris ton métier une seule fois, et l'assistant se charge de
              rédiger, répondre et planifier à ta place — dans un ton qui te ressemble.
            </p>
          </div>
          <Card data-reveal data-reveal-delay="1" className="rounded-3xl border-border/70 shadow-soft">
            <CardHeader>
              <CardTitle className="text-base">Avant / Après BizAI</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="rounded-2xl bg-muted p-4 text-muted-foreground">
                « Je devais publier cette semaine… j'ai encore oublié. »
              </div>
              <div className="rounded-2xl bg-primary-soft p-4 text-secondary-foreground">
                « 3 publications programmées, 5 avis traités, mon mois est planifié. »
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Avantages */}
      <section className="bg-wash-faint py-14 sm:py-16">
        <div className="mx-auto w-full max-w-6xl px-5">
          <h2 data-reveal className="text-center text-3xl font-bold sm:text-4xl">Ce que tu y gagnes</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {benefits.map((benefit, index) => (
              <Card key={benefit.title} data-reveal data-reveal-delay={(index % 3).toString()} className="rounded-2xl border-border/70 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-lift">
                <CardContent className="pt-6">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-primary-soft">
                    <benefit.icon className="size-5 text-primary" />
                  </span>
                  <h3 className="mt-4 font-semibold">{benefit.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{benefit.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Comment ça marche */}
      <section id="fonctionnement" className="border-y border-border/70 bg-wash-b py-14 sm:py-16">
        <div className="mx-auto w-full max-w-6xl px-5">
          <h2 data-reveal className="text-center text-3xl font-bold sm:text-4xl">Comment ça marche</h2>
          <p data-reveal className="mx-auto mt-3 max-w-xl text-center text-muted-foreground">
            Trois étapes, et ton contenu est prêt.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <Card key={step.number} data-reveal data-reveal-delay={(index % 3).toString()} className="rounded-2xl border-border/70 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-lift">
                <CardContent className="pt-6">
                  <span className="text-sm font-extrabold text-primary">{step.number}</span>
                  <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{step.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Fonctionnalités */}
      <section id="fonctionnalites" className="relative overflow-hidden bg-wash-faint py-14 sm:py-16">
        <div className="section-drift pointer-events-none absolute -right-28 top-1/3 h-24 w-72 rotate-12 rounded-[3rem] border border-primary/10 bg-primary-soft/30" />
        <div className="mx-auto w-full max-w-6xl px-5">
          <h2 data-reveal className="text-center text-3xl font-bold sm:text-4xl">Six outils, un seul espace</h2>
          <p data-reveal className="mx-auto mt-3 max-w-xl text-center text-muted-foreground">
            Tout ce qu'il te faut pour publier, répondre et planifier.
          </p>
          <div className="relative mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {[
              {
                src: featurePostsImage,
                alt: "Barbier qui rédige une publication depuis son téléphone",
                caption: "Des posts prêts à publier",
              },
              {
                src: featureReviewsImage,
                alt: "Garagiste qui consulte les avis de ses clients sur une tablette",
                caption: "Des réponses aux avis en un clic",
              },
              {
                src: featureCalendarImage,
                alt: "Gérante de boutique qui planifie son mois de publications",
                caption: "Un mois de contenu planifié",
              },
            ].map((image, index) => (
              <figure
                key={image.caption}
                data-reveal
                data-reveal-delay={(index % 3).toString()}
                className="group overflow-hidden rounded-3xl border border-border/70 bg-card shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-lift last:md:col-span-2 last:xl:col-span-1"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  width={1200}
                  height={912}
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] sm:h-64"
                />
                <figcaption className="px-5 py-4 text-sm font-medium">{image.caption}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {features.map((feature, index) => (
              <Card key={feature.title} data-reveal data-reveal-delay={(index % 2).toString()} className="rounded-2xl border-border/70 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-lift">
                <CardContent className="flex gap-4 pt-6">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft">
                    <feature.icon className="size-5 text-primary" />
                  </span>
                  <div>
                    <h3 className="font-semibold">{feature.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{feature.text}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Profils d'utilisation */}
      <section className="border-y border-border/70 bg-wash-a py-14 sm:py-16">
        <div className="mx-auto w-full max-w-6xl px-5">
          <div data-reveal className="mx-auto max-w-2xl text-center">
            <Badge variant="secondary" className="rounded-full">Au quotidien</Badge>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Comment BizAI s'invite dans ta journée</h2>
            <p className="mt-4 text-muted-foreground">Trois exemples concrets de ce que l'outil génère, selon ton métier. Ce sont des scénarios d'usage typiques, pas des avis clients.</p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {businessProfiles.map((profile, index) => (
              <Card key={profile.case} data-reveal data-reveal-delay={(index % 3).toString()} className="border-border/70 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-lift">
                <CardContent className="pt-6">
                  <p className="text-sm font-semibold text-primary">{profile.case}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{profile.example}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tarifs */}
      <section id="tarifs" className="bg-gradient-hero py-14 sm:py-16">
        <div className="mx-auto w-full max-w-6xl px-5">
          <h2 data-reveal className="text-center text-3xl font-bold text-primary-foreground sm:text-4xl">Des tarifs simples</h2>
          <p data-reveal className="mx-auto mt-3 max-w-xl text-center text-sm text-primary-foreground/80 sm:text-base">
            Choisis le volume qui correspond à ton rythme de publication. Gratuit : 5 textes ou images par mois + 1 vidéo offerte.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {plans.map((plan, index) => (
              <Card
                key={plan.name}
                data-reveal
                data-reveal-delay={(index % 3).toString()}
                className={
                  plan.highlight
                    ? "relative rounded-3xl border-primary/40 shadow-lift transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/60 hover:shadow-lift last:md:col-span-2 last:xl:col-span-1"
                    : "rounded-3xl border-border/70 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-lift last:md:col-span-2 last:xl:col-span-1"
                }
              >
                {plan.highlight ? (
                  <Badge className="absolute -top-3 left-6 rounded-full">Recommandé</Badge>
                ) : null}
                <CardHeader>
                  <CardTitle className="text-sm font-bold tracking-widest text-muted-foreground">
                    {plan.name}
                  </CardTitle>
                  <p className="mt-2">
                    <span className="text-4xl font-extrabold">{plan.price}</span>
                    <span className="text-sm text-muted-foreground"> /mois</span>
                  </p>
                  <p className="text-sm font-medium text-primary">{plan.generations}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm">
                    {plan.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span className="text-muted-foreground">{perk}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    asChild
                    className="mt-7 w-full rounded-full"
                    variant={plan.highlight ? "default" : "outline"}
                  >
                    <Link to="/inscription">Choisir ce plan</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-dots py-14 sm:py-16">
        <div className="mx-auto w-full max-w-3xl px-5">
          <h2 data-reveal className="text-center text-3xl font-bold sm:text-4xl">Questions fréquentes</h2>
          <Accordion data-reveal type="single" collapsible className="mt-7 rounded-3xl border border-border/70 bg-card px-5 shadow-soft sm:px-6">
            {faq.map((item) => (
              <AccordionItem key={item.q} value={item.q}>
                <AccordionTrigger className="text-left text-base font-semibold">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA final */}
      <section className="px-5 pb-14 sm:pb-16">
        <div data-reveal className="mx-auto max-w-6xl rounded-3xl bg-gradient-hero px-6 py-11 text-center shadow-lift">
          <h2 className="text-3xl font-extrabold text-primary-foreground sm:text-4xl">
            Ton prochain post est à une minute d'ici.
          </h2>
          <Button asChild size="lg" variant="secondary" className="mt-8 rounded-full px-7">
            <Link to="/inscription">
              Commencer gratuitement
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </section>

      <footer className="border-t border-border/70 py-10">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-5 px-5 sm:flex-row">
          <BizAILogo />
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} BizAI. Tous droits réservés.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5 text-sm text-muted-foreground">
            <a href="#tarifs" className="transition-colors hover:text-foreground">
              Tarifs
            </a>
            <a href="#faq" className="transition-colors hover:text-foreground">
              FAQ
            </a>
            <LegalLinks />
            <Link to="/connexion" className="transition-colors hover:text-foreground">
              Connexion
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
