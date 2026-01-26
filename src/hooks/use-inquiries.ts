import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type InquiryInput } from "@/shared/api-routes";
import { homeService } from "@/services/home";
import { useToast } from "@/hooks/use-toast";

export function useCreateInquiry() {
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (data: InquiryInput) => {
      return await homeService.createInquiry(data);
    },
    onSuccess: () => {
      toast({
        title: "Inquiry Sent!",
        description: "We've received your message and will get back to you shortly.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Submission Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
