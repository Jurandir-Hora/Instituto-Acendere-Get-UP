'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import {
  Calendar,
  MapPin,
  Clock,
  Users,
  Heart,
  Brain,
  Zap,
  CheckCircle2,
  ArrowRight,
  Star,
  Quote,
  ChevronUp,
  Timer,
  Flame,
  Target,
  Lightbulb,
  Shield,
  Award,
  Sunrise,
  Unlock,
  TrendingUp,
  Menu,
  X,
  MessageCircle
} from 'lucide-react'

// WhatsApp contact link
const WHATSAPP_LINK = "https://wa.me/5511970585755?text=Quero%20me%20inscrever%20no%20GET%20UP%21"

// Countdown Timer Component
function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    const targetDate = new Date('2026-03-14T09:00:00')

    const calculateTimeLeft = () => {
      const now = new Date()
      const difference = targetDate.getTime() - now.getTime()

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="flex gap-2 sm:gap-4 justify-center">
      {[
        { value: timeLeft.days, label: 'Dias' },
        { value: timeLeft.hours, label: 'Horas' },
        { value: timeLeft.minutes, label: 'Min' },
        { value: timeLeft.seconds, label: 'Seg' }
      ].map((item, index) => (
        <div
          key={index}
          className="flex flex-col items-center p-2 sm:p-4 rounded-xl bg-gradient-to-br from-orange-500/20 to-red-500/20 border border-orange-500/30 backdrop-blur-sm min-w-[60px] sm:min-w-[80px]"
        >
          <span className="text-2xl sm:text-4xl font-bold text-white tabular-nums">
            {String(item.value).padStart(2, '0')}
          </span>
          <span className="text-xs sm:text-sm text-orange-200 font-medium">{item.label}</span>
        </div>
      ))}
    </div>
  )
}

// Animated Section Wrapper
function AnimatedSection({
  children,
  className = '',
  delay = 0
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out ${className} ${isVisible
        ? 'opacity-100 translate-y-0'
        : 'opacity-0 translate-y-10'
        }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

// Sticky Footer Component
function StickyFooter() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 transition-all duration-500 ${isVisible
        ? 'translate-y-0 opacity-100'
        : 'translate-y-full opacity-0'
        }`}
    >
      <div className="bg-gradient-to-r from-orange-600 via-red-600 to-orange-600 shadow-2xl border-t border-orange-500/50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-3 text-white">
            <Timer className="w-5 h-5 animate-pulse" />
            <span className="font-semibold text-sm sm:text-base">
              Vagas limitadas! Garanta sua inscrição agora.
            </span>
          </div>
          <Button
            size="lg"
            className="bg-green-500 hover:bg-green-600 text-white font-bold px-6 sm:px-8 shadow-lg hover:shadow-xl transition-all hover:scale-105"
            asChild
          >
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 w-5 h-5" />
              INSCREVER-SE AGORA
            </a>
          </Button>
        </div>
      </div>
    </div>
  )
}

// Navigation Component
function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '#sobre', label: 'Sobre' },
    { href: '#beneficios', label: 'Benefícios' },
    { href: '#metodologia', label: 'Metodologia' },
    { href: '#facilitador', label: 'Facilitador' },
    { href: '#depoimentos', label: 'Depoimentos' },
    { href: '#faq', label: 'FAQ' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? 'bg-white/95 backdrop-blur-md shadow-lg'
        : 'bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <div className="relative w-10 h-10 sm:w-12 sm:h-12">
              <Image
                src="/logo.png"
                alt="GET UP! Logo"
                fill
                className="object-contain"
              />
            </div>
            <div className={`font-black text-xl sm:text-2xl tracking-tight ${isScrolled ? 'text-orange-600' : 'text-white'
              }`}>
              GET UP<span className="text-red-500">!</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-orange-500 ${isScrolled ? 'text-gray-700' : 'text-white/90 hover:text-white'
                  }`}
              >
                {link.label}
              </a>
            ))}
            <Button
              className="bg-green-500 hover:bg-green-600 text-white font-bold shadow-lg hover:shadow-xl transition-all"
              asChild
            >
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 w-4 h-4" />
                Inscrever-se
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 rounded-lg ${isScrolled ? 'text-gray-700' : 'text-white'
              }`}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white rounded-2xl shadow-xl mt-2 p-4 border border-orange-100">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-gray-700 hover:text-orange-600 hover:bg-orange-50 px-4 py-3 rounded-lg font-medium transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <Button
                className="bg-green-500 hover:bg-green-600 text-white font-bold mt-2"
                asChild
              >
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)}>
                  <MessageCircle className="mr-2 w-4 h-4" />
                  Inscrever-se Agora
                </a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

// Hero Section
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-500/20 rounded-full blur-3xl animate-pulse delay-500" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-yellow-500/10 rounded-full blur-2xl animate-float" />
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="w-full h-full" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/20 border border-orange-500/30 text-orange-300 text-sm font-medium mb-6 animate-fade-in-up">
            <Sunrise className="w-4 h-4" />
            <span>Imersão Presencial - Vagas Limitadas</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 animate-fade-in-up delay-100">
            <span className="block">GET UP!</span>
            <span className="block text-gradient-warm mt-2">Imersão Transformacional</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8 animate-fade-in-up delay-200">
            O primeiro passo para uma grande mudança é a decisão.
          </p>

          {/* Event Info */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-10 animate-fade-in-up delay-300">
            <div className="flex items-center gap-2 text-orange-200">
              <Calendar className="w-5 h-5 text-orange-400" />
              <span className="font-medium">14-15 Março 2026</span>
            </div>
            <div className="flex items-center gap-2 text-orange-200">
              <MapPin className="w-5 h-5 text-orange-400" />
              <span className="font-medium">Espaço Muvita - São Bernardo do Campo</span>
            </div>
          </div>

          {/* Countdown */}
          <div className="mb-10 animate-fade-in-up delay-400">
            <p className="text-orange-300 text-sm font-medium mb-4 uppercase tracking-wider">
              Contagem Regressiva para a Transformação
            </p>
            <CountdownTimer />
          </div>

          {/* CTA Button */}
          <div className="animate-fade-in-up delay-500">
            <Button
              size="lg"
              className="bg-green-500 hover:bg-green-600 text-white font-bold text-lg px-10 py-7 rounded-full shadow-2xl hover:shadow-green-500/25 transition-all hover:scale-105"
              asChild
            >
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 w-5 h-5" />
                QUERO ME INSCREVER
              </a>
            </Button>
            <p className="text-gray-400 text-sm mt-4">
              🔥 Vagas limitadas | Atendimento via WhatsApp
            </p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-subtle">
        <a href="#sobre" className="text-white/50 hover:text-white transition-colors">
          <ChevronUp className="w-8 h-8 rotate-180" />
        </a>
      </div>
    </section>
  )
}

// About Section
function AboutSection() {
  return (
    <section id="sobre" className="py-20 sm:py-32 bg-gradient-warm-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <Badge className="bg-orange-100 text-orange-700 border-orange-200 mb-4">
            Sobre o Evento
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            O que é o <span className="text-orange-600">GET UP!</span>?
          </h2>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection delay={100}>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl blur-2xl opacity-20" />
              <Card className="relative bg-white/80 backdrop-blur-sm border-orange-100 shadow-xl">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center flex-shrink-0">
                      <Flame className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        Uma Imersão Profunda
                      </h3>
                      <p className="text-gray-600">
                        Uma experiência intensiva de dois dias projetada para despertar seu potencial máximo e libertar você das amarras que impedem sua evolução.
                      </p>
                    </div>
                  </div>

                  <blockquote className="border-l-4 border-orange-500 pl-4 py-2 bg-orange-50 rounded-r-lg mb-6">
                    <p className="text-gray-700 italic text-lg font-medium">
                      "Não é um treinamento motivacional. É um processo de consciência, libertação e transformação interna."
                    </p>
                  </blockquote>

                  <div className="space-y-3">
                    {[
                      'Experiências práticas e vivenciais',
                      'Técnicas comprovadas de transformação',
                      'Ambiente seguro e acolhedor',
                      'Networking com pessoas em busca de evolução'
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <div className="space-y-6">
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Por que participar?
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Você já sentiu que está vivendo abaixo do seu potencial? Que existe algo mais esperando para ser descoberto? O GET UP! foi criado para pessoas como você, que buscam uma transformação real e duradoura.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Durante dois dias intensos, você será guiado por um processo único que combina conhecimentos ancestrais com técnicas modernas de desenvolvimento humano.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                {[
                  { icon: Clock, label: '16 horas', desc: 'de imersão' },
                  { icon: Users, label: 'Grupo', desc: 'exclusivo' },
                  { icon: Heart, label: '100%', desc: 'presencial' },
                  { icon: Shield, label: 'Ambiente', desc: 'seguro' }
                ].map((item, index) => (
                  <div key={index} className="bg-white rounded-xl p-4 shadow-sm border border-orange-100 hover:shadow-md transition-shadow">
                    <item.icon className="w-8 h-8 text-orange-500 mb-2" />
                    <div className="font-bold text-gray-900">{item.label}</div>
                    <div className="text-sm text-gray-500">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}

// Benefits Section
function BenefitsSection() {
  const benefits = [
    {
      icon: Brain,
      title: 'Autoconhecimento Profundo',
      description: 'Descubra padrões mentais e comportamentais que estão limitando seu potencial.'
    },
    {
      icon: Unlock,
      title: 'Libertação Emocional',
      description: 'Solte bloqueios e crenças limitantes que impedem você de alcançar seus objetivos.'
    },
    {
      icon: Target,
      title: 'Clareza de Propósito',
      description: 'Encontre sua missão de vida e alinhe suas ações com seus valores mais profundos.'
    },
    {
      icon: Zap,
      title: 'Energia Renovada',
      description: 'Desperte uma vitalidade que você nem sabia que existia dentro de você.'
    },
    {
      icon: Users,
      title: 'Conexões Autênticas',
      description: 'Construa relacionamentos profundos com pessoas que compartilham seus valores.'
    },
    {
      icon: TrendingUp,
      title: 'Crescimento Acelerado',
      description: 'Avance em meses o que levaria anos em processos convencionais.'
    }
  ]

  return (
    <section id="beneficios" className="py-20 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <Badge className="bg-red-100 text-red-700 border-red-200 mb-4">
            Benefícios
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            O que você vai <span className="text-red-600">conquistar</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Uma transformação completa em todas as áreas da sua vida
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <AnimatedSection key={index} delay={index * 100}>
              <Card className="h-full bg-gradient-to-br from-white to-orange-50 border-orange-100 hover:border-orange-300 shadow-sm hover:shadow-xl transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <benefit.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600">
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

// Target Audience Section
function AudienceSection() {
  const audiences = [
    {
      emoji: '🎯',
      title: 'Profissionais em busca de propósito',
      description: 'Que sentem que sua carreira não reflete seus valores mais profundos'
    },
    {
      emoji: '💡',
      title: 'Empreendedores e líderes',
      description: 'Que querem levar seus negócios ao próximo nível com clareza e propósito'
    },
    {
      emoji: '🌱',
      title: 'Pessoas em transição de vida',
      description: 'Passando por mudanças significativas e buscando uma nova direção'
    },
    {
      emoji: '🔥',
      title: 'Buscadores de evolução',
      description: 'Comprometidos com seu crescimento pessoal e espiritual'
    },
    {
      emoji: '❤️',
      title: 'Relacionamentos em transformação',
      description: 'Querendo melhorar suas conexões e comunicação'
    },
    {
      emoji: '⚡',
      title: 'Quem está estagnado',
      description: 'Sentindo que está vivendo em piloto automático e quer acordar'
    }
  ]

  return (
    <section className="py-20 sm:py-32 bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <Badge className="bg-yellow-100 text-yellow-700 border-yellow-200 mb-4">
            Para Quem É
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            O GET UP! é <span className="text-orange-600">para você</span> se...
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            O único pré-requisito é estar disposto a despertar!
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {audiences.map((audience, index) => (
            <AnimatedSection key={index} delay={index * 100}>
              <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-orange-100 h-full group">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                  {audience.emoji}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {audience.title}
                </h3>
                <p className="text-gray-600">
                  {audience.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={300} className="mt-12 text-center">
          <Card className="inline-block bg-gradient-to-r from-orange-500 to-red-500 border-0 shadow-xl">
            <CardContent className="p-6 flex items-center justify-center gap-3 text-white">
              <Flame className="w-6 h-6 text-yellow-300" />
              <p className="text-lg font-medium">
                Se você sente um chamado interno para mudança, este é o seu momento!
              </p>
            </CardContent>
          </Card>
        </AnimatedSection>
      </div>
    </section>
  )
}

// Methodology Section
function MethodologySection() {
  const pillars = [
    {
      icon: Sunrise,
      title: 'DESPERTAR',
      subtitle: 'O Início da Jornada',
      description: 'O primeiro passo é tomar consciência. Você vai descobrir quem realmente é, além das máscaras sociais e das crenças limitantes que construiu ao longo da vida.',
      benefits: [
        'Autoconhecimento profundo',
        'Identificação de padrões',
        'Consciência do momento presente'
      ],
      color: 'from-yellow-400 to-orange-500'
    },
    {
      icon: Unlock,
      title: 'LIBERTAR',
      subtitle: 'A Quebra das Correntes',
      description: 'Com a consciência desperta, é hora de soltar tudo que não serve mais. Crenças, traumas, medos e padrões que te mantêm estagnado serão transformados.',
      benefits: [
        'Libertação emocional',
        'Cura de traumas passados',
        'Superação de crenças limitantes'
      ],
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: TrendingUp,
      title: 'ASCENDER',
      subtitle: 'A Nova Versão de Você',
      description: 'Com consciência e liberdade, você está pronto para elevar sua vida a um novo patamar. É hora de viver com propósito, clareza e plenitude.',
      benefits: [
        'Definição de propósito',
        'Alinhamento de vida',
        'Realização plena'
      ],
      color: 'from-red-500 to-red-700'
    }
  ]

  return (
    <section id="metodologia" className="py-20 sm:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <Badge className="bg-orange-100 text-orange-700 border-orange-200 mb-4">
            Metodologia
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Os 3 Pilares da <span className="text-orange-600">Transformação</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Um processo estruturado em três etapas para uma transformação profunda e duradoura
          </p>
        </AnimatedSection>

        {/* Timeline */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 transform -translate-y-1/2" />

          <div className="grid lg:grid-cols-3 gap-8">
            {pillars.map((pillar, index) => (
              <AnimatedSection key={index} delay={index * 200}>
                <div className="relative">
                  {/* Arrow for connection */}
                  {index < pillars.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                      <ArrowRight className="w-8 h-8 text-orange-500" />
                    </div>
                  )}

                  <Card className="h-full bg-white border-2 border-orange-100 hover:border-orange-300 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
                    <div className={`h-2 bg-gradient-to-r ${pillar.color}`} />
                    <CardContent className="p-6">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${pillar.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                        <pillar.icon className="w-8 h-8 text-white" />
                      </div>

                      <div className="text-sm text-orange-500 font-semibold uppercase tracking-wider mb-1">
                        Pilar {index + 1}
                      </div>
                      <h3 className="text-2xl font-black text-gray-900 mb-1">
                        {pillar.title}
                      </h3>
                      <p className="text-orange-600 font-medium mb-4">
                        {pillar.subtitle}
                      </p>
                      <p className="text-gray-600 mb-6">
                        {pillar.description}
                      </p>

                      <div className="space-y-2">
                        {pillar.benefits.map((benefit, i) => (
                          <div key={i} className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                            <span className="text-sm text-gray-700">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// Facilitator Section
function FacilitatorSection() {
  return (
    <section id="facilitador" className="py-20 sm:py-32 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30 mb-4">
            Facilitador
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            Conheça <span className="text-gradient-warm">Rogério Dias</span>
          </h2>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection delay={100}>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl blur-2xl opacity-30" />
              <Card className="relative bg-gray-800/50 backdrop-blur-sm border-gray-700 overflow-hidden">
                <CardContent className="p-8">
                  <div className="flex flex-col sm:flex-row items-center gap-6 mb-6">
                    <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-orange-500 shadow-lg">
                      <Image
                        src="/rogerio-dias.jpeg"
                        alt="Rogério Dias - Facilitador de Transformação"
                        fill
                        className="object-cover"
                        priority
                      />
                    </div>
                    <div className="text-center sm:text-left">
                      <h3 className="text-2xl font-bold text-white mb-1">
                        Rogério Dias
                      </h3>
                      <p className="text-orange-400 font-medium">
                        Facilitador de Transformação
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {[
                      { value: '15+', label: 'Anos de experiência' },
                      { value: '5000+', label: 'Vidas transformadas' },
                      { value: '100+', label: 'Imersões realizadas' },
                      { value: '20+', label: 'Certificações' }
                    ].map((stat, index) => (
                      <div key={index} className="bg-gray-700/50 rounded-xl p-4 text-center">
                        <div className="text-2xl font-bold text-orange-400">{stat.value}</div>
                        <div className="text-sm text-gray-400">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <div className="space-y-6">
              <p className="text-gray-300 text-lg leading-relaxed">
                Rogério Dias é facilitador de processos de transformação humana há mais de 15 anos. Sua abordagem única combina conhecimentos ancestrais com as mais modernas técnicas de desenvolvimento humano.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                Especialista em ajudar pessoas a despertarem seu potencial máximo, já conduziu mais de 5.000 pessoas em jornadas de autoconhecimento e transformação.
              </p>

              <div className="space-y-3 pt-4">
                {[
                  { icon: Award, text: 'Certificado em PNL, Hipnose e Coaching' },
                  { icon: Heart, text: 'Praticante de meditação há 20 anos' },
                  { icon: Lightbulb, text: 'Criador do método GET UP!' },
                  { icon: Users, text: 'Consultor de empresas e líderes' }
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 text-gray-300">
                    <div className="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-orange-400" />
                    </div>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>

              <blockquote className="border-l-4 border-orange-500 pl-4 py-2 bg-orange-500/10 rounded-r-lg mt-6">
                <p className="text-orange-200 italic">
                  "Minha missão é despertar em cada pessoa a consciência de seu poder ilimitado."
                </p>
                <footer className="text-orange-400 text-sm mt-2">— Rogério Dias</footer>
              </blockquote>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}

// Testimonials Section
function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Marina Silva',
      role: 'Empreendedora',
      content: 'O GET UP! mudou completamente minha forma de ver a vida. Em dois dias, consegui clareza que não tinha em anos de terapia. Recomendo de olhos fechados!',
      rating: 5
    },
    {
      name: 'Carlos Eduardo',
      role: 'Executivo',
      content: 'Fui sem saber o que esperar e saí uma pessoa completamente diferente. O processo de libertação emocional foi transformador. Minha carreira e relacionamentos nunca mais foram os mesmos.',
      rating: 5
    },
    {
      name: 'Ana Paula',
      role: 'Psicóloga',
      content: 'Como profissional da área, posso afirmar que o método GET UP! é incrível. A forma como Rogério conduz o processo é única e muito efetiva.',
      rating: 5
    },
    {
      name: 'Roberto Mendes',
      role: 'Médico',
      content: 'Estava cético no início, mas resolvi me permitir a experiência. Foi uma das melhores decisões da minha vida. O despertar que tive me fez repensar toda minha existência.',
      rating: 5
    },
    {
      name: 'Fernanda Costa',
      role: 'Coach',
      content: 'Já tinha feito vários treinamentos, mas nenhum chegou perto do GET UP! A profundidade do trabalho é incomparável. Saí com ferramentas práticas e uma nova visão de vida.',
      rating: 5
    },
    {
      name: 'Paulo Henrique',
      role: 'Professor',
      content: 'A experiência foi tão impactante que trago meus alunos para conhecerem o trabalho. O ambiente seguro e acolhedor permite transformações genuínas.',
      rating: 5
    }
  ]

  return (
    <section id="depoimentos" className="py-20 sm:py-32 bg-gradient-to-br from-orange-50 via-white to-red-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <Badge className="bg-red-100 text-red-700 border-red-200 mb-4">
            Depoimentos
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Vidas <span className="text-red-600">Transformadas</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Veja o que pessoas que passaram pelo GET UP! têm a dizer
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <AnimatedSection key={index} delay={index * 100}>
              <Card className="h-full bg-white border-orange-100 hover:border-orange-300 shadow-sm hover:shadow-xl transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  <Quote className="w-8 h-8 text-orange-200 mb-2" />

                  <p className="text-gray-700 mb-6 italic">
                    "{testimonial.content}"
                  </p>

                  <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                    <Avatar className="border-2 border-orange-200">
                      <AvatarFallback className="bg-gradient-to-br from-orange-500 to-red-500 text-white font-bold">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.name}</div>
                      <div className="text-sm text-gray-500">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

// FAQ Section
function FAQSection() {
  const faqs = [
    {
      question: 'Preciso ter experiência com trabalho de desenvolvimento pessoal?',
      answer: 'Não! O GET UP! foi desenvolvido para pessoas em todos os níveis de jornada. O único pré-requisito é estar disposto a despertar e se abrir para a transformação.'
    },
    {
      question: 'O evento é presencial ou online?',
      answer: 'O GET UP! é 100% presencial, pois acreditamos que a transformação profunda acontece em ambiente apropriado e com a energia do grupo. Será no Espaço Muvita, em São Bernardo do Campo - SP.'
    },
    {
      question: 'Qual o horário do evento?',
      answer: 'O evento acontece nos dias 14 e 15 de Março de 2026, das 9h às 18h, com intervalos para almoço e coffee breaks inclusos.'
    },
    {
      question: 'O que está incluso na inscrição?',
      answer: 'A inscrição inclui: participação nos 2 dias de imersão, material de apoio, certificado de participação, coffee breaks, networking com o grupo e suporte pós-evento.'
    },
    {
      question: 'Posso parcelar a inscrição?',
      answer: 'Sim! Oferecemos diversas opções de pagamento, incluindo parcelamento em até 12x no cartão de crédito. Entre em contato para conhecer as condições especiais.'
    },
    {
      question: 'E se eu não puder comparecer após me inscrever?',
      answer: 'Você pode transferir sua vaga para outra pessoa ou para uma próxima turma, mediante aviso com 7 dias de antecedência. Consulte nossa política completa de cancelamento.'
    },
    {
      question: 'Quantas vagas estão disponíveis?',
      answer: 'Para garantir a qualidade do trabalho e atenção individual, limitamos o número de participantes. As vagas são preenchidas por ordem de inscrição.'
    },
    {
      question: 'O local é de fácil acesso?',
      answer: 'Sim! O Espaço Muvita fica no Marco Zero de São Bernardo do Campo, com fácil acesso por transporte público e estacionamento próximo.'
    }
  ]

  return (
    <section id="faq" className="py-20 sm:py-32 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <Badge className="bg-orange-100 text-orange-700 border-orange-200 mb-4">
            FAQ
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Perguntas <span className="text-orange-600">Frequentes</span>
          </h2>
          <p className="text-xl text-gray-600">
            Tire suas dúvidas sobre o GET UP!
          </p>
        </AnimatedSection>

        <AnimatedSection delay={100}>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl px-6 border border-orange-100 data-[state=open]:border-orange-300"
              >
                <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-orange-600 py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </AnimatedSection>
      </div>
    </section>
  )
}

// Final CTA Section
function CTASection() {
  return (
    <section id="inscricao" className="py-20 sm:py-32 bg-gradient-hero relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-orange-500/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-red-500/30 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <AnimatedSection>
          <Badge className="bg-orange-500/20 text-orange-300 border-orange-500/30 mb-6">
            Última Chance
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
            Sua Transformação Começa
            <span className="block text-gradient-warm mt-2 pb-2 overflow-visible">Agora!</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Não deixe para depois o que pode mudar sua vida para sempre. As vagas são limitadas e se preenchendo rapidamente.
          </p>

          {/* Event Details Card */}
          <Card className="inline-block bg-white/10 backdrop-blur-md border-white/20 mb-8">
            <CardContent className="p-6">
              <div className="flex flex-wrap justify-center gap-6 text-white">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-orange-400" />
                  <span>14-15 Março 2026</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-orange-400" />
                  <span>9h às 18h</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-orange-400" />
                  <span>Espaço Muvita - SBC</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <Button
              size="lg"
              className="bg-green-500 hover:bg-green-600 text-white font-bold text-xl px-12 py-8 rounded-full shadow-2xl hover:shadow-green-500/30 transition-all hover:scale-105"
              asChild
            >
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 w-6 h-6" />
                QUERO ME INSCREVER AGORA
              </a>
            </Button>

            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-400">
              <span className="flex items-center gap-1">
                <MessageCircle className="w-4 h-4" />
                Via WhatsApp
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" />
                Atendimento rápido
              </span>
              <span className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                Vagas limitadas
              </span>
            </div>
          </div>

          {/* Urgency Message */}
          <div className="mt-12 inline-flex items-center gap-3 bg-red-500/20 border border-red-500/30 rounded-full px-6 py-3 text-red-300">
            <Flame className="w-5 h-5 animate-pulse" />
            <span className="font-medium">
              Restam poucas vagas! Garanta a sua agora.
            </span>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

// Floating WhatsApp Button
function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-20 right-4 sm:bottom-24 sm:right-6 z-40 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-2xl hover:shadow-green-500/30 transition-all hover:scale-110 group"
      aria-label="Contato via WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-white text-gray-800 px-3 py-2 rounded-lg shadow-lg text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
        Fale conosco!
      </span>
    </a>
  )
}

// Footer
function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="font-black text-2xl text-white mb-4">
            GET UP<span className="text-red-500">!</span>
          </div>
          <p className="mb-4">
            Imersão Transformacional
          </p>
          <p className="text-sm mb-6">
            14-15 Março 2026 | Espaço Muvita - São Bernardo do Campo - SP
          </p>
          <div className="flex justify-center gap-4 mb-6">
            <a href="#" className="hover:text-orange-400 transition-colors">
              Instagram
            </a>
            <a href="#" className="hover:text-orange-400 transition-colors">
              Facebook
            </a>
            <a href="#" className="hover:text-orange-400 transition-colors">
              YouTube
            </a>
          </div>
          <p className="text-xs">
            © 2026 GET UP! Imersão Transformacional. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}

// Main Page Component
export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <BenefitsSection />
      <AudienceSection />
      <MethodologySection />
      <FacilitatorSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
      <Footer />
      <FloatingWhatsApp />
      <StickyFooter />
    </main>
  )
}
