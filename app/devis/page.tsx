'use client';

import { FC, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from "@/contexts/AuthContext";
import Layout from '../../components/Layout';
import { 
  ChevronLeft, 
  Save, 
  Plus, 
  Calendar, 
  MoreHorizontal, 
  Pencil,
  Settings,
  Trash2,
  GripVertical,
  Loader2
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";

const QuoteTemplatePage: FC = () => {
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

  // Contenu de la page de devis
  const QuoteContent = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center pb-4 border-b">
        <div className="flex items-center">
          <span className="text-pink-500 mr-6">quote</span>
          <h1 className="text-3xl font-bold">Devis Demo</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="flex items-center gap-2">
            <ChevronLeft className="h-4 w-4" />
            Retour
          </Button>
          <Button variant="default" className="bg-gray-900 flex items-center gap-2">
            <Save className="h-4 w-4" />
            Save
          </Button>
        </div>
      </div>

      {/* Main content */}
      <div className="space-y-6">
        {/* Date section with pointer cursor */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="col-span-1"></div>
          <div className="col-span-1 relative">
            {/* Date fields */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-1">Date d'émission</label>
                <div className="relative">
                  <Input 
                    type="text" 
                    value="November 7th, 2024" 
                    className="pl-10 py-2 border rounded w-full"
                  />
                  <Calendar className="absolute left-3 top-2.5 h-5 w-5 text-gray-500" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Date de validité</label>
                <div className="relative">
                  <Input 
                    type="text" 
                    value="November 7th, 2024" 
                    className="pl-10 py-2 border rounded w-full"
                  />
                  <Calendar className="absolute left-3 top-2.5 h-5 w-5 text-gray-500" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Custom field button */}
        <div>
          <Button variant="outline" className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Ajouter un champ libre
          </Button>
        </div>

        {/* Table */}
        <div>
          <div className="grid grid-cols-12 gap-4 py-3 border-b border-gray-200 font-medium">
            <div className="col-span-1"></div>
            <div className="col-span-1 text-gray-500 text-center">0</div>
            <div className="col-span-3">Désignation</div>
            <div className="col-span-1 text-center">Qté</div>
            <div className="col-span-1 text-center">Unité</div>
            <div className="col-span-1 text-center">Prix u. HT</div>
            <div className="col-span-1 text-center">TVA</div>
            <div className="col-span-2 text-right">Total HT</div>
            <div className="col-span-1"></div>
          </div>

          {/* Table row */}
          <div className="grid grid-cols-12 gap-4 py-3 border-b border-gray-200 items-center">
            <div className="col-span-1 text-center">
              <GripVertical className="h-5 w-5 text-gray-400 mx-auto" />
            </div>
            <div className="col-span-1 text-center">0</div>
            <div className="col-span-3">Application web</div>
            <div className="col-span-1 text-center">1</div>
            <div className="col-span-1 text-center">kg</div>
            <div className="col-span-1 text-center">200 XOF</div>
            <div className="col-span-1 text-center">20%</div>
            <div className="col-span-2 text-right">200 XOF</div>
            <div className="col-span-1 text-center">
              <MoreHorizontal className="h-5 w-5 text-gray-400 mx-auto" />
            </div>
          </div>
        </div>

        {/* Add item/article buttons */}
        <div className="flex gap-3">
          <Button variant="outline" className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Ajouter un élément
          </Button>
          <Button variant="outline" className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Ajouter un article
          </Button>
        </div>

        {/* Summary section */}
        <div className="flex flex-col items-end">
          {/* Auto-liquidation switch */}
          <div className="flex items-center gap-2 mb-6">
            <Switch id="auto-liquidation" />
            <label htmlFor="auto-liquidation" className="text-sm">
              Auto-liquidation de la TVA
            </label>
          </div>

          {/* Totals */}
          <div className="w-72">
            <div className="grid grid-cols-2 gap-4 py-2">
              <div className="text-sm">Total net HT</div>
              <div className="text-right font-medium">200 XOF</div>
            </div>
            <div className="grid grid-cols-2 gap-4 py-2">
              <div className="text-sm">Total TVA</div>
              <div className="text-right font-medium">40 XOF</div>
            </div>
            <div className="grid grid-cols-2 gap-4 py-2 border-b border-gray-200">
              <div className="text-sm">Total TTC</div>
              <div className="text-right font-medium">240 XOF</div>
            </div>
            
            <div className="grid grid-cols-12 gap-4 py-2 items-center">
              <div className="col-span-8">
                <div className="text-sm">Acompte TTC</div>
                <div className="text-xs text-gray-500">À régler avant le</div>
              </div>
              <div className="col-span-3 text-right">
                <div className="h-6"></div> {/* Empty space for input */}
              </div>
              <div className="col-span-1 text-right">
                <button className="text-pink-500 hover:text-pink-600 text-sm">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-3 mt-4">
            <Button variant="outline" className="flex items-center gap-2">
              <Pencil className="h-4 w-4" />
              Modifier
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Options
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <Layout logoText="rapidco" activeLink="Devis">
      <div className="container mx-auto px-4 py-6">
        <QuoteContent />
      </div>
    </Layout>
  );
};

export default QuoteTemplatePage;