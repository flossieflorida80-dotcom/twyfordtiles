import Link from 'next/link'
import Image from 'next/image'
import { cn } from '@/lib/utils'

export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <Link
      href="/"
      className={cn('group inline-flex items-center', className)}
      aria-label="Twyford Tiles Kenya — home"
    >
      <div className="relative h-8 w-auto min-w-[100px] md:h-10 md:min-w-[120px]">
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
