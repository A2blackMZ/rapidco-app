"use client"

import Link from "next/link"
import { Navbar } from "@/components/Navbar"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  FileText,
  Lock,
  Shield,
  Users,
  CreditCard,
  MessageSquare,
  CheckCircle,
  AlertTriangle,
  Clock,
} from "lucide-react"

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section CGU */}
        <section className="relative w-full py-16 md:py-24 lg:py-28 bg-gradient-to-br from-blue-50 to-cyan-50 overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-br from-blue-600/10 via-cyan-500/10 to-teal-400/10"></div>
          <div className="container relative px-4 md:px-6 z-10">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center rounded-full border border-blue-200 bg-blue-100 px-4 py-2 text-sm text-blue-600 mb-6">
                <FileText className="h-4 w-4 mr-2" />
                Informations légales
              </div>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent mb-6">
                Conditions Générales d'Utilisation
              </h1>
              <p className="text-lg text-slate-700">Dernière mise à jour : 15 juin 2025</p>
            </div>
          </div>
        </section>

        {/* Contenu des CGU */}
        <section className="w-full py-12 md:py-20">
          <div className="container px-4 md:px-6">
            <div className="max-w-4xl mx-auto prose prose-blue prose-lg">
              <div className="mb-16">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">1. Acceptation des conditions</h2>
                <p className="text-slate-700 mb-4">
                  En utilisant la plateforme RapidCo, vous acceptez sans réserve les présentes Conditions Générales
                  d'Utilisation (CGU). Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser nos services.
                </p>
                <p className="text-slate-700">
                  RapidCo est une solution SaaS de gestion comptable collaborative destinée aux professionnels,
                  entreprises et experts-comptables.
                </p>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
                    <p className="text-blue-800">
                      En cochant la case lors de votre inscription, vous confirmez avoir lu, compris et accepté
                      l'intégralité de ces conditions d'utilisation.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mb-16">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">2. Compte utilisateur</h2>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 bg-blue-100 rounded-full p-2 mr-4">
                      <Users className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-800">2.1 Création de compte</h3>
                      <p className="text-slate-700">
                        Pour accéder aux fonctionnalités complètes, vous devez créer un compte en fournissant des
                        informations exactes et à jour.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0 bg-blue-100 rounded-full p-2 mr-4">
                      <Lock className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-800">2.2 Sécurité du compte</h3>
                      <p className="text-slate-700">
                        Vous êtes responsable de la confidentialité de vos identifiants et de toutes les activités
                        survenant sous votre compte.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-16">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">3. Fonctionnalités et responsabilités</h2>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 bg-cyan-100 rounded-full p-2 mr-4">
                      <FileText className="h-5 w-5 text-cyan-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-800">3.1 Documents comptables</h3>
                      <p className="text-slate-700">
                        RapidCo fournit des outils de gestion documentaire mais ne garantit pas l'exactitude fiscale ou
                        comptable des documents traités.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0 bg-cyan-100 rounded-full p-2 mr-4">
                      <CreditCard className="h-5 w-5 text-cyan-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-800">3.2 Facturation électronique</h3>
                      <p className="text-slate-700">
                        Les fonctionnalités de facturation sont fournies "en l'état". Vous demeurez responsable du
                        contenu et de la conformité de vos factures.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-16">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">4. Données et confidentialité</h2>
                <p className="text-slate-700 mb-4">
                  RapidCo s'engage à protéger vos données conformément à notre Politique de Confidentialité et au RGPD.
                  Nous utilisons un chiffrement de bout en bout pour toutes les données sensibles.
                </p>
                <p className="text-slate-700">
                  Vous conservez la propriété intellectuelle de vos données. RapidCo n'utilisera jamais vos données
                  comptables à des fins commerciales sans votre consentement explicite.
                </p>
              </div>

              <div className="mb-16">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">5. Abonnements et paiements</h2>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 bg-teal-100 rounded-full p-2 mr-4">
                      <CreditCard className="h-5 w-5 text-teal-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-800">5.1 Facturation</h3>
                      <p className="text-slate-700">
                        Les abonnements payants sont facturés mensuellement. Aucun remboursement n'est possible pour les
                        périodes déjà consommées.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0 bg-teal-100 rounded-full p-2 mr-4">
                      <Shield className="h-5 w-5 text-teal-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-800">5.2 Sécurité des paiements</h3>
                      <p className="text-slate-700">
                        Tous les paiements sont traités par des prestataires certifiés PCI-DSS. RapidCo ne stocke jamais
                        vos informations bancaires.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-16">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">6. Résiliation</h2>
                <p className="text-slate-700 mb-4">
                  Vous pouvez résilier votre compte à tout moment via votre tableau de bord. Les données seront
                  conservées 30 jours après résiliation puis définitivement supprimées.
                </p>
                <p className="text-slate-700">
                  RapidCo se réserve le droit de suspendre ou résilier tout compte en cas de violation des CGU, sans
                  préavis ni remboursement.
                </p>
              </div>

              <div className="mb-16">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">7. Modifications des CGU</h2>
                <div className="flex items-start mb-4">
                  <AlertTriangle className="h-5 w-5 text-amber-500 mt-0.5 mr-2 flex-shrink-0" />
                  <p className="text-slate-700">
                    RapidCo se réserve le droit de modifier ces CGU à tout moment. Les utilisateurs seront informés des
                    modifications substantielles par email ou notification dans l'application.
                  </p>
                </div>
                <div className="flex items-start">
                  <Clock className="h-5 w-5 text-slate-500 mt-0.5 mr-2 flex-shrink-0" />
                  <p className="text-slate-700">
                    L'utilisation continue de nos services après modification des CGU constitue une acceptation de ces
                    modifications.
                  </p>
                </div>
              </div>

              <div className="mb-16">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">8. Contact</h2>
                <p className="text-slate-700">Pour toute question concernant ces CGU, veuillez nous contacter à :</p>
                <ul className="mt-4 space-y-2 text-slate-700">
                  <li className="flex items-center">
                    <MessageSquare className="h-5 w-5 text-blue-500 mr-2" />
                    support@rapidco.com
                  </li>
                  <li className="flex items-center">
                    <FileText className="h-5 w-5 text-blue-500 mr-2" />
                    <Link href="/privacy" className="text-blue-600 hover:underline">
                      Politique de confidentialité
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
                <h3 className="font-bold text-lg text-blue-800 mb-3">Avez-vous des questions ?</h3>
                <p className="text-blue-700 mb-4">
                  Notre équipe est disponible pour vous aider à comprendre nos conditions d'utilisation.
                </p>
                <Link href="/contact">
                  <Button variant="outline" className="border-blue-200 hover:bg-blue-100">
                    Nous contacter
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer simplifié */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-6 md:mb-0">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center">
                <MessageSquare className="h-4 w-4 text-white" />
              </div>
              <span className="text-xl font-bold">RapidCo</span>
            </div>
            <p className="text-sm text-slate-500">© 2025 RapidCo. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
