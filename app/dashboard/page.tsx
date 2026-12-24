"use client";

import { FC, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from "@/contexts/AuthContext";
import Layout from '../../components/Layout';
import { Loader2 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const HomePage: FC = () => {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("cabinet");
  const [affiliatedAccountants, setAffiliatedAccountants] = useState<string[]>([]);
  const [newAccountant, setNewAccountant] = useState("");

  // Client form state
  const [sector, setSector] = useState("");
  const [description, setDescription] = useState("");

  // Accountant form state
  const [certification, setCertification] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [availability, setAvailability] = useState("");

  // Cabinet form state
  const [manager, setManager] = useState("");
  const [cabinetDescription, setCabinetDescription] = useState("");

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace('/signin');
    }
  }, [user, authLoading, router]);

  const handleAddAccountant = () => {
    if (newAccountant.trim()) {
      setAffiliatedAccountants([...affiliatedAccountants, newAccountant]);
      setNewAccountant("");
    }
  };

  const handleRemoveAccountant = (index: number) => {
    const updated = [...affiliatedAccountants];
    updated.splice(index, 1);
    setAffiliatedAccountants(updated);
  };

  const handleSaveProfile = () => {
    // Logique pour sauvegarder selon l'onglet actif
    const data = activeTab === "client" ? { sector, description } :
                 activeTab === "comptable" ? { certification, specialization, availability } :
                 { manager, cabinetDescription, affiliatedAccountants };
    console.log("Données sauvegardées:", data);
  };

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  // Contenu de la page d'accueil
  const HomeContent = () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Accueil</h1>
        <p className="text-muted-foreground">Ajouter des informations pertinentes pour améliorer votre profil !</p>
      </div>

      <Tabs defaultValue="cabinet" onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="cabinet">Cabinet</TabsTrigger>
          <TabsTrigger value="client">Client</TabsTrigger>
          <TabsTrigger value="comptable">Comptable</TabsTrigger>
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
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleRemoveAccountant(index)}
                        >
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

        <div className="flex justify-end">
          <Button onClick={handleSaveProfile}>Enregistrer les modifications</Button>
        </div>
      </Tabs>
    </div>
  );

  return (
    <Layout logoText="rapidco" activeLink="Accueil">
      <div className="container mx-auto px-4 py-6">
        <HomeContent />
      </div>
    </Layout>
  );
};

export default HomePage;