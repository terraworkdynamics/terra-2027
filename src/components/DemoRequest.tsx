'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import ContactForm from '@/components/ContactForm';

const allowed = new Set(['harvest-ai', 'interview-ai', 'clinic-ai', 'news-ai']);

function DemoForm() {
  const params = useSearchParams();
  const product = params?.get('product') ?? '';
  const defaultProduct = allowed.has(product) ? product : '';

  return <ContactForm mode="demo" defaultProduct={defaultProduct} />;
}

export default function DemoRequest() {
  return (
    <Suspense fallback={<ContactForm mode="demo" />}>
      <DemoForm />
    </Suspense>
  );
}
