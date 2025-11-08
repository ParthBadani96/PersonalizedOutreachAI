import { useState } from 'react';
import EmailEditor from '../EmailEditor';

export default function EmailEditorExample() {
  const [subject, setSubject] = useState("I pay my contractors so much, Travis Kalanick just DMed me 'bro, chill'");
  const [body, setBody] = useState(`Hi Brendan,

Being a 22-year-old dropout building the fastest-growing company ever is one thing, but paying contractors $1.5M daily when Uber paid $1M total and Airbnb paid $10M total at your stage is another level entirely.

Ensuring AI doesn't harm humans will never change but you're tackling that responsibility while scaling at breakneck speed. I'm reaching out because I want to help Mercor scale its CS motion as you go from 200 to 1,000+ people while maintaining that 1600% NRR and zero churn.

At Freshworks, I managed $6M ARR across accounts like Coreweave and Thirty Madison, hit 130% quota quarterly with 115% NDR YoY, and cut churn from 5.1% to 1.7% as I won President's Club twice.

The companies hiring through Mercor face the exact challenge I've helped customers solve: scaling operations without sacrificing quality. I expanded Thirty Madison from $10K to $132K ACV in 5 months by treating them like a partner and not a transaction.

I also built a conversational AI agent that automates my outreach, books meetings, and logs everything to HubSpot and Sheets, solving similar workflow problems a small sales team faces.

Do you have time over the next week or two to learn more? Let me know what works and I'll send a calendar invite.

Best,
Parth`);

  return (
    <div className="max-w-4xl mx-auto p-8 bg-background">
      <h2 className="text-2xl font-semibold mb-6">Step 5: Generated Email</h2>
      <EmailEditor
        subjectLine={subject}
        emailBody={body}
        onSubjectChange={setSubject}
        onBodyChange={setBody}
        onRegenerate={() => console.log('Regenerating email...')}
        onPreview={() => console.log('Previewing email...')}
      />
    </div>
  );
}
