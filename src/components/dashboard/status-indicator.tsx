import { ArrowUpCircle, ArrowDownCircle } from 'lucide-react';

type StatusIndicatorProps = {
  isAbove: boolean;
};

export function StatusIndicator({ isAbove }: StatusIndicatorProps) {
  if (isAbove) {
    return <ArrowUpCircle className="h-5 w-5 text-accent" />;
  }
  return <ArrowDownCircle className="h-5 w-5 text-destructive" />;
}
