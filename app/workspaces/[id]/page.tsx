"use client"

import { type FC, useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { useAuth } from "@/contexts/AuthContext"
import Layout from "../../../components/Layout"
import { Loader2, FileText, Folder, FileIcon as FileInvoice, MessageSquare, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { collaborationService } from "@/lib/api"

interface WorkspaceData {
  documents: any[]
  directories: any[]
  invoices: any[]
  messages: any[]
  notifications: any[]
}

const WorkspaceDetailPage: FC = () => {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const params = useParams()
  const collaborationId = params?.id as string

  const [workspaceData, setWorkspaceData] = useState<WorkspaceData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState("documents")

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/signin")
    }
  }, [user, authLoading, router])

  useEffect(() => {
    const fetchWorkspaceData = async () => {
      if (!collaborationId) return

      try {
        setLoading(true)
        // Extraire l'ID numérique de la chaîne "requesterId_requestedId"
        const [requesterId, requestedId] = collaborationId.split("_")
        const numericId = Number.parseInt(requesterId, 10) // Utiliser le requesterId comme ID

        const data = await collaborationService.getWorkspaceData(numericId)
        setWorkspaceData(data)
        setError(null)
      } catch (err) {
        console.error("Erreur lors de la récupération des données de l'espace de travail:", err)
        setError("Impossible de charger les données de l'espace de travail. Veuillez réessayer plus tard.")
      } finally {
        setLoading(false)
      }
    }

    if (user && collaborationId) {
      fetchWorkspaceData()
    }
  }, [user, collaborationId])

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <Layout logoText="rapidco" activeLink="Collaborations">
      <div className="container mx-auto px-4 py-6">
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Espace de travail collaboratif</h1>
              <p className="text-muted-foreground">
                Visualisez toutes les ressources partagées dans cette collaboration
              </p>
            </div>
            <Button variant="outline" onClick={() => router.back()}>
              Retour
            </Button>
          </div>

          {loading ? (
            <div className="flex justify-center py-10">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">{error}</div>
          ) : workspaceData ? (
            <Tabs defaultValue="documents" onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="documents">Documents</TabsTrigger>
                <TabsTrigger value="directories">Dossiers</TabsTrigger>
                <TabsTrigger value="invoices">Factures</TabsTrigger>
                <TabsTrigger value="messages">Messages</TabsTrigger>
                <TabsTrigger value="notifications">Notifications</TabsTrigger>
              </TabsList>

              {/* Documents */}
              <TabsContent value="documents" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Documents partagés</CardTitle>
                    <CardDescription>Liste des documents partagés dans cette collaboration</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {workspaceData.documents.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-10 text-center">
                        <FileText className="h-12 w-12 text-gray-400 mb-4" />
                        <h3 className="text-lg font-medium">Aucun document partagé</h3>
                        <p className="text-muted-foreground mt-2 max-w-md">
                          Vous n'avez pas encore de documents partagés dans cette collaboration.
                        </p>
                      </div>
                    ) : (
                      <div className="divide-y">
                        {workspaceData.documents.map((doc) => (
                          <div key={doc.id} className="py-3 flex items-center justify-between">
                            <div className="flex items-center">
                              <FileText className="h-5 w-5 text-blue-500 mr-3" />
                              <div>
                                <p className="font-medium">{doc.title || "Document sans titre"}</p>
                                <p className="text-sm text-muted-foreground">
                                  Modifié le {new Date(doc.updatedAt).toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                            <Button variant="ghost" size="sm">
                              Voir
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Directories */}
              <TabsContent value="directories" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Dossiers partagés</CardTitle>
                    <CardDescription>Liste des dossiers partagés dans cette collaboration</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {workspaceData.directories.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-10 text-center">
                        <Folder className="h-12 w-12 text-gray-400 mb-4" />
                        <h3 className="text-lg font-medium">Aucun dossier partagé</h3>
                        <p className="text-muted-foreground mt-2 max-w-md">
                          Vous n'avez pas encore de dossiers partagés dans cette collaboration.
                        </p>
                      </div>
                    ) : (
                      <div className="divide-y">
                        {workspaceData.directories.map((dir) => (
                          <div key={dir.id} className="py-3 flex items-center justify-between">
                            <div className="flex items-center">
                              <Folder className="h-5 w-5 text-yellow-500 mr-3" />
                              <div>
                                <p className="font-medium">{dir.name || "Dossier sans nom"}</p>
                                <p className="text-sm text-muted-foreground">
                                  Créé le {new Date(dir.createdAt).toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                            <Button variant="ghost" size="sm">
                              Ouvrir
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Invoices */}
              <TabsContent value="invoices" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Factures</CardTitle>
                    <CardDescription>Liste des factures échangées dans cette collaboration</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {workspaceData.invoices.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-10 text-center">
                        <FileInvoice className="h-12 w-12 text-gray-400 mb-4" />
                        <h3 className="text-lg font-medium">Aucune facture</h3>
                        <p className="text-muted-foreground mt-2 max-w-md">
                          Vous n'avez pas encore de factures échangées dans cette collaboration.
                        </p>
                      </div>
                    ) : (
                      <div className="divide-y">
                        {workspaceData.invoices.map((invoice) => (
                          <div key={invoice.id} className="py-3 flex items-center justify-between">
                            <div className="flex items-center">
                              <FileInvoice className="h-5 w-5 text-green-500 mr-3" />
                              <div>
                                <p className="font-medium">Facture #{invoice.invoiceNumber || invoice.id}</p>
                                <p className="text-sm text-muted-foreground">
                                  Montant: {invoice.amount || "Non spécifié"} €
                                </p>
                              </div>
                            </div>
                            <Button variant="ghost" size="sm">
                              Voir
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Messages */}
              <TabsContent value="messages" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Messages</CardTitle>
                    <CardDescription>Historique des messages échangés</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {workspaceData.messages.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-10 text-center">
                        <MessageSquare className="h-12 w-12 text-gray-400 mb-4" />
                        <h3 className="text-lg font-medium">Aucun message</h3>
                        <p className="text-muted-foreground mt-2 max-w-md">
                          Vous n'avez pas encore échangé de messages dans cette collaboration.
                        </p>
                      </div>
                    ) : (
                      <div className="divide-y">
                        {workspaceData.messages.map((message) => (
                          <div key={message.id} className="py-3">
                            <div className="flex items-center justify-between mb-1">
                              <p className="font-medium">{message.senderName || `Utilisateur #${message.senderId}`}</p>
                              <p className="text-sm text-muted-foreground">
                                {new Date(message.createdAt).toLocaleString()}
                              </p>
                            </div>
                            <p className="text-sm">{message.content}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Notifications */}
              <TabsContent value="notifications" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Notifications</CardTitle>
                    <CardDescription>Notifications liées à cette collaboration</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {workspaceData.notifications.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-10 text-center">
                        <Bell className="h-12 w-12 text-gray-400 mb-4" />
                        <h3 className="text-lg font-medium">Aucune notification</h3>
                        <p className="text-muted-foreground mt-2 max-w-md">
                          Vous n'avez pas encore reçu de notifications liées à cette collaboration.
                        </p>
                      </div>
                    ) : (
                      <div className="divide-y">
                        {workspaceData.notifications.map((notification) => (
                          <div key={notification.id} className="py-3">
                            <div className="flex items-center mb-1">
                              <Bell className="h-4 w-4 mr-2" />
                              <p className="font-medium">{notification.title}</p>
                            </div>
                            <p className="text-sm">{notification.content}</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              {new Date(notification.createdAt).toLocaleString()}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-10 text-center">
                <Loader2 className="h-12 w-12 text-gray-400 mb-4 animate-spin" />
                <h3 className="text-lg font-medium">Chargement des données...</h3>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </Layout>
  )
}

export default WorkspaceDetailPage
