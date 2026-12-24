"use client"

import { useEffect, useState } from "react"
import Layout from "@/components/Layout"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { authService, collaborationService, affiliationService } from "@/lib/api"
import { User, UserPlus, Handshake } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/contexts/AuthContext"
import { useToast } from "@/components/ui/use-toast"

interface UserResult {
  userId: number
  username: string
  email: string
  role?: string
  status?: string
}

export default function FeaturedUsersPage() {
  const [users, setUsers] = useState<UserResult[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [pendingActions, setPendingActions] = useState<Record<number, string>>({})
  const { user } = useAuth()
  const { toast } = useToast()

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const data = await authService.getFeaturedUsers()
        setUsers(data)
      } catch (err) {
        setError("Erreur lors du chargement des utilisateurs")
      } finally {
        setLoading(false)
      }
    }

    fetchFeatured()
  }, [])

  const handleInviteCollaboration = async (userId: number) => {
    try {
      setPendingActions((prev) => ({ ...prev, [userId]: "collaboration" }))
      await collaborationService.sendInvitation(userId)
      toast({
        title: "Invitation envoyée",
        description: "L'invitation à collaborer a été envoyée avec succès.",
      })
    } catch (err: any) {
      toast({
        title: "Erreur",
        description: err.response?.data?.message || "Impossible d'envoyer l'invitation.",
        variant: "destructive",
      })
    } finally {
      setPendingActions((prev) => {
        const updated = { ...prev }
        delete updated[userId]
        return updated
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
      })
    } catch (err: any) {
      toast({
        title: "Erreur",
        description: err.response?.data?.message || "Impossible d'envoyer la demande.",
        variant: "destructive",
      })
    } finally {
      setPendingActions((prev) => {
        const updated = { ...prev }
        delete updated[userId]
        return updated
      })
    }
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold mb-4">Utilisateurs mis en avant</h1>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500"></div>
          </div>
        ) : error ? (
          <p className="text-red-600">{error}</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {users.map((u) => (
              <Card key={u.userId}>
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center text-white">
                    <User size={24} />
                  </div>
                  <div>
                    <CardTitle>{u.username}</CardTitle>
                    <p className="text-sm text-muted-foreground">{u.role || "Utilisateur"}</p>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm mb-2">{u.email}</p>
                  {u.status && (
                    <div className="flex items-center mt-2">
                      <span
                        className={`inline-block w-2 h-2 rounded-full mr-2 ${
                          u.status === "active" ? "bg-green-500" : "bg-gray-400"
                        }`}
                      ></span>
                      <span className="text-sm capitalize">{u.status}</span>
                    </div>
                  )}
                </CardContent>
                <CardFooter className="flex flex-col gap-2">
                  <div className="flex gap-2 w-full">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => handleInviteCollaboration(u.userId)}
                      disabled={pendingActions[u.userId] === "collaboration" || user?.userId === u.userId}
                    >
                      {pendingActions[u.userId] === "collaboration" ? (
                        <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full mr-2"></div>
                      ) : (
                        <UserPlus className="h-4 w-4 mr-2" />
                      )}
                      Inviter
                    </Button>
                    {user?.role === "Cabinet" && u.role === "Comptable" && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => handleRequestAffiliation(u.userId)}
                        disabled={pendingActions[u.userId] === "affiliation" || user?.userId === u.userId}
                      >
                        {pendingActions[u.userId] === "affiliation" ? (
                          <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full mr-2"></div>
                        ) : (
                          <Handshake className="h-4 w-4 mr-2" />
                        )}
                        S'affilier
                      </Button>
                    )}
                  </div>
                  <Link
                    href={`/profile/${u.userId}`}
                    className="text-sm text-cyan-600 hover:text-teal-800 w-full text-center"
                  >
                    Voir le profil
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Layout>
  )
}
