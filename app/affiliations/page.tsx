"use client"

import { useState, useEffect } from "react"
import Layout from "@/components/Layout"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { affiliationService } from "@/lib/api"
import { useToast } from "@/components/ui/use-toast"
import { Check, X, Clock, Building, User, UserPlus } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import { fr } from "date-fns/locale"
import { Skeleton } from "@/components/ui/skeleton"
import { useAuth } from "@/contexts/AuthContext"
import AffiliationModal from "@/components/AffiliationModal"

interface Affiliation {
  id: number
  accountantId: number
  firmId: number
  status: "PENDING" | "ACCEPTED" | "REJECTED"
  createdAt: string
  updatedAt: string
  accountant?: {
    userId: number
    username: string
    email: string
  }
  firm?: {
    userId: number
    username: string
    email: string
  }
}

export default function AffiliationsPage() {
  const [affiliations, setAffiliations] = useState<Affiliation[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [pendingActions, setPendingActions] = useState<Record<number, boolean>>({})
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { toast } = useToast()
  const { user } = useAuth()

  const fetchAffiliations = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await affiliationService.getAllAffiliations()
      setAffiliations(data)
    } catch (err: any) {
      console.error("Failed to fetch affiliations:", err)
      setError(err.response?.data?.message || "Erreur lors de la récupération des affiliations")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAffiliations()
  }, [])

  const handleAccept = async (id: number) => {
    try {
      setPendingActions((prev) => ({ ...prev, [id]: true }))
      await affiliationService.updateAffiliationStatus(id, "ACCEPTED")
      toast({
        title: "Demande acceptée",
        description: "Vous avez accepté la demande d'affiliation.",
        variant: "default",
      })
      fetchAffiliations()
    } catch (err: any) {
      console.error("Failed to accept affiliation:", err)
      toast({
        title: "Erreur",
        description: err.response?.data?.message || "Impossible d'accepter la demande.",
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
      await affiliationService.updateAffiliationStatus(id, "REJECTED")
      toast({
        title: "Demande refusée",
        description: "Vous avez refusé la demande d'affiliation.",
        variant: "default",
      })
      fetchAffiliations()
    } catch (err: any) {
      console.error("Failed to reject affiliation:", err)
      toast({
        title: "Erreur",
        description: err.response?.data?.message || "Impossible de refuser la demande.",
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
      await affiliationService.deleteAffiliation(id)
      toast({
        title: "Affiliation supprimée",
        description: "L'affiliation a été supprimée avec succès.",
        variant: "default",
      })
      fetchAffiliations()
    } catch (err: any) {
      console.error("Failed to delete affiliation:", err)
      toast({
        title: "Erreur",
        description: err.response?.data?.message || "Impossible de supprimer l'affiliation.",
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

  const handleAffiliationSuccess = () => {
    fetchAffiliations()
    toast({
      title: "Demande envoyée",
      description: "Votre demande d'affiliation a été envoyée avec succès.",
      variant: "default",
    })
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

  const isAccountant = user?.role === "Comptable"
  const isFirm = user?.role === "Cabinet"

  return (
    <Layout>
      <div className="container mx-auto px-4 py-6">
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Affiliations</h1>
              <p className="text-muted-foreground">
                {isAccountant
                  ? "Gérez les demandes d'affiliation des cabinets"
                  : "Gérez vos demandes d'affiliation aux comptables"}
              </p>
            </div>
            {/* Afficher le bouton pour tous les utilisateurs */}
            <Button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2" variant="default">
              <UserPlus className="w-4 h-4" />
              Demander une affiliation
            </Button>
          </div>

          {error && <div className="p-4 mb-4 text-sm text-red-700 bg-red-100 rounded-lg">{error}</div>}

          <div className="space-y-4">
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
            ) : affiliations.length > 0 ? (
              affiliations.map((affiliation) => (
                <Card key={affiliation.id}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      {isAccountant
                        ? `Demande d'affiliation de ${affiliation.firm?.username}`
                        : `Demande d'affiliation à ${affiliation.accountant?.username}`}
                      {getStatusBadge(affiliation.status)}
                    </CardTitle>
                    <CardDescription>
                      {formatDistanceToNow(new Date(affiliation.createdAt), {
                        addSuffix: true,
                        locale: fr,
                      })}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                        {isAccountant ? (
                          <Building className="w-5 h-5 text-primary" />
                        ) : (
                          <User className="w-5 h-5 text-primary" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">
                          {isAccountant ? affiliation.firm?.username : affiliation.accountant?.username}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {isAccountant ? affiliation.firm?.email : affiliation.accountant?.email}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-end gap-2">
                    {isAccountant && affiliation.status === "PENDING" && (
                      <>
                        <Button
                          variant="default"
                          onClick={() => handleAccept(affiliation.id)}
                          disabled={pendingActions[affiliation.id]}
                        >
                          {pendingActions[affiliation.id] ? (
                            <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full mr-2"></div>
                          ) : (
                            <Check className="w-4 h-4 mr-2" />
                          )}
                          Accepter
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => handleReject(affiliation.id)}
                          disabled={pendingActions[affiliation.id]}
                        >
                          {pendingActions[affiliation.id] ? (
                            <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full mr-2"></div>
                          ) : (
                            <X className="w-4 h-4 mr-2" />
                          )}
                          Refuser
                        </Button>
                      </>
                    )}
                    {((isFirm && affiliation.status === "PENDING") || affiliation.status !== "PENDING") && (
                      <Button
                        variant="outline"
                        onClick={() => handleDelete(affiliation.id)}
                        disabled={pendingActions[affiliation.id]}
                      >
                        {pendingActions[affiliation.id] ? (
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
                <Building className="h-12 w-12 text-gray-400" />
                <p className="text-lg text-gray-500">
                  {isAccountant ? "Aucune demande d'affiliation" : "Aucune affiliation"}
                </p>
                <p className="text-sm text-muted-foreground">
                  {isAccountant
                    ? "Vous n'avez pas encore reçu de demande d'affiliation de cabinet"
                    : "Vous n'avez pas encore demandé d'affiliation à un comptable"}
                </p>
                <Button onClick={() => setIsModalOpen(true)} className="mt-2" variant="outline">
                  <UserPlus className="w-4 h-4 mr-2" />
                  Demander une affiliation
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Assurez-vous que le modal est toujours rendu */}
      <AffiliationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleAffiliationSuccess}
      />
    </Layout>
  )
}
