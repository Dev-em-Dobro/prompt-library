import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { type Prompt } from "@shared/schema";
import Header from "@/components/header";
import Sidebar from "@/components/sidebar";
import PromptCard from "@/components/prompt-card";
import PromptDetailModal from "@/components/prompt-detail-modal";
import AddPromptModal from "@/components/add-prompt-modal";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Grid, List } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [selectedPrompt, setSelectedPrompt] = useState<Prompt | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("recent");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const { data: prompts = [], isLoading } = useQuery<Prompt[]>({
    queryKey: ["/api/prompts"],
  });

  // Filter and search prompts
  const filteredPrompts = prompts.filter(prompt => {
    const matchesSearch = !searchQuery || 
      prompt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prompt.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prompt.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prompt.language.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(prompt.category);
    const matchesLanguage = selectedLanguages.length === 0 || selectedLanguages.includes(prompt.language);

    return matchesSearch && matchesCategory && matchesLanguage;
  });

  // Sort prompts
  const sortedPrompts = [...filteredPrompts].sort((a, b) => {
    switch (sortBy) {
      case "popular":
        return b.likes - a.likes;
      case "difficulty-easy":
        const difficultyOrder = { "Beginner": 1, "Intermediate": 2, "Advanced": 3 };
        return (difficultyOrder[a.difficulty as keyof typeof difficultyOrder] || 2) - (difficultyOrder[b.difficulty as keyof typeof difficultyOrder] || 2);
      case "difficulty-hard":
        const difficultyOrderDesc = { "Advanced": 1, "Intermediate": 2, "Beginner": 3 };
        return (difficultyOrderDesc[a.difficulty as keyof typeof difficultyOrderDesc] || 2) - (difficultyOrderDesc[b.difficulty as keyof typeof difficultyOrderDesc] || 2);
      default:
        return 0; // Keep original order for "recent"
    }
  });

  return (
    <div className="min-h-screen bg-black">
      <Header 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onAddPrompt={() => setIsAddModalOpen(true)}
      />
      
      <div className="container mx-auto max-w-7xl px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <Sidebar 
            prompts={prompts}
            selectedCategories={selectedCategories}
            setSelectedCategories={setSelectedCategories}
            selectedLanguages={selectedLanguages}
            setSelectedLanguages={setSelectedLanguages}
          />
          
          <main className="flex-1">
            {/* Results Header */}
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-4xl font-bold text-white mb-2">Biblioteca de Prompts para IA</h1>
                <p className="text-gray-400 text-sm" data-testid="text-results-count">
                  🤖 Exibindo {filteredPrompts.length} de {prompts.length} prompts para ChatGPT, Claude e outras IAs
                </p>
              </div>
              <div className="flex items-center space-x-3">
                
                <div className="flex bg-gray-900 rounded-lg p-1 border border-gray-700">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setViewMode("grid")}
                    className={`rounded-md transition-all duration-300 ${viewMode === "grid" ? "bg-purple-600 text-white" : "text-gray-400 hover:text-white"}`}
                    data-testid="button-view-grid"
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setViewMode("list")}
                    className={`rounded-md transition-all duration-300 ml-1 ${viewMode === "list" ? "bg-purple-600 text-white" : "text-gray-400 hover:text-white"}`}
                    data-testid="button-view-list"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Loading State */}
            {isLoading && (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-gray-900 border border-gray-800 rounded-2xl p-6 animate-pulse">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <div className="h-6 w-16 bg-purple-600/20 rounded-full"></div>
                        <div className="h-6 w-20 bg-purple-600/20 rounded-full"></div>
                      </div>
                    </div>
                    <div className="h-6 bg-purple-600/20 rounded mb-2"></div>
                    <div className="h-16 bg-purple-600/20 rounded mb-4"></div>
                    <div className="flex justify-between">
                      <div className="h-4 w-24 bg-purple-600/20 rounded"></div>
                      <div className="h-4 w-16 bg-purple-600/20 rounded"></div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Prompts Grid */}
            {!isLoading && (
              <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" : "space-y-4"}>
                {sortedPrompts.map(prompt => (
                  <PromptCard 
                    key={prompt.id}
                    prompt={prompt}
                    onClick={() => setSelectedPrompt(prompt)}
                    viewMode={viewMode}
                  />
                ))}
              </div>
            )}

            {/* Empty State */}
            {!isLoading && sortedPrompts.length === 0 && (
              <div className="text-center py-16 bg-gray-900 rounded-2xl border border-gray-800">
                <div className="text-6xl mb-4">🔍</div>
                <div className="text-white text-xl mb-2 font-semibold">Nenhum prompt encontrado</div>
                <p className="text-gray-400">Tente ajustar seus filtros ou termos de pesquisa</p>
              </div>
            )}
          </main>
        </div>
      </div>

      {selectedPrompt && (
        <PromptDetailModal 
          prompt={selectedPrompt}
          isOpen={!!selectedPrompt}
          onClose={() => setSelectedPrompt(null)}
        />
      )}

      <AddPromptModal 
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />
    </div>
  );
}
