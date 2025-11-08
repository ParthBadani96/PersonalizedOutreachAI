import JobDetailsForm from '../JobDetailsForm';

export default function JobDetailsFormExample() {
  return (
    <div className="max-w-4xl mx-auto p-8 bg-background">
      <h2 className="text-2xl font-semibold mb-6">Step 2: Enter Job Details</h2>
      <JobDetailsForm
        onSubmit={(data) => {
          console.log('Job details submitted:', data);
        }}
        initialData={{
          companyName: 'Mercor',
          companyWebsite: 'https://mercor.com',
          jobTitle: 'Customer Success Manager',
        }}
      />
    </div>
  );
}
