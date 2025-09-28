function Logo() {
  return (
    <h1 className="flex items-center gap-2">
      <span className="text-green-400 text-xl font-bold">✓</span>
      <span className="text-xl font-bold">PCP Pal</span>
    </h1>
  );
}

function TrustBadge() {
  return (
    <span className="flex items-center gap-1 text-xs">
      <span className="w-3 h-3 bg-green-400 rounded-full flex items-center justify-center text-black">
        ✓
      </span>
      SECURE
    </span>
  );
}

function StarRating() {
  return <span className="text-green-400 text-xs">★★★★★</span>;
}

export default function Header() {
  return (
    <header className="bg-black text-white p-4">
      <nav className="flex items-center justify-between">
        <Logo />
        <aside className="flex items-center gap-3">
          <StarRating />
          <TrustBadge />
        </aside>
      </nav>
    </header>
  );
}
