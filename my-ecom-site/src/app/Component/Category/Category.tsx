export default function Category({
    categories,
    currentCategory,
    onCategoryChange,
  }: {
    categories: string[];
    currentCategory: string;
    onCategoryChange: (category: string) => void;
  }): React.ReactElement {
    return (
      <div className="flex flex-wrap gap-2 p-4 bg-white dark:bg-gray-900 transition-colors duration-300 rounded-lg shadow-md">
        {categories.map((category, index) => (
          <button
            key={index}
            onClick={() => onCategoryChange(category)}
            className={`h-10 py-2 px-4 rounded-md transition-colors duration-300 
              ${
                category === currentCategory
                  ? "bg-blue-500 text-white dark:bg-blue-600 dark:text-white"
                  : "bg-gray-100 text-blue-500 dark:bg-gray-700 dark:text-blue-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
          >
            {category}
          </button>
        ))}
      </div>
    );
  }
  