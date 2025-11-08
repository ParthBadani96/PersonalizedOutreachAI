import ThirtyNinetySixtyPreview from '../ThirtyNinetySixtyPreview';

export default function ThirtyNinetySixtyPreviewExample() {
  return (
    <div className="max-w-2xl mx-auto p-8 bg-background">
      <h2 className="text-2xl font-semibold mb-6">30-60-90 Day Plan</h2>
      <ThirtyNinetySixtyPreview
        roleName="Customer Success Manager"
        companyName="Mercor"
        onDownload={() => console.log('Downloading plan...')}
        onView={() => console.log('Viewing full plan...')}
      />
    </div>
  );
}
