"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Loader2, X, Check, FileText } from "lucide-react"
import { ExtractedData } from "../types/directory"
import { ocrService } from "../lib/api"
import { Progress } from "@/components/ui/progress"
import { useToast } from "@/components/ui/use-toast"

interface OCRDataModalProps {
  documentId: number | null
  isOpen: boolean
  onClose: () => void
  scanStatus: 'idle' | 'scanning' | 'success' | 'error'
  progress: number
}

export default function OCRDataModal({ 
  documentId, 
  isOpen, 
  onClose, 
  scanStatus = 'idle',
  progress = 0 
}: OCRDataModalProps) {
  const [loading, setLoading] = useState(false)
  const [extractedData, setExtractedData] = useState<ExtractedData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const { toast } = useToast()

  useEffect(() => {
    if (isOpen && documentId && scanStatus === 'success') {
      fetchExtractedData()
    }
  }, [isOpen, documentId, scanStatus])

  const fetchExtractedData = async () => {
    if (!documentId) return
  
    setLoading(true)
    setError(null)
  
    try {
      const response = await ocrService.getExtractedData(documentId)
      // Adaptez la réponse du backend à la structure attendue
      const adaptedData: ExtractedData = {
        id: response[0]?.id || 0,
        documentId: documentId,
        createdAt: response[0]?.createdAt || new Date().toISOString(),
        updatedAt: response[0]?.updatedAt || new Date().toISOString(),
        content: response[0]?.content || "",
        metadata: response[0]?.metadata || {}
      }
      setExtractedData(adaptedData)
    } catch (err: any) {
      console.error("Failed to fetch OCR data:", err)
      setError(err.response?.data?.message || "Erreur lors de la récupération des données OCR")
      toast({
        title: "Erreur",
        description: "Impossible de charger les données extraites",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {scanStatus === 'scanning' ? (
              <Loader2 className="h-5 w-5 animate-spin text-blue-500" />
            ) : scanStatus === 'success' ? (
              <Check className="h-5 w-5 text-green-500" />
            ) : (
              <FileText className="h-5 w-5 text-gray-500" />
            )}
            Données extraites par OCR
          </DialogTitle>
          <DialogDescription>
            {scanStatus === 'scanning' 
              ? "Analyse en cours..." 
              : "Résultat de l'analyse OCR du document"}
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 space-y-4">
          {scanStatus === 'scanning' && (
            <div className="space-y-2">
              <p className="text-sm text-gray-600">Progression du scan...</p>
              <Progress value={progress} className="h-2" />
              <p className="text-xs text-right text-gray-500">{progress}%</p>
            </div>
          )}

          {loading ? (
            <div className="flex justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-pink-500" />
            </div>
          ) : error ? (
            <div className="bg-red-50 p-4 rounded-md text-red-800">
              <div className="flex items-center gap-2">
                <X className="h-5 w-5" />
                <p>{error}</p>
              </div>
              <Button variant="outline" className="mt-2" onClick={fetchExtractedData}>
                Réessayer
              </Button>
            </div>
          ) : extractedData ? (
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-md max-h-96 overflow-y-auto">
                {extractedData.content ? (
                  <pre className="whitespace-pre-wrap font-sans">{extractedData.content}</pre>
                ) : (
                  <div className="text-center py-4 text-gray-500">
                    Aucun contenu textuel extrait
                  </div>
                )}
              </div>
              {extractedData.metadata && (
                <div className="bg-blue-50 p-4 rounded-md">
                  <h3 className="font-medium text-blue-800 mb-2">Métadonnées</h3>
                  <pre className="text-xs whitespace-pre-wrap">{JSON.stringify(extractedData.metadata, null, 2)}</pre>
                </div>
              )}
            </div>
          ) : scanStatus !== 'scanning' && (
            <div className="text-center py-8 text-gray-500">
              {scanStatus === 'success' 
                ? "Chargement des données..." 
                : "Aucune donnée extraite disponible"}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}