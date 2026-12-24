"use client"

import type React from "react"

import { type FC, useEffect, useState, useRef } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/AuthContext"
import Layout from "../../components/Layout"
import { Loader2, Upload, Check, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { authService, type UserProfile } from "@/lib/api"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

const HomePage: FC = () => {
  const { user, loading: authLoading, setUser } = useAuth()
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)

  // État pour le chargement et les notifications
  const [loading, setLoading] = useState(false)
  const [notification, setNotification] = useState<{
    type: "success" | "error"
    message: string
  } | null>(null)

  // Déterminer l'onglet actif en fonction du rôle de l'utilisateur
  const getUserRole = (): string => {
    if (!user) return "client"

    switch (user.role) {
      case "CABINET":
        return "cabinet"
      case "COMPTABLE":
        return "comptable"
      case "CLIENT":
      default:
        return "client"
    }
  }

  const [activeTab, setActiveTab] = useState<string>(getUserRole())
  const [affiliatedAccountants, setAffiliatedAccountants] = useState<string[]>([])
  const [newAccountant, setNewAccountant] = useState("")

  // Client form state
  const [sector, setSector] = useState(user?.secteurActivite || "")
  const [description, setDescription] = useState(user?.descriptionClient || "")

  // Accountant form state
  const [certification, setCertification] = useState(user?.certification || "")
  const [specialization, setSpecialization] = useState(user?.specialisation || "")
  const [availability, setAvailability] = useState(user?.disponibilite || "")

  // Cabinet form state
  const [manager, setManager] = useState(user?.responsable || "")
  const [cabinetDescription, setCabinetDescription] = useState(user?.descriptionCabinet || "")

  // État pour l'image de profil
  const [imagePreview, setImagePreview] = useState<string | null>(user?.profileImage || null)
  const [imageFile, setImageFile] = useState<File | null>(null)

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/signin")
    }

    // Initialiser les états avec les données de l'utilisateur
    if (user) {
      setSector(user.secteurActivite || "")
      setDescription(user.descriptionClient || "")
      setCertification(user.certification || "")
      setSpecialization(user.specialisation || "")
      setAvailability(user.disponibilite || "")
      setManager(user.responsable || "")
      setCabinetDescription(user.descriptionCabinet || "")
      setImagePreview(user.profileImage || null)
      setActiveTab(getUserRole())
    }
  }, [user, authLoading, router])

  const handleAddAccountant = () => {
    if (newAccountant.trim()) {
      setAffiliatedAccountants([...affiliatedAccountants, newAccountant])
      setNewAccountant("")
    }
  }

  const handleRemoveAccountant = (index: number) => {
    const updated = [...affiliatedAccountants]
    updated.splice(index, 1)
    setAffiliatedAccountants(updated)
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setImageFile(file)

      // Créer un aperçu de l'image
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleUploadImage = async () => {
    if (!imageFile) return

    try {
      setLoading(true)
      const result = await authService.uploadProfileImage(imageFile)

      // Mettre à jour l'utilisateur dans le contexte
      if (user) {
        setUser({ ...user, profileImage: result.profileImage })
      }

      setNotification({
        type: "success",
        message: "Photo de profil mise à jour avec succès!",
      })

      // Réinitialiser le fichier
      setImageFile(null)
    } catch (error) {
      console.error("Error uploading image:", error)
      setNotification({
        type: "error",
        message: "Erreur lors de la mise à jour de la photo de profil.",
      })
    } finally {
      setLoading(false)

      // Effacer la notification après 3 secondes
      setTimeout(() => {
        setNotification(null)
      }, 3000)
    }
  }

  const handleSaveProfile = async () => {
    try {
      setLoading(true)

      // Préparer les données selon l'onglet actif
      const profileData: UserProfile = {}

      if (activeTab === "client") {
        profileData.secteurActivite = sector
        profileData.descriptionClient = description
      } else if (activeTab === "comptable") {
        profileData.certification = certification
        profileData.specialisation = specialization
        profileData.disponibilite = availability
      } else if (activeTab === "cabinet") {
        profileData.responsable = manager
        profileData.descriptionCabinet = cabinetDescription
      }

      const result = await authService.updateProfile(profileData)

      // Mettre à jour l'utilisateur dans le contexte
      if (user) {
        setUser({ ...user, ...result })
      }

      setNotification({
        type: "success",
        message: "Profil mis à jour avec succès!",
      })
    } catch (error) {
      console.error("Error updating profile:", error)
      setNotification({
        type: "error",
        message: "Erreur lors de la mise à jour du profil.",
      })
    } finally {
      setLoading(false)

      // Effacer la notification après 3 secondes
      setTimeout(() => {
        setNotification(null)
      }, 3000)
    }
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

  // Contenu de la page d'accueil
  const HomeContent = () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Accueil</h1>
        <p className="text-muted-foreground">Ajouter des informations pertinentes pour améliorer votre profil !</p>
      </div>

      {/* Notification */}
      {notification && (
        <Alert variant={notification.type === "success" ? "default" : "destructive"}>
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>{notification.type === "success" ? "Succès" : "Erreur"}</AlertTitle>
          <AlertDescription>{notification.message}</AlertDescription>
        </Alert>
      )}

      {/* Section de profil */}
      <Card>
        <CardHeader>
          <CardTitle>Photo de profil</CardTitle>
          <CardDescription>Mettez à jour votre photo de profil</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center space-y-4">
          <Avatar className="h-24 w-24">
            <AvatarImage src={imagePreview || ""} alt={user.username} />
            <AvatarFallback>{user.username.substring(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>

          <div className="flex gap-4">
            <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
              Choisir une image
            </Button>
            <input type="file" ref={fileInputRef} onChange={handleImageChange} accept="image/*" className="hidden" />

            {imageFile && (
              <Button onClick={handleUploadImage} disabled={loading}>
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
                Télécharger
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger
            value="cabinet"
            disabled={user.role !== "CABINET"}
            className={user.role !== "CABINET" ? "hidden" : ""}
          >
            Cabinet
          </TabsTrigger>
          <TabsTrigger
            value="client"
            disabled={user.role !== "CLIENT"}
            className={user.role !== "CLIENT" ? "hidden" : ""}
          >
            Client
          </TabsTrigger>
          <TabsTrigger
            value="comptable"
            disabled={user.role !== "COMPTABLE"}
            className={user.role !== "COMPTABLE" ? "hidden" : ""}
          >
            Comptable
          </TabsTrigger>
        </TabsList>

        {/* Contenu Cabinet */}
        <TabsContent value="cabinet" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Informations du Cabinet</CardTitle>
              <CardDescription>Gérez les informations de votre cabinet comptable</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="manager">Manager / Responsable</Label>
                <Input
                  id="manager"
                  value={manager}
                  onChange={(e) => setManager(e.target.value)}
                  placeholder="Nom du responsable"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cabinetDescription">Description du cabinet</Label>
                <Textarea
                  id="cabinetDescription"
                  value={cabinetDescription}
                  onChange={(e) => setCabinetDescription(e.target.value)}
                  placeholder="Décrivez votre cabinet comptable"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Comptables affiliés</CardTitle>
              <CardDescription>Ajoutez les comptables travaillant avec votre cabinet</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  value={newAccountant}
                  onChange={(e) => setNewAccountant(e.target.value)}
                  placeholder="Email du comptable"
                />
                <Button onClick={handleAddAccountant}>Ajouter</Button>
              </div>

              {affiliatedAccountants.length > 0 && (
                <div className="space-y-2">
                  <Label>Liste des comptables</Label>
                  <div className="border rounded-lg divide-y">
                    {affiliatedAccountants.map((acc, index) => (
                      <div key={index} className="flex justify-between items-center p-3">
                        <span>{acc}</span>
                        <Button variant="ghost" size="sm" onClick={() => handleRemoveAccountant(index)}>
                          Supprimer
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Contenu Client */}
        <TabsContent value="client" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Profil Client</CardTitle>
              <CardDescription>Complétez les informations de votre entreprise</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="sector">Secteur d'activité</Label>
                <Select value={sector} onValueChange={setSector}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionnez un secteur" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="commerce">Commerce</SelectItem>
                    <SelectItem value="industrie">Industrie</SelectItem>
                    <SelectItem value="services">Services</SelectItem>
                    <SelectItem value="agriculture">Agriculture</SelectItem>
                    <SelectItem value="batiment">Bâtiment</SelectItem>
                    <SelectItem value="autre">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Décrivez votre activité en détail"
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Contenu Comptable */}
        <TabsContent value="comptable" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Profil Comptable</CardTitle>
              <CardDescription>Mettez à jour vos informations professionnelles</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="certification">Diplôme de certification</Label>
                <Input
                  id="certification"
                  value={certification}
                  onChange={(e) => setCertification(e.target.value)}
                  placeholder="Ex: DEC, DSCG, Expert-Comptable"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="specialization">Spécialisation</Label>
                <Select value={specialization} onValueChange={setSpecialization}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionnez une spécialité" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fiscalite">Fiscalité</SelectItem>
                    <SelectItem value="audit">Audit</SelectItem>
                    <SelectItem value="social">Droit social</SelectItem>
                    <SelectItem value="entreprise">Entreprises</SelectItem>
                    <SelectItem value="international">International</SelectItem>
                    <SelectItem value="autre">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="availability">Disponibilité</Label>
                <Select value={availability} onValueChange={setAvailability}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionnez votre disponibilité" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="plein">Temps plein</SelectItem>
                    <SelectItem value="partiel">Temps partiel</SelectItem>
                    <SelectItem value="ponctuel">Ponctuel</SelectItem>
                    <SelectItem value="indisponible">Actuellement indisponible</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <div className="flex justify-end mt-4">
          <Button onClick={handleSaveProfile} disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Enregistrement...
              </>
            ) : (
              <>
                <Check className="mr-2 h-4 w-4" />
                Enregistrer les modifications
              </>
            )}
          </Button>
        </div>
      </Tabs>
    </div>
  )

  return (
    <Layout logoText="rapidco" activeLink="Accueil">
      <div className="container mx-auto px-4 py-6">
        <HomeContent />
      </div>
    </Layout>
  )
}

export default HomePage
