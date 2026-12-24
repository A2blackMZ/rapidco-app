"use client"

import { useState, useEffect } from "react"
import Layout from "@/components/Layout"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { collaborationService } from "@/lib/api"
import { useToast } from "@/components/ui/use-toast"
import { Check, X, Clock, UserCheck, User } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import { fr } from "date-fns/locale"
import { Skeleton } from "@/components/ui/skeleton"

interface Collaboration {
  id: number
  requesterId: number
  requestedId: number
  status: "PENDING" | "ACCEPTED" | "REJECTED"
  createdAt: string
  updatedAt: string
  requester?: {
    userId: number
    username: string
    email: string
  }
  requested?: {
    userId: number
    username: string
    email: string
  }
}

export default function CollaborationsPage() {
  const [activeTab, setActiveTab] = useState("received")
  const [collaborations, setCollaborations] = useState<Collaboration[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [pendingActions, setPendingActions] = useState<Record<number, boolean>>({})
  const { toast } = useToast()

  const fetchCollaborations = async () => {
    try {
      setLoading(true)
      setError(null)
      let data

      if (activeTab === "received") {
        data = await collaborationService.getReceivedInvitations()
      } else if (activeTab === "sent") {
        data = await collaborationService.getSentInvitations()
      } else {
        data = await collaborationService.getAllCollaborations()
      }

      setCollaborations(data)
    } catch (err: any) {
      console.error("Failed to fetch collaborations:", err)
      setError(err.response?.data?.message || "Erreur lors de la récupération des collaborations")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCollaborations()
  }, [activeTab])

  const handleAccept = async (id: number) => {
    try {
      setPendingActions((prev) => ({ ...prev, [id]: true }))
      await collaborationService.updateCollaborationStatus(id, "ACCEPTED")
      toast({
        title: "Invitation acceptée",
        description: "Vous avez accepté l'invitation à collaborer.",
        variant: "default",
      })
      fetchCollaborations()
    } catch (err: any) {
      console.error("Failed to accept collaboration:", err)
      toast({
        title: "Erreur",
        description: err.response?.data?.message || "Impossible d'accepter l'invitation.",
        variant: "destructive",
      })
    } finally {
      setPendingActions((prev) => {
        const newState = { ...prev }
        delete newState[id]
        return newState
      })
    }
  }

  const handleReject = async (id: number) => {
    try {
      setPendingActions((prev) => ({ ...prev, [id]: true }))
      await collaborationService.updateCollaborationStatus(id, "REJECTED")
      toast({
        title: "Invitation refusée",
        description: "Vous avez refusé l'invitation à collaborer.",
        variant: "default",
      })
      fetchCollaborations()
    } catch (err: any) {
      console.error("Failed to reject collaboration:", err)
      toast({
        title: "Erreur",
        description: err.response?.data?.message || "Impossible de refuser l'invitation.",
        variant: "destructive",
      })
    } finally {
      setPendingActions((prev) => {
        const newState = { ...prev }
        delete newState[id]
        return newState
      })
    }
  }

  const handleDelete = async (id: number) => {
    try {
      setPendingActions((prev) => ({ ...prev, [id]: true }))
      await collaborationService.deleteCollaboration(id)
      toast({
        title: "Collaboration supprimée",
        description: "La collaboration a été supprimée avec succès.",
        variant: "default",
      })
      fetchCollaborations()
    } catch (err: any) {
      console.error("Failed to delete collaboration:", err)
      toast({
        title: "Erreur",
        description: err.response?.data?.message || "Impossible de supprimer la collaboration.",
        variant: "destructive",
      })
    } finally {
      setPendingActions((prev) => {
        const newState = { ...prev }
        delete newState[id]
        return newState
      })
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "PENDING":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
            <Clock className="w-3 h-3 mr-1" /> En attente
          </span>
        )
      case "ACCEPTED":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <Check className="w-3 h-3 mr-1" /> Acceptée
          </span>
        )
      case "REJECTED":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
            <X className="w-3 h-3 mr-1" /> Refusée
          </span>
        )
      default:
        return null
    }
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-6">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Collaborations</h1>
            <p className="text-muted-foreground">Gérez vos invitations et collaborations</p>
          </div>

          {error && <div className="p-4 mb-4 text-sm text-red-700 bg-red-100 rounded-lg">{error}</div>}

          <Tabs defaultValue="received" className="w-full" onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="received">Invitations reçues</TabsTrigger>
              <TabsTrigger value="sent">Invitations envoyées</TabsTrigger>
              <TabsTrigger value="all">Toutes les collaborations</TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="space-y-4 mt-4">
              {loading ? (
                Array.from({ length: 3 }).map((_, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <Skeleton className="h-5 w-1/3 mb-2" />
                      <Skeleton className="h-4 w-1/4" />
                    </CardHeader>
                    <CardContent>
                      <Skeleton className="h-4 w-full mb-2" />
                      <Skeleton className="h-4 w-2/3" />
                    </CardContent>
                    <CardFooter>
                      <Skeleton className="h-9 w-20 mr-2" />
                      <Skeleton className="h-9 w-20" />
                    </CardFooter>
                  </Card>
                ))
              ) : collaborations.length > 0 ? (
                collaborations.map((collaboration) => (
                  <Card key={collaboration.id}>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        {activeTab === "received"
                          ? `Invitation de ${collaboration.requester?.username}`
                          : activeTab === "sent"
                            ? `Invitation à ${collaboration.requested?.username}`
                            : collaboration.requesterId === collaboration.requester?.userId
                              ? `Collaboration avec ${collaboration.requested?.username}`
                              : `Collaboration avec ${collaboration.requester?.username}`}
                        {getStatusBadge(collaboration.status)}
                      </CardTitle>
                      <CardDescription>
                        {formatDistanceToNow(new Date(collaboration.createdAt), {
                          addSuffix: true,
                          locale: fr,
                        })}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">
                            {activeTab === "received"
                              ? collaboration.requester?.username
                              : activeTab === "sent"
                                ? collaboration.requested?.username
                                : collaboration.requesterId === collaboration.requester?.userId
                                  ? collaboration.requested?.username
                                  : collaboration.requester?.username}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {activeTab === "received"
                              ? collaboration.requester?.email
                              : activeTab === "sent"
                                ? collaboration.requested?.email
                                : collaboration.requesterId === collaboration.requester?.userId
                                  ? collaboration.requested?.email
                                  : collaboration.requester?.email}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-end gap-2">
                      {activeTab === "received" && collaboration.status === "PENDING" && (
                        <>
                          <Button
                            variant="default"
                            onClick={() => handleAccept(collaboration.id)}
                            disabled={pendingActions[collaboration.id]}
                          >
                            {pendingActions[collaboration.id] ? (
                              <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full mr-2"></div>
                            ) : (
                              <Check className="w-4 h-4 mr-2" />
                            )}
                            Accepter
                          </Button>
                          <Button
                            variant="outline"
                            onClick={() => handleReject(collaboration.id)}
                            disabled={pendingActions[collaboration.id]}
                          >
                            {pendingActions[collaboration.id] ? (
                              <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full mr-2"></div>
                            ) : (
                              <X className="w-4 h-4 mr-2" />
                            )}
                            Refuser
                          </Button>
                        </>
                      )}
                      {((activeTab === "sent" && collaboration.status === "PENDING") ||
                        (activeTab === "all" && collaboration.status !== "PENDING")) && (
                        <Button
                          variant="outline"
                          onClick={() => handleDelete(collaboration.id)}
                          disabled={pendingActions[collaboration.id]}
                        >
                          {pendingActions[collaboration.id] ? (
                            <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full mr-2"></div>
                          ) : (
                            <X className="w-4 h-4 mr-2" />
                          )}
                          Supprimer
                        </Button>
                      )}
                    </CardFooter>
                  </Card>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-12 space-y-4">
                  <UserCheck className="h-12 w-12 text-gray-400" />
                  <p className="text-lg text-gray-500">
                    {activeTab === "received"
                      ? "Aucune invitation reçue"
                      : activeTab === "sent"
                        ? "Aucune invitation envoyée"
                        : "Aucune collaboration"}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {activeTab === "received"
                      ? "Vous n'avez pas encore reçu d'invitation à collaborer"
                      : activeTab === "sent"
                        ? "Vous n'avez pas encore envoyé d'invitation à collaborer"
                        : "Vous n'avez pas encore de collaboration active"}
                  </p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Layout>
  )
}
