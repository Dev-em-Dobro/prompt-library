import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertPromptSchema, type InsertPrompt } from "@shared/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface AddPromptModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddPromptModal({ isOpen, onClose }: AddPromptModalProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<InsertPrompt>({
    resolver: zodResolver(insertPromptSchema),
    defaultValues: {
      title: "",
      description: "",
      fullDescription: "",
      category: "",
      difficulty: "",
      language: "",
      estimatedTime: "",
      learningObjectives: "",
      examples: "",
      constraints: "",
    },
  });

  const createPromptMutation = useMutation({
    mutationFn: async (data: InsertPrompt) => {
      return apiRequest("POST", "/api/prompts", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/prompts"] });
      toast({
        title: "Sucesso",
        description: "Prompt criado com sucesso!",
      });
      form.reset();
      onClose();
    },
    onError: (error) => {
      toast({
        title: "Erro",
        description: "Falha ao criar prompt. Por favor, tente novamente.",
        variant: "destructive",
      });
    }
  });

  const onSubmit = (data: InsertPrompt) => {
    createPromptMutation.mutate(data);
  };

  const handleClose = () => {
    form.reset();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="modal-add-prompt">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-foreground">
            Adicionar Prompt para IA
          </DialogTitle>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nome do Prompt</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: Explicar conceitos de programação" {...field} data-testid="input-title" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Categoria</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-category">
                          <SelectValue placeholder="Selecione a categoria" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Programação">Programação</SelectItem>
                        <SelectItem value="Estudos">Estudos</SelectItem>
                        <SelectItem value="Escrita">Escrita</SelectItem>
                        <SelectItem value="Análise">Análise</SelectItem>
                        <SelectItem value="Criatividade">Criatividade</SelectItem>
                        <SelectItem value="Produtividade">Produtividade</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="difficulty"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Complexidade</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-difficulty">
                          <SelectValue placeholder="Selecione a complexidade" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Simples">Simples</SelectItem>
                        <SelectItem value="Intermediário">Intermediário</SelectItem>
                        <SelectItem value="Avançado">Avançado</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="language"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tipo de Conteúdo</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-language">
                          <SelectValue placeholder="Selecione o tipo" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Técnico">Técnico</SelectItem>
                        <SelectItem value="Educativo">Educativo</SelectItem>
                        <SelectItem value="Criativo">Criativo</SelectItem>
                        <SelectItem value="Analítico">Analítico</SelectItem>
                        <SelectItem value="Geral">Geral</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="estimatedTime"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tamanho da Resposta Esperada</FormLabel>
                  <FormControl>
                    <Input placeholder="ex: Resposta curta, Média, Detalhada" {...field} data-testid="input-estimated-time" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Descrição do Prompt</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Para que serve este prompt e quando usar..." 
                      className="min-h-20"
                      {...field} 
                      data-testid="textarea-description"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="fullDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Texto do Prompt</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Cole aqui o prompt completo que você usa com ChatGPT, Claude, etc..." 
                      className="min-h-32"
                      {...field} 
                      data-testid="textarea-full-description"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="examples"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Exemplo de Resposta (Opcional)</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Exemplo de resposta que a IA gerou com este prompt..." 
                      className="min-h-20"
                      {...field} 
                      data-testid="textarea-examples"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="constraints"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Dicas de Uso (Opcional)</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Dicas para melhorar os resultados, variações do prompt..." 
                      className="min-h-20"
                      {...field} 
                      data-testid="textarea-constraints"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="learningObjectives"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Resultados Esperados (Opcional)</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Que tipo de resultado esperar da IA com este prompt?" 
                      className="min-h-20"
                      {...field} 
                      data-testid="textarea-learning-objectives"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end space-x-3 pt-4 border-t">
              <Button 
                type="button" 
                variant="outline" 
                onClick={handleClose}
                data-testid="button-cancel"
              >
                Cancelar
              </Button>
              <Button 
                type="submit" 
                disabled={createPromptMutation.isPending}
                data-testid="button-create-prompt"
              >
                {createPromptMutation.isPending ? "Salvando..." : "Salvar Prompt"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
