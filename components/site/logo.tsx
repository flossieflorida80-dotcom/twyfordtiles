import Link from 'next/link'
import Image from 'next/image'
import { cn } from '@/lib/utils'

export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <Link
      href="/"
      className={cn('group inline-flex items-center gap-3', className)}
      aria-label="Twyford Tiles Kenya — home"
    >
      <div className="relative h-10 w-auto min-w-[120px]">
        <Image
          src="/logo images.png"
          alt="Twyford Tiles Kenya Logo"
          fill
          className="object-contain"
          priority
        />
      </div>
    </Link>
  )
}
