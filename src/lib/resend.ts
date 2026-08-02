import { Resend } from 'resend';

// Resend client initializer (gracefully falls back if API key is not supplied in env)
const apiKey = import.meta.env.VITE_RESEND_API_KEY || 're_fallback_demo_key';
const resend = new Resend(apiKey);

export interface SendBriefingParams {
  name: string;
  email: string;
  briefing: string;
}

export interface SendResourceParams {
  email: string;
  resourceTitle: string;
  filename: string;
}

export interface SendBookingParams {
  name: string;
  email: string;
  date: string;
  time: string;
}

export const sendBriefingEmail = async ({ name, email, briefing }: SendBriefingParams) => {
  try {
    if (import.meta.env.VITE_RESEND_API_KEY) {
      const response = await resend.emails.send({
        from: 'Satpathy Solutions <notifications@satpathysolutions.in>',
        to: ['soumyajeet@satpathysolutions.in', email],
        subject: `New Project Briefing from ${name}`,
        html: `
          <div style="font-family: sans-serif; padding: 20px; background: #0D0E12; color: #F8FAFC;">
            <h2 style="color: #E8C364;">Project Briefing Received</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Work Email:</strong> ${email}</p>
            <p><strong>Parameters:</strong></p>
            <blockquote style="border-left: 3px solid #E8C364; padding-left: 10px; color: #D1D1D1;">
              ${briefing}
            </blockquote>
            <hr style="border-color: #2A2F3D;" />
            <p style="font-size: 12px; color: #828F99;">Satpathy Solutions — Govt. Registered Entity (MSME)</p>
          </div>
        `,
      });
      return { success: true, data: response };
    }
  } catch (err) {
    console.warn('Resend client fallback active:', err);
  }

  // Graceful simulation response
  return { success: true, simulated: true };
};

export const sendResourceEmail = async ({ email, resourceTitle }: SendResourceParams) => {
  try {
    if (import.meta.env.VITE_RESEND_API_KEY) {
      await resend.emails.send({
        from: 'Satpathy Solutions <vault@satpathysolutions.in>',
        to: [email],
        subject: `[Unlocked] ${resourceTitle}`,
        html: `<p>Thank you for requesting ${resourceTitle}. Your file has been unlocked.</p>`,
      });
    }
  } catch (err) {
    console.warn('Resend resource email simulation:', err);
  }
  return { success: true, simulated: true };
};

export const sendBookingEmail = async ({ name, email, date, time }: SendBookingParams) => {
  try {
    if (import.meta.env.VITE_RESEND_API_KEY) {
      await resend.emails.send({
        from: 'Satpathy Solutions <calendar@satpathysolutions.in>',
        to: [email, 'soumyajeet@satpathysolutions.in'],
        subject: `Strategy Session Confirmed: ${date} at ${time}`,
        html: `<p>Hi ${name}, your 30-min strategy briefing with Soumyajeet Satpathy is confirmed for ${date} at ${time}.</p>`,
      });
    }
  } catch (err) {
    console.warn('Resend booking email simulation:', err);
  }
  return { success: true, simulated: true };
};
