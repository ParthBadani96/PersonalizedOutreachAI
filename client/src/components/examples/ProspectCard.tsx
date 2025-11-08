import { useState } from 'react';
import ProspectCard from '../ProspectCard';

export default function ProspectCardExample() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const prospects = [
    {
      id: '1',
      name: 'Brendan McFadden',
      title: 'CEO & Co-Founder',
      company: 'Mercor',
      email: 'brendan@mercor.com',
      linkedinUrl: 'https://linkedin.com/in/brendan',
      relevanceScore: 95,
      insights: [
        'Recently raised $30M Series A, scaling from 200 to 1,000+ people',
        'Paying contractors $1.5M daily - 150x more than Uber at same stage',
      ],
      isSelected: selectedId === '1',
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      title: 'VP of Customer Success',
      company: 'Mercor',
      email: 'sarah.j@mercor.com',
      linkedinUrl: 'https://linkedin.com/in/sarahj',
      relevanceScore: 88,
      insights: [
        'Leading CS team expansion, posted about hiring 5 new CSMs',
        'Previously scaled CS at Stripe from 50 to 500 customers',
      ],
      isSelected: selectedId === '2',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-8 bg-background space-y-4">
      <h2 className="text-2xl font-semibold mb-6">Step 3: Select Decision Maker</h2>
      {prospects.map((prospect) => (
        <ProspectCard
          key={prospect.id}
          prospect={prospect}
          onSelect={(id) => {
            setSelectedId(id);
            console.log('Selected prospect:', id);
          }}
          onViewDetails={(id) => console.log('View details for:', id)}
        />
      ))}
    </div>
  );
}
