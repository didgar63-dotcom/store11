import Link from 'next/link';

export default function Home() {
  return (
    <main style={{padding: 24, fontFamily: 'ui-sans-serif, system-ui'}}>
      <h1>Welcome to the Luxe Boutique Demo</h1>
      <ul>
        <li><Link href="/catalog">Catalog</Link></li>
        <li><Link href="/signin">Sign in</Link></li>
        <li><Link href="/admin">Admin</Link></li>
        <li><a href="/api/health">/api/health</a></li>
      </ul>
      <p>This build is Pages Router + iron-session v8 + Prisma/SQLite. Deploy-ready for Vercel.</p>
    </main>
  );
}
