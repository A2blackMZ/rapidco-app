"use client"

import { type FC, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/AuthContext"
import Layout from "../../components/Layout"
import { Loader2 } from "lucide-react"
import { Line } from "react-chartjs-2"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  type ChartOptions,
} from "chart.js"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"

// Enregistrement des composants nécessaires pour Chart.js
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)

// Données pour le tableau
const tableData = [
  {
    mois: "Janvier",
    chiffreAffaire: "15000 XOF",
    soldeTresorerie: "12000 XOF",
    encaissements: "14000 XOF",
    decaissements: "5000 XOF",
    variations: "2000 XOF",
    runway: "3000 XOF",
  },
  {
    mois: "Février",
    chiffreAffaire: "18000 XOF",
    soldeTresorerie: "15000 XOF",
    encaissements: "16000 XOF",
    decaissements: "7000 XOF",
    variations: "3000 XOF",
    runway: "4000 XOF",
  },
  {
    mois: "Mars",
    chiffreAffaire: "20000 XOF",
    soldeTresorerie: "17000 XOF",
    encaissements: "18000 XOF",
    decaissements: "8000 XOF",
    variations: "4000 XOF",
    runway: "5000 XOF",
  },
  {
    mois: "Avril",
    chiffreAffaire: "22000 XOF",
    soldeTresorerie: "19000 XOF",
    encaissements: "20000 XOF",
    decaissements: "9000 XOF",
    variations: "5000 XOF",
    runway: "6000 XOF",
  },
  // {
  //   mois: 'Mai',
  //   chiffreAffaire: '25000 XOF',
  //   soldeTresorerie: '21000 XOF',
  //   encaissements: '22000 XOF',
  //   decaissements: '10000 XOF',
  //   variations: '6000 XOF',
  //   runway: '7000 XOF'
  // },
  // {
  //   mois: 'Juin',
  //   chiffreAffaire: '27000 XOF',
  //   soldeTresorerie: '23000 XOF',
  //   encaissements: '24000 XOF',
  //   decaissements: '11000 XOF',
  //   variations: '7000 XOF',
  //   runway: '8000 XOF'
  // },
  // {
  //   mois: 'Juillet',
  //   chiffreAffaire: '30000 XOF',
  //   soldeTresorerie: '25000 XOF',
  //   encaissements: '26000 XOF',
  //   decaissements: '12000 XOF',
  //   variations: '8000 XOF',
  //   runway: '9000 XOF'
  // },
  // {
  //   mois: 'Août',
  //   chiffreAffaire: '32000 XOF',
  //   soldeTresorerie: '27000 XOF',
  //   encaissements: '28000 XOF',
  //   decaissements: '13000 XOF',
  //   variations: '9000 XOF',
  //   runway: '10000 XOF'
  // }
]

const PilotagePage: FC = () => {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    // Seulement rediriger si le chargement est fini et pas d'utilisateur
    if (!authLoading && !user) {
      router.replace("/signin")
    }
  }, [user, authLoading, router])

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  if (!user) {
    return null // Le middleware gère déjà la redirection
  }

  // Données pour le graphique
  const months = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août"]

  const chartData = {
    labels: months,
    datasets: [
      {
        label: "Solde début de mois",
        data: [17000, 19000, 21000, 23000, 25000, 27000, 29000, 31000],
        borderColor: "rgba(117, 190, 218, 1)",
        backgroundColor: "rgba(117, 190, 218, 0.5)",
        pointBackgroundColor: "rgba(117, 190, 218, 1)",
        tension: 0.1,
      },
      {
        label: "Solde fin de mois",
        data: [18000, 20000, 22000, 24000, 26000, 28000, 30000, 32000],
        borderColor: "rgba(129, 216, 208, 1)",
        backgroundColor: "rgba(129, 216, 208, 0.5)",
        pointBackgroundColor: "rgba(129, 216, 208, 1)",
        tension: 0.1,
      },
      {
        label: "Décaissements",
        data: [8000, 9000, 10000, 11000, 12000, 13000, 14000, 15000],
        borderColor: "rgba(232, 144, 158, 1)",
        backgroundColor: "rgba(232, 144, 158, 0.5)",
        pointBackgroundColor: "rgba(232, 144, 158, 1)",
        tension: 0.1,
      },
    ],
  }

  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: false,
        min: 5000,
        max: 35000,
        ticks: {
          stepSize: 5000,
        },
        grid: {
          color: "rgba(200, 200, 200, 0.2)",
        },
      },
      x: {
        grid: {
          color: "rgba(200, 200, 200, 0.2)",
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
    },
  }

  // Contenu de la page Pilotage et Trésorerie
  const PilotageContent = () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Pilotage et Trésorerie</h1>
        <p className="text-muted-foreground">Visualisez et gérez vos indicateurs financiers.</p>
      </div>

      <Tabs defaultValue="pilotage">
        <TabsList className="grid w-full grid-cols-2 lg:w-[400px]">
          <TabsTrigger value="pilotage">Pilotage</TabsTrigger>
          <TabsTrigger value="tresorerie">Trésorerie</TabsTrigger>
        </TabsList>

        {/* Onglet Pilotage */}
        <TabsContent value="pilotage" className="space-y-4">
          <div className="flex flex-wrap md:flex-nowrap gap-6">
            {/* Colonne de gauche */}
            <div className="w-full md:w-1/4 space-y-2">
              {/* Carte Solde de trésorerie */}
              <Card className="shadow-sm">
                <CardContent className="py-3 px-4">
                  <div className="flex items-center">
                    <div className="p-1.5 rounded-lg bg-gray-100">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                        />
                      </svg>
                    </div>
                    <div className="ml-3 text-sm text-gray-500">Solde de trésorerie</div>
                  </div>
                  <div className="text-2xl font-bold mt-1">219000 XOF</div>
                </CardContent>
              </Card>

              {/* Carte Encaissement */}
              <Card className="shadow-sm">
                <CardContent className="py-3 px-4">
                  <div className="flex items-center">
                    <div className="p-1.5 rounded-lg bg-gray-100">
                      <svg
                        className="w-4 h-4 transform rotate-180"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 7l4-4m0 0l4 4m-4-4v18"
                        />
                      </svg>
                    </div>
                    <div className="ml-3 text-sm text-gray-500">Encaissement</div>
                  </div>
                  <div className="text-2xl font-bold mt-1">230000 XOF</div>
                </CardContent>
              </Card>

              {/* Carte Décaissement */}
              <Card className="shadow-sm">
                <CardContent className="py-3 px-4">
                  <div className="flex items-center">
                    <div className="p-1.5 rounded-lg bg-gray-100">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 7l4 4m0 0l4-4m-4 4v18"
                        />
                      </svg>
                    </div>
                    <div className="ml-3 text-sm text-gray-500">Décaissement</div>
                  </div>
                  <div className="text-2xl font-bold mt-1">104000 XOF</div>
                </CardContent>
              </Card>

              {/* Carte Variation de trésorerie */}
              <Card className="shadow-sm">
                <CardContent className="py-3 px-4">
                  <div className="flex items-center">
                    <div className="p-1.5 rounded-lg bg-gray-100">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                        />
                      </svg>
                    </div>
                    <div className="ml-3 text-sm text-gray-500">Variation de trésorerie</div>
                  </div>
                  <div className="flex items-baseline mt-1">
                    <div className="text-2xl font-bold">126000 XOF</div>
                    <div className="ml-1 text-gray-500 text-xs">/ mois</div>
                  </div>
                </CardContent>
              </Card>

              {/* Carte Runway */}
              <Card className="shadow-sm">
                <CardContent className="py-3 px-4">
                  <div className="flex items-center">
                    <div className="p-1.5 rounded-lg bg-gray-100">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                        />
                      </svg>
                    </div>
                    <div className="ml-3 text-sm text-gray-500">Runway</div>
                  </div>
                  <div className="text-2xl font-bold mt-1">75000 XOF</div>
                </CardContent>
              </Card>

              {/* Carte Estimation de TVA */}
              <Card className="shadow-sm">
                <CardContent className="py-3 px-4">
                  <div className="flex items-center">
                    <div className="p-1.5 rounded-lg bg-gray-100">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                    </div>
                    <div className="ml-3 text-sm text-gray-500">Estimation de TVA à décaisser</div>
                  </div>
                  <div className="text-2xl font-bold mt-1">10000 XOF</div>
                </CardContent>
              </Card>
            </div>

            {/* Colonne de droite avec le graphique */}
            <div className="w-full md:w-3/4">
              <Card className="h-full">
                <CardContent className="pt-6">
                  {/* Légende du graphique */}
                  <div className="flex justify-start mb-4 gap-4">
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-blue-300 mr-2"></div>
                      <span className="text-sm text-gray-600">Solde début de mois</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-teal-300 mr-2"></div>
                      <span className="text-sm text-gray-600">Solde fin de mois</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-pink-300 mr-2"></div>
                      <span className="text-sm text-gray-600">Décaissements</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-4 h-4 bg-green-300 mr-2"></div>
                      <span className="text-sm text-gray-600">Encaissements</span>
                    </div>
                  </div>

                  {/* Graphique */}
                  <div className="h-[450px] relative">
                    {/* Main de souris survolant le graphique
                    <div className="absolute top-24 left-56 z-10 pointer-events-none opacity-80">
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="black">
                        <path d="M13.73 21a2 2 0 0 1-3.46 0M8.57 8.36A7.98 7.98 0 0 0 12 15.93v.01M12 3v2M3 15h2M5 12a7 7 0 0 1 7-7a7 7 0 0 1 7 7a7 7 0 0 1-7 7m-4-7h2m5 0h2M12 5v2" stroke="black" strokeWidth="1.5" />
                      </svg>
                    </div> */}
                    <Line data={chartData} options={options} height={300} />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Onglet Trésorerie */}
        <TabsContent value="tresorerie" className="space-y-4">
          {/* Cartes d'indicateurs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
            {/* Carte 1: Chiffre d'affaire estimé */}
            <Card className="shadow-sm">
              <CardContent className="py-3 px-4 relative">
                <div className="flex items-center">
                  <div className="p-1.5 rounded-lg bg-gray-100">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M12 8V16M8 12H16M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div className="ml-3 text-sm text-gray-500">Chiffre d&apos;affaire estimé</div>
                  {/* Icône d'horloge */}
                  <div className="absolute top-3 right-3 pointer-events-none">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-clock-5"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 14.5 16" />
                    </svg>
                  </div>
                </div>
                <div className="text-2xl font-bold mt-1">37000 XOF</div>
              </CardContent>
            </Card>

            {/* Carte 2: Solde de trésorerie */}
            <Card className="shadow-sm">
              <CardContent className="py-3 px-4">
                <div className="flex items-center">
                  <div className="p-1.5 rounded-lg bg-gray-100">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M5 10H7C9 10 10 9 10 7V5C10 3 9 2 7 2H5C3 2 2 3 2 5V7C2 9 3 10 5 10Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeMiterlimit="10"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M17 10H19C21 10 22 9 22 7V5C22 3 21 2 19 2H17C15 2 14 3 14 5V7C14 9 15 10 17 10Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeMiterlimit="10"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M17 22H19C21 22 22 21 22 19V17C22 15 21 14 19 14H17C15 14 14 15 14 17V19C14 21 15 22 17 22Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeMiterlimit="10"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M5 22H7C9 22 10 21 10 19V17C10 15 9 14 7 14H5C3 14 2 15 2 17V19C2 21 3 22 5 22Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeMiterlimit="10"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div className="ml-3 text-sm text-gray-500">Solde de trésorerie</div>
                </div>
                <div className="text-2xl font-bold mt-1">31000 XOF</div>
              </CardContent>
            </Card>

            {/* Carte 3: Encaissements */}
            <Card className="shadow-sm">
              <CardContent className="py-3 px-4">
                <div className="flex items-center">
                  <div className="p-1.5 rounded-lg bg-gray-100">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M12 3V21M5 10L12 3L19 10"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div className="ml-3 text-sm text-gray-500">Encaissements</div>
                </div>
                <div className="text-2xl font-bold mt-1">32000 XOF</div>
              </CardContent>
            </Card>

            {/* Carte 4: Décaissement */}
            <Card className="shadow-sm">
              <CardContent className="py-3 px-4">
                <div className="flex items-center">
                  <div className="p-1.5 rounded-lg bg-gray-100">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M12 21V3M5 14L12 21L19 14"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div className="ml-3 text-sm text-gray-500">Décaissement</div>
                </div>
                <div className="text-2xl font-bold mt-1">15000 XOF</div>
              </CardContent>
            </Card>

            {/* Carte 5: Variation de trésorerie */}
            <Card className="shadow-sm">
              <CardContent className="py-3 px-4">
                <div className="flex items-center">
                  <div className="p-1.5 rounded-lg bg-gray-100">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div className="ml-3 text-sm text-gray-500">Variation de trésorerie</div>
                </div>
                <div className="flex items-baseline mt-1">
                  <div className="text-2xl font-bold">11000 XOF</div>
                  <div className="ml-1 text-gray-500 text-xs">/ mois</div>
                </div>
              </CardContent>
            </Card>

            {/* Carte 6: Runway */}
            <Card className="shadow-sm">
              <CardContent className="py-3 px-4">
                <div className="flex items-center">
                  <div className="p-1.5 rounded-lg bg-gray-100">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M3 22H21M6 18V11M10 18V11M14 18V11M18 18V11M20 7H4C3.44772 7 3 7.44772 3 8V9C3 9.55228 3.44772 10 4 10H20C20.5523 10 21 9.55228 21 9V8C21 7.44772 20.5523 7 20 7ZM2 7H22V4C22 3.44772 21.5523 3 21 3H3C2.44772 3 2 3.44772 2 4V7Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div className="ml-3 text-sm text-gray-500">Runway</div>
                </div>
                <div className="text-2xl font-bold mt-1">12000 XOF</div>
              </CardContent>
            </Card>
          </div>

          {/* Tableau des données */}
          <Card>
            <CardContent className="pt-6">
              <div className="w-full overflow-x-auto">
                <table className="min-w-full">
                  <thead>
                    <tr className="bg-gray-100 text-left">
                      <th className="py-4 px-6 text-gray-600 font-medium">Mois</th>
                      <th className="py-4 px-6 text-gray-600 font-medium">Chiffre d&apos;affaire estimé</th>
                      <th className="py-4 px-6 text-gray-600 font-medium">Solde de trésorerie</th>
                      <th className="py-4 px-6 text-gray-600 font-medium">Encaissements</th>
                      <th className="py-4 px-6 text-gray-600 font-medium">Décaissements</th>
                      <th className="py-4 px-6 text-gray-600 font-medium">Variations de trésorerie</th>
                      <th className="py-4 px-6 text-gray-600 font-medium">Runway</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tableData.map((row, index) => (
                      <tr key={index} className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                        <td className="py-4 px-6 border-t">{row.mois}</td>
                        <td className="py-4 px-6 border-t">{row.chiffreAffaire}</td>
                        <td className="py-4 px-6 border-t">{row.soldeTresorerie}</td>
                        <td className="py-4 px-6 border-t">{row.encaissements}</td>
                        <td className="py-4 px-6 border-t">{row.decaissements}</td>
                        <td className="py-4 px-6 border-t">{row.variations}</td>
                        <td className="py-4 px-6 border-t">{row.runway}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )

  return (
    <Layout logoText="rapidco" activeLink="Pilotage">
      <div className="container mx-auto px-4 py-6">
        <PilotageContent />
      </div>
    </Layout>
  )
}

export default PilotagePage
