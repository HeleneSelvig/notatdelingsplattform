'use client';

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/Pagination';
import { cx } from '@/lib/utils';
import { ChevronsLeftIcon, ChevronsRightIcon } from 'lucide-react';
import { useEffect } from 'react';

type PaginationCarouselProps = {
  className?: string;
  pages: number;
  page: number;
  setPage: (value: number) => void;
};

function PaginationCarousel({
  className,
  pages,
  page,
  setPage,
}: PaginationCarouselProps) {
  function handlePageNum(pageNum: number) {
    if (pageNum !== page && pageNum >= 1 && pageNum <= pages) {
      setPage(pageNum);
    }
  }

  // Verify that page is valid
  useEffect(() => {
    if (pages === 0) {
      setPage(0);
    } else if (page < 1) {
      setPage(1);
    } else if (page > pages) {
      setPage(pages);
    }
  }, [page, pages, setPage]);

  // Just a lot of repeated code, probably a better way to do this
  // Will show << < ... 3 4 [5] 6 7 ... > >> with page 5 selected with 9+ pages
  // Will show  << < ... 3 4 [5] 6 7 8 > >>  with page 5 selected with 8 pages

  return (
    <div className={cx('flex flex-col gap-1 text-center', className)}>
      <Pagination>
        <PaginationContent className='gap-1'>
          <PaginationItem>
            <PaginationLink
              className={cx(
                ((page === 0 && pages === 0) || page === 1) &&
                  'cursor-not-allowed opacity-50 hover:bg-transparent',
              )}
              tabIndex={page === 1 ? -1 : 0}
              href='#'
              onClick={() => handlePageNum(1)}
            >
              <ChevronsLeftIcon className='size-4' />
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationPrevious
              className={cx(
                ((page === 0 && pages === 0) || page === 1) &&
                  'cursor-not-allowed select-none opacity-50 hover:bg-transparent',
              )}
              tabIndex={page === 1 ? -1 : 0}
              href='#'
              onClick={() => handlePageNum(page - 1)}
            />
          </PaginationItem>
          {page > 4 && (
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
          )}
          {page === 4 && (
            <PaginationItem>
              <PaginationLink href='#' onClick={() => handlePageNum(page - 3)}>
                {page - 3}
              </PaginationLink>
            </PaginationItem>
          )}
          {page > 2 && (
            <PaginationItem>
              <PaginationLink href='#' onClick={() => handlePageNum(page - 2)}>
                {page - 2}
              </PaginationLink>
            </PaginationItem>
          )}
          {page > 1 && (
            <PaginationItem>
              <PaginationLink href='#' onClick={() => handlePageNum(page - 1)}>
                {page - 1}
              </PaginationLink>
            </PaginationItem>
          )}
          <PaginationItem>
            <PaginationLink className='drop-shadow-md' href='#' isActive>
              {page}
            </PaginationLink>
          </PaginationItem>
          {page < pages && (
            <PaginationItem>
              <PaginationLink href='#' onClick={() => handlePageNum(page + 1)}>
                {page + 1}
              </PaginationLink>
            </PaginationItem>
          )}
          {page < pages - 1 && (
            <PaginationItem>
              <PaginationLink href='#' onClick={() => handlePageNum(page + 2)}>
                {page + 2}
              </PaginationLink>
            </PaginationItem>
          )}
          {page === pages - 3 && (
            <PaginationItem>
              <PaginationLink href='#' onClick={() => handlePageNum(page + 3)}>
                {page + 3}
              </PaginationLink>
            </PaginationItem>
          )}
          {page < pages - 3 && (
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
          )}
          <PaginationItem>
            <PaginationNext
              className={cx(
                page === pages &&
                  'cursor-not-allowed opacity-50 hover:bg-transparent',
              )}
              tabIndex={page === pages ? -1 : 0}
              href='#'
              onClick={() => handlePageNum(page + 1)}
            />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink
              className={cx(
                page === pages &&
                  'cursor-not-allowed opacity-50 hover:bg-transparent',
              )}
              tabIndex={page === pages ? -1 : 0}
              href='#'
              onClick={() => handlePageNum(pages)}
            >
              <ChevronsRightIcon className='size-4' />
            </PaginationLink>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
      <span className='text-muted-foreground text-sm'>
        {pages} side{pages !== 1 && 'r'}
      </span>
    </div>
  );
}

export { PaginationCarousel };
