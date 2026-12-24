'use client';

import { FC, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from "@/contexts/AuthContext";
import Layout from '../../components/Layout';
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Loader2 } from "lucide-react";

const InvoicePage: FC = () => {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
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
    return null;
  }

  // Contenu de la page de facture
  const InvoiceContent = () => (
    <div className="flex justify-center items-center bg-gray-50 p-4">
      <Card className="w-full max-w-3xl bg-white p-8">
        {/* Header */}
        <div className="flex justify-between items-start mb-12">
          <h1 className="text-3xl font-bold">Devis Demo</h1>
          <span className="text-2xl font-bold">0</span>
        </div>

        {/* Dates section */}
        <div className="flex justify-between items-center mb-10 relative">
          <div className="text-base">
            <span>Date d&apos;émission: 18/10/2024</span>
          </div>
          <div className="flex items-center gap-2">
            <span>Date de validité: 20/10/2024</span>
            <div className="absolute -right-2">
              {/* Empty space for potential icons */}
            </div>
          </div>
        </div>

        {/* Table header */}
        <div className="grid grid-cols-12 gap-4 font-medium mb-2">
          <div className="col-span-5">Désignation</div>
          <div className="col-span-1 text-center">Qté</div>
          <div className="col-span-1 text-center">Unité</div>
          <div className="col-span-2 text-center">Prix u. HT</div>
          <div className="col-span-1 text-center">TVA</div>
          <div className="col-span-2 text-right">Total HT</div>
        </div>

        <Separator className="my-2" />

        {/* Table row */}
        <div className="grid grid-cols-12 gap-4 py-3">
          <div className="col-span-5">Application web</div>
          <div className="col-span-1 text-center">1</div>
          <div className="col-span-1 text-center">kg</div>
          <div className="col-span-2 text-center">200</div>
          <div className="col-span-1 text-center">20</div>
          <div className="col-span-2 text-right">200 XOF</div>
        </div>

        <Separator className="my-1" />

        {/* Totals */}
        <div className="flex justify-end mt-6">
          <div className="w-56">
            <div className="flex justify-between mb-1">
              <span>Total net HT</span>
              <span className="font-medium">200 XOF</span>
            </div>
            <div className="flex justify-between">
              <span>Total TTC</span>
              <span className="font-medium">240 XOF</span>
            </div>
            <Separator className="mt-1" />
          </div>
        </div>
      </Card>
    </div>
  );

  return (
    <Layout logoText="rapidco" activeLink="Facture">
      <div className="container mx-auto px-4 py-6">
        <InvoiceContent />
      </div>
    </Layout>
  );
};

export default InvoicePage;