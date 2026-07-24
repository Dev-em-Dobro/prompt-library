import { type Prompt, type InsertPrompt } from "../shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getPrompts(): Promise<Prompt[]>;
  getPrompt(id: string): Promise<Prompt | undefined>;
  createPrompt(prompt: InsertPrompt): Promise<Prompt>;
  updatePrompt(id: string, updates: Partial<Prompt>): Promise<Prompt | undefined>;
  deletePrompt(id: string): Promise<boolean>;
  searchPrompts(query: string): Promise<Prompt[]>;
  getPromptsByCategory(category: string): Promise<Prompt[]>;
  getPromptsByDifficulty(difficulty: string): Promise<Prompt[]>;
  getPromptsByLanguage(language: string): Promise<Prompt[]>;
}

export class MemStorage implements IStorage {
  private prompts: Map<string, Prompt>;

  constructor() {
    this.prompts = new Map();
    this.seedData();
  }

  private seedData() {
    const samplePrompts: Omit<Prompt, "id">[] = [
      {
        title: "Explicador de Conceitos de Programação",
        description: "Prompt para explicar conceitos de programação de forma didática para iniciantes, com exemplos práticos e erros comuns.",
        fullDescription: "Explique o conceito de [conceito] na programação [tecnologia], como se estivesse falando para um iniciante. Dê exemplos práticos de quando e como usar, e quais erros comuns evitar.",
        category: "Estudos",
        difficulty: "Simples",
        language: "Educativo",
        estimatedTime: "Resposta média",
        learningObjectives: "Explicações didáticas de conceitos de programação com exemplos práticos e alertas sobre erros comuns.",
        examples: "'Explique o conceito de closures na programação JavaScript, como se estivesse falando para um iniciante. Dê exemplos práticos de quando e como usar, e quais erros comuns evitar.'",
        constraints: "Substitua [conceito] pelo conceito que deseja aprender e [tecnologia] pela linguagem/framework específico.",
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
        constraints: "Substitua [tecnologia] pela linguagem, framework ou área que deseja focar.",
        likes: 0
      },
      {
        title: "Debug de Erros de Código",
        description: "Prompt para identificar e resolver erros em código, com explicação detalhada da causa e solução.",
        fullDescription: "Estou recebendo o seguinte erro no meu código [tecnologia]: [erro]. Aqui está o código relevante: [código]. O que pode estar causando esse erro e como posso resolver?",
        category: "Programação",
        difficulty: "Intermediário",
        language: "Técnico",
        estimatedTime: "Resposta detalhada",
        learningObjectives: "Diagnóstico preciso de erros com explicação da causa raiz e soluções práticas.",
        examples: "'Estou recebendo o seguinte erro no meu código React: Cannot read property 'map' of undefined. Aqui está o código relevante: [seu código]. O que pode estar causando esse erro e como posso resolver?'",
        constraints: "Cole o erro exato e o código relevante para obter diagnóstico preciso.",
        likes: 0
      },
      {
        title: "Gerador de Componentes React",
        description: "Prompt para criar componentes React completos com TypeScript, Tailwind CSS e documentação.",
        fullDescription: "Preciso criar um componente React para [funcionalidade]. Ele deve receber as seguintes props: [props]. O comportamento esperado é [comportamento]. Mostre o código com TypeScript, estilizado com Tailwind CSS, e com comentários explicativos.",
        category: "Programação",
        difficulty: "Intermediário",
        language: "Técnico",
        estimatedTime: "Resposta detalhada",
        learningObjectives: "Geração de componentes React profissionais com boas práticas, tipagem e estilização.",
        examples: "'Preciso criar um componente React para um botão de loading. Ele deve receber as seguintes props: isLoading, text, onClick. O comportamento esperado é mostrar um spinner quando isLoading é true. Mostre o código com TypeScript, estilizado com Tailwind CSS, e com comentários explicativos.'",
        constraints: "Descreva claramente a funcionalidade, props necessárias e comportamento esperado.",
        likes: 0
      },
      {
        title: "Criação de código através do MCP Server do Figma",
        description: "Prompt para gerar código a partir de frames do Figma usando o MCP Server, com estrutura e linguagens definidas.",
        fullDescription: "Usando o MCP Server do Figma, acesse o frame em [link do frame no figma] e gere o código em [linguagens] seguindo esta estrutura: [Estrutura do elemento]. Mantenha fidelidade visual ao design e use boas práticas.",
        category: "Programação",
        difficulty: "Intermediário",
        language: "Técnico",
        estimatedTime: "Resposta detalhada",
        learningObjectives: "Geração de código fiel ao design do Figma com estrutura clara e stack definida.",
        examples: "'Usando o MCP Server do Figma, acesse o frame em https://www.figma.com/file/... e gere o código em React + Tailwind seguindo esta estrutura: hero com duas colunas...'",
        constraints: "Informe o link do frame, as linguagens desejadas e a estrutura do elemento.",
        likes: 0
      },
      {
        title: "Padrões de Projeto Explicados",
        description: "Prompt para aprender padrões de projeto com implementações práticas e casos de uso reais.",
        fullDescription: "Quais são os padrões de projeto mais comuns em aplicações [tecnologia]? Explique como implementar o padrão [padrão] em uma aplicação real, com exemplos de código e casos de uso.",
        category: "Estudos",
        difficulty: "Avançado",
        language: "Técnico",
        estimatedTime: "Resposta detalhada",
        learningObjectives: "Compreensão profunda de padrões de projeto com implementações práticas e contextualizadas.",
        examples: "'Quais são os padrões de projeto mais comuns em aplicações React? Explique como implementar o padrão Observer em uma aplicação real, com exemplos de código e casos de uso.'",
        constraints: "Especifique a tecnologia e o padrão que deseja aprender em detalhes.",
        likes: 0
      },
      {
        title: "Revisor de Código IA",
        description: "Prompt para revisar código identificando bugs, problemas de performance e oportunidades de melhoria.",
        fullDescription: "Revise o seguinte código [tecnologia]: [código]. Identifique bugs potenciais, problemas de performance, violações de boas práticas e sugira melhorias com exemplos de código refatorado.",
        category: "Programação",
        difficulty: "Avançado",
        language: "Técnico",
        estimatedTime: "Resposta detalhada",
        learningObjectives: "Code review completo com foco em qualidade, performance e manutenibilidade.",
        examples: "'Revise o seguinte código JavaScript: [seu código]. Identifique bugs potenciais, problemas de performance, violações de boas práticas e sugira melhorias com exemplos de código refatorado.'",
        constraints: "Cole o código completo que deseja revisar para análise detalhada.",
        likes: 0
      },
      {
        title: "Criador de Currículo Tech",
        description: "Prompt para criar ou melhorar currículos focados em vagas de tecnologia.",
        fullDescription: "Ajude-me a criar/melhorar meu currículo para a vaga de [cargo]. Minha experiência inclui: [experiências]. Habilidades técnicas: [skills]. Destaque pontos fortes e sugira melhorias no formato e conteúdo.",
        category: "Carreira",
        difficulty: "Simples",
        language: "Profissional",
        estimatedTime: "Resposta detalhada",
        learningObjectives: "Currículo otimizado para ATS e recrutadores de tecnologia.",
        examples: "'Ajude-me a criar/melhorar meu currículo para a vaga de Desenvolvedor Frontend Júnior. Minha experiência inclui: projetos pessoais em React. Habilidades técnicas: HTML, CSS, JavaScript, React. Destaque pontos fortes e sugira melhorias no formato e conteúdo.'",
        constraints: "Informe o cargo alvo, experiências relevantes e skills técnicas.",
        likes: 0
      },
      {
        title: "Preparação para Entrevistas Técnicas",
        description: "Prompt para simular entrevistas técnicas e receber feedback construtivo.",
        fullDescription: "Simule uma entrevista técnica para a vaga de [cargo] focada em [tecnologia]. Faça perguntas progressivas (fácil → difícil) e me dê feedback detalhado após cada resposta.",
        category: "Carreira",
        difficulty: "Intermediário",
        language: "Profissional",
        estimatedTime: "Sessão interativa",
        learningObjectives: "Prática de entrevistas com feedback imediato para melhorar performance.",
        examples: "'Simule uma entrevista técnica para a vaga de Desenvolvedor Backend focada em Node.js. Faça perguntas progressivas (fácil → difícil) e me dê feedback detalhado após cada resposta.'",
        constraints: "Especifique o cargo e a tecnologia principal da entrevista.",
        likes: 0
      },
      {
        title: "Explicador de Algoritmos",
        description: "Prompt para entender algoritmos complexos com analogias e visualizações mentais.",
        fullDescription: "Explique o algoritmo [algoritmo] como se eu tivesse 10 anos de idade. Use analogias do dia a dia, depois mostre a implementação em [linguagem] com comentários linha por linha.",
        category: "Estudos",
        difficulty: "Intermediário",
        language: "Educativo",
        estimatedTime: "Resposta detalhada",
        learningObjectives: "Compreensão intuitiva de algoritmos antes da implementação técnica.",
        examples: "'Explique o algoritmo de ordenação QuickSort como se eu tivesse 10 anos de idade. Use analogias do dia a dia, depois mostre a implementação em Python com comentários linha por linha.'",
        constraints: "Informe o algoritmo e a linguagem desejada para a implementação.",
        likes: 0
      },
      {
        title: "Arquiteto de Soluções",
        description: "Prompt para projetar arquiteturas de software escaláveis e bem documentadas.",
        fullDescription: "Preciso projetar a arquitetura de um sistema que [descrição do sistema]. Considere escalabilidade, manutenibilidade e custo. Sugira stack tecnológica, estrutura de pastas, padrões de projeto e diagramas de arquitetura em texto.",
        category: "Programação",
        difficulty: "Avançado",
        language: "Técnico",
        estimatedTime: "Resposta detalhada",
        learningObjectives: "Design de arquiteturas robustas com trade-offs bem justificados.",
        examples: "'Preciso projetar a arquitetura de um sistema que é um marketplace de freelancers. Considere escalabilidade, manutenibilidade e custo. Sugira stack tecnológica, estrutura de pastas, padrões de projeto e diagramas de arquitetura em texto.'",
        constraints: "Descreva claramente o problema de negócio e requisitos principais.",
        likes: 0
      },
      {
        title: "Tradutor de Código entre Linguagens",
        description: "Prompt para converter código de uma linguagem/framework para outro mantendo a lógica.",
        fullDescription: "Converta o seguinte código de [linguagem origem] para [linguagem destino]: [código]. Mantenha a mesma lógica, adapte às idiossincrasias da linguagem destino e explique as principais diferenças.",
        category: "Programação",
        difficulty: "Intermediário",
        language: "Técnico",
        estimatedTime: "Resposta média",
        learningObjectives: "Migração de código entre stacks com compreensão das diferenças idiomáticas.",
        examples: "'Converta o seguinte código de Python para JavaScript: [seu código]. Mantenha a mesma lógica, adapte às idiossincrasias da linguagem destino e explique as principais diferenças.'",
        constraints: "Informe as linguagens de origem e destino, e cole o código a converter.",
        likes: 0
      },
      {
        title: "Gerador de Testes Automatizados",
        description: "Prompt para criar testes unitários e de integração cobrindo casos de borda.",
        fullDescription: "Crie testes automatizados para o seguinte código [tecnologia]: [código]. Cubra casos felizes, casos de erro e edge cases. Use [framework de teste] e explique cada teste.",
        category: "Programação",
        difficulty: "Intermediário",
        language: "Técnico",
        estimatedTime: "Resposta detalhada",
        learningObjectives: "Cobertura de testes completa com boas práticas de testing.",
        examples: "'Crie testes automatizados para o seguinte código React: [seu código]. Cubra casos felizes, casos de erro e edge cases. Use Jest e React Testing Library e explique cada teste.'",
        constraints: "Cole o código e especifique o framework de testes desejado.",
        likes: 0
      }
    ];

    samplePrompts.forEach((promptData) => {
      const id = randomUUID();
      const prompt: Prompt = { ...promptData, id };
      this.prompts.set(id, prompt);
    });
  }

  async getPrompts(): Promise<Prompt[]> {
    return Array.from(this.prompts.values()).sort((a, b) => b.likes - a.likes);
  }

  async getPrompt(id: string): Promise<Prompt | undefined> {
    return this.prompts.get(id);
  }

  async createPrompt(insertPrompt: InsertPrompt): Promise<Prompt> {
    const id = randomUUID();
    const prompt: Prompt = { ...insertPrompt, id, likes: 0 };
    this.prompts.set(id, prompt);
    return prompt;
  }

  async updatePrompt(id: string, updates: Partial<Prompt>): Promise<Prompt | undefined> {
    const prompt = this.prompts.get(id);
    if (!prompt) return undefined;

    const updatedPrompt = { ...prompt, ...updates };
    this.prompts.set(id, updatedPrompt);
    return updatedPrompt;
  }

  async deletePrompt(id: string): Promise<boolean> {
    return this.prompts.delete(id);
  }

  async searchPrompts(query: string): Promise<Prompt[]> {
    const lowerQuery = query.toLowerCase();
    return Array.from(this.prompts.values()).filter(
      (prompt) =>
        prompt.title.toLowerCase().includes(lowerQuery) ||
        prompt.description.toLowerCase().includes(lowerQuery) ||
        prompt.category.toLowerCase().includes(lowerQuery) ||
        prompt.language.toLowerCase().includes(lowerQuery),
    );
  }

  async getPromptsByCategory(category: string): Promise<Prompt[]> {
    return Array.from(this.prompts.values()).filter(
      (prompt) => prompt.category === category,
    );
  }

  async getPromptsByDifficulty(difficulty: string): Promise<Prompt[]> {
    return Array.from(this.prompts.values()).filter(
      (prompt) => prompt.difficulty === difficulty,
    );
  }

  async getPromptsByLanguage(language: string): Promise<Prompt[]> {
    return Array.from(this.prompts.values()).filter(
      (prompt) => prompt.language === language,
    );
  }
}

export const storage = new MemStorage();
