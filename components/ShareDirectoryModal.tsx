"use client"

import { useState, useEffect } from "react"
import { Search, X } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { authService, directoryService } from "../lib/api"
import type { DirectoryShare } from "../types/directory"
import { useToast } from "@/components/ui/use-toast"

interface ShareDirectoryModalProps {
  isOpen: boolean
  onClose: () => void
  directoryId: number
  shares?: DirectoryShare[]
  onShareUpdated: () => void
}

export default function ShareDirectoryModal({
  isOpen,
  onClose,
  directoryId,
  shares = [],
  onShareUpdated,
}: ShareDirectoryModalProps) {
  const { toast } = useToast()
  const [searchTerm, setSearchTerm] = useState("")
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [selectedUser, setSelectedUser] = useState<any | null>(null)
  const [accessLevel, setAccessLevel] = useState<string>("READ")
  const [isLoading, setIsLoading] = useState(false)
  const [isSearching, setIsSearching] = useState(false)

  // Rechercher des utilisateurs
  useEffect(() => {
    const searchUsers = async () => {
      if (searchTerm.length < 2) {
        setSearchResults([])
        return
      }

      try {
        setIsSearching(true)
        const results = await authService.searchUsers(searchTerm)
        // Filtrer les utilisateurs qui ont déjà accès
        const filteredResults = results.filter((user: any) => !shares.some((share) => share.userId === user.userId))
        setSearchResults(filteredResults)
      } catch (error) {
        console.error("Erreur lors de la recherche d'utilisateurs:", error)
      } finally {
        setIsSearching(false)
      }
    }

    const debounce = setTimeout(() => {
      if (searchTerm) {
        searchUsers()
      }
    }, 300)

    return () => clearTimeout(debounce)
  }, [searchTerm, shares])

  const handleSelectUser = (user: any) => {
    setSelectedUser(user)
    setSearchTerm("")
    setSearchResults([])
  }

  const handleShareDirectory = async () => {
    if (!selectedUser || !accessLevel) return

    try {
      setIsLoading(true)
      await directoryService.shareDirectory(directoryId, selectedUser.userId, accessLevel)
      toast({
        title: "Succès",
        description: `Accès partagé avec ${selectedUser.username}`,
      })
      setSelectedUser(null)
      setAccessLevel("READ")
      onShareUpdated()
    } catch (error) {
      console.error("Erreur lors du partage du dossier:", error)
      toast({
        title: "Erreur",
        description: "Impossible de partager l'accès au dossier",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleRemoveShare = async (userId: number) => {
    try {
      setIsLoading(true)
      await directoryService.removeShare(directoryId, userId)
      toast({
        title: "Succès",
        description: "Accès retiré avec succès",
      })
      onShareUpdated()
    } catch (error) {
      console.error("Erreur lors du retrait de l'accès:", error)
      toast({
        title: "Erreur",
        description: "Impossible de retirer l'accès",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const getAccessLevelLabel = (level: string) => {
    switch (level) {
      case "READ":
        return "Lecture"
      case "WRITE":
        return "Écriture"
      case "ADMIN":
        return "Admin"
      default:
        return level
    }
  }

  const getAccessLevelColor = (level: string) => {
    switch (level) {
      case "READ":
        return "bg-blue-100 text-blue-800"
      case "WRITE":
        return "bg-green-100 text-green-800"
      case "ADMIN":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Paramètres de partage</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <h3 className="text-sm font-medium">Partager avec un utilisateur</h3>
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Rechercher un utilisateur par nom ou email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
              {isSearching && (
                <div className="absolute right-2 top-2.5 h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-pink-400" />
              )}
            </div>

            {searchResults.length > 0 && (
              <div className="mt-1 max-h-40 overflow-y-auto rounded-md border border-gray-200 bg-white">
                {searchResults.map((user) => (
                  <div
                    key={user.userId}
                    className="flex cursor-pointer items-center justify-between p-2 hover:bg-gray-50"
                    onClick={() => handleSelectUser(user)}
                  >
                    <div>
                      <p className="text-sm font-medium">{user.username}</p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {selectedUser && (
              <div className="mt-2 flex items-center justify-between rounded-md border border-gray-200 bg-gray-50 p-2">
                <div>
                  <p className="text-sm font-medium">{selectedUser.username}</p>
                  <p className="text-xs text-gray-500">{selectedUser.email}</p>
                </div>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => setSelectedUser(null)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-medium">Niveau d'accès</h3>
            <Select value={accessLevel} onValueChange={setAccessLevel}>
              <SelectTrigger>
                <SelectValue placeholder="Sélectionner un niveau d'accès" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="READ">Lecture seule</SelectItem>
                <SelectItem value="WRITE">Lecture et écriture</SelectItem>
                <SelectItem value="ADMIN">Administrateur</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button onClick={handleShareDirectory} disabled={!selectedUser || isLoading} className="w-full">
            {isLoading ? (
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-white" />
            ) : (
              "Partager l'accès"
            )}
          </Button>

          {shares.length > 0 && (
            <>
              <Separator />
              <div className="space-y-2">
                <h3 className="text-sm font-medium">Utilisateurs ayant accès</h3>
                <div className="space-y-2">
                  {shares.map((share) => (
                    <div
                      key={share.id}
                      className="flex items-center justify-between rounded-md border border-gray-200 p-2"
                    >
                      <div className="flex items-center gap-2">
                        <div>
                          <p className="text-sm font-medium">{share.user?.username}</p>
                          <p className="text-xs text-gray-500">{share.user?.email}</p>
                        </div>
                        <Badge className={getAccessLevelColor(share.accessLevel)}>
                          {getAccessLevelLabel(share.accessLevel)}
                        </Badge>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 text-red-500 hover:bg-red-50 hover:text-red-600"
                        onClick={() => handleRemoveShare(share.userId)}
                        disabled={isLoading}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}