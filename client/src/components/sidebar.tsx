import { type Prompt } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";

interface SidebarProps {
  prompts: Prompt[];
  selectedCategories: string[];
  setSelectedCategories: (categories: string[]) => void;
  selectedLanguages: string[];
  setSelectedLanguages: (languages: string[]) => void;
}

export default function Sidebar({
  prompts,
  selectedCategories,
  setSelectedCategories,
  selectedLanguages,
  setSelectedLanguages,
}: SidebarProps) {
  // Calculate counts
  const categoryCounts = prompts.reduce((acc, prompt) => {
    acc[prompt.category] = (acc[prompt.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);


  const languageCounts = prompts.reduce((acc, prompt) => {
    acc[prompt.language] = (acc[prompt.language] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const categories = Object.keys(categoryCounts);
  const languages = Object.keys(languageCounts);

  const handleCategoryChange = (category: string, checked: boolean) => {
    if (checked) {
      setSelectedCategories([...selectedCategories, category]);
    } else {
      setSelectedCategories(selectedCategories.filter(c => c !== category));
    }
  };


  const handleLanguageChange = (language: string, checked: boolean) => {
    if (checked) {
      setSelectedLanguages([...selectedLanguages, language]);
    } else {
      setSelectedLanguages(selectedLanguages.filter(l => l !== language));
    }
  };


  return (
    <aside className="lg:w-64 flex-shrink-0">
      <Card className="p-6 space-y-6 bg-gray-900 border border-gray-800">
        {/* Categories */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Categorias</h3>
          <div className="space-y-2">
            {categories.map(category => (
              <label key={category} className="flex items-center space-x-3 cursor-pointer group">
                <Checkbox 
                  checked={selectedCategories.includes(category)}
                  onCheckedChange={(checked) => handleCategoryChange(category, !!checked)}
                  data-testid={`checkbox-category-${category.toLowerCase().replace(/\s+/g, '-')}`}
                />
                <span className="text-sm text-gray-400 group-hover:text-white transition-colors flex-1">
                  {category}
                </span>
                <span className="text-xs bg-gray-800 text-gray-400 px-2 py-1 rounded-full border border-gray-700">
                  {categoryCounts[category] || 0}
                </span>
              </label>
            ))}
          </div>
        </div>


        {/* Programming Language */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Tipo de Conteúdo</h3>
          <div className="space-y-2">
            {languages.map(language => (
              <label key={language} className="flex items-center space-x-3 cursor-pointer group">
                <Checkbox 
                  checked={selectedLanguages.includes(language)}
                  onCheckedChange={(checked) => handleLanguageChange(language, !!checked)}
                  data-testid={`checkbox-language-${language.toLowerCase().replace(/\s+/g, '-')}`}
                />
                <span className="text-sm text-gray-400 group-hover:text-white transition-colors">
                  {language}
                </span>
              </label>
            ))}
          </div>
        </div>
      </Card>
    </aside>
  );
}
