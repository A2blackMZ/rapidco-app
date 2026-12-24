"use client";

import Link from "next/link"
import Image from "next/image"
import { Navbar } from "@/components/Navbar"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  BarChart2,
  Lock,
  UploadCloud,
  FileText,
  MessageSquare,
  CheckCircle2,
  Zap,
  PieChart,
  Users,
  Calendar,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Star,
} from "lucide-react"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Card, CardContent } from "@/components/ui/card"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section avec background amélioré */}
        <section className="relative w-full py-20 md:py-32 lg:py-40 xl:py-48 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50"></div>
          <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-br from-blue-600/10 via-cyan-500/10 to-teal-400/10"></div>
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-gradient-to-br from-blue-600/20 via-cyan-500/20 to-transparent blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-gradient-to-tr from-teal-400/20 via-cyan-500/20 to-transparent blur-3xl"></div>

          <div className="container relative px-4 md:px-6 z-10">
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
              <div className="flex flex-col justify-center space-y-8">
                <div className="space-y-6">
                  <div className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm text-blue-600">
                    <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2"></span>
                    Nouveau : Scan OCR amélioré
                  </div>
                  <h1 className="text-4xl font-bold tracking-tight sm:text-5xl xl:text-6xl bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-400 bg-clip-text text-transparent">
                    Simplifiez votre comptabilité.
                  </h1>
                  <p className="max-w-[600px] text-slate-700 text-lg md:text-xl">
                    RapidCo connecte clients, experts-comptables et cabinets pour une gestion fluide, moderne et en
                    temps réel. Upload de documents, scan OCR, devis & factures, tout est centralisé.
                  </p>
                </div>
                <div className="flex flex-col gap-3 min-[400px]:flex-row">
                  <Link href="/signup">
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white shadow-lg shadow-blue-500/20"
                    >
                      Commencer gratuitement
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/signin">
                    <Button size="lg" variant="outline" className="border-blue-200 hover:bg-blue-50">
                      Se connecter
                    </Button>
                  </Link>
                </div>
                <div className="flex items-center space-x-4 text-sm text-slate-600">
                  <div className="flex items-center">
                    <CheckCircle2 className="mr-1 h-4 w-4 text-blue-500" />
                    <span>Installation rapide</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle2 className="mr-1 h-4 w-4 text-blue-500" />
                    <span>Sans engagement</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle2 className="mr-1 h-4 w-4 text-blue-500" />
                    <span>Support 24/7</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="relative h-[400px] w-[400px] rounded-full bg-gradient-to-r from-blue-600/20 to-cyan-500/20 flex items-center justify-center">
                  <div className="absolute inset-4 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-xl">
                    <div className="relative">
                      <div className="absolute -top-16 -right-16 w-32 h-32 rounded-full bg-cyan-100 flex items-center justify-center shadow-lg">
                        <UploadCloud className="h-12 w-12 text-cyan-500" />
                      </div>
                      <div className="absolute -bottom-12 -left-12 w-28 h-28 rounded-full bg-teal-100 flex items-center justify-center shadow-lg">
                        <FileText className="h-10 w-10 text-teal-500" />
                      </div>
                      <MessageSquare className="h-32 w-32 text-blue-500" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Statistiques */}
        <section className="w-full py-12 bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-400 text-white">
          <div className="container px-4 md:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div className="space-y-2">
                <h3 className="text-3xl md:text-4xl font-bold">+10k</h3>
                <p className="text-blue-100">Utilisateurs actifs</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl md:text-4xl font-bold">98%</h3>
                <p className="text-blue-100">Taux de satisfaction</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl md:text-4xl font-bold">+5M</h3>
                <p className="text-blue-100">Documents traités</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl md:text-4xl font-bold">-40%</h3>
                <p className="text-blue-100">Temps de traitement</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section amélioré */}
        <section className="w-full py-20 md:py-28 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-blue-50"></div>
          <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-blue-100/50 rounded-bl-full blur-3xl"></div>

          <div className="container relative px-4 md:px-6 z-10">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent inline-block">
                Fonctionnalités principales
              </h2>
              <p className="max-w-3xl mx-auto text-slate-600 md:text-lg">
                Les outils essentiels pour une gestion comptable moderne, rapide et collaborative.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <div className="flex flex-col items-center space-y-4 rounded-xl border border-blue-100 p-8 bg-white shadow-lg shadow-blue-100/50 hover:shadow-xl hover:shadow-blue-200/50 transition-all duration-300 hover:-translate-y-1">
                <div className="rounded-full bg-blue-100 p-4">
                  <UploadCloud className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold">Scan & Archivage automatique</h3>
                <p className="text-center text-slate-600">
                  Importez vos documents, RapidCo extrait les données et archive automatiquement.
                </p>
                <ul className="text-sm text-slate-500 space-y-2 mt-2">
                  <li className="flex items-center">
                    <CheckCircle2 className="mr-2 h-4 w-4 text-blue-500" />
                    Reconnaissance OCR avancée
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="mr-2 h-4 w-4 text-blue-500" />
                    Classification automatique
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="mr-2 h-4 w-4 text-blue-500" />
                    Extraction de données
                  </li>
                </ul>
              </div>
              <div className="flex flex-col items-center space-y-4 rounded-xl border border-cyan-100 p-8 bg-white shadow-lg shadow-cyan-100/50 hover:shadow-xl hover:shadow-cyan-200/50 transition-all duration-300 hover:-translate-y-1">
                <div className="rounded-full bg-cyan-100 p-4">
                  <Lock className="h-8 w-8 text-cyan-600" />
                </div>
                <h3 className="text-xl font-bold">Authentification sécurisée</h3>
                <p className="text-center text-slate-600">
                  Connexions protégées par JWT, avec chiffrement des données confidentielles.
                </p>
                <ul className="text-sm text-slate-500 space-y-2 mt-2">
                  <li className="flex items-center">
                    <CheckCircle2 className="mr-2 h-4 w-4 text-cyan-500" />
                    Double authentification
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="mr-2 h-4 w-4 text-cyan-500" />
                    Chiffrement de bout en bout
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="mr-2 h-4 w-4 text-cyan-500" />
                    Conformité RGPD
                  </li>
                </ul>
              </div>
              <div className="flex flex-col items-center space-y-4 rounded-xl border border-teal-100 p-8 bg-white shadow-lg shadow-teal-100/50 hover:shadow-xl hover:shadow-teal-200/50 transition-all duration-300 hover:-translate-y-1">
                <div className="rounded-full bg-teal-100 p-4">
                  <FileText className="h-8 w-8 text-teal-600" />
                </div>
                <h3 className="text-xl font-bold">Devis & Facturation</h3>
                <p className="text-center text-slate-600">
                  Générez vos devis et factures en quelques clics avec nos modèles intelligents.
                </p>
                <ul className="text-sm text-slate-500 space-y-2 mt-2">
                  <li className="flex items-center">
                    <CheckCircle2 className="mr-2 h-4 w-4 text-teal-500" />
                    Modèles personnalisables
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="mr-2 h-4 w-4 text-teal-500" />
                    Suivi des paiements
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="mr-2 h-4 w-4 text-teal-500" />
                    Relances automatiques
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section Fonctionnalités Intelligentes */}
        <section className="w-full py-20 md:py-28 bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-900 text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-blue-400 blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-60 h-60 rounded-full bg-cyan-400 blur-3xl"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-teal-400 blur-3xl"></div>
          </div>

          <div className="container relative px-4 md:px-6 z-10">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Fonctionnalités intelligentes</h2>
              <p className="max-w-3xl mx-auto text-blue-100 md:text-lg">
                Découvrez comment RapidCo utilise l'intelligence artificielle pour révolutionner votre gestion
                comptable.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
                <div className="rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 w-12 h-12 flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">Automatisation intelligente</h3>
                <p className="text-blue-100">
                  Notre IA analyse vos documents et automatise les tâches répétitives pour vous faire gagner du temps.
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
                <div className="rounded-full bg-gradient-to-r from-cyan-500 to-teal-500 w-12 h-12 flex items-center justify-center mb-4">
                  <PieChart className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">Analyse prédictive</h3>
                <p className="text-blue-100">
                  Anticipez vos flux de trésorerie et optimisez votre gestion financière grâce à nos algorithmes
                  prédictifs.
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
                <div className="rounded-full bg-gradient-to-r from-teal-500 to-blue-500 w-12 h-12 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">Collaboration en temps réel</h3>
                <p className="text-blue-100">
                  Travaillez simultanément avec votre expert-comptable sur les mêmes documents avec notre système de
                  collaboration.
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
                <div className="rounded-full bg-gradient-to-r from-blue-500 to-teal-500 w-12 h-12 flex items-center justify-center mb-4">
                  <BarChart2 className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">Tableaux de bord personnalisés</h3>
                <p className="text-blue-100">
                  Visualisez vos données financières avec des tableaux de bord intuitifs et personnalisables selon vos
                  besoins.
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
                <div className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 w-12 h-12 flex items-center justify-center mb-4">
                  <Calendar className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">Rappels intelligents</h3>
                <p className="text-blue-100">
                  Ne manquez plus aucune échéance grâce à notre système de rappels intelligents qui s'adapte à votre
                  activité.
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
                <div className="rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 w-12 h-12 flex items-center justify-center mb-4">
                  <MessageSquare className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">Assistant virtuel</h3>
                <p className="text-blue-100">
                  Posez vos questions comptables à notre assistant virtuel qui vous répond instantanément 24h/24 et
                  7j/7.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Témoignages Carousel */}
        <section className="w-full py-20 md:py-28 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-white to-blue-50"></div>
          <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-white to-transparent"></div>
          <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-white to-transparent"></div>

          <div className="container relative px-4 md:px-6 z-10">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent inline-block">
                Ce que nos clients disent
              </h2>
              <p className="max-w-3xl mx-auto text-slate-600 md:text-lg">
                Découvrez les témoignages de nos utilisateurs qui ont transformé leur gestion comptable avec RapidCo.
              </p>
            </div>

            <Carousel className="max-w-5xl mx-auto">
              <CarouselContent>
                <CarouselItem>
                  <Card className="border-none shadow-xl bg-white">
                    <CardContent className="p-8">
                      <div className="flex flex-col items-center text-center space-y-4">
                        <div className="relative w-20 h-20 rounded-full overflow-hidden border-4 border-blue-100">
                          <Image
                            src="/harris.jpeg?height=80&width=80"
                            alt="Harris KOSSOKO"
                            width={80}
                            height={80}
                            className="object-cover"
                          />
                        </div>
                        <div className="flex space-x-1 text-amber-400">
                          <Star className="h-5 w-5 fill-current" />
                          <Star className="h-5 w-5 fill-current" />
                          <Star className="h-5 w-5 fill-current" />
                          <Star className="h-5 w-5 fill-current" />
                          <Star className="h-5 w-5 fill-current" />
                        </div>
                        <blockquote className="text-lg italic text-slate-700">
                          "RapidCo a complètement transformé la façon dont je gère ma comptabilité. L'interface est
                          intuitive et le scan OCR me fait gagner des heures chaque semaine. Je peux enfin me concentrer
                          sur mon cœur de métier !"
                        </blockquote>
                        <div>
                          <h4 className="font-bold">Harris KOSSOKO</h4>
                          <p className="text-sm text-slate-500">Fondateur, Agence AxiKwe</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>

                <CarouselItem>
                  <Card className="border-none shadow-xl bg-white">
                    <CardContent className="p-8">
                      <div className="flex flex-col items-center text-center space-y-4">
                        <div className="relative w-20 h-20 rounded-full overflow-hidden border-4 border-cyan-100">
                          <Image
                            src="/alid.jpeg?height=80&width=80"
                            alt="ALIDOU Charafath"
                            width={80}
                            height={80}
                            className="object-cover"
                          />
                        </div>
                        <div className="flex space-x-1 text-amber-400">
                          <Star className="h-5 w-5 fill-current" />
                          <Star className="h-5 w-5 fill-current" />
                          <Star className="h-5 w-5 fill-current" />
                          <Star className="h-5 w-5 fill-current" />
                          <Star className="h-5 w-5 fill-current" />
                        </div>
                        <blockquote className="text-lg italic text-slate-700">
                          "En tant qu'expert-comptable, RapidCo m'a permis d'optimiser ma collaboration avec mes
                          clients. Les échanges sont fluides, les documents sont centralisés, et les analyses
                          automatiques sont d'une précision remarquable."
                        </blockquote>
                        <div>
                          <h4 className="font-bold">ALIDOU Charafath</h4>
                          <p className="text-sm text-slate-500">Experte-comptable, Cabinet Thalès</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>

                <CarouselItem>
                  <Card className="border-none shadow-xl bg-white">
                    <CardContent className="p-8">
                      <div className="flex flex-col items-center text-center space-y-4">
                        <div className="relative w-20 h-20 rounded-full overflow-hidden border-4 border-teal-100">
                          <Image
                            src="/alan.jpeg?height=80&width=80"
                            alt="Alan ADANMAHO"
                            width={80}
                            height={80}
                            className="object-cover"
                          />
                        </div>
                        <div className="flex space-x-1 text-amber-400">
                          <Star className="h-5 w-5 fill-current" />
                          <Star className="h-5 w-5 fill-current" />
                          <Star className="h-5 w-5 fill-current" />
                          <Star className="h-5 w-5 fill-current" />
                          <Star className="h-5 w-5 fill-current" />
                        </div>
                        <blockquote className="text-lg italic text-slate-700">
                          "Notre PME a réduit de 40% le temps consacré à la gestion administrative grâce à RapidCo. La
                          facturation automatisée et le suivi des paiements nous ont permis d'améliorer notre trésorerie
                          de façon significative."
                        </blockquote>
                        <div>
                          <h4 className="font-bold">Alan ADANMAHO</h4>
                          <p className="text-sm text-slate-500">Directeur OptiSales, COSIT Bénin</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              </CarouselContent>
              <CarouselPrevious className="left-2 lg:-left-12" />
              <CarouselNext className="right-2 lg:-right-12" />
            </Carousel>
          </div>
        </section>

        {/* Pricing Section amélioré */}
        <section className="w-full py-20 md:py-28 bg-gradient-to-br from-slate-50 to-blue-50 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-gradient-to-br from-blue-400/10 to-cyan-400/10 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-gradient-to-br from-teal-400/10 to-blue-400/10 blur-3xl"></div>

          <div className="container relative px-4 md:px-6 z-10">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent inline-block">
                Tarification simple et transparente
              </h2>
              <p className="max-w-3xl mx-auto text-slate-600 md:text-lg">
                Choisissez le plan qui convient le mieux à vos besoins. Pas de frais cachés.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
              <div className="relative rounded-2xl p-1 bg-gradient-to-b from-slate-100 to-slate-200">
                <div className="rounded-xl p-8 bg-white h-full">
                  <h3 className="text-2xl font-bold mb-2">Gratuit</h3>
                  <p className="text-slate-600 mb-4">Parfait pour commencer et découvrir l'outil.</p>
                  <div className="mb-6">
                    <span className="text-4xl font-bold">0 F</span>
                    <span className="text-slate-500">/mois</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-start">
                      <CheckCircle2 className="mr-2 h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                      <span>Accès à la messagerie</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="mr-2 h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                      <span>Upload limité à 50 documents/mois</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="mr-2 h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                      <span>Accès à un expert comptable</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="mr-2 h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                      <span>Scan OCR basique</span>
                    </li>
                  </ul>
                  <Button variant="outline" className="w-full border-blue-200 hover:bg-blue-50">
                    S'inscrire gratuitement
                  </Button>
                </div>
              </div>

              <div className="relative rounded-2xl p-1 bg-gradient-to-b from-blue-600 via-cyan-500 to-teal-400">
                <div className="absolute top-0 right-0 bg-gradient-to-br from-blue-600 to-cyan-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">
                  POPULAIRE
                </div>
                <div className="rounded-xl p-8 bg-white h-full">
                  <h3 className="text-2xl font-bold mb-2">Professionnel</h3>
                  <p className="text-slate-600 mb-4">Pour les professionnels et cabinets comptables.</p>
                  <div className="mb-6">
                    <span className="text-4xl font-bold">1500 F</span>
                    <span className="text-slate-500">/mois</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-start">
                      <CheckCircle2 className="mr-2 h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                      <span>Archivage illimité</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="mr-2 h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                      <span>OCR avancé et statistiques</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="mr-2 h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                      <span>Génération de factures et devis</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="mr-2 h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                      <span>Tableaux de bord personnalisés</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="mr-2 h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                      <span>Support prioritaire 24/7</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="mr-2 h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                      <span>API pour intégrations personnalisées</span>
                    </li>
                  </ul>
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white shadow-lg shadow-blue-500/20">
                    Commencer maintenant
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-12 text-center">
              <p className="text-slate-600">Besoin d'une solution sur mesure pour votre entreprise ?</p>
              <Link href="/contact" className="text-blue-600 font-medium hover:underline">
                Contactez notre équipe commerciale
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-16 md:py-24 bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-400 text-white">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                  Prêt à simplifier votre comptabilité ?
                </h2>
                <p className="text-blue-100 mb-6 text-lg">
                  Rejoignez des milliers d'entreprises qui font confiance à RapidCo pour leur gestion comptable
                  quotidienne.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                    Essayer gratuitement
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                    Voir une démo
                  </Button>
                </div>
              </div>
              <div className="flex justify-center lg:justify-end">
                <div className="grid grid-cols-2 gap-4 max-w-md">
                  <div className="bg-white/20 backdrop-blur-sm p-4 rounded-lg">
                    <div className="text-3xl font-bold mb-1">+40%</div>
                    <p className="text-sm text-blue-100">de productivité</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm p-4 rounded-lg">
                    <div className="text-3xl font-bold mb-1">-30%</div>
                    <p className="text-sm text-blue-100">d'erreurs</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm p-4 rounded-lg">
                    <div className="text-3xl font-bold mb-1">98%</div>
                    <p className="text-sm text-blue-100">de satisfaction</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm p-4 rounded-lg">
                    <div className="text-3xl font-bold mb-1">24/7</div>
                    <p className="text-sm text-blue-100">support client</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer amélioré */}
      <footer className="bg-slate-900 text-white pt-16 pb-8">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center">
                  <MessageSquare className="h-4 w-4 text-white" />
                </div>
                <span className="text-xl font-bold">RapidCo</span>
              </div>
              <p className="text-slate-400 mb-4 max-w-md">
                RapidCo révolutionne la gestion comptable en connectant clients et experts-comptables sur une plateforme
                moderne, intuitive et sécurisée.
              </p>
              <div className="flex space-x-4">
                <Link href="#" className="text-slate-400 hover:text-white transition-colors">
                  <Facebook className="h-5 w-5" />
                  <span className="sr-only">Facebook</span>
                </Link>
                <Link href="#" className="text-slate-400 hover:text-white transition-colors">
                  <Twitter className="h-5 w-5" />
                  <span className="sr-only">Twitter</span>
                </Link>
                <Link href="#" className="text-slate-400 hover:text-white transition-colors">
                  <Instagram className="h-5 w-5" />
                  <span className="sr-only">Instagram</span>
                </Link>
                <Link href="#" className="text-slate-400 hover:text-white transition-colors">
                  <Linkedin className="h-5 w-5" />
                  <span className="sr-only">LinkedIn</span>
                </Link>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Produit</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="#" className="text-slate-400 hover:text-white transition-colors">
                    Fonctionnalités
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-slate-400 hover:text-white transition-colors">
                    Tarification
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-slate-400 hover:text-white transition-colors">
                    Témoignages
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-slate-400 hover:text-white transition-colors">
                    Guide d'utilisation
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-slate-400 hover:text-white transition-colors">
                    Mises à jour
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Ressources</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="#" className="text-slate-400 hover:text-white transition-colors">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-slate-400 hover:text-white transition-colors">
                    Centre d'aide
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-slate-400 hover:text-white transition-colors">
                    Webinaires
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-slate-400 hover:text-white transition-colors">
                    API Documentation
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-slate-400 hover:text-white transition-colors">
                    Partenaires
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Entreprise</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="#" className="text-slate-400 hover:text-white transition-colors">
                    À propos
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-slate-400 hover:text-white transition-colors">
                    Carrières
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-slate-400 hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-slate-400 hover:text-white transition-colors">
                    Mentions légales
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-slate-400 hover:text-white transition-colors">
                    Confidentialité
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-slate-500">© 2025 RapidCo. Tous droits réservés.</p>

              <form className="flex flex-col sm:flex-row items-center gap-2 w-full md:w-auto">
                <input
                  type="email"
                  placeholder="Votre adresse email"
                  className="px-4 py-2 rounded-md border border-slate-700 bg-slate-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-auto"
                />
                <Button
                  type="submit"
                  className="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white w-full sm:w-auto"
                >
                  S'abonner
                </Button>
              </form>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
