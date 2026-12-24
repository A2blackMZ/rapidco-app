"use client";

import { Suspense, useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import Layout from "@/components/Layout"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { authService, collaborationService, affiliationService } from "@/lib/api"
import Link from "next/link"
import { User, UserPlus, Handshake, CheckCircle } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import { useRouter } from "next/navigation"
import { useToast } from "@/components/ui/use-toast"

interface UserResult {
  userId: number
  username: string
  email: string
  role?: string
  status?: string
}

function SearchResultsContent() {
  const searchParams = useSearchParams()
  const query = searchParams.get("q") || ""
  const [results, setResults] = useState<UserResult[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [pendingActions, setPendingActions] = useState<Record<number, string>>({})
  const [invitedUsers, setInvitedUsers] = useState<Set<number>>(new Set())
  const { user, isAuthenticated, loading: authLoading } = useAuth()
  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    const fetchResults = async () => {
      if (!query.trim()) {
        setResults([])
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        setError(null)
        const data = await authService.searchUsers(query)
        setResults(data)
      } catch (err) {
        console.error("Search failed:", err)
        setError(err instanceof Error ? err.message : "Une erreur est survenue")
        setResults([])
      } finally {
        setLoading(false)
      }
    }

    fetchResults()
  }, [query])

  const handleInviteCollaboration = async (userId: number) => {
    try {
      setPendingActions((prev) => ({ ...prev, [userId]: "collaboration" }))
      await collaborationService.sendInvitation(userId)
      toast({
        title: "Invitation envoyée",
        description: "L'invitation à collaborer a été envoyée avec succès.",
        variant: "default",
      })
      setInvitedUsers((prev) => new Set(prev).add(userId))
    } catch (err: any) {
      console.error("Failed to send collaboration invitation:", err)
      toast({
        title: "Échec de l'envoi",
        description: err.response?.data?.message || "Impossible d'envoyer l'invitation.",
        variant: "destructive",
      })
    } finally {
      setPendingActions((prev) => {
        const newState = { ...prev }
        delete newState[userId]
        return newState
      })
    }
  }

  const handleRequestAffiliation = async (userId: number) => {
    try {
      setPendingActions((prev) => ({ ...prev, [userId]: "affiliation" }))
      await affiliationService.requestAffiliation(userId)
      toast({
        title: "Demande envoyée",
        description: "La demande d'affiliation a été envoyée avec succès.",
        variant: "default",
      })
    } catch (err: any) {
      console.error("Failed to send affiliation request:", err)
      toast({
        title: "Échec de l'envoi",
        description: err.response?.data?.message || "Impossible d'envoyer la demande d'affiliation.",
        variant: "destructive",
      })
    } finally {
      setPendingActions((prev) => {
        const newState = { ...prev }
        delete newState[userId]
        return newState
      })
    }
  }

  if (authLoading) {
    return (
      <Layout>
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500"></div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-6">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Résultats de recherche</h1>
            <p className="text-muted-foreground">
              {query ? `Résultats pour "${query}"` : "Aucun terme de recherche spécifié"}
            </p>
          </div>

          {error && <div className="p-4 mb-4 text-sm text-red-700 bg-red-100 rounded-lg">{error}</div>}

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500"></div>
            </div>
          ) : results.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {results.map((result) => (
                <Card key={result.userId}>
                  <CardHeader className="flex flex-row items-center gap-4">
                    <div className="w-12 h-12 bg-green-400 rounded-full flex items-center justify-center text-white">
                      <User size={24} />
                    </div>
                    <div>
                      <CardTitle>{result.username}</CardTitle>
                      <p className="text-sm text-muted-foreground">{result.role || "Utilisateur"}</p>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm mb-2">{result.email}</p>
                    {result.status && (
                      <div className="flex items-center mt-2">
                        <span
                          className={`inline-block w-2 h-2 rounded-full mr-2 ${
                            result.status === "active" ? "bg-green-500" : "bg-gray-400"
                          }`}
                        ></span>
                        <span className="text-sm capitalize">{result.status}</span>
                      </div>
                    )}
                  </CardContent>
                  <CardFooter className="flex flex-col gap-2">
                    <div className="flex gap-2 w-full">
                      {invitedUsers.has(result.userId) ? (
                        <div className="flex items-center justify-center text-green-600 w-full text-sm font-medium">
                          <CheckCircle className="h-4 w-4 mr-1" /> Invitation envoyée
                        </div>
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={() => handleInviteCollaboration(result.userId)}
                          disabled={
                            pendingActions[result.userId] === "collaboration" || user?.userId === result.userId
                          }
                        >
                          {pendingActions[result.userId] === "collaboration" ? (
                            <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full mr-2"></div>
                          ) : (
                            <UserPlus className="h-4 w-4 mr-2" />
                          )}
                          Inviter
                        </Button>
                      )}
                      {user?.role === "Cabinet" && result.role === "Comptable" && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={() => handleRequestAffiliation(result.userId)}
                          disabled={
                            pendingActions[result.userId] === "affiliation" || user?.userId === result.userId
                          }
                        >
                          {pendingActions[result.userId] === "affiliation" ? (
                            <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full mr-2"></div>
                          ) : (
                            <Handshake className="h-4 w-4 mr-2" />
                          )}
                          S'affilier
                        </Button>
                      )}
                    </div>
                    <Link
                      href={`/profile/${result.userId}`}
                      className="text-sm text-teal-600 hover:text-cyan-800 w-full text-center"
                    >
                      Voir le profil
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : query && !error ? (
            <div className="flex flex-col items-center justify-center py-12 space-y-4">
              <User className="h-12 w-12 text-gray-400" />
              <p className="text-lg text-gray-500">Aucun utilisateur trouvé</p>
              <p className="text-sm text-muted-foreground">Essayez avec un autre terme de recherche</p>
            </div>
          ) : null}
        </div>
      </div>
    </Layout>
  )
}

export default function SearchResultsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500"></div>
        </div>
      }
    >
      <SearchResultsContent />
    </Suspense>
  )
}