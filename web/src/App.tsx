import { useEffect, useState } from "react"
import {
  ArrowRight, ArrowUpRight, Award, Briefcase, Download, GraduationCap, Mail, MapPin, Menu, Moon, Sun, Trophy,
} from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import {
  categories, certifications, languages, profile, projects, skills, stats, timeline, type Category,
} from "@/data"

const nav = [
  { href: "#profil", label: "Profil" },
  { href: "#projets", label: "Projets" },
  { href: "#competences", label: "Compétences" },
  { href: "#parcours", label: "Parcours" },
  { href: "#contact", label: "Contact" },
]

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  )
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"))
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
    try { localStorage.setItem("theme", dark ? "dark" : "light") } catch { /* stockage indisponible */ }
  }, [dark])
  return { dark, toggle: () => setDark((d) => !d) }
}

function SectionTitle({ kicker, title, children }: { kicker: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="font-mono text-xs tracking-widest text-primary uppercase">{kicker}</p>
      <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {children && <p className="mt-3 text-muted-foreground">{children}</p>}
    </div>
  )
}

function Header() {
  const { dark, toggle } = useTheme()
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#" className="font-mono text-sm font-medium">
          <span className="text-primary">~/</span>mouhammad-diallo
        </a>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigation principale">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className={buttonVariants({ variant: "ghost", size: "sm" })}>{n.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <button onClick={toggle} className={buttonVariants({ variant: "ghost", size: "icon" })} aria-label={dark ? "Activer le thème clair" : "Activer le thème sombre"}>
            {dark ? <Sun /> : <Moon />}
          </button>
          <a href={profile.cv} target="_blank" rel="noreferrer" className={cn(buttonVariants({ size: "sm" }), "hidden sm:inline-flex")}>
            <Download /> CV
          </a>
          <Sheet>
            <SheetTrigger className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "md:hidden")} aria-label="Ouvrir le menu">
              <Menu />
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader><SheetTitle>Menu</SheetTitle></SheetHeader>
              <nav className="flex flex-col gap-1 px-4" aria-label="Navigation mobile">
                {nav.map((n) => (
                  <SheetClose key={n.href} nativeButton={false} render={<a href={n.href} />} className={cn(buttonVariants({ variant: "ghost" }), "justify-start")}>
                    {n.label}
                  </SheetClose>
                ))}
                <a href={profile.cv} target="_blank" rel="noreferrer" className={cn(buttonVariants(), "mt-4")}><Download /> Télécharger le CV</a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden border-b">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_55%,transparent_100%)]" />
      <div className="relative mx-auto max-w-6xl px-4 pt-14 pb-16 sm:px-6 sm:pt-24 sm:pb-20">
        <div className="flex flex-col-reverse gap-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <Badge variant="outline" className="gap-2 bg-background">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              Disponible pour un premier poste
            </Badge>
            <h1 className="mt-6 font-heading text-4xl font-bold tracking-tight sm:text-6xl">{profile.name}</h1>
            <p className="mt-3 font-heading text-xl text-primary sm:text-2xl">{profile.role}</p>
            <p className="mt-5 text-lg text-muted-foreground">{profile.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projets" className={buttonVariants({ size: "lg" })}>Voir mes projets <ArrowRight /></a>
              <a href={profile.cv} target="_blank" rel="noreferrer" className={buttonVariants({ size: "lg", variant: "outline" })}><Download /> Télécharger le CV</a>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><MapPin className="size-4" />{profile.location}</span>
              <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground"><GithubIcon className="size-4" />GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground"><LinkedinIcon className="size-4" />LinkedIn</a>
            </div>
          </div>
          <div className="relative mx-auto shrink-0 md:mx-0">
            <div aria-hidden className="absolute -inset-3 rounded-full bg-primary/20 blur-2xl" />
            <Avatar className="relative size-40 border-4 border-background shadow-xl sm:size-60">
              <AvatarImage src={profile.photo} alt={`Portrait de ${profile.name}`} className="object-cover" />
              <AvatarFallback className="text-4xl">MD</AvatarFallback>
            </Avatar>
          </div>
        </div>
        <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-border md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end bg-background p-5">
              <dt className="mt-1 text-sm text-muted-foreground">{s.label}</dt>
              <dd className="font-heading text-3xl font-semibold">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="profil" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="grid gap-6 md:grid-cols-[1fr_1.4fr] md:gap-10">
        <SectionTitle kicker="01 · Profil" title="Du code à l'infrastructure qui l'héberge" />
        <div className="space-y-6">
          <p className="text-lg leading-relaxed text-muted-foreground">{profile.summary2}</p>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { icon: GraduationCap, t: "Diplômé", d: "Ingénierie Informatique, UASZ (2026)" },
              { icon: Briefcase, t: "Double compétence", d: "Développement et administration systèmes" },
              { icon: Award, t: "Orientation", d: "IA appliquée à la cybersécurité" },
            ].map(({ icon: Icon, t, d }) => (
              <Card key={t} size="sm">
                <CardHeader>
                  <Icon className="size-5 text-primary" />
                  <CardTitle className="mt-2">{t}</CardTitle>
                  <CardDescription>{d}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Projects() {
  const [cat, setCat] = useState<Category | "all">("all")
  const list = projects.filter((p) => cat === "all" || p.category === cat)
  return (
    <section id="projets" className="border-y bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionTitle kicker="02 · Projets" title="Réalisations académiques et personnelles">
          Sept projets entre administration réseau, sécurité d'accès, développement full-stack et algorithmique.
        </SectionTitle>
        <Tabs value={cat} onValueChange={(v) => setCat(v as Category | "all")} className="mb-8">
          <TabsList className="h-auto flex-wrap">
            {categories.map((c) => <TabsTrigger key={c.id} value={c.id}>{c.label}</TabsTrigger>)}
          </TabsList>
        </Tabs>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <Card key={p.title} className="transition-shadow hover:shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-xs tracking-wider text-primary uppercase">{p.kicker}</p>
                  {p.featured && <Badge>À la une</Badge>}
                </div>
                <CardTitle className="font-heading text-xl">{p.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-sm leading-relaxed text-muted-foreground">{p.description}</p>
              </CardContent>
              <CardFooter className="flex flex-col items-start gap-4 pb-4">
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((t) => <Badge key={t} variant="secondary" className="font-mono text-[11px]">{t}</Badge>)}
                </div>
                {p.link && (
                  <a href={p.link} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "outline", size: "sm" })}>
                    <GithubIcon className="size-3.5" /> Code source <ArrowUpRight />
                  </a>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <a href={profile.github} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "ghost" })}>
            Tous mes dépôts sur GitHub <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="competences" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionTitle kicker="03 · Compétences" title="Stack technique">
        Les technologies et méthodes pratiquées en formation et en projet.
      </SectionTitle>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((g) => (
          <Card key={g.title} className={cn(g.wide && "lg:col-span-2")}>
            <CardHeader>
              <CardTitle className="font-heading text-lg">{g.title}</CardTitle>
              <CardDescription>{g.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <li key={it.name} className="inline-flex items-center gap-2 rounded-md border bg-background px-2.5 py-1.5 text-sm">
                    {it.logo
                      ? <img src={it.logo} alt="" width={16} height={16} className="size-4 dark:rounded-sm dark:bg-white dark:p-px" loading="lazy" />
                      : <span aria-hidden className="size-1.5 rounded-full bg-primary" />}
                    {it.name}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}

const typeIcon = { Formation: GraduationCap, "Expérience": Briefcase, Distinction: Trophy } as const

function Journey() {
  return (
    <section id="parcours" className="border-y bg-muted/40">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <SectionTitle kicker="04 · Parcours" title="Formation et expériences" />
          <ol className="relative ml-4 space-y-8 border-l pl-8">
            {timeline.map((e) => {
              const Icon = typeIcon[e.type as keyof typeof typeIcon]
              return (
                <li key={e.title} className="relative">
                  <span className="absolute top-0 -left-12 flex size-8 items-center justify-center rounded-full border bg-background text-primary">
                    <Icon className="size-4" />
                  </span>
                  <p className="font-mono text-xs text-muted-foreground">{e.date} · {e.type}</p>
                  <h3 className="mt-1 font-heading text-lg font-semibold">{e.title}</h3>
                  <p className="text-sm font-medium">{e.place}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{e.detail}</p>
                </li>
              )
            })}
          </ol>
        </div>
        <div className="space-y-6">
          <Card>
            <CardHeader><CardTitle className="font-heading text-lg">Certifications</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {certifications.map((c, i) => (
                <div key={c.title}>
                  {i > 0 && <Separator className="mb-4" />}
                  <p className="font-medium">{c.title}</p>
                  <p className="text-sm text-muted-foreground">{c.issuer}</p>
                  <a href={encodeURI(c.file)} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-sm text-primary hover:underline">
                    Voir le certificat <ArrowUpRight className="size-3.5" />
                  </a>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="font-heading text-lg">Langues</CardTitle></CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {languages.map((l) => (
                  <li key={l.name} className="flex items-baseline justify-between gap-4">
                    <span className="font-medium">{l.name}</span>
                    <span className="text-right text-sm text-muted-foreground">{l.level}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="font-heading text-lg">Qualités</CardTitle></CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {["Résolution de problèmes", "Rigueur", "Curiosité technologique", "Travail en équipe", "Éthique professionnelle"].map((q) => (
                <Badge key={q} variant="outline">{q}</Badge>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="relative overflow-hidden rounded-2xl bg-primary px-6 py-14 text-primary-foreground sm:px-12">
        <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-white/15 blur-3xl" />
        <p className="font-mono text-xs tracking-widest uppercase opacity-80">05 · Contact</p>
        <h2 className="mt-2 max-w-xl font-heading text-3xl font-semibold tracking-tight sm:text-4xl">Un poste, un stage, un projet ? Parlons-en.</h2>
        <p className="mt-3 max-w-xl opacity-90">Je recherche un premier poste exigeant en réseaux, systèmes ou sécurité, au sein d'une équipe ambitieuse.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className={buttonVariants({ size: "lg", variant: "secondary" })}><Mail /> {profile.email}</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className={cn(buttonVariants({ size: "lg", variant: "outline" }), "border-current/40 bg-transparent text-primary-foreground hover:bg-white/10 hover:text-primary-foreground dark:bg-transparent")}><LinkedinIcon className="size-4" /> LinkedIn</a>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <a href="#profil" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-background focus:p-2">Aller au contenu</a>
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Journey />
        <Contact />
      </main>
      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} {profile.name} · {profile.location}</p>
          <div className="flex gap-4">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-foreground"><GithubIcon className="size-5" /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-foreground"><LinkedinIcon className="size-5" /></a>
            <a href={`mailto:${profile.email}`} aria-label="E-mail" className="hover:text-foreground"><Mail className="size-5" /></a>
          </div>
        </div>
      </footer>
    </>
  )
}
