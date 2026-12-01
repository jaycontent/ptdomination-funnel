import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "You're On The Waitlist — PT Domination",
  description: 'Your spot on the Content to Cash waitlist is confirmed.',
  robots: { index: false, follow: false },
};

const BODY_BG = 'html,body{background:#0a0e1a}';

export default function WaitlistThanksLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: BODY_BG }} />
      {children}
    </>
  );
}
