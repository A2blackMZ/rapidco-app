"use client"

import { createContext, useContext, useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import { authService } from "@/lib/api"
import { useToast } from "@/components/ui/use-toast"

interface User {
  userId: number
  username: string
  email: string
  role: string
  status: string
  address: string
  phone: string
  profileImage?: string
  certification?: string
  specialisation?: string
  disponibilite?: string
  responsable?: string
  descriptionCabinet?: string
  secteurActivite?: string
  descriptionClient?: string
  [key: string]: any
}

interface AuthContextType {
  user: User | null
  setUser: React.Dispatch<React.SetStateAction<User | null>> 
  loading: boolean
  error: string | null
  isAuthenticated: boolean
  signup: (username: string, email: string, password: string, role: string, status: string, address: string, phone: string) => Promise<void>
  signin: (email: string, password: string) => Promise<void>
  logout: () => void
  resetPasswordDemand: (email: string) => Promise<void>
  resetPasswordConfirmation: (email: string, password: string, code: string) => Promise<void>
  deleteAccount: (password: string) => Promise<void>
  refreshAuth: () => Promise<void>
}


const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  const { toast } = useToast()

  const refreshAuth = useCallback(async () => {
    try {
      setLoading(true)
      const currentUser = authService.getCurrentUser()
      if (currentUser) {
        setUser(currentUser)
      } else {
        setUser(null)
      }
    } catch (err) {
      console.error("Failed to refresh auth:", err)
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refreshAuth()
  }, [refreshAuth])

  const signup = async (
    username: string,
    email: string,
    password: string,
    role: string,
    status: string,
    address: string,
    phone: string
  ) => {
    try {
      setLoading(true)
      setError(null)
      await authService.signup(username, email, password, role, status, address, phone)
      toast({
        title: "Compte créé avec succès!",
        description: "Veuillez vous connecter avec vos identifiants.",
        variant: "default",
      })
      router.push("/signin")
    } catch (err: any) {
      setError(err.response?.data?.message || "Erreur lors de l'inscription")
      toast({
        title: "Échec de l'inscription",
        description: err.response?.data?.message || "Erreur lors de l'inscription",
        variant: "destructive",
      })
      throw err
    } finally {
      setLoading(false)
    }
  }

  const signin = async (email: string, password: string) => {
    try {
      setLoading(true)
      setError(null)
      const data = await authService.signin(email, password)
      setUser(data.user)
      toast({
        title: "Connexion réussie!",
        description: "Vous êtes maintenant connecté.",
        variant: "default",
      })
      router.push("/dashboard")
    } catch (err: any) {
      setError(err.response?.data?.message || "Email ou mot de passe incorrect")
      toast({
        title: "Échec de la connexion",
        description: err.response?.data?.message || "Email ou mot de passe incorrect",
        variant: "destructive",
      })
      throw err
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    authService.logout()
    setUser(null)
    toast({
      title: "Déconnexion réussie",
      description: "Vous avez été déconnecté avec succès.",
      variant: "default",
    })
    router.push("/")
    router.refresh()
  }

  const resetPasswordDemand = async (email: string) => {
    try {
      setLoading(true)
      setError(null)
      await authService.resetPasswordDemand(email)
      toast({
        title: "Email de réinitialisation envoyé",
        description: "Veuillez vérifier votre email pour le code de réinitialisation.",
        variant: "default",
      })
    } catch (err: any) {
      setError(err.response?.data?.message || "Échec de l'envoi de l'email")
      toast({
        title: "Échec de la demande",
        description: err.response?.data?.message || "Échec de l'envoi de l'email",
        variant: "destructive",
      })
      throw err
    } finally {
      setLoading(false)
    }
  }

  const resetPasswordConfirmation = async (email: string, password: string, code: string) => {
    try {
      setLoading(true)
      setError(null)
      await authService.resetPasswordConfirmation(email, password, code)
      toast({
        title: "Mot de passe réinitialisé",
        description: "Votre mot de passe a été mis à jour. Veuillez vous connecter.",
        variant: "default",
      })
      router.push("/signin")
    } catch (err: any) {
      setError(err.response?.data?.message || "Échec de la réinitialisation")
      toast({
        title: "Échec de la réinitialisation",
        description: err.response?.data?.message || "Échec de la réinitialisation",
        variant: "destructive",
      })
      throw err
    } finally {
      setLoading(false)
    }
  }

  const deleteAccount = async (password: string) => {
    try {
      setLoading(true)
      setError(null)
      await authService.deleteAccount(password)
      logout()
      toast({
        title: "Compte supprimé",
        description: "Votre compte a été supprimé avec succès.",
        variant: "default",
      })
    } catch (err: any) {
      setError(err.response?.data?.message || "Échec de la suppression")
      toast({
        title: "Échec de la suppression",
        description: err.response?.data?.message || "Échec de la suppression",
        variant: "destructive",
      })
      throw err
    } finally {
      setLoading(false)
    }
  }

  const value = {
    user,
    setUser,
    loading,
    error,
    isAuthenticated: !!user,
    signup,
    signin,
    logout,
    resetPasswordDemand,
    resetPasswordConfirmation,
    deleteAccount,
    refreshAuth,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth doit être utilisé dans un AuthProvider")
  }
  return context
}