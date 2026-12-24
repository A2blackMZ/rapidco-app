"use client"

import { type FC, useEffect, useState, useRef } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "../../contexts/AuthContext"
import Layout from "../../components/Layout"
import {
  Loader2,
  MoreHorizontal,
  Eye,
  Trash2,
  FileText,
  Upload,
  ChevronLeft,
  ChevronRight,
  Search,
  Columns,
  Clipboard,
  Settings2,
  Send
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useToast } from "@/components/ui/use-toast"
import { Progress } from "@/components/ui/progress"
import type { Directory, Document as BaseDocument } from "../../types/directory"
import ParsedDataModal from "@/components/ParsedDataModal"
import ShareDirectoryModal from "@/components/ShareDirectoryModal"

interface Document extends BaseDocument {
  id: number
  name: string
  mimeType: string
  url: string
}
import { directoryService, documentService, parsedDataService } from "../../lib/api"
import DocumentViewer from "../../components/DocumentViewer"

const DocumentsPage: FC = () => {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const { toast } = useToast()

  const [directories, setDirectories] = useState<Directory[]>([])
  const [loading, setLoading] = useState(true)
  const [newFolderName, setNewFolderName] = useState("")
  const [activeDirectory, setActiveDirectory] = useState<Directory | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedRows, setSelectedRows] = useState<number[]>([])
  const [viewDocument, setViewDocument] = useState<Document | null>(null)
  const [isViewerOpen, setIsViewerOpen] = useState(false)
  const [processingDocuments, setProcessingDocuments] = useState<Record<string, boolean>>({})
  const [uploadProgress, setUploadProgress] = useState<Record<string, number>>({})
  const [parsedData, setParsedData] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isShareModalOpen, setIsShareModalOpen] = useState(false)

  const fileInputRef = useRef<HTMLInputElement>(null)
  const dropAreaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/signin")
    } else if (user) {
      fetchDirectories()
    }
  }, [user, authLoading, router])

  // Effet pour configurer le glisser-déposer
  useEffect(() => {
    if (dropAreaRef.current && activeDirectory) {
      const dropArea = dropAreaRef.current

      const handleDragOver = (e: DragEvent) => {
        e.preventDefault()
        dropArea.style.backgroundColor = "#ede6e6"
      }

      const handleDragLeave = () => {
        dropArea.style.backgroundColor = ""
      }

      const handleDrop = (e: DragEvent) => {
        e.preventDefault()
        dropArea.style.backgroundColor = ""
        if (e.dataTransfer?.files) {
          handleFileUpload(e.dataTransfer.files)
        }
      }

      dropArea.addEventListener("dragover", handleDragOver)
      dropArea.addEventListener("dragleave", handleDragLeave)
      dropArea.addEventListener("drop", handleDrop)

      return () => {
        dropArea.removeEventListener("dragover", handleDragOver)
        dropArea.removeEventListener("dragleave", handleDragLeave)
        dropArea.removeEventListener("drop", handleDrop)
      }
    }
  }, [activeDirectory])

  const fetchDirectories = async () => {
    try {
      setLoading(true)
      const data = await directoryService.getAllDirectories()
      setDirectories(data)
    } catch (error) {
      console.error("Failed to fetch directories:", error)
      toast({
        title: "Erreur",
        description: "Impossible de récupérer les dossiers",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const fetchDirectoryDetails = async (directoryId: number) => {
    try {
      setLoading(true)
      const data = await directoryService.getDirectory(directoryId)
      setActiveDirectory(data)
    } catch (error) {
      console.error("Failed to fetch directory details:", error)
      toast({
        title: "Erreur",
        description: "Impossible de récupérer les détails du dossier",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const createDirectory = async () => {
    if (newFolderName.trim() === "") return

    try {
      setLoading(true)
      await directoryService.createDirectory(newFolderName)
      setNewFolderName("")
      await fetchDirectories()
      toast({
        title: "Succès",
        description: "Dossier créé avec succès",
      })
    } catch (error) {
      console.error("Failed to create directory:", error)
      toast({
        title: "Erreur",
        description: "Impossible de créer le dossier",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleFileUpload = async (files: FileList | null) => {
    if (!files || !activeDirectory) return

    const uploadPromises = Array.from(files).map(async (file) => {
      const fileKey = `${file.name}-${Date.now()}` // Identifiant unique
      setProcessingDocuments((prev) => ({ ...prev, [fileKey]: true }))
      setUploadProgress((prev) => ({ ...prev, [fileKey]: 0 }))

      // Simule la progression
      const simulateProgress = () => {
        setUploadProgress((prev) => {
          const current = prev[fileKey] || 0
          const next = Math.min(current + Math.floor(Math.random() * 10) + 5, 95)
          return { ...prev, [fileKey]: next }
        })
      }
      const interval = setInterval(simulateProgress, 300)

      try {
        const result = await documentService.uploadDocument(file, activeDirectory.id)

        clearInterval(interval)
        setUploadProgress((prev) => ({ ...prev, [fileKey]: 100 }))
        setTimeout(() => {
          setProcessingDocuments((prev) => {
            const updated = { ...prev }
            delete updated[fileKey]
            return updated
          })
          setUploadProgress((prev) => {
            const updated = { ...prev }
            delete updated[fileKey]
            return updated
          })
        }, 1000)

        // Affiche les données extraites
        setParsedData(result.parsedData)
        setIsModalOpen(true)

        return true
      } catch (error) {
        clearInterval(interval)
        setUploadProgress((prev) => ({ ...prev, [fileKey]: 0 }))
        setProcessingDocuments((prev) => {
          const updated = { ...prev }
          delete updated[fileKey]
          return updated
        })

        console.error(`Erreur upload ${file.name}:`, error)
        toast({
          title: "Erreur",
          description: `Échec de l'upload pour ${file.name}`,
          variant: "destructive",
        })
        return false
      }
    })

    try {
      const results = await Promise.all(uploadPromises)
      const successCount = results.filter(Boolean).length

      if (successCount > 0) {
        toast({
          title: "Succès",
          description: `${successCount} document(s) téléchargé(s) et analysé(s)`,
        })
        await fetchDirectoryDetails(activeDirectory.id)
      }
    } catch (err) {
      console.error("Erreur lors du traitement multiple:", err)
    }
  }

  const handleViewDocument = (doc: Document) => {
    const viewerDoc: Document = {
      id: doc.id,
      name: doc.name,
      mimeType: doc.mimeType,
      path: doc.path,
      url: `${process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"}/${doc.path.replace(/\\/g, "/")}`,
      size: doc.size,
      directoryId: doc.directoryId,
      userId: doc.userId,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    }

    setViewDocument(viewerDoc)
    setIsViewerOpen(true)
  }

  const handleDeleteDocument = async (documentId: number) => {
    try {
      await documentService.deleteDocument(documentId)

      if (activeDirectory) {
        await fetchDirectoryDetails(activeDirectory.id)
      }

      // Remove from selected rows if it was selected
      if (selectedRows.includes(documentId)) {
        setSelectedRows(selectedRows.filter((id) => id !== documentId))
      }

      toast({
        title: "Succès",
        description: "Document supprimé avec succès",
      })
    } catch (error) {
      console.error("Failed to delete document:", error)
      toast({
        title: "Erreur",
        description: "Impossible de supprimer le document",
        variant: "destructive",
      })
    }
  }

  const handleRowSelect = (documentId: number) => {
    setSelectedRows((prev) =>
      prev.includes(documentId) ? prev.filter((id) => id !== documentId) : [...prev, documentId],
    )
  }

  const handleCopyParsedData = async (documentId: number) => {
    try {
      const data = await parsedDataService.getParsedData(documentId)
      setParsedData(data)
      setIsModalOpen(true)
    } catch (error) {
      console.error("Erreur lors de la récupération des données:", error)
      toast({
        title: "Erreur",
        description: "Impossible de récupérer les données analysées.",
        variant: "destructive",
      })
    }
  }

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const filteredDocuments =
    activeDirectory?.documents?.filter((doc) => doc.name.toLowerCase().includes(searchTerm.toLowerCase())) || []

  if (authLoading || loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <Layout logoText="rapidco" activeLink="Documents">
      <div className="container mx-auto px-4 py-6">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Gestion des documents</h1>
            <p className="text-muted-foreground">Organisez vos documents comptables</p>
          </div>

          {!activeDirectory ? (
            <>
              <Card>
                <CardHeader>
                  <CardTitle>Créer un nouveau dossier</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      type="text"
                      placeholder="Nom du dossier"
                      value={newFolderName}
                      onChange={(e) => setNewFolderName(e.target.value)}
                      className="flex-1"
                    />
                    <Button onClick={createDirectory}>Créer</Button>
                  </div>
                </CardContent>
              </Card>

              {/* Liste des dossiers */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {directories.map((directory) => (
                  <Card
                    key={directory.id}
                    className="cursor-pointer hover:bg-gray-50 transition-colors"
                    onClick={() => fetchDirectoryDetails(directory.id)}
                  >
                    <CardHeader>
                      <CardTitle className="text-lg">{directory.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        {directory.documents?.length || 0} document{(directory.documents?.length || 0) !== 1 ? "s" : ""}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          ) : (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">{activeDirectory.name}</h2>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setIsShareModalOpen(true)}
                    className="text-blue-500 hover:text-teal-600 hover:bg-cyan-50"
                  >
                    {/* <Settings2 className="h-4 w-4" /> */}
                    <Send className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" onClick={() => setActiveDirectory(null)}>
                    <ChevronLeft className="mr-2 h-4 w-4" />
                    Retour aux dossiers
                  </Button>
                </div>
              </div>

              {/* Zone de glisser-déposer */}
              <div
                ref={dropAreaRef}
                className="border-2 border-dashed border-blue-400 rounded-lg p-8 text-center cursor-pointer transition-colors"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="h-12 w-12 mx-auto text-gray-400 mb-2" />
                <p className="text-muted-foreground">
                  Glissez et déposez un fichier ou cliquez pour sélectionner un fichier
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  onChange={(e) => handleFileUpload(e.target.files)}
                  className="hidden"
                />
              </div>

              {/* Progress bars for uploading files */}
              {Object.keys(processingDocuments).length > 0 && (
                <div className="space-y-4 mt-4">
                  <h3 className="font-medium">Traitement des documents en cours...</h3>
                  {Object.keys(processingDocuments).map((fileId) => (
                    <div key={fileId} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{fileId.split("-")[0]}</span>
                        <span>{uploadProgress[fileId]}%</span>
                      </div>
                      <Progress value={uploadProgress[fileId]} className="h-2" />
                    </div>
                  ))}
                </div>
              )}

              {/* Filtres et actions */}
              <div className="flex justify-between items-center mt-8">
                <div className="relative w-64">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Filtrer par nom de document..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8"
                  />
                </div>
                <Button variant="outline" className="gap-2">
                  <Columns className="h-4 w-4" />
                  Colonnes
                </Button>
              </div>

              {/* Tableau des documents */}
              <div className="relative overflow-x-auto mt-4 rounded-md border border-gray-200">
                <table className="w-full">
                  <thead className="border-b border-gray-200">
                    <tr>
                      <th className="w-1/2 text-left px-6 py-3 bg-white">Nom du document</th>
                      <th className="px-6 py-3 bg-white">Date de création</th>
                      <th className="px-6 py-3 bg-white">Taille</th>
                      <th className="px-6 py-3 bg-white">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredDocuments.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-6 py-8 text-center text-gray-400 italic">
                          Aucun document.
                        </td>
                      </tr>
                    ) : (
                      filteredDocuments.map((document) => (
                        <tr key={document.id} className="bg-white">
                          <td className="px-6 py-4 flex items-center">
                            <input
                              type="checkbox"
                              checked={selectedRows.includes(document.id)}
                              onChange={() => handleRowSelect(document.id)}
                              className="mr-3 h-4 w-4"
                            />
                            <FileText className="mr-2 h-5 w-5 text-gray-400" />
                            <span>{document.name}</span>
                          </td>
                          <td className="px-6 py-4 text-center">{new Date(document.createdAt).toLocaleDateString()}</td>
                          <td className="px-6 py-4 text-center">{formatFileSize(document.size)}</td>
                          <td className="px-6 py-4 text-center flex items-center justify-center">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="h-8 w-8 p-0">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem
                                  onClick={() => handleViewDocument({ ...document, url: `/uploads/${document.path}` })}
                                >
                                  <Eye className="mr-2 h-4 w-4" />
                                  <span>Voir</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleDeleteDocument(document.id)}>
                                  <Trash2 className="mr-2 h-4 w-4" />
                                  <span>Supprimer</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleCopyParsedData(document.id)}>
                                  <Clipboard className="mr-2 h-4 w-4" />
                                  <span>Copier les données</span>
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

              {/* Pagination */}
              <div className="flex justify-between items-center mt-4">
                <div className="text-sm text-gray-500">
                  {selectedRows.length} sur {filteredDocuments.length} ligne(s) sélectionnée(s).
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" disabled={true}>
                    <ChevronLeft className="h-4 w-4" />
                    Précédent
                  </Button>
                  <Button variant="outline" size="sm" disabled={true}>
                    Suivant
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Document Viewer Modal */}
      <DocumentViewer
        document={viewDocument}
        isOpen={isViewerOpen}
        onClose={() => {
          setIsViewerOpen(false)
          setViewDocument(null)
        }}
      />

      {/* Parsed Data Modal */}
      <ParsedDataModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} data={parsedData} />

      {/* Share Directory Modal */}
      {activeDirectory && (
        <ShareDirectoryModal
          isOpen={isShareModalOpen}
          onClose={() => setIsShareModalOpen(false)}
          directoryId={activeDirectory.id}
          shares={activeDirectory.shares}
          onShareUpdated={() => fetchDirectoryDetails(activeDirectory.id)}
        />
      )}
    </Layout>
  )
}

export default DocumentsPage
