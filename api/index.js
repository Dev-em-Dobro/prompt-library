// server/app.ts
import express from "express";

// server/storage.ts
import { randomUUID } from "crypto";
var MemStorage = class {
  prompts;
  constructor() {
    this.prompts = /* @__PURE__ */ new Map();
    this.seedData();
  }
  seedData() {
    const samplePrompts = [
      {
        title: "Explicador de Conceitos de Programa\xE7\xE3o",
        description: "Prompt para explicar conceitos de programa\xE7\xE3o de forma did\xE1tica para iniciantes, com exemplos pr\xE1ticos e erros comuns.",
        fullDescription: "Explique o conceito de [conceito] na programa\xE7\xE3o [tecnologia], como se estivesse falando para um iniciante. D\xEA exemplos pr\xE1ticos de quando e como usar, e quais erros comuns evitar.",
        category: "Estudos",
        difficulty: "Simples",
        language: "Educativo",
        estimatedTime: "Resposta m\xE9dia",
        learningObjectives: "Explica\xE7\xF5es did\xE1ticas de conceitos de programa\xE7\xE3o com exemplos pr\xE1ticos e alertas sobre erros comuns.",
        examples: "'Explique o conceito de closures na programa\xE7\xE3o JavaScript, como se estivesse falando para um iniciante. D\xEA exemplos pr\xE1ticos de quando e como usar, e quais erros comuns evitar.'",
        constraints: "Substitua [conceito] pelo conceito que deseja aprender e [tecnologia] pela linguagem/framework espec\xEDfico.",
        likes: 0
      },
      {
        title: "Guia 80/20 para Aprender Tecnologias",
        description: "Prompt para descobrir os 20% de conhecimento essencial que geram 80% dos resultados para conseguir o primeiro emprego.",
        fullDescription: "Qual o 80/20 para eu aprender sobre [tecnologia] para meu primeiro emprego como programador?",
        category: "Estudos",
        difficulty: "Simples",
        language: "Educativo",
        estimatedTime: "Resposta detalhada",
        learningObjectives: "Identificar os fundamentos essenciais de uma tecnologia para acelerar o aprendizado focado no mercado de trabalho.",
        examples: "'Qual o 80/20 para eu aprender sobre React para meu primeiro emprego como programador?'\n'Qual o 80/20 para eu aprender sobre Python para meu primeiro emprego como programador?'",
        constraints: "Substitua [tecnologia] pela linguagem, framework ou \xE1rea que deseja focar.",
        likes: 0
      },
      {
        title: "Debug de Erros de C\xF3digo",
        description: "Prompt para identificar e resolver erros em c\xF3digo, com explica\xE7\xE3o detalhada da causa e solu\xE7\xE3o.",
        fullDescription: "Estou recebendo o seguinte erro no meu c\xF3digo [tecnologia]: [erro]. Aqui est\xE1 o c\xF3digo relevante: [c\xF3digo]. O que pode estar causando esse erro e como posso resolver?",
        category: "Programa\xE7\xE3o",
        difficulty: "Intermedi\xE1rio",
        language: "T\xE9cnico",
        estimatedTime: "Resposta detalhada",
        learningObjectives: "Diagn\xF3stico preciso de erros com explica\xE7\xE3o da causa raiz e solu\xE7\xF5es pr\xE1ticas.",
        examples: "'Estou recebendo o seguinte erro no meu c\xF3digo React: Cannot read property 'map' of undefined. Aqui est\xE1 o c\xF3digo relevante: [seu c\xF3digo]. O que pode estar causando esse erro e como posso resolver?'",
        constraints: "Cole o erro exato e o c\xF3digo relevante para obter diagn\xF3stico preciso.",
        likes: 0
      },
      {
        title: "Gerador de Componentes React",
        description: "Prompt para criar componentes React completos com TypeScript, Tailwind CSS e documenta\xE7\xE3o.",
        fullDescription: "Preciso criar um componente React para [funcionalidade]. Ele deve receber as seguintes props: [props]. O comportamento esperado \xE9 [comportamento]. Mostre o c\xF3digo com TypeScript, estilizado com Tailwind CSS, e com coment\xE1rios explicativos.",
        category: "Programa\xE7\xE3o",
        difficulty: "Intermedi\xE1rio",
        language: "T\xE9cnico",
        estimatedTime: "Resposta detalhada",
        learningObjectives: "Gera\xE7\xE3o de componentes React profissionais com boas pr\xE1ticas, tipagem e estiliza\xE7\xE3o.",
        examples: "'Preciso criar um componente React para um bot\xE3o de loading. Ele deve receber as seguintes props: isLoading, text, onClick. O comportamento esperado \xE9 mostrar um spinner quando isLoading \xE9 true. Mostre o c\xF3digo com TypeScript, estilizado com Tailwind CSS, e com coment\xE1rios explicativos.'",
        constraints: "Descreva claramente a funcionalidade, props necess\xE1rias e comportamento esperado.",
        likes: 0
      },
      {
        title: "Cria\xE7\xE3o de c\xF3digo atrav\xE9s do MCP Server do Figma",
        description: "Prompt para gerar c\xF3digo a partir de frames do Figma usando o MCP Server, com estrutura e linguagens definidas.",
        fullDescription: "Usando o MCP Server do Figma, acesse o frame em [link do frame no figma] e gere o c\xF3digo em [linguagens] seguindo esta estrutura: [Estrutura do elemento]. Mantenha fidelidade visual ao design e use boas pr\xE1ticas.",
        category: "Programa\xE7\xE3o",
        difficulty: "Intermedi\xE1rio",
        language: "T\xE9cnico",
        estimatedTime: "Resposta detalhada",
        learningObjectives: "Gera\xE7\xE3o de c\xF3digo fiel ao design do Figma com estrutura clara e stack definida.",
        examples: "'Usando o MCP Server do Figma, acesse o frame em https://www.figma.com/file/... e gere o c\xF3digo em React + Tailwind seguindo esta estrutura: hero com duas colunas...'",
        constraints: "Informe o link do frame, as linguagens desejadas e a estrutura do elemento.",
        likes: 0
      },
      {
        title: "Padr\xF5es de Projeto Explicados",
        description: "Prompt para aprender padr\xF5es de projeto com implementa\xE7\xF5es pr\xE1ticas e casos de uso reais.",
        fullDescription: "Quais s\xE3o os padr\xF5es de projeto mais comuns em aplica\xE7\xF5es [tecnologia]? Explique como implementar o padr\xE3o [padr\xE3o] em uma aplica\xE7\xE3o real, com exemplos de c\xF3digo e casos de uso.",
        category: "Estudos",
        difficulty: "Avan\xE7ado",
        language: "T\xE9cnico",
        estimatedTime: "Resposta detalhada",
        learningObjectives: "Compreens\xE3o profunda de padr\xF5es de projeto com implementa\xE7\xF5es pr\xE1ticas e contextualizadas.",
        examples: "'Quais s\xE3o os padr\xF5es de projeto mais comuns em aplica\xE7\xF5es React? Explique como implementar o padr\xE3o Observer em uma aplica\xE7\xE3o real, com exemplos de c\xF3digo e casos de uso.'",
        constraints: "Especifique a tecnologia e o padr\xE3o que deseja aprender em detalhes.",
        likes: 0
      },
      {
        title: "Revisor de C\xF3digo IA",
        description: "Prompt para revisar c\xF3digo identificando bugs, problemas de performance e oportunidades de melhoria.",
        fullDescription: "Revise o seguinte c\xF3digo [tecnologia]: [c\xF3digo]. Identifique bugs potenciais, problemas de performance, viola\xE7\xF5es de boas pr\xE1ticas e sugira melhorias com exemplos de c\xF3digo refatorado.",
        category: "Programa\xE7\xE3o",
        difficulty: "Avan\xE7ado",
        language: "T\xE9cnico",
        estimatedTime: "Resposta detalhada",
        learningObjectives: "Code review completo com foco em qualidade, performance e manutenibilidade.",
        examples: "'Revise o seguinte c\xF3digo JavaScript: [seu c\xF3digo]. Identifique bugs potenciais, problemas de performance, viola\xE7\xF5es de boas pr\xE1ticas e sugira melhorias com exemplos de c\xF3digo refatorado.'",
        constraints: "Cole o c\xF3digo completo que deseja revisar para an\xE1lise detalhada.",
        likes: 0
      },
      {
        title: "Criador de Curr\xEDculo Tech",
        description: "Prompt para criar ou melhorar curr\xEDculos focados em vagas de tecnologia.",
        fullDescription: "Ajude-me a criar/melhorar meu curr\xEDculo para a vaga de [cargo]. Minha experi\xEAncia inclui: [experi\xEAncias]. Habilidades t\xE9cnicas: [skills]. Destaque pontos fortes e sugira melhorias no formato e conte\xFAdo.",
        category: "Carreira",
        difficulty: "Simples",
        language: "Profissional",
        estimatedTime: "Resposta detalhada",
        learningObjectives: "Curr\xEDculo otimizado para ATS e recrutadores de tecnologia.",
        examples: "'Ajude-me a criar/melhorar meu curr\xEDculo para a vaga de Desenvolvedor Frontend J\xFAnior. Minha experi\xEAncia inclui: projetos pessoais em React. Habilidades t\xE9cnicas: HTML, CSS, JavaScript, React. Destaque pontos fortes e sugira melhorias no formato e conte\xFAdo.'",
        constraints: "Informe o cargo alvo, experi\xEAncias relevantes e skills t\xE9cnicas.",
        likes: 0
      },
      {
        title: "Prepara\xE7\xE3o para Entrevistas T\xE9cnicas",
        description: "Prompt para simular entrevistas t\xE9cnicas e receber feedback construtivo.",
        fullDescription: "Simule uma entrevista t\xE9cnica para a vaga de [cargo] focada em [tecnologia]. Fa\xE7a perguntas progressivas (f\xE1cil \u2192 dif\xEDcil) e me d\xEA feedback detalhado ap\xF3s cada resposta.",
        category: "Carreira",
        difficulty: "Intermedi\xE1rio",
        language: "Profissional",
        estimatedTime: "Sess\xE3o interativa",
        learningObjectives: "Pr\xE1tica de entrevistas com feedback imediato para melhorar performance.",
        examples: "'Simule uma entrevista t\xE9cnica para a vaga de Desenvolvedor Backend focada em Node.js. Fa\xE7a perguntas progressivas (f\xE1cil \u2192 dif\xEDcil) e me d\xEA feedback detalhado ap\xF3s cada resposta.'",
        constraints: "Especifique o cargo e a tecnologia principal da entrevista.",
        likes: 0
      },
      {
        title: "Explicador de Algoritmos",
        description: "Prompt para entender algoritmos complexos com analogias e visualiza\xE7\xF5es mentais.",
        fullDescription: "Explique o algoritmo [algoritmo] como se eu tivesse 10 anos de idade. Use analogias do dia a dia, depois mostre a implementa\xE7\xE3o em [linguagem] com coment\xE1rios linha por linha.",
        category: "Estudos",
        difficulty: "Intermedi\xE1rio",
        language: "Educativo",
        estimatedTime: "Resposta detalhada",
        learningObjectives: "Compreens\xE3o intuitiva de algoritmos antes da implementa\xE7\xE3o t\xE9cnica.",
        examples: "'Explique o algoritmo de ordena\xE7\xE3o QuickSort como se eu tivesse 10 anos de idade. Use analogias do dia a dia, depois mostre a implementa\xE7\xE3o em Python com coment\xE1rios linha por linha.'",
        constraints: "Informe o algoritmo e a linguagem desejada para a implementa\xE7\xE3o.",
        likes: 0
      },
      {
        title: "Arquiteto de Solu\xE7\xF5es",
        description: "Prompt para projetar arquiteturas de software escal\xE1veis e bem documentadas.",
        fullDescription: "Preciso projetar a arquitetura de um sistema que [descri\xE7\xE3o do sistema]. Considere escalabilidade, manutenibilidade e custo. Sugira stack tecnol\xF3gica, estrutura de pastas, padr\xF5es de projeto e diagramas de arquitetura em texto.",
        category: "Programa\xE7\xE3o",
        difficulty: "Avan\xE7ado",
        language: "T\xE9cnico",
        estimatedTime: "Resposta detalhada",
        learningObjectives: "Design de arquiteturas robustas com trade-offs bem justificados.",
        examples: "'Preciso projetar a arquitetura de um sistema que \xE9 um marketplace de freelancers. Considere escalabilidade, manutenibilidade e custo. Sugira stack tecnol\xF3gica, estrutura de pastas, padr\xF5es de projeto e diagramas de arquitetura em texto.'",
        constraints: "Descreva claramente o problema de neg\xF3cio e requisitos principais.",
        likes: 0
      },
      {
        title: "Tradutor de C\xF3digo entre Linguagens",
        description: "Prompt para converter c\xF3digo de uma linguagem/framework para outro mantendo a l\xF3gica.",
        fullDescription: "Converta o seguinte c\xF3digo de [linguagem origem] para [linguagem destino]: [c\xF3digo]. Mantenha a mesma l\xF3gica, adapte \xE0s idiossincrasias da linguagem destino e explique as principais diferen\xE7as.",
        category: "Programa\xE7\xE3o",
        difficulty: "Intermedi\xE1rio",
        language: "T\xE9cnico",
        estimatedTime: "Resposta m\xE9dia",
        learningObjectives: "Migra\xE7\xE3o de c\xF3digo entre stacks com compreens\xE3o das diferen\xE7as idiom\xE1ticas.",
        examples: "'Converta o seguinte c\xF3digo de Python para JavaScript: [seu c\xF3digo]. Mantenha a mesma l\xF3gica, adapte \xE0s idiossincrasias da linguagem destino e explique as principais diferen\xE7as.'",
        constraints: "Informe as linguagens de origem e destino, e cole o c\xF3digo a converter.",
        likes: 0
      },
      {
        title: "Gerador de Testes Automatizados",
        description: "Prompt para criar testes unit\xE1rios e de integra\xE7\xE3o cobrindo casos de borda.",
        fullDescription: "Crie testes automatizados para o seguinte c\xF3digo [tecnologia]: [c\xF3digo]. Cubra casos felizes, casos de erro e edge cases. Use [framework de teste] e explique cada teste.",
        category: "Programa\xE7\xE3o",
        difficulty: "Intermedi\xE1rio",
        language: "T\xE9cnico",
        estimatedTime: "Resposta detalhada",
        learningObjectives: "Cobertura de testes completa com boas pr\xE1ticas de testing.",
        examples: "'Crie testes automatizados para o seguinte c\xF3digo React: [seu c\xF3digo]. Cubra casos felizes, casos de erro e edge cases. Use Jest e React Testing Library e explique cada teste.'",
        constraints: "Cole o c\xF3digo e especifique o framework de testes desejado.",
        likes: 0
      }
    ];
    samplePrompts.forEach((promptData) => {
      const id = randomUUID();
      const prompt = { ...promptData, id };
      this.prompts.set(id, prompt);
    });
  }
  async getPrompts() {
    return Array.from(this.prompts.values()).sort((a, b) => b.likes - a.likes);
  }
  async getPrompt(id) {
    return this.prompts.get(id);
  }
  async createPrompt(insertPrompt) {
    const id = randomUUID();
    const prompt = { ...insertPrompt, id, likes: 0 };
    this.prompts.set(id, prompt);
    return prompt;
  }
  async updatePrompt(id, updates) {
    const prompt = this.prompts.get(id);
    if (!prompt) return void 0;
    const updatedPrompt = { ...prompt, ...updates };
    this.prompts.set(id, updatedPrompt);
    return updatedPrompt;
  }
  async deletePrompt(id) {
    return this.prompts.delete(id);
  }
  async searchPrompts(query) {
    const lowerQuery = query.toLowerCase();
    return Array.from(this.prompts.values()).filter(
      (prompt) => prompt.title.toLowerCase().includes(lowerQuery) || prompt.description.toLowerCase().includes(lowerQuery) || prompt.category.toLowerCase().includes(lowerQuery) || prompt.language.toLowerCase().includes(lowerQuery)
    );
  }
  async getPromptsByCategory(category) {
    return Array.from(this.prompts.values()).filter(
      (prompt) => prompt.category === category
    );
  }
  async getPromptsByDifficulty(difficulty) {
    return Array.from(this.prompts.values()).filter(
      (prompt) => prompt.difficulty === difficulty
    );
  }
  async getPromptsByLanguage(language) {
    return Array.from(this.prompts.values()).filter(
      (prompt) => prompt.language === language
    );
  }
};
var storage = new MemStorage();

// shared/schema.ts
import { z } from "zod";
var insertPromptSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  fullDescription: z.string().min(1),
  category: z.string().min(1),
  difficulty: z.string().min(1),
  language: z.string().min(1),
  estimatedTime: z.string().min(1),
  learningObjectives: z.string().optional(),
  examples: z.string().optional(),
  constraints: z.string().optional()
});

// server/routes.ts
import { ZodError } from "zod";
function registerRoutes(app2) {
  app2.get("/api/prompts", async (_req, res) => {
    try {
      const prompts = await storage.getPrompts();
      res.json(prompts);
    } catch {
      res.status(500).json({ error: "Failed to fetch prompts" });
    }
  });
  app2.get("/api/prompts/search/:query", async (req, res) => {
    try {
      const prompts = await storage.searchPrompts(req.params.query);
      res.json(prompts);
    } catch {
      res.status(500).json({ error: "Failed to search prompts" });
    }
  });
  app2.get("/api/prompts/category/:category", async (req, res) => {
    try {
      const prompts = await storage.getPromptsByCategory(req.params.category);
      res.json(prompts);
    } catch {
      res.status(500).json({ error: "Failed to fetch prompts by category" });
    }
  });
  app2.get("/api/prompts/difficulty/:difficulty", async (req, res) => {
    try {
      const prompts = await storage.getPromptsByDifficulty(req.params.difficulty);
      res.json(prompts);
    } catch {
      res.status(500).json({ error: "Failed to fetch prompts by difficulty" });
    }
  });
  app2.get("/api/prompts/language/:language", async (req, res) => {
    try {
      const prompts = await storage.getPromptsByLanguage(req.params.language);
      res.json(prompts);
    } catch {
      res.status(500).json({ error: "Failed to fetch prompts by language" });
    }
  });
  app2.get("/api/prompts/:id", async (req, res) => {
    try {
      const prompt = await storage.getPrompt(req.params.id);
      if (!prompt) {
        return res.status(404).json({ error: "Prompt not found" });
      }
      res.json(prompt);
    } catch {
      res.status(500).json({ error: "Failed to fetch prompt" });
    }
  });
  app2.post("/api/prompts", async (req, res) => {
    try {
      const validatedData = insertPromptSchema.parse(req.body);
      const prompt = await storage.createPrompt(validatedData);
      res.status(201).json(prompt);
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({ error: "Invalid prompt data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create prompt" });
    }
  });
  app2.patch("/api/prompts/:id", async (req, res) => {
    try {
      const prompt = await storage.updatePrompt(req.params.id, req.body);
      if (!prompt) {
        return res.status(404).json({ error: "Prompt not found" });
      }
      res.json(prompt);
    } catch {
      res.status(500).json({ error: "Failed to update prompt" });
    }
  });
}

// server/log.ts
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}

// server/app.ts
var app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse;
  const originalResJson = res.json.bind(res);
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson(bodyJson, ...args);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
registerRoutes(app);
app.use((err, _req, res, _next) => {
  const status = err.status || err.statusCode || 500;
  const message = err.message || "Internal Server Error";
  res.status(status).json({ message });
});
var app_default = app;
export {
  app_default as default
};
