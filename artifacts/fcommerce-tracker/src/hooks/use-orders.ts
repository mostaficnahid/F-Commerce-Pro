import { useMutation, useQueryClient } from "@tanstack/react-query";
import { 
  useListOrders, 
  useGetOrder, 
  useGetStats,
  createOrder,
  deleteOrder,
  markOrderPaid,
  getListOrdersQueryKey,
  getGetStatsQueryKey,
  getGetOrderQueryKey,
  exportCsv,
  type CreateOrderRequest,
  type ListOrdersParams
} from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

export function useOrders(params?: ListOrdersParams) {
  return useListOrders(params);
}

export function useOrderDetails(id: number) {
  return useGetOrder(id);
}

export function useDashboardStats() {
  return useGetStats();
}

export function useOrderMutations() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const invalidateOrderQueries = () => {
    queryClient.invalidateQueries({ queryKey: getListOrdersQueryKey() });
    queryClient.invalidateQueries({ queryKey: getGetStatsQueryKey() });
  };

  const createMutation = useMutation({
    mutationFn: (data: CreateOrderRequest) => createOrder(data),
    onSuccess: () => {
      invalidateOrderQueries();
      toast({ title: "Success", description: "Order created successfully." });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to create order.", variant: "destructive" });
    }
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteOrder(id),
    onSuccess: (_, id) => {
      invalidateOrderQueries();
      queryClient.invalidateQueries({ queryKey: getGetOrderQueryKey(id) });
      toast({ title: "Deleted", description: "Order deleted successfully." });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to delete order.", variant: "destructive" });
    }
  });

  const markPaidMutation = useMutation({
    mutationFn: (id: number) => markOrderPaid(id),
    onSuccess: (_, id) => {
      invalidateOrderQueries();
      queryClient.invalidateQueries({ queryKey: getGetOrderQueryKey(id) });
      toast({ title: "Updated", description: "Order marked as paid." });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update order.", variant: "destructive" });
    }
  });

  const handleExportCsv = async () => {
    try {
      const csvData = await exportCsv();
      const blob = new Blob([csvData], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `orders-export-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      toast({ title: "Error", description: "Failed to export CSV.", variant: "destructive" });
    }
  };

  return {
    createOrder: createMutation.mutate,
    isCreating: createMutation.isPending,
    deleteOrder: deleteMutation.mutate,
    isDeleting: deleteMutation.isPending,
    markPaid: markPaidMutation.mutate,
    isMarkingPaid: markPaidMutation.isPending,
    exportCsv: handleExportCsv,
  };
}
