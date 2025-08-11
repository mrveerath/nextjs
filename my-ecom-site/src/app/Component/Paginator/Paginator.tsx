import React, { useEffect } from "react";

export default function Paginator({
  pages,
  currentPage,
  onPageChange,
}: {
  pages: number[];
  currentPage: number;
  onPageChange: (page: number) => void;
}): React.ReactElement {
  const [pageButtons, setPageButtons] = React.useState<number[]>([]);

  useEffect(() => {
    const totalPages = pages.length;
    let start = Math.max(currentPage - 1, 1);
    let end = Math.min(currentPage + 1, totalPages);
    if (currentPage <= 1) {
      setPageButtons([1, 2, 3]);
    } else if (currentPage >= totalPages) {
      setPageButtons([totalPages - 2, totalPages - 1, totalPages]);
    } else {
      setPageButtons([start, currentPage, end]);
    }
  }, [currentPage, pages]);

  return (
    <div className="flex space-x-2">
      {pageButtons.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          style={{ fontWeight: page === currentPage ? "bold" : "normal" }}
          className={`animate-bounce duration-500 h-10 w-10 rounded shadow transition-colors 
            ${
              page === currentPage
                ? "bg-blue-600 text-white dark:bg-blue-600 dark:text-white"
                : "bg-white text-blue-600 dark:bg-gray-800 dark:text-blue-400"
            }`}
        >
          {page}
        </button>
      ))}
    </div>
  );
}
