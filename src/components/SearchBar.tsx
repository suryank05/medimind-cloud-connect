import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface SearchBarProps {
  onSearch?: (query: string) => void;
}

const SearchBar = ({ onSearch }: SearchBarProps) => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get("search") as string;
    onSearch?.(query);
  };

  return (
    <form onSubmit={handleSubmit} className="relative max-w-2xl mx-auto">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
      <Input 
        type="text"
        name="search"
        placeholder="Search for medicines, health products..." 
        className="pl-12 pr-4 py-6 text-lg rounded-full border-2 shadow-lg"
      />
      <Button 
        type="submit"
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full px-8"
      >
        Search
      </Button>
    </form>
  );
};

export default SearchBar;
