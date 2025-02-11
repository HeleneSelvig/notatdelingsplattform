'use client';

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/Pagination';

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
  function handlePrevious() {
    if (page > 1) {
      setPage(page - 1);
    }
  }

  function handleNext() {
    if (page < pages) {
      setPage(page + 1);
    }
  }

  return (
    <Pagination className={className}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href='#' onClick={handlePrevious} />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href='#' onClick={handleNext} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

export { PaginationCarousel };
