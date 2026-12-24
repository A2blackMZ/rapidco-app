"use client";

import { FC, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from "@/contexts/AuthContext";
import Layout from '../../components/Layout';
import Content from '../../components/Content';
import { Loader2 } from 'lucide-react';

const DevisPage: FC = () => {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Seulement rediriger si le chargement est fini ET pas d'utilisateur
    if (!authLoading && !user) {
      router.replace('/signin');
    }
  }, [user, authLoading, router]);

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!user) {
    return null; // Le middleware gère déjà la redirection
  }

  return (
    <Layout logoText="rapidco" activeLink="Accueil">
      <Content 
        devisTitle="Devis Demo"
        devisDate="2025-10-18T11:41:43.223"
        statusLabel="Statut"
        statusValue="draft"
        clientLabel="Client"
        clientValue={user.username || "Demo"} // Utilisation du username de l'utilisateur
        totalHTLabel="Total HT"
        totalHTValue="200 XOF"
        totalTTCLabel="Total TTC"
        totalTTCValue="240 XOF"
        imageSrc="/api/placeholder/800/400"
      />
    </Layout>
  );
};

export default DevisPage;