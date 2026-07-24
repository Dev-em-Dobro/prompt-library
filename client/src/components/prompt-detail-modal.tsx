import { type Prompt } from "@shared/schema";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Copy, Check } from "lucide-react";
import { useState, useEffect } from "react";

interface PromptDetailModalProps {
  prompt: Prompt;
  isOpen: boolean;
  onClose: () => void;
}

export default function PromptDetailModal({ prompt, isOpen, onClose }: PromptDetailModalProps) {
  const [userConcept, setUserConcept] = useState("");
  const [userTechnology, setUserTechnology] = useState("");
  const [userError, setUserError] = useState("");
  const [userCode, setUserCode] = useState("");
  const [figmaLink, setFigmaLink] = useState("");
  const [figmaStructure, setFigmaStructure] = useState("");
  const [figmaLanguages, setFigmaLanguages] = useState("");
  const [copied, setCopied] = useState(false);

  const isConceptExplainer = prompt.title === "Explicador de Conceitos de Programação";
  const is8020Guide = prompt.title === "Guia 80/20 para Aprender Tecnologias";
  const isDebugGuide = prompt.title === "Debug de Erros de Código";
  const isFigmaMCP = prompt.title === "Criação de código através do MCP Server do Figma";

  useEffect(() => {
    if (!isOpen) {
      setUserConcept("");
      setUserTechnology("");
      setUserError("");
      setUserCode("");
      setFigmaLink("");
      setFigmaStructure("");
      setFigmaLanguages("");
      setCopied(false);
    }
  }, [isOpen]);

  const generateFinalPrompt = () => {
    if (isConceptExplainer && userConcept && userTechnology) {
      return prompt.fullDescription
        .replace("[conceito]", userConcept)
        .replace("[tecnologia]", userTechnology);
    } else if (is8020Guide && userTechnology) {
      return prompt.fullDescription
        .replace("[tecnologia]", userTechnology);
    } else if (isDebugGuide && userTechnology && userError && userCode) {
      return prompt.fullDescription
        .replace("[tecnologia]", userTechnology)
        .replace("[erro]", userError)
        .replace("[código]", userCode);
    } else if (isFigmaMCP && figmaLink && figmaStructure && figmaLanguages) {
      return prompt.fullDescription
        .replaceAll("[linguagens]", figmaLanguages)
        .replace("[link do frame no figma]", figmaLink)
        .replace("[Estrutura do elemento]", figmaStructure);
    }
    return prompt.fullDescription;
  };

  const handleCopyPrompt = async () => {
    const promptToCopy = generateFinalPrompt();
    try {
      await navigator.clipboard.writeText(promptToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Erro ao copiar:', err);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" data-testid="modal-prompt-detail">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-foreground">
            {prompt.title}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">

          <div>
            <h3 className="text-lg font-semibold mb-3 text-white">Descrição do Prompt</h3>
            <div className="prose prose-sm max-w-none text-muted-foreground">
              <div className="whitespace-pre-wrap">
                {((isConceptExplainer && userConcept && userTechnology) || 
                  (is8020Guide && userTechnology) || 
                  (isDebugGuide && userTechnology && userError && userCode) ||
                  (isFigmaMCP && figmaLink && figmaStructure && figmaLanguages)) ? 
                  generateFinalPrompt() : prompt.fullDescription}
              </div>
            </div>
          </div>

          {isConceptExplainer && (
            <div className="bg-muted/50 rounded-lg p-4 border border-border/50">
              <h3 className="text-lg font-semibold mb-3 text-white">Personalize seu prompt</h3>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="concept" className="text-sm font-medium text-muted-foreground">
                    Que conceito você quer aprender?
                  </Label>
                  <Input
                    id="concept"
                    value={userConcept}
                    onChange={(e) => setUserConcept(e.target.value)}
                    placeholder="Ex: closures, promises, recursão..."
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="technology" className="text-sm font-medium text-muted-foreground">
                    Em qual tecnologia/linguagem?
                  </Label>
                  <Input
                    id="technology"
                    value={userTechnology}
                    onChange={(e) => setUserTechnology(e.target.value)}
                    placeholder="Ex: JavaScript, Python, React..."
                    className="mt-1"
                  />
                </div>
                {userConcept && userTechnology && (
                  <Button 
                    onClick={handleCopyPrompt}
                    className={`w-full transition-colors ${copied ? 'bg-green-600 hover:bg-green-700' : ''}`}
                  >
                    {copied ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
                    {copied ? "Prompt Copiado!" : "Copiar Prompt Personalizado"}
                  </Button>
                )}
              </div>
            </div>
          )}

          {is8020Guide && (
            <div className="bg-muted/50 rounded-lg p-4 border border-border/50">
              <h3 className="text-lg font-semibold mb-3 text-white">Personalize seu prompt</h3>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="technology-8020" className="text-sm font-medium text-muted-foreground">
                    Qual tecnologia você quer aprender?
                  </Label>
                  <Input
                    id="technology-8020"
                    value={userTechnology}
                    onChange={(e) => setUserTechnology(e.target.value)}
                    placeholder="Ex: React, Python, Node.js, Machine Learning..."
                    className="mt-1"
                  />
                </div>
                {userTechnology && (
                  <Button 
                    onClick={handleCopyPrompt}
                    className={`w-full transition-colors ${copied ? 'bg-green-600 hover:bg-green-700' : ''}`}
                  >
                    {copied ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
                    {copied ? "Prompt Copiado!" : "Copiar Prompt Personalizado"}
                  </Button>
                )}
              </div>
            </div>
          )}

          {isDebugGuide && (
            <div className="bg-muted/50 rounded-lg p-4 border border-border/50">
              <h3 className="text-lg font-semibold mb-3 text-white">Personalize seu prompt</h3>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="technology-debug" className="text-sm font-medium text-muted-foreground">
                    Em qual tecnologia/linguagem está o erro?
                  </Label>
                  <Input
                    id="technology-debug"
                    value={userTechnology}
                    onChange={(e) => setUserTechnology(e.target.value)}
                    placeholder="Ex: JavaScript, Python, React, Node.js..."
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="error-message" className="text-sm font-medium text-muted-foreground">
                    Qual é a mensagem de erro?
                  </Label>
                  <Input
                    id="error-message"
                    value={userError}
                    onChange={(e) => setUserError(e.target.value)}
                    placeholder="Ex: Cannot read property 'map' of undefined"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="code" className="text-sm font-medium text-muted-foreground">
                    Cole seu código aqui:
                  </Label>
                  <Textarea
                    id="code"
                    value={userCode}
                    onChange={(e) => setUserCode(e.target.value)}
                    placeholder="Cole o código que está gerando o erro..."
                    className="mt-1 min-h-[120px] font-mono text-sm"
                  />
                </div>
                {userTechnology && userError && userCode && (
                  <Button 
                    onClick={handleCopyPrompt}
                    className={`w-full transition-colors ${copied ? 'bg-green-600 hover:bg-green-700' : ''}`}
                  >
                    {copied ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
                    {copied ? "Prompt Copiado!" : "Copiar Prompt Personalizado"}
                  </Button>
                )}
              </div>
            </div>
          )}

          {isFigmaMCP && (
            <div className="bg-muted/50 rounded-lg p-4 border border-border/50">
              <h3 className="text-lg font-semibold mb-3 text-white">Personalize seu prompt</h3>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="figma-link" className="text-sm font-medium text-muted-foreground">
                    Qual o link do frame no Figma?
                  </Label>
                  <Input
                    id="figma-link"
                    value={figmaLink}
                    onChange={(e) => setFigmaLink(e.target.value)}
                    placeholder="Ex: https://www.figma.com/file/..."
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="figma-languages" className="text-sm font-medium text-muted-foreground">
                    Linguagens
                  </Label>
                  <Input
                    id="figma-languages"
                    value={figmaLanguages}
                    onChange={(e) => setFigmaLanguages(e.target.value)}
                    placeholder="Ex: HTML e CSS, React, Vue.js..."
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="figma-structure" className="text-sm font-medium text-muted-foreground">
                    Qual a estrutura do elemento que quer criar?
                  </Label>
                  <Textarea
                    id="figma-structure"
                    value={figmaStructure}
                    onChange={(e) => setFigmaStructure(e.target.value)}
                    placeholder="Ex: Uma section com layout de duas colunas, coluna esquerda com badge, título h1, descrição e botão CTA. Coluna direita com imagem..."
                    className="mt-1 min-h-[120px]"
                  />
                </div>
                {figmaLink && figmaStructure && figmaLanguages && (
                  <Button 
                    onClick={handleCopyPrompt}
                    className={`w-full transition-colors ${copied ? 'bg-green-600 hover:bg-green-700' : ''}`}
                  >
                    {copied ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
                    {copied ? "Prompt Copiado!" : "Copiar Prompt Personalizado"}
                  </Button>
                )}
              </div>
            </div>
          )}

          {prompt.examples && (
            <div>
              <h3 className="text-lg font-semibold mb-3 text-white">Exemplos de Uso</h3>
              <div className="bg-muted rounded-lg p-4 font-mono text-sm">
                <div className="whitespace-pre-wrap text-muted-foreground">
                  {prompt.examples}
                </div>
              </div>
            </div>
          )}

          {prompt.constraints && (
            <div>
              <h3 className="text-lg font-semibold mb-3 text-white">Considerações</h3>
              <div className="text-muted-foreground text-sm whitespace-pre-wrap">
                {prompt.constraints}
              </div>
            </div>
          )}

          {prompt.learningObjectives && (
            <div>
              <h3 className="text-lg font-semibold mb-3 text-white">Resultados Esperados</h3>
              <div className="text-muted-foreground text-sm whitespace-pre-wrap">
                {prompt.learningObjectives}
              </div>
            </div>
          )}

        </div>
      </DialogContent>
    </Dialog>
  );
}
