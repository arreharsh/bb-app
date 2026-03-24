/**
 * Shared desktop layout wrapper.
 * On desktop (lg+) it centers content in a max-w-7xl container.
 * On mobile it renders children as-is.
 */
export function DesktopContainer({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`lg:max-w-7xl lg:mx-auto lg:px-8 ${className}`}>
      {children}
    </div>
  );
}
