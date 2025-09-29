function Logo() {
  return (
    <a href="/">
      <img 
        src="/assets/logo_header.svg" 
        alt="PCP Pal" 
        className="h-8 cursor-pointer"
      />
    </a>
  );
}

function TrustpilotBadge() {
  return (
    <img 
      src="/assets/trustpilot.svg" 
      alt="Trustpilot Rating" 
      className="h-6"
    />
  );
}

function SecureSSLBadge() {
  return (
    <img 
      src="/assets/secure_ssl.svg" 
      alt="Secure SSL Encryption" 
      className="h-6"
    />
  );
}

export default function Header() {
  return (
    <header className="bg-black text-white p-4">
      <nav className="flex items-center justify-between">
        <Logo />
        <aside className="flex items-center gap-3">
          <TrustpilotBadge />
          <SecureSSLBadge />
        </aside>
      </nav>
    </header>
  );
}