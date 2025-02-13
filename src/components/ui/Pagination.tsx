import { Link } from '@/components/ui/Link';
import { cx } from '@/lib/utils';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MoreHorizontal,
} from 'lucide-react';
import { type ComponentPropsWithoutRef, forwardRef } from 'react';
const Pagination = ({
  className,
  ...props
}: ComponentPropsWithoutRef<'nav'>) => (
  <nav
    aria-label='pagination'
    className={cx('mx-auto flex w-full justify-center', className)}
    {...props}
  />
);
Pagination.displayName = 'Pagination';

const PaginationContent = forwardRef<
  HTMLUListElement,
  ComponentPropsWithoutRef<'ul'>
>(({ className, ...props }, ref) => (
  <ul
    ref={ref}
    className={cx('flex flex-row items-center gap-1', className)}
    {...props}
  />
));
PaginationContent.displayName = 'PaginationContent';

const PaginationItem = forwardRef<
  HTMLLIElement,
  ComponentPropsWithoutRef<'li'>
>(({ className, ...props }, ref) => (
  <li ref={ref} className={cx('', className)} {...props} />
));
PaginationItem.displayName = 'PaginationItem';

type PaginationLinkProps = {
  isActive?: boolean;
} & ComponentPropsWithoutRef<typeof Link>;

const PaginationLink = ({
  className,
  isActive,
  ...props
}: PaginationLinkProps) => (
  <Link
    aria-current={isActive ? 'page' : undefined}
    variant={isActive ? 'outline' : 'ghost'}
    size='icon'
    className={className}
    {...props}
  />
);
PaginationLink.displayName = 'PaginationLink';

const PaginationPrevious = ({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof PaginationLink>) => (
  <PaginationLink
    aria-label='Gå til forrige side'
    className={cx('gap-1 pl-2.5', className)}
    {...props}
  >
    <ChevronLeftIcon className='h-4 w-4' />
  </PaginationLink>
);
PaginationPrevious.displayName = 'PaginationPrevious';

const PaginationNext = ({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof PaginationLink>) => (
  <PaginationLink
    aria-label='Gå til neste side'
    className={cx('gap-1 pr-2.5', className)}
    {...props}
  >
    <ChevronRightIcon className='h-4 w-4' />
  </PaginationLink>
);
PaginationNext.displayName = 'PaginationNext';

const PaginationEllipsis = ({
  className,
  ...props
}: ComponentPropsWithoutRef<'span'>) => (
  <span
    aria-label='Flere sider'
    className={cx('flex h-9 w-9 items-center justify-center', className)}
    {...props}
  >
    <MoreHorizontal aria-hidden className='h-4 w-4' />
  </span>
);
PaginationEllipsis.displayName = 'PaginationEllipsis';

export {
  Pagination,
  PaginationContent,
  PaginationLink,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
};
