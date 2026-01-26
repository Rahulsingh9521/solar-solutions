import { useMutation } from "@tanstack/react-query";
import { api, type CalculatorLeadInput } from "@/shared/api-routes";
import { calculatorService } from "@/services/calculator";
import { useToast } from "@/hooks/use-toast";

export function useCreateCalculatorLead() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: CalculatorLeadInput) => {
      // Service handles validation via API call usually, but Zod parse on frontend for types
      // const validated = api.calculator.create.input.parse(data);
      return await calculatorService.createLead(data);
    },
    onSuccess: () => {
      toast({
        title: "Estimate Saved!",
        description: "We've emailed you a copy of your solar estimate.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
