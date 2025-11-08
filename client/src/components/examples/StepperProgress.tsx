import StepperProgress from '../StepperProgress';

export default function StepperProgressExample() {
  const steps = [
    { id: 1, title: "Upload Resume", description: "Add your resume" },
    { id: 2, title: "Job Details", description: "Enter job info" },
    { id: 3, title: "Find Decision Maker", description: "Auto-identify" },
    { id: 4, title: "Research", description: "Deep research" },
    { id: 5, title: "Generate Email", description: "AI drafting" },
    { id: 6, title: "Review & Send", description: "Final review" },
  ];

  return (
    <div className="max-w-5xl mx-auto p-8 bg-background">
      <StepperProgress steps={steps} currentStep={2} />
    </div>
  );
}
