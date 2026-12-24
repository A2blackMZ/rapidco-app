"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, User, X } from "lucide-react"
import { useState, useEffect } from "react"
import { authService, affiliationService } from "@/lib/api"
import { useToast } from "@/components/ui/use-toast"

interface AffiliationModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

export default function AffiliationModal({ isOpen, onClose, onSuccess }: AffiliationModalProps) {
  const { toast } = useToast()
  const [searchTerm, setSearchTerm] = useState("")
  const [results, setResults] = useState<any[]>([])
  const [selectedUser, setSelectedUser] = useState<any | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isSearching, setIsSearching] = useState(false)

  // Reset search and selection when modal opens
  useEffect(() => {
    if (isOpen) {
      setSearchTerm("")
      setResults([])
      setSelectedUser(null)
    }
  }, [isOpen])

  useEffect(() => {
    if (!searchTerm || searchTerm.length < 2) {
      setResults([])
      return
    }

    const timeout = setTimeout(async () => {
      try {
        setIsSearching(true)
        const data = await authService.searchUsers(searchTerm)
        setResults(data)
      } catch (error) {
        console.error("Search failed:", error)
        toast({
          title: "Erreur de recherche",
          description: "Impossible de rechercher des utilisateurs. Veuillez réessayer.",
          variant: "destructive",
        })
      } finally {
        setIsSearching(false)
      }
    }, 300)

    return () => clearTimeout(timeout)
  }, [searchTerm, toast])

  const handleRequestAffiliation = async () => {
    if (!selectedUser) return

    try {
      setIsLoading(true)
      await affiliationService.requestAffiliation(selectedUser.userId)
      toast({
        title: "Demande envoyée",
        description: `Une demande d'affiliation a été envoyée à ${selectedUser.username}`,
      })
      onSuccess()
      onClose()
    } catch (err: any) {
      toast({
        title: "Erreur",
        description: err.response?.data?.message || "Erreur lors de l'envoi de la demande.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Nouvelle affiliation</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Rechercher un utilisateur"
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {isSearching && (
              <div className="absolute right-2 top-2.5">
                <div className="animate-spin h-4 w-4 border-2 border-primary border-t-transparent rounded-full"></div>
              </div>
            )}
          </div>

          {results.length > 0 && (
            <div className="border rounded-md max-h-40 overflow-y-auto divide-y">
              {results.map((user) => (
                <div
                  key={user.userId}
                  className="p-2 cursor-pointer hover:bg-gray-100 flex justify-between items-center"
                  onClick={() => setSelectedUser(user)}
                >
                  <div>
                    <p className="font-medium text-sm">{user.username}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                  <User className="w-4 h-4 text-primary" />
                </div>
              ))}
            </div>
          )}

          {selectedUser && (
            <div className="flex justify-between items-center border p-2 rounded-md bg-gray-50">
              <div>
                <p className="text-sm font-medium">{selectedUser.username}</p>
                <p className="text-xs text-muted-foreground">{selectedUser.email}</p>
              </div>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => setSelectedUser(null)}>
                <X className="w-4 h-4" />
              </Button>
            </div>
          )}

          <Button onClick={handleRequestAffiliation} disabled={!selectedUser || isLoading} className="w-full">
            {isLoading ? "Envoi..." : "S'affilier"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
