import { FC } from 'react';
import { FileText, Edit, Archive, CreditCard } from 'lucide-react';

interface ContentProps {
  devisTitle?: string;
  devisDate?: string;
  statusLabel?: string;
  statusValue?: string;
  clientLabel?: string;
  clientValue?: string;
  totalHTLabel?: string;
  totalHTValue?: string;
  totalTTCLabel?: string;
  totalTTCValue?: string;
  imageSrc?: string;
}

const Content: FC<ContentProps> = ({
  devisTitle = "Devis Demo",
  devisDate = new Date().toISOString(),
  statusLabel = "Statut",
  statusValue = "draft",
  clientLabel = "Client",
  clientValue = "Demo",
  totalHTLabel = "Total HT",
  totalHTValue = "200 XOF",
  totalTTCLabel = "Total TTC",
  totalTTCValue = "240 XOF",
  // imageSrc = "/images/placeholder.jpg"
}) => {
  const formattedDate = new Date(devisDate).toLocaleDateString('fr-FR'); // "18/10/2025"

  return (
    <div className="w-full h-full p-4 overflow-y-auto">
      {/* Header Section with Devis Info and Actions */}
      <div className="w-full mb-4 flex flex-col md:flex-row justify-between items-start md:items-center">
        {/* Devis Information */}
        <div className="flex items-start mb-4 md:mb-0">
          <div className="text-pink-500 mr-3">
            <FileText size={24} />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold leading-tight">{devisTitle}</h1>
            <p className="text-xs text-gray-500">Créé le {formattedDate}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-2">
          <button className="px-4 py-2 bg-black text-white rounded flex items-center justify-center">
            <Edit size={16} className="mr-2" />
            <span>Modifier</span>
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded flex items-center justify-center">
            <CreditCard size={16} className="mr-2" />
            <span>Passer en avoir</span>
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded flex items-center justify-center">
            <Archive size={16} className="mr-2" />
            <span>Archiver</span>
          </button>
        </div>
      </div>

      {/* Content Section with Info and Image */}
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Information Panel */}
        <div className="w-full lg:w-64 p-4 border border-gray-200 rounded-lg shadow-sm">
          <div className="mb-4">
            <h3 className="text-blue-600 font-medium">{statusLabel}</h3>
            <p className="mb-2">{statusValue}</p>
            
            <h3 className="text-blue-600 font-medium">{clientLabel}</h3>
            <p className="mb-2">{clientValue}</p>
            
            <h3 className="text-blue-600 font-medium">{totalHTLabel}</h3>
            <p className="mb-2">{totalHTValue}</p>
            
            <h3 className="text-blue-600 font-medium">{totalTTCLabel}</h3>
            <p>{totalTTCValue}</p>
          </div>
        </div>

        {/* Document Preview */}
        <div className="flex-1 p-4 border border-gray-200 rounded-lg shadow-sm">
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-full max-w-4xl">
              {/* <img 
                src={imageSrc} 
                alt="Document preview" 
                className="w-full h-auto object-contain border border-gray-100 rounded"
              /> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Content;