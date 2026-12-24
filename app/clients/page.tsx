"use client";

import { FC, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { collaborationService } from "@/lib/api";
import Layout from "../../components/Layout";
import { Loader2 } from "lucide-react";

interface User {
  userId: number;
  username: string;
  email: string;
  role?: string;
  status?: string;
  address?: string;
  phone?: string;
}

const ClientsPage: FC = () => {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [comptables, setComptables] = useState<User[]>([]);
  const [cabinets, setCabinets] = useState<User[]>([]);
  const [dataLoading, setDataLoading] = useState(true);

  const normalizedRole = user?.role?.toLowerCase();

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/signin");
    }
  }, [authLoading, user, router]);

  useEffect(() => {
    const fetchCollaborations = async () => {
      try {
        if (normalizedRole === "Client") {
          const collaborations = await collaborationService.getAllCollaborations();

          console.log("Collaborations reçues :", collaborations);

          const otherUsers = collaborations
            .filter((c: any) => c.status === "ACCEPTED")
            .map((c: any) =>
              c.requester.userId === user?.userId ? c.requested : c.requester
            );

          const comptablesList = otherUsers.filter(
            (u: User) => u.role?.toLowerCase() === "expert_comptable"
          );
          const cabinetsList = otherUsers.filter(
            (u: User) => u.role?.toLowerCase() === "cabinet"
          );

          setComptables(comptablesList);
          setCabinets(cabinetsList);
        }
      } catch (err) {
        console.error("Erreur lors de la récupération des collaborations :", err);
      } finally {
        setDataLoading(false);
      }
    };

    if (!authLoading && user) {
      console.log("Utilisateur détecté :", user);
      fetchCollaborations();
    }
  }, [authLoading, user, normalizedRole]);

  if (authLoading || dataLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!user || normalizedRole !== "Client") {
    return (
      <Layout logoText="rapidco" activeLink="Clients">
        <div className="p-4">
          <p className="text-gray-500">
            Vous n’avez pas accès à cette page.
          </p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout logoText="rapidco" activeLink="Clients">
      <div className="p-4 space-y-6">
        <h1 className="text-2xl font-bold">Mes collaborations</h1>

        <section>
          <h2 className="text-xl font-semibold mb-2">Comptables associés</h2>
          {comptables.length === 0 ? (
            <p className="text-gray-500">Aucun comptable associé.</p>
          ) : (
            <ul className="space-y-2">
              {comptables.map((c) => (
                <li key={c.userId} className="border p-4 rounded shadow">
                  <p className="font-medium">{c.username}</p>
                  <p className="text-sm text-gray-600">{c.email}</p>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-2">Cabinets comptables</h2>
          {cabinets.length === 0 ? (
            <p className="text-gray-500">Aucun cabinet comptable associé.</p>
          ) : (
            <ul className="space-y-2">
              {cabinets.map((c) => (
                <li key={c.userId} className="border p-4 rounded shadow">
                  <p className="font-medium">{c.username}</p>
                  <p className="text-sm text-gray-600">{c.email}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </Layout>
  );
};

export default ClientsPage;
