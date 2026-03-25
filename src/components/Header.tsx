import { Link } from '@tanstack/react-router'

export function Header() {
  return (
    <header className="border-b px-6 py-4 flex items-center justify-between">
      <Link to="/" className="text-xl font-bold tracking-tight">
        Product Company
      </Link>
      <nav className="flex gap-6 text-sm">
        <Link to="/" className="hover:underline underline-offset-4">
          Products
        </Link>
      </nav>
    </header>
  )
}
