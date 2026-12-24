"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { X, Loader2 } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"

interface DocumentViewerProps {
  document: {
    id: number
    name: string
    url: string
    mimeType: string
  } | null
  isOpen: boolean
  onClose: () => void
}

export default function DocumentViewer({ document, isOpen, onClose }: DocumentViewerProps) {
  const { toast } = useToast()

  const renderContent = () => {
    if (!document) return null

    console.log("URL du document:", document.url);

    const fileType = document.mimeType.split('/')[0]

    try {
      switch (fileType) {
        case 'image':
          return (
            <div className="flex justify-center">
              <img 
                src={document.url} 
                alt={document.name} 
                className="max-h-[80vh] max-w-full object-contain"
                onError={(e) => {
                  toast({
                    title: "Erreur",
                    description: "Impossible de charger l'image",
                    variant: "destructive",
                  })
                  onClose()
                }}
              />
            </div>
          )
        case 'application':
          if (document.mimeType === 'application/pdf') {
            return (
              <iframe 
                src={document.url} 
                className="w-full h-[80vh] border-0"
                title={document.name}
              />
            )
          }
          // Fallthrough intentional
        default:
          return (
            <div className="flex items-center justify-center h-64">
              <p className="text-gray-500">
                Prévisualisation non disponible pour ce type de fichier
              </p>
            </div>
          )
      }
    } catch (error) {
      console.error("Error rendering document:", error)
      return (
        <div className="flex items-center justify-center h-64">
          <p className="text-red-500">Erreur lors du chargement du document</p>
        </div>
      )
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[90vw] max-h-[90vh] overflow-auto">
        <DialogHeader>
          <DialogTitle className="sr-only">Visualisation de document</DialogTitle>
        </DialogHeader>
        
        <div className="absolute right-4 top-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onClose}
            className="rounded-full h-8 w-8 p-0"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        
        {document ? (
          <div className="pt-8">
            <h2 className="text-lg font-semibold mb-4">{document.name}</h2>
            {renderContent()}
          </div>
        ) : (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}