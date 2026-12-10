import { copy } from '@/lib/copy';

export default function Home() {
  return (
    <main>
      <h1>{copy.storeName}</h1>
      <p>{copy.tagline}</p>
    </main>
  );
}
