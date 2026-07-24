import { type Prompt } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Code } from "lucide-react";

interface PromptCardProps {
  prompt: Prompt;
  onClick: () => void;
  viewMode: "grid" | "list";
}

export default function PromptCard({ prompt, onClick, viewMode }: PromptCardProps) {



  if (viewMode === "list") {
    return (
      <Card className="p-6 bg-gray-900 border border-gray-800 hover:border-gray-700 hover:shadow-xl transition-all duration-300 cursor-pointer group hover:scale-[1.02] hover:bg-gray-800" onClick={onClick} data-testid={`card-prompt-${prompt.id}`}>
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors">
              {prompt.title}
            </h3>
            <p className="text-sm text-gray-400 line-clamp-3">
              {prompt.description}
            </p>
          </div>
          <div className="flex items-center space-x-4 ml-6">
            <div className="text-xs text-gray-400 flex items-center">
              <Code className="mr-1 h-3 w-3" />
              {prompt.language}
            </div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="relative p-6 bg-gray-900 border border-gray-800 hover:border-gray-700 hover:shadow-xl transition-all duration-300 cursor-pointer group hover:scale-[1.02] hover:bg-gray-800 overflow-hidden" onClick={onClick} data-testid={`card-prompt-${prompt.id}`}>
      <div className="flex items-start justify-between mb-4">
      </div>
      
      <h3 className="relative text-lg font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors">
        {prompt.title}
      </h3>
      
      <p className="relative text-sm text-gray-400 mb-4 line-clamp-3">
        {prompt.description}
      </p>
      
      <div className="relative flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center space-x-4">
        </div>
        <span className="flex items-center bg-gray-800 px-2 py-1 rounded-full border border-gray-700">
          <Code className="mr-1 h-3 w-3" />
          {prompt.language}
        </span>
      </div>
    </Card>
  );
}
