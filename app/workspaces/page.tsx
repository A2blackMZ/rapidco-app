"use client"

import { type FC, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/AuthContext"
import Layout from "../../components/Layout"
import { Loader2, Users, UserCheck, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { collaborationService } from "@/lib/api"

interface Workspace {
  collaborationId: string
  partnerId: number
  partnerUsername: string
}

const WorkspacesPage: FC = () => {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const [workspaces, setWorkspaces] = useState<Workspace[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/signin")
    }
  }, [user, authLoading, router])

  useEffect(() => {
    const fetchWorkspaces = async () => {
      try {
        setLoading(true)
        const data = await collaborationService.getCollaborativeWorkspaces()
        setWorkspaces(data)
        setError(null)
      } catch (err) {
        console.error("Erreur lors de la récupération des espaces de travail:", err)
        setError("Impossible de charger les espaces de travail. Veuillez réessayer plus tard.")
      } finally {
        setLoading(false)
      }
    }

    if (user) {
      fetchWorkspaces()
    }
  }, [user])

  const handleViewWorkspace = (collaborationId: string) => {
    // Extraire l'ID numérique de la chaîne "requesterId_requestedId"
    const [requesterId, requestedId] = collaborationId.split("_")
    router.push(`/workspaces/${collaborationId}`)
  }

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
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Espaces de travail collaboratifs</h1>
            <p className="text-muted-foreground">Gérez vos collaborations et accédez aux ressources partagées</p>
          </div>

          {loading ? (
            <div className="flex justify-center py-10">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">{error}</div>
          ) : workspaces.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-10 text-center">
                <Users className="h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium">Aucune collaboration active</h3>
                <p className="text-muted-foreground mt-2 max-w-md">
                  Vous n'avez pas encore de collaborations actives. Invitez des partenaires pour commencer à collaborer.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {workspaces.map((workspace) => (
                <Card key={workspace.collaborationId} className="overflow-hidden">
                  <CardHeader className="pb-3">
                    <CardTitle>{workspace.partnerUsername}</CardTitle>
                    <CardDescription>Collaboration active</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center mb-4">
                      <UserCheck className="h-5 w-5 text-green-500 mr-2" />
                      <span className="text-sm">Partenaire confirmé</span>
                    </div>
                    <div className="flex items-center mb-6">
                      <Clock className="h-5 w-5 text-gray-500 mr-2" />
                      <span className="text-sm">Collaboration en cours</span>
                    </div>
                    <Button className="w-full" onClick={() => handleViewWorkspace(workspace.collaborationId)}>
                      Accéder à l'espace de travail
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  )
}

export default WorkspacesPage
