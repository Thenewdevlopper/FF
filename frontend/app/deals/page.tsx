import { Metadata } from 'next';
import DealsClientPage from './DealsClientPage';

export const metadata: Metadata = {
  title: 'Best Premium Deals & Offers | Global Digital Marketplace',
  description: 'Discover the best premium deals and offers on AI tools, streaming, software, and educational subscriptions. Global access, instant delivery, secure for all regions including US, UK, EU and Asia.',
  keywords: 'best premium deals, chatgpt plus cheap, claude premium, netflix premium globally, adobe acrobat discount, cheap AI tools, global digital subscriptions',
  openGraph: {
    title: 'Top Premium Digital Subscriptions & Tools Deals',
    description: 'Exclusive worldwide discounts on ChatGPT Plus, Claude, Adobe, and more premium software. Secure global payments, instant delivery.',
    type: 'website',
  }
};

export default function Page() {
  return <DealsClientPage />;
}
