"use client";

import { FC, useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from "@/contexts/AuthContext";
import Layout from '../../components/Layout';
import { 
  Loader2, 
  MoreHorizontal, 
  Eye, 
  Trash2, 
  FileText, 
  Upload, 
  Plus,
  Search
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

interface Document {
  id: string;
  name: string;
  status: string;
  client: string;
  createdAt: Date;
  dueDate: Date;
  type: 'facture' | 'devis';
  fileUrl?: string; // URL vers le fichier PDF
}

const FactDevPage: FC = () => {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [documents, setDocuments] = useState<Document[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'factures' | 'devis'>('devis');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dropAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace('/signin');
    }
  }, [user, authLoading, router]);

  // Effet pour configurer le glisser-déposer
  useEffect(() => {
    if (dropAreaRef.current) {
      const dropArea = dropAreaRef.current;
      
      const handleDragOver = (e: DragEvent) => {
        e.preventDefault();
        dropArea.style.backgroundColor = '#ede6e6';
      };
      
      const handleDragLeave = () => {
        dropArea.style.backgroundColor = '';
      };
      
      const handleDrop = (e: DragEvent) => {
        e.preventDefault();
        dropArea.style.backgroundColor = '';
        if (e.dataTransfer?.files) {
          handleFileUpload(e.dataTransfer.files);
        }
      };
      
      dropArea.addEventListener('dragover', handleDragOver);
      dropArea.addEventListener('dragleave', handleDragLeave);
      dropArea.addEventListener('drop', handleDrop);
      
      return () => {
        dropArea.removeEventListener('dragover', handleDragOver);
        dropArea.removeEventListener('dragleave', handleDragLeave);
        dropArea.removeEventListener('drop', handleDrop);
      };
    }
  }, []);

  // Charger des exemples de documents pour démonstration
  useEffect(() => {
    // Exemples fictifs de documents
    const demoDocuments: Document[] = [
      {
        id: '1',
        name: 'Devis Demo',
        status: 'draft',
        client: 'Demo',
        createdAt: new Date('2024-10-18'),
        dueDate: new Date('2024-10-20'),
        type: 'devis',
        fileUrl: '/sample.pdf' // Dans un cas réel, ce serait le chemin vers le fichier stocké
      },
      {
        id: '2',
        name: 'Facture Mensuelle',
        status: 'paid',
        client: 'Client A',
        createdAt: new Date('2024-10-15'),
        dueDate: new Date('2024-11-15'),
        type: 'facture'
      }
    ];
    
    setDocuments(demoDocuments);
  }, []);

  const handleFileUpload = (files: FileList | null) => {
    if (!files) return;
    
    const newDocuments = Array.from(files).map(file => {
      // Création d'un URL temporaire pour le fichier (dans une application réelle, vous téléchargeriez le fichier sur un serveur)
      const fileUrl = URL.createObjectURL(file);
      
      return {
        id: Math.random().toString(36).substring(2, 9),
        name: file.name.replace(/\.[^/.]+$/, ""), // Enlève l'extension
        status: 'draft',
        client: user?.username || 'Client',
        createdAt: new Date(),
        dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // +30 jours
        type: activeTab,
        fileUrl
      };
    });
    
    // setDocuments(prev => [...prev, ...newDocuments]);
  };

  const handleViewDocument = (document: Document) => {
    if (document.type === 'devis') {
      router.push('/devis?id=' + document.id);
    } else {
      router.push('/facture?id=' + document.id);
    }
  };

  const handleDeleteDocument = (documentId: string) => {
    setDocuments(prev => prev.filter(doc => doc.id !== documentId));
  };

  const filteredDocuments = documents.filter(doc => 
    doc.type === activeTab && 
    (doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
     doc.client.toLowerCase().includes(searchTerm.toLowerCase()))
  );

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

  return (
    <Layout logoText="rapidco" activeLink={activeTab === 'factures' ? 'Factures' : 'Devis'}>
      <div className="container mx-auto px-4 py-6">
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Création de factures et devis</h1>
              <p className="text-muted-foreground">Gérez vos factures et devis</p>
            </div>
            <Button 
              onClick={() => fileInputRef.current?.click()}
              className="bg-pink-500 hover:bg-pink-600"
            >
              <Plus className="mr-2 h-4 w-4" />
              Ajouter un {activeTab === 'factures' ? 'une facture' : 'un devis'}
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf"
              onChange={(e) => handleFileUpload(e.target.files)}
              className="hidden"
            />
          </div>

          <Tabs defaultValue="devis" onValueChange={(value) => setActiveTab(value as 'factures' | 'devis')}>
            <TabsList className="w-full max-w-md">
              <TabsTrigger value="devis" className="flex-1">Devis</TabsTrigger>
              <TabsTrigger value="factures" className="flex-1">Factures</TabsTrigger>
            </TabsList>
            
            <TabsContent value="devis" className="space-y-6">
              {/* Zone de glisser-déposer */}
              <div 
                ref={dropAreaRef}
                className="border-2 border-dashed border-pink-400 rounded-lg p-8 text-center cursor-pointer transition-colors"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="h-12 w-12 mx-auto text-gray-400 mb-2" />
                <p className="text-muted-foreground">
                  Glissez et déposez un fichier PDF ou cliquez pour ajouter un devis
                </p>
              </div>
              
              {/* Filtres */}
              <div className="flex justify-between items-center mt-8">
                <div className="relative w-64">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Rechercher..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8"
                  />
                </div>
              </div>
              
              {/* Tableau des devis */}
              <div className="relative overflow-x-auto mt-4 rounded-md border border-gray-200">
                <table className="w-full">
                  <thead className="border-b border-gray-200">
                    <tr>
                      <th className="text-left px-6 py-3 bg-white">Nom</th>
                      <th className="px-6 py-3 bg-white">Status</th>
                      <th className="px-6 py-3 bg-white">Client</th>
                      <th className="px-6 py-3 bg-white">Date d'émission</th>
                      <th className="px-6 py-3 bg-white">Date d'échéance</th>
                      <th className="px-6 py-3 bg-white">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredDocuments.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-6 py-8 text-center text-gray-400 italic">
                          Aucun devis trouvé.
                        </td>
                      </tr>
                    ) : (
                      filteredDocuments.map((document) => (
                        <tr key={document.id} className="bg-white">
                          <td className="px-6 py-4 flex items-center">
                            <FileText className="mr-2 h-5 w-5 text-gray-400" />
                            <span>{document.name}</span>
                          </td>
                          <td className="px-6 py-4 text-center">
                            <span className={`px-2 py-1 rounded-full text-xs ${
                              document.status === 'paid' 
                                ? 'bg-green-100 text-green-800' 
                                : document.status === 'pending'
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-gray-100 text-gray-800'
                            }`}>
                              {document.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-center">{document.client}</td>
                          <td className="px-6 py-4 text-center">{document.createdAt.toLocaleDateString()}</td>
                          <td className="px-6 py-4 text-center">{document.dueDate.toLocaleDateString()}</td>
                          <td className="px-6 py-4 text-center">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="h-8 w-8 p-0">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => handleViewDocument(document)}>
                                  <Eye className="mr-2 h-4 w-4" />
                                  <span>Voir</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleDeleteDocument(document.id)}>
                                  <Trash2 className="mr-2 h-4 w-4" />
                                  <span>Supprimer</span>
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </TabsContent>
            
            <TabsContent value="factures" className="space-y-6">
              {/* Zone de glisser-déposer (pour les factures) */}
              <div 
                ref={dropAreaRef}
                className="border-2 border-dashed border-pink-400 rounded-lg p-8 text-center cursor-pointer transition-colors"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="h-12 w-12 mx-auto text-gray-400 mb-2" />
                <p className="text-muted-foreground">
                  Glissez et déposez un fichier PDF ou cliquez pour ajouter une facture
                </p>
              </div>
              
              {/* Filtres */}
              <div className="flex justify-between items-center mt-8">
                <div className="relative w-64">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Rechercher..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8"
                  />
                </div>
              </div>
              
              {/* Tableau des factures */}
              <div className="relative overflow-x-auto mt-4 rounded-md border border-gray-200">
                <table className="w-full">
                  <thead className="border-b border-gray-200">
                    <tr>
                      <th className="text-left px-6 py-3 bg-white">Nom</th>
                      <th className="px-6 py-3 bg-white">Status</th>
                      <th className="px-6 py-3 bg-white">Client</th>
                      <th className="px-6 py-3 bg-white">Date d'émission</th>
                      <th className="px-6 py-3 bg-white">Date d'échéance</th>
                      <th className="px-6 py-3 bg-white">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredDocuments.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-6 py-8 text-center text-gray-400 italic">
                          Aucune facture trouvée.
                        </td>
                      </tr>
                    ) : (
                      filteredDocuments.map((document) => (
                        <tr key={document.id} className="bg-white">
                          <td className="px-6 py-4 flex items-center">
                            <FileText className="mr-2 h-5 w-5 text-gray-400" />
                            <span>{document.name}</span>
                          </td>
                          <td className="px-6 py-4 text-center">
                            <span className={`px-2 py-1 rounded-full text-xs ${
                              document.status === 'paid' 
                                ? 'bg-green-100 text-green-800' 
                                : document.status === 'pending'
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-gray-100 text-gray-800'
                            }`}>
                              {document.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-center">{document.client}</td>
                          <td className="px-6 py-4 text-center">{document.createdAt.toLocaleDateString()}</td>
                          <td className="px-6 py-4 text-center">{document.dueDate.toLocaleDateString()}</td>
                          <td className="px-6 py-4 text-center">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="h-8 w-8 p-0">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => handleViewDocument(document)}>
                                  <Eye className="mr-2 h-4 w-4" />
                                  <span>Voir</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleDeleteDocument(document.id)}>
                                  <Trash2 className="mr-2 h-4 w-4" />
                                  <span>Supprimer</span>
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Layout>
  );
};

export default FactDevPage;

// "use client";

// import { FC, useEffect } from 'react';
// import { useRouter } from 'next/navigation';
// import { useAuth } from "@/contexts/AuthContext";
// import Layout from '../../components/Layout';
// import Content from '../../components/Content';
// import { Loader2 } from 'lucide-react';

// const DevisPage: FC = () => {
//   const { user, loading: authLoading } = useAuth();
//   const router = useRouter();

//   useEffect(() => {
//     // Seulement rediriger si le chargement est fini ET pas d'utilisateur
//     if (!authLoading && !user) {
//       router.replace('/signin');
//     }
//   }, [user, authLoading, router]);

//   if (authLoading) {
//     return (
//       <div className="flex min-h-screen items-center justify-center">
//         <Loader2 className="h-8 w-8 animate-spin" />
//       </div>
//     );
//   }

//   if (!user) {
//     return null; // Le middleware gère déjà la redirection
//   }

//   return (
//     <Layout logoText="rapidco" activeLink="Accueil">
//       <Content 
//         devisTitle="Devis Demo"
//         devisDate="2025-10-18T11:41:43.223"
//         statusLabel="Statut"
//         statusValue="draft"
//         clientLabel="Client"
//         clientValue={user.username || "Demo"} // Utilisation du username de l'utilisateur
//         totalHTLabel="Total HT"
//         totalHTValue="200 XOF"
//         totalTTCLabel="Total TTC"
//         totalTTCValue="240 XOF"
//         imageSrc="/api/placeholder/800/400"
//       />
//     </Layout>
//   );
// };

// export default DevisPage;