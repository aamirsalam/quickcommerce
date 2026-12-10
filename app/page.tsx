import { copy } from '@/lib/copy';

export default function Home() {
  return (
    <div className="container page">
      <h1 className="page-title">{copy.tagline}</h1>
    </div>
  );
}
