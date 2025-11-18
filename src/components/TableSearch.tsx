import { useState, useCallback, useEffect } from "react";
import { Search, X } from "lucide-react";
import { cn } from "../lib/utils";
import { Button } from "./ui/button";

interface TableSearchProps {
  onSearch?: (value: string) => void;
  placeholder?: string;
  className?: string;
  debounceMs?: number;
  initialValue?: string;
}

const TableSearch = ({ 
  onSearch, 
  placeholder = "Ara...",
  className,
  debounceMs = 300,
  initialValue = "" 
}: TableSearchProps) => {
  const [searchValue, setSearchValue] = useState(initialValue);
  const [isFocused, setIsFocused] = useState(false);

  const debouncedSearch = useCallback((value: string) => {
    const handler = setTimeout(() => {
      onSearch?.(value);
    }, debounceMs);

    return () => {
      clearTimeout(handler);
    };
  }, [onSearch, debounceMs]);

  useEffect(() => {
    const cleanup = debouncedSearch(searchValue);
    return cleanup;
  }, [searchValue, debouncedSearch]);

  const handleClear = () => {
    setSearchValue("");
    onSearch?.("");
  };

  return (
    <div 
      className={cn(
        "w-full md:w-auto flex items-center gap-2 text-sm rounded-lg",
        "ring-1 ring-gray-300 px-3 py-2 transition-all duration-200",
        "bg-white/50 backdrop-blur-sm",
        isFocused && "ring-2 ring-purple-500 shadow-sm",
        className
      )}
    >
      <Search 
        className="h-4 w-4 text-gray-500 flex-shrink-0" 
      />
      <input
        type="text"
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={placeholder}
        className="w-[250px] p-0.5 bg-transparent outline-none placeholder:text-gray-400"
      />
      {searchValue && (
        <Button
          variant="ghost"
          size="icon"
          onClick={handleClear}
          className="h-5 w-5 p-0 hover:bg-gray-100 rounded-full"
        >
          <X className="h-3 w-3 text-gray-500" />
        </Button>
      )}
    </div>
  );
};

export default TableSearch;