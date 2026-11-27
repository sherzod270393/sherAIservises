import { storage } from '@/lib/storage';
import { HomeClient } from '@/components/HomeClient';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [cases, offerings] = await Promise.all([
    storage.getCases(true),
    storage.getOfferings(),
  ]);

  return (
    <HomeClient
      initialCases={cases}
      services={offerings.services}
      products={offerings.products}
    />
  );
}
