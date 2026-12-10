
import { cn } from "@/lib/utils";
import type { SneakerCondition } from '@/types';
import { Sparkles, Wrench, ShieldAlert, HelpCircle } from 'lucide-react';

interface ConditionIconProps {
  condition: SneakerCondition;
  className?: string;
}

export default function ConditionIcon({ condition, className }: ConditionIconProps) {
  const iconProps = { className: cn("h-4 w-4 inline-block mr-1", className) };
  switch (condition) {
    case 'new':
      return <Sparkles {...iconProps} aria-label="New condition" />;
    case 'refurbished':
      return <Wrench {...iconProps} aria-label="Refurbished condition" />;
    case 'used':
      return <ShieldAlert {...iconProps} aria-label="Used condition" />;
    default:
      return <HelpCircle {...iconProps} aria-label="Unknown condition" />;
  }
}
