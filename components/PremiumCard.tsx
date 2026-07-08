import { cn } from "@/lib/utils";

interface PremiumCardProps {
  className?: string;
  hover?: boolean;
  children: React.ReactNode;
}

export default function PremiumCard({
  className,
  hover = true,
  children,
}: PremiumCardProps) {
  return (
    <div
      className={cn(
        "card-premium p-6 sm:p-7",
        hover && "card-premium-hover",
        className
      )}
    >
      {children}
    </div>
  );
}
