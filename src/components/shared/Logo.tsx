import Link from 'next/link';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
}

export default function Logo({ className }: LogoProps) {
  return (
    <Link href="/" className={cn("flex flex-col items-center group", className)}>
      <span 
        className="font-headline font-bold tracking-wider text-primary group-hover:text-primary/80 transition-colors" 
        style={{ fontSize: '2rem', lineHeight: '1' }}
      >
        MARLOW
      </span>
      <span 
        className="font-script text-primary group-hover:text-primary/80 transition-colors" 
        style={{ fontSize: '1.25rem', lineHeight: '1', marginTop: '0.25rem' }}
      >
        Collection
      </span>
    </Link>
  );
}
