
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



function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const getVisiblePages = () => {
    if (totalPages <= 5) {
      return Array.from(
        { length: totalPages },
        (_, index) => totalPages - index,
      );
    }

    if (currentPage <= 3) {
      return [totalPages, "...", 3, 2, 1] as const;
    }

    if (currentPage >= totalPages - 2) {
      return [
        totalPages,
        totalPages - 1,
        totalPages - 2,
        "...",
        1,
      ] as const;
    }

    return [
      totalPages,
      "...",
      currentPage + 1,
      currentPage,
      currentPage - 1,
      "...",
      1,
    ] as const;
  };

  const visiblePages = getVisiblePages();

  return (
    <ShadcnPagination>
      <PaginationContent className="gap-2">
        <PaginationItem>
          <PaginationPrevious
            href="#"
            text=""
            onClick={(event) => {
              event.preventDefault();
              if (currentPage > 1) onPageChange(currentPage - 1);
            }}
            aria-disabled={currentPage === 1}
            className="size-12 rounded-md border border-primary p-0 hover:bg-primary/10 aria-disabled:pointer-events-none aria-disabled:opacity-40"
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
                onClick={(event) => {
                  event.preventDefault();
                  onPageChange(page);
                }}
                className="size-12 rounded-md border border-primary p-0 text-base hover:bg-primary/10 aria-[current=page]:border-primary aria-[current=page]:bg-primary aria-[current=page]:text-white aria-[current=page]:hover:bg-primary"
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
            onClick={(event) => {
              event.preventDefault();
              if (currentPage < totalPages) onPageChange(currentPage + 1);
            }}
            aria-disabled={currentPage === totalPages}
            className="size-12 rounded-md border border-primary p-0 hover:bg-primary/10 aria-disabled:pointer-events-none aria-disabled:opacity-40"
          />
        </PaginationItem>
      </PaginationContent>
    </ShadcnPagination>
  );
}

export { Pagination };