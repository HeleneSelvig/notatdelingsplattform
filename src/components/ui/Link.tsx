import { Button, type buttonVariants } from '@/components/ui/Button';
import type { VariantProps } from '@/lib/utils';
import LinkPrimitive from 'next/link';

type ExternalLinkProps = React.ComponentPropsWithoutRef<typeof LinkPrimitive> &
  VariantProps<typeof buttonVariants>;

function Link({
  className,
  variant = 'link',
  size = 'none',
  ...props
}: ExternalLinkProps) {
  return (
    <Button className={className} variant={variant} size={size} asChild>
      <LinkPrimitive {...props} />
    </Button>
  );
}

export { Link };
