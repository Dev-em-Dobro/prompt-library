import { Code, Search, Plus, UserCircle, Sparkles, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onAddPrompt: () => void;
}

export default function Header({ searchQuery, setSearchQuery, onAddPrompt }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full bg-black border-b border-gray-800 shadow-xl">
      <div className="container relative flex h-20 items-center px-4 mx-auto max-w-7xl">
        {/* Logo */}
        <div className="flex items-center space-x-3 group cursor-pointer">
          <div>
            <span className="text-2xl font-bold text-white">DevPrompts</span>
            <p className="text-xs text-gray-400">Sua biblioteca de prompts</p>
          </div>
        </div>
        
        {/* Spacer */}
        <div className="flex-1"></div>
        
        {/* Search Bar */}
        <div className="max-w-md mr-4">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5 z-10" />
            <Input 
              type="text" 
              placeholder="Pesquisar prompts..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="relative pl-12 pr-4 py-3 bg-gray-900 border-gray-700 rounded-full text-white placeholder-gray-500 focus:border-purple-600 focus:ring-2 focus:ring-purple-600/20 transition-all duration-300 w-80"
              data-testid="input-search"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
