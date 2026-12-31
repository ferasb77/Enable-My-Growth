import type { Metadata } from 'next';
import { AutoPaginatePage } from '../../components/autopaginate/AutoPaginatePage';

export const metadata: Metadata = { title: 'AutoPaginate | Capture Multi-Page Web Documents to PDF', description: 'Save full webpages as PDFs or images for free in Chrome. AutoPaginate Personal combines pages across tabs, keeps source links and lets you redact sensitive details.', alternates: { canonical: '/autopaginate' } };
export default function Page() { return <AutoPaginatePage />; }
