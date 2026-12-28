import {
  Pagination as ShadcnPagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/shared/components/ui/pagination";
import { PaginationProps } from "@/shared/types/types";

function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  const getVisiblePages = () => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, index) => index + 1);
    }

    if (currentPage <= 3) {
      return [1, 2, 3, "...", totalPages] as const;
    }

    if (currentPage >= totalPages - 2) {
      return [1, "...", totalPages - 2, totalPages - 1, totalPages] as const;
    }

    return [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages] as const;
  };

  const visiblePages = getVisiblePages();

  return (
    <ShadcnPagination>
      <PaginationContent className="gap-2">
        <PaginationItem>
          <PaginationPrevious
            href="#"
            text=""
            onClick={event => {
              event.preventDefault();
              if (currentPage > 1) onPageChange(currentPage - 1);
            }}
            aria-disabled={currentPage === 1}
            className="border-primary hover:bg-primary/10 size-12 rounded-md border p-0 aria-disabled:pointer-events-none aria-disabled:opacity-40"
          />
        </PaginationItem>

        {visiblePages.map((page, index) => {
          if (page === "...") {
            return (
              <PaginationItem key={`ellipsis-${index}`}>
                <PaginationEllipsis className="size-8" />
              </PaginationItem>
            );
          }

          return (
            <PaginationItem key={page}>
              <PaginationLink
                href="#"
                isActive={currentPage === page}
                onClick={event => {
                  event.preventDefault();
                  onPageChange(page);
                }}
                className="border-primary hover:bg-primary/10 aria-[current=page]:border-primary aria-[current=page]:bg-primary aria-[current=page]:hover:bg-primary size-12 rounded-md border p-0 text-base aria-[current=page]:text-white"
              >
                {page}
              </PaginationLink>
            </PaginationItem>
          );
        })}

        <PaginationItem>
          <PaginationNext
            href="#"
            text=""
            onClick={event => {
              event.preventDefault();
              if (currentPage < totalPages) onPageChange(currentPage + 1);
            }}
            aria-disabled={currentPage === totalPages}
            className="border-primary hover:bg-primary/10 size-12 rounded-md border p-0 aria-disabled:pointer-events-none aria-disabled:opacity-40"
          />
        </PaginationItem>
      </PaginationContent>
    </ShadcnPagination>
  );
}

export { Pagination };
