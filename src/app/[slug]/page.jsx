import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import InvitationContent from './components/InvitationContent';
import { VALID_SLUGS } from '../lib/constants';
import ImageBackground from './components/ui/ImageBackground';

export async function generateStaticParams() {
  return VALID_SLUGS.map((slug) => ({ slug }));
}

export default function InvitationPage({ params }) {
  const { slug } = params;
  
  if (!VALID_SLUGS.includes(slug)) {
    notFound();
  }

  return (
    <div className="grid grid-cols-6">
      <div className="hidden lg:block lg:col-span-3 xl:col-span-4 relative">
        <ImageBackground />
      </div>
      <div className="col-span-6 lg:col-span-3 xl:col-span-2 bg-amber-200">
        <Suspense fallback={<div>Loading...</div>}>
          <InvitationContent guestName={slug} />
        </Suspense>
      </div>
    </div>
  );
}