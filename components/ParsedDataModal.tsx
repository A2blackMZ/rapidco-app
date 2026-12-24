import React, { useState } from "react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Copy, Check, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

interface ParsedData {
  typeDocument: string;
  emetteurFacture: string;
  montantTTC: number;
  numeroFacture: string;
  dateFacture: string;
  emailClient: string;
  destinataire: string;
}

interface ParsedDataModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: ParsedData | null;
}

const ParsedDataModal: React.FC<ParsedDataModalProps> = ({ isOpen, onClose, data }) => {
  const [copied, setCopied] = useState(false);

  if (!data) return null;

  const handleCopy = () => {
    const formattedData = JSON.stringify(data, null, 2);
    navigator.clipboard.writeText(formattedData);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatMontant = (montant: number) => {
    return new Intl.NumberFormat('fr-FR', { 
      style: 'currency', 
      currency: 'XOF',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(montant);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md md:max-w-lg">
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogTitle>Données extraites</DialogTitle>
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleCopy}
              className="h-8 w-8 p-0 relative"
              title="Copier au format JSON"
            >
              {copied ? (
                <Check className="h-4 w-4 text-green-500" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
          </div>
        </DialogHeader>
        <div className="relative overflow-hidden rounded-lg border">
          <div className="bg-muted/50 p-4">
            <div className="flex items-center justify-between">
              <Badge variant="outline" className="bg-primary/10 text-primary">
                {data.typeDocument}
              </Badge>
              <span className="text-sm text-muted-foreground">
                {data.emetteurFacture}
              </span>
            </div>
            <h3 className="mt-4 text-2xl font-bold">{formatMontant(data.montantTTC)}</h3>
          </div>
          <CardContent className="grid gap-4 p-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-muted-foreground">N° Facture</h4>
                <p className="text-sm">{data.numeroFacture}</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-muted-foreground">Date</h4>
                <p className="text-sm">{formatDate(new Date(data.dateFacture))}</p>
              </div>
            </div>
            <div className="grid gap-2">
              <h4 className="text-sm font-medium text-muted-foreground">Destinataire</h4>
              <p className="text-sm font-medium">{data.destinataire}</p>
            </div>
            <div className="grid gap-2">
              <h4 className="text-sm font-medium text-muted-foreground">Email</h4>
              <p className="text-sm">{data.emailClient}</p>
            </div>
          </CardContent>
        </div>
        <DialogFooter className="sm:justify-start">
          <Button variant="outline" onClick={onClose}>
            Fermer
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ParsedDataModal;