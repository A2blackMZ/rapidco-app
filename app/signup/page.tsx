// app/signup/page.tsx
"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { useAuth } from "@/contexts/AuthContext"
import { Navbar } from "@/components/Navbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Loader2 } from "lucide-react"
import { z } from "zod"

const signupSchema = z.object({
  username: z.string().min(3, "Le nom d'utilisateur doit contenir au moins 3 caractères"),
  email: z.string().email("Veuillez entrer une adresse e-mail valide"),
  password: z.string().min(6, "Le mot de passe doit contenir au moins 6 caractères"),
  role: z.enum(["Client", "Comptable", "Cabinet"], {
    message: "Veuillez sélectionner un rôle valide",
  }),
  status: z.string().default("active"),
  address: z.string().min(1, "L'adresse est requise"),
  phone: z.string().min(10, "Le numéro de téléphone doit être valide"),
  termsAccepted: z.boolean().refine((accepted) => accepted, {
    message: "Vous devez accepter les conditions d'utilisation",
  }),
})

type FormData = z.infer<typeof signupSchema>

export default function SignupPage() {
  const { signup, loading } = useAuth()
  const [formData, setFormData] = useState<Partial<FormData>>({
    username: "",
    email: "",
    password: "",
    role: undefined,
    status: "active",
    address: "",
    phone: "",
    termsAccepted: false,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Effacer l'erreur du champ quand l'utilisateur tape
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[name]
        return newErrors
      })
    }
  }

  const handleCheckboxChange = (checked: boolean) => {
    setFormData((prev) => ({ ...prev, termsAccepted: checked }))
    if (errors.termsAccepted) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors.termsAccepted
        return newErrors
      })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrors({})

    try {
      // Valider tout le formulaire en une fois avec safeParse
      const result = signupSchema.safeParse(formData)
      
      if (!result.success) {
        // Transformer les erreurs Zod en objet d'erreurs
        const newErrors: Record<string, string> = {}
        result.error.issues.forEach((err) => {
          const path = err.path[0]
          if (path && typeof path === 'string') {
            newErrors[path] = err.message
          }
        })
        setErrors(newErrors)
        setIsSubmitting(false)
        return
      }

      // Si tout est valide, procéder à l'inscription
      const data = result.data
      await signup(
        data.username,
        data.email,
        data.password,
        data.role,
        data.status,
        data.address,
        data.phone,
      )
    } catch (error) {
      // Gérer les erreurs de l'API
      console.error("Erreur d'inscription:", error)
      setErrors({ 
        submit: error instanceof Error 
          ? error.message 
          : "Une erreur est survenue lors de l'inscription" 
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold">Créer un compte</CardTitle>
            <CardDescription>Entrez vos informations pour créer un compte</CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
              {errors.submit && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                  {errors.submit}
                </div>
              )}
              
              <div className="space-y-2">
                <Label htmlFor="username">Nom complet</Label>
                <Input
                  id="username"
                  name="username"
                  placeholder="Jane DOE"
                  value={formData.username || ""}
                  onChange={handleChange}
                  className={errors.username ? "border-red-500" : ""}
                  disabled={isSubmitting || loading}
                />
                {errors.username && <p className="text-sm text-red-500">{errors.username}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email || ""}
                  onChange={handleChange}
                  className={errors.email ? "border-red-500" : ""}
                  disabled={isSubmitting || loading}
                />
                {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Mot de passe</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password || ""}
                  onChange={handleChange}
                  className={errors.password ? "border-red-500" : ""}
                  disabled={isSubmitting || loading}
                />
                {errors.password && <p className="text-sm text-red-500">{errors.password}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Adresse</Label>
                <Input
                  id="address"
                  name="address"
                  placeholder="123 Main St"
                  value={formData.address || ""}
                  onChange={handleChange}
                  className={errors.address ? "border-red-500" : ""}
                  disabled={isSubmitting || loading}
                />
                {errors.address && <p className="text-sm text-red-500">{errors.address}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Téléphone</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+229 98 76 54 32"
                  value={formData.phone || ""}
                  onChange={handleChange}
                  className={errors.phone ? "border-red-500" : ""}
                  disabled={isSubmitting || loading}
                />
                {errors.phone && <p className="text-sm text-red-500">{errors.phone}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="role">Rôle</Label>
                <select
                  id="role"
                  name="role"
                  value={formData.role || ""}
                  onChange={handleChange}
                  className={`w-full border rounded p-2 ${errors.role ? "border-red-500" : ""}`}
                  disabled={isSubmitting || loading}
                >
                  <option value="">-- Sélectionnez un rôle --</option>
                  <option value="Client">Client</option>
                  <option value="Comptable">Comptable</option>
                  <option value="Cabinet">Cabinet</option>
                </select>
                {errors.role && <p className="text-sm text-red-500">{errors.role}</p>}
              </div>

              <div className="flex items-start space-x-2">
                <Checkbox
                  id="termsAccepted"
                  checked={formData.termsAccepted === true}
                  onCheckedChange={handleCheckboxChange}
                  disabled={isSubmitting || loading}
                />
                <div className="grid gap-1.5 leading-none">
                  <label
                    htmlFor="termsAccepted"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    J'accepte les{" "}
                    <Link href="/terms" className="text-blue-600 hover:underline">
                      conditions générales d'utilisation
                    </Link>
                  </label>
                  {errors.termsAccepted && <p className="text-sm text-red-500">{errors.termsAccepted}</p>}
                </div>
              </div>
              
              <input type="hidden" name="status" value="active" />
            </CardContent>
            
            <CardFooter className="flex flex-col space-y-4">
              <Button 
                type="submit" 
                className="w-full" 
                disabled={isSubmitting || loading}
              >
                {(isSubmitting || loading) && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                S'inscrire
              </Button>
              
              <div className="text-center text-sm">
                Vous avez déjà un compte?{" "}
                <Link href="/signin" className="underline">
                  Connectez-vous
                </Link>
              </div>
              
              <div className="text-center text-sm">
                Mot de passe oublié?{" "}
                <Link href="/reset-password" className="underline">
                  Modifiez-le!
                </Link>
              </div>
            </CardFooter>
          </form>
        </Card>
      </main>
    </div>
  )
}