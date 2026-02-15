export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-paper px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <span className="w-10 h-10 bg-coral rounded-full flex items-center justify-center text-xl animate-pulse">
            🦞
          </span>
          <span className="font-[family-name:var(--font-heading)] font-extrabold text-2xl tracking-tight">
            DaddyClaw
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}
