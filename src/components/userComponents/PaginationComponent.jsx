// components/PaginationComponent.jsx
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
  } from "@/components/ui/pagination";
  
  export const PaginationComponent = ({ currentPage, totalPages, handlePageChange }) => {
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
          {Array.from({ length: totalPages }, (_, index) => (
            <PaginationItem key={index}>
              <PaginationLink
                href="#"
                isActive={currentPage === index + 1}
                onClick={() => handlePageChange(index + 1)}
                data-test={`pagina-${index + 1}`}
              >
                {index + 1}
              </PaginationLink>
            </PaginationItem>
          ))}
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