// components/PaginationComponent.jsx
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
    PaginationEllipsis,
  } from "@/components/ui/pagination";
  
const getDisplayedPages = (currentPage, totalPages) => {
  const pages = [];
  if (totalPages <= 2) {
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
  } else {
    if (currentPage > 1) {
      pages.push(currentPage - 1);
    }
    pages.push(currentPage);
    if (currentPage < totalPages) {
      pages.push(currentPage + 1);
    }
  }
  return pages;
};

export const PaginationComponent = ({ currentPage, totalPages, handlePageChange }) => {
  const displayedPages = getDisplayedPages(currentPage, totalPages);

  return (
    <Pagination data-test="paginacaoUsuarios">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href="#"
            onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
            data-test="botaoPaginaAnterior"
          />
        </PaginationItem>
        {displayedPages[0] > 1 && (
          <>
            <PaginationItem>
              <PaginationLink
                href="#"
                isActive={currentPage === 1}
                onClick={() => handlePageChange(1)}
                data-test="pagina-1"
              >
                1
              </PaginationLink>
            </PaginationItem>
            {displayedPages[0] > 2 && (
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
            )}
          </>
        )}
        {displayedPages.map((page) => (
          <PaginationItem key={page}>
            <PaginationLink
              href="#"
              isActive={currentPage === page}
              onClick={() => handlePageChange(page)}
              data-test={`pagina-${page}`}
            >
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}
        {displayedPages[displayedPages.length - 1] < totalPages && (
          <>
            {displayedPages[displayedPages.length - 1] < totalPages - 1 && (
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
            )}
            <PaginationItem>
              <PaginationLink
                href="#"
                isActive={currentPage === totalPages}
                onClick={() => handlePageChange(totalPages)}
                data-test={`pagina-${totalPages}`}
              >
                {totalPages}
              </PaginationLink>
            </PaginationItem>
          </>
        )}
        <PaginationItem>
          <PaginationNext
            href="#"
            onClick={() => handlePageChange(Math.min(currentPage + 1, totalPages))}
            data-test="botaoProximaPagina"
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};