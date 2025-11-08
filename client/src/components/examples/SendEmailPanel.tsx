import { useState } from 'react';
import SendEmailPanel from '../SendEmailPanel';

export default function SendEmailPanelExample() {
  const [sent, setSent] = useState(false);

  return (
    <div className="max-w-2xl mx-auto p-8 bg-background">
      <h2 className="text-2xl font-semibold mb-6">Step 6: Send Email</h2>
      <SendEmailPanel
        recipientName="Brendan McFadden"
        recipientEmail="brendan@mercor.com"
        hasSent={sent}
        onSend={() => {
          console.log('Sending email...');
          setTimeout(() => setSent(true), 2000);
        }}
        onSchedule={() => console.log('Scheduling email...')}
      />
    </div>
  );
}
