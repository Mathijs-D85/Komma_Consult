import { Link } from 'react-router-dom'
import { ArrowRight, Target, ShieldCheck, Clock, Settings } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button-variants'
import Testimonials from '@/components/Testimonials'
import FaqSection from '@/components/FaqSection'
import Seo from '@/seo/Seo'
import { cn } from '@/lib/utils'
import { homeFaqs, toFaqJsonLd } from '@/content/faqs'
import { getBlogPostUrl, getPostsBySlugs } from '@/content/blogPosts'

const diensten = [
  {
    icon: Target,
    title: 'Strategisch inhuuradvies',
    description: 'Bepaal wat je zelf organiseert en wat je uitbesteedt aan een inhuurpartner.',
    href: '/diensten#strategisch-inhuuradvies',
  },
  {
    icon: ShieldCheck,
    title: 'Compliant inhuren',
    description: 'Breng risico’s bij de inzet van zzp’ers en uitzendkrachten in kaart en pak ze aan.',
    href: '/diensten#compliant-inhuren',
  },
  {
    icon: Clock,
    title: 'Interimondersteuning',
    description: 'Haal tijdelijk een ervaren adviseur in huis om een inhuurproject te leiden.',
    href: '/diensten#interim-ondersteuning',
  },
  {
    icon: Settings,
    title: 'Implementatie',
    description: 'Kies een inhuurpartner of systeem en begeleid je teams bij de overstap.',
    href: '/diensten#implementatie',
  },
]

const uitgelichteArtikelen = getPostsBySlugs([
  'wtta-waarom-2028-nu-al-op-je-agenda',
  'msp-broker-master-vendor-of-decentraal-model',
  'wanneer-is-zzp-inhuur-verantwoord',
])

export default function Home() {
  return (
    <>
      <Seo
        path="/"
        title="Grip op externe inhuur"
        description="Komma Consult helpt organisaties grip en regie te krijgen in externe inhuur, van strategie en compliance tot implementatie."
        jsonLd={toFaqJsonLd(homeFaqs)}
      />

      <section className="bg-[#faf7fa]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-10 lg:py-14 grid md:grid-cols-[1.2fr_1fr] items-center gap-8 lg:gap-16">
          <div>
            <p className="flex items-center gap-3 text-komma-navy font-semibold text-sm tracking-widest uppercase">
              <span className="w-9 h-0.5 bg-komma-fuchsia" />
              Advies en uitvoering
            </p>
            <h1 className="mt-5 font-display text-[clamp(2.6rem,10vw,4rem)] md:text-[5.6vw] xl:text-[4.75rem] leading-[1.02] font-bold text-komma-navy tracking-tight">
              Grip op je <span className="block text-komma-fuchsia">externe inhuur</span>
            </h1>
            <p className="mt-6 text-lg lg:text-xl text-gray-700 leading-relaxed max-w-xl">
              Komma Consult helpt organisaties om externe inhuur inzichtelijk en beheersbaar
              te maken. Met onafhankelijk advies en praktische ondersteuning bij vraagstukken
              over kosten, processen, verantwoordelijkheden en wet- en regelgeving.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link to="/contact" className={cn(buttonVariants(), 'bg-komma-fuchsia-dark hover:bg-komma-navy')}>
                Plan een gesprek <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
              </Link>
              <a href="#diensten" className="font-semibold text-komma-navy underline underline-offset-4 hover:text-komma-fuchsia-dark">
                Bekijk de diensten
              </a>
            </div>
          </div>
          <Link to="/over#mathijs" className="group relative block aspect-[1.5] md:aspect-auto md:h-[380px] lg:h-[430px] overflow-hidden rounded-2xl rounded-tr-[6rem] lg:rounded-tr-[9rem]">
            <img
              src="/mathijs-duisdecker-portret.webp"
              alt=""
              width={1200}
              height={995}
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover object-[55%_20%]"
            />
            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-komma-navy-dark/95 to-transparent pt-16 p-5 lg:p-8 text-white">
              <span>
                <span className="block font-display font-semibold text-xl">Mathijs Duisdecker</span>
                <span className="text-sm">Oprichter en inhuuradviseur</span>
              </span>
              <ArrowRight className="mb-2 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>

      <section id="diensten" className="scroll-mt-24 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 lg:py-16">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-komma-navy tracking-tight">
          Waar kunnen we je bij helpen?
        </h2>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {diensten.map((dienst) => (
            <Link key={dienst.href} to={dienst.href}
              className="group border-t border-komma-navy/20 pt-5 hover:border-komma-fuchsia transition-colors">
              <div className="flex justify-between items-center">
                <dienst.icon className="h-7 w-7 text-komma-fuchsia" aria-hidden="true" />
                <ArrowRight className="h-5 w-5 text-komma-navy transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </div>
              <h3 className="font-display mt-4 text-xl font-semibold text-komma-navy group-hover:text-komma-fuchsia-dark">
                {dienst.title}
              </h3>
              <p className="mt-2 text-gray-600 leading-relaxed">{dienst.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <Testimonials />

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-komma-fuchsia font-semibold text-sm tracking-wide uppercase">
                Kennisbank
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-komma-navy tracking-tight">
                Lezen wat er speelt in externe inhuur
              </h2>
            </div>
            <Link
              to="/kennis"
              className="inline-flex items-center font-semibold text-komma-navy hover:text-komma-fuchsia transition-colors"
            >
              Alle artikelen
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {uitgelichteArtikelen.map((post) => (
              <Link
                key={post.slug}
                to={getBlogPostUrl(post)}
                className="group flex flex-col rounded-2xl border border-gray-100 p-7 hover:border-komma-fuchsia/40 hover:shadow-sm transition-all"
              >
                <span className="text-xs font-semibold tracking-wide uppercase text-komma-fuchsia">
                  {post.category}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-komma-navy leading-snug group-hover:text-komma-fuchsia transition-colors">
                  {post.title}
                </h3>
                <p className="mt-3 text-gray-600 leading-relaxed text-sm flex-1">
                  {post.excerpt}
                </p>
                <span className="mt-5 text-sm text-gray-400">{post.readTime} leestijd</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqSection
        items={homeFaqs}
        heading="Veelgestelde vragen"
        variant="accordion"
        className="bg-gray-50 py-16 lg:py-20"
      />

      <section className="py-16 lg:py-24 bg-[#fdf2f8]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-komma-fuchsia font-semibold text-sm tracking-wide uppercase">
            Laten we kennismaken
          </p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl font-bold text-komma-navy tracking-tight">
            Bespreek je inhuurvraag met Mathijs
          </h2>
          <p className="mt-5 text-lg text-gray-600">
            Plan een vrijblijvend gesprek en verken waar jouw organisatie meer
            grip, overzicht of bijsturing nodig heeft in externe inhuur.
          </p>
          <div className="mt-8">
            <Link to="/contact" className={cn(buttonVariants({ size: 'lg' }))}>
              Plan een gesprek
              <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
