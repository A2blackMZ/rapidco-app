"use client";

import React, { useState } from 'react';

// Données pour le tableau
const tableData = [
  {
    mois: 'Janvier',
    chiffreAffaire: '15000 XOF',
    soldeTresorerie: '12000 XOF',
    encaissements: '14000 XOF',
    decaissements: '5000 XOF',
    variations: '2000 XOF',
    runway: '3000 XOF'
  },
  {
    mois: 'Février',
    chiffreAffaire: '18000 XOF',
    soldeTresorerie: '15000 XOF',
    encaissements: '16000 XOF',
    decaissements: '7000 XOF',
    variations: '3000 XOF',
    runway: '4000 XOF'
  },
  {
    mois: 'Mars',
    chiffreAffaire: '20000 XOF',
    soldeTresorerie: '17000 XOF',
    encaissements: '18000 XOF',
    decaissements: '8000 XOF',
    variations: '4000 XOF',
    runway: '5000 XOF'
  },
  {
    mois: 'Avril',
    chiffreAffaire: '22000 XOF',
    soldeTresorerie: '19000 XOF',
    encaissements: '20000 XOF',
    decaissements: '9000 XOF',
    variations: '5000 XOF',
    runway: '6000 XOF'
  },
  {
    mois: 'Mai',
    chiffreAffaire: '25000 XOF',
    soldeTresorerie: '21000 XOF',
    encaissements: '22000 XOF',
    decaissements: '10000 XOF',
    variations: '6000 XOF',
    runway: '7000 XOF'
  },
  {
    mois: 'Juin',
    chiffreAffaire: '27000 XOF',
    soldeTresorerie: '23000 XOF',
    encaissements: '24000 XOF',
    decaissements: '11000 XOF',
    variations: '7000 XOF',
    runway: '8000 XOF'
  },
  {
    mois: 'Juillet',
    chiffreAffaire: '30000 XOF',
    soldeTresorerie: '25000 XOF',
    encaissements: '26000 XOF',
    decaissements: '12000 XOF',
    variations: '8000 XOF',
    runway: '9000 XOF'
  },
  {
    mois: 'Août',
    chiffreAffaire: '32000 XOF',
    soldeTresorerie: '27000 XOF',
    encaissements: '28000 XOF',
    decaissements: '13000 XOF',
    variations: '9000 XOF',
    runway: '10000 XOF'
  }
];

export default function Home() {
  const [activeTab, setActiveTab] = useState('pilotage');

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 font-sans">
      <h1 className="text-3xl font-bold mb-6">Pilotage et Trésorerie</h1>
      
      {/* Onglets */}
      <div className="flex mb-6 border-b">
        <button
          className={`px-8 py-4 text-lg ${
            activeTab === 'pilotage'
              ? 'bg-gray-100 text-black border-b-2 border-blue-500'
              : 'text-gray-600'
          }`}
          onClick={() => setActiveTab('pilotage')}
        >
          Pilotage
        </button>
        <button
          className={`px-8 py-4 text-lg ${
            activeTab === 'tresorerie'
              ? 'bg-gray-100 text-black border-b-2 border-blue-500'
              : 'text-gray-600'
          }`}
          onClick={() => setActiveTab('tresorerie')}
        >
          Trésorerie
        </button>
      </div>

      {/* Cartes d'indicateurs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {/* Carte 1: Chiffre d'affaire estimé */}
        <div className="border rounded-lg p-6 bg-white relative">
          <div className="flex items-center mb-2">
            <div className="p-2 rounded-lg bg-gray-100">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 8V16M8 12H16M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="ml-3 text-gray-500">Chiffre d&apos;affaire estimé</div>
          </div>
          <div className="text-3xl font-bold">37000 XOF</div>
          {/* Icône de main */}
          {/* <div className="absolute top-4 right-4 pointer-events-none">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-clock5-icon lucide-clock-5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 14.5 16"/></svg>
          </div> */}
        </div>

        {/* Carte 2: Solde de trésorerie */}
        <div className="border rounded-lg p-6 bg-white">
          <div className="flex items-center mb-2">
            <div className="p-2 rounded-lg bg-gray-100">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 10H7C9 10 10 9 10 7V5C10 3 9 2 7 2H5C3 2 2 3 2 5V7C2 9 3 10 5 10Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M17 10H19C21 10 22 9 22 7V5C22 3 21 2 19 2H17C15 2 14 3 14 5V7C14 9 15 10 17 10Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M17 22H19C21 22 22 21 22 19V17C22 15 21 14 19 14H17C15 14 14 15 14 17V19C14 21 15 22 17 22Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M5 22H7C9 22 10 21 10 19V17C10 15 9 14 7 14H5C3 14 2 15 2 17V19C2 21 3 22 5 22Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="ml-3 text-gray-500">Solde de trésorerie</div>
          </div>
          <div className="text-3xl font-bold">31000 XOF</div>
        </div>

        {/* Carte 3: Encaissements */}
        <div className="border rounded-lg p-6 bg-white">
          <div className="flex items-center mb-2">
            <div className="p-2 rounded-lg bg-gray-100">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 3V21M5 10L12 3L19 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="ml-3 text-gray-500">Encaissements</div>
          </div>
          <div className="text-3xl font-bold">32000 XOF</div>
        </div>

        {/* Carte 4: Décaissement */}
        <div className="border rounded-lg p-6 bg-white">
          <div className="flex items-center mb-2">
            <div className="p-2 rounded-lg bg-gray-100">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 21V3M5 14L12 21L19 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="ml-3 text-gray-500">Décaissement</div>
          </div>
          <div className="text-3xl font-bold">15000 XOF</div>
        </div>

        {/* Carte 5: Variation de trésorerie */}
        <div className="border rounded-lg p-6 bg-white">
          <div className="flex items-center mb-2">
            <div className="p-2 rounded-lg bg-gray-100">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="ml-3 text-gray-500">Variation de trésorerie</div>
          </div>
          <div className="flex items-baseline">
            <div className="text-3xl font-bold">11000 XOF</div>
            <div className="ml-2 text-gray-500 text-sm">/ mois</div>
          </div>
        </div>

        {/* Carte 6: Runway */}
        <div className="border rounded-lg p-6 bg-white">
          <div className="flex items-center mb-2">
            <div className="p-2 rounded-lg bg-gray-100">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 22H21M6 18V11M10 18V11M14 18V11M18 18V11M20 7H4C3.44772 7 3 7.44772 3 8V9C3 9.55228 3.44772 10 4 10H20C20.5523 10 21 9.55228 21 9V8C21 7.44772 20.5523 7 20 7ZM2 7H22V4C22 3.44772 21.5523 3 21 3H3C2.44772 3 2 3.44772 2 4V7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="ml-3 text-gray-500">Runway</div>
          </div>
          <div className="text-3xl font-bold">12000 XOF</div>
        </div>
      </div>

      {/* Tableau des données */}
      <div className="w-full overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="py-4 px-6 text-gray-600 font-medium">Mois</th>
              <th className="py-4 px-6 text-gray-600 font-medium">Chiffre d&apos;affaire estimé</th>
              <th className="py-4 px-6 text-gray-600 font-medium">Solde de trésorerie</th>
              <th className="py-4 px-6 text-gray-600 font-medium">Encaissements</th>
              <th className="py-4 px-6 text-gray-600 font-medium">Décaissements</th>
              <th className="py-4 px-6 text-gray-600 font-medium">Variations de trésorerie</th>
              <th className="py-4 px-6 text-gray-600 font-medium">Runway</th>
            </tr>
          </thead>
          <tbody>
            {tableData.map((row, index) => (
              <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                <td className="py-4 px-6 border-t">{row.mois}</td>
                <td className="py-4 px-6 border-t">{row.chiffreAffaire}</td>
                <td className="py-4 px-6 border-t">{row.soldeTresorerie}</td>
                <td className="py-4 px-6 border-t">{row.encaissements}</td>
                <td className="py-4 px-6 border-t">{row.decaissements}</td>
                <td className="py-4 px-6 border-t">{row.variations}</td>
                <td className="py-4 px-6 border-t">{row.runway}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}