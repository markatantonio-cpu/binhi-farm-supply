import type { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";

interface QueryStateProps {
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  isEmpty: boolean;
  emptyMessage: string;
  children: ReactNode;
}

// loading, error and empty states for every page that fetches data
export default function QueryState({
  isLoading,
  isError,
  error,
  isEmpty,
  emptyMessage,
  children,
}: QueryStateProps) {
  if (isLoading) {
    return (
      <div role="status" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((n) => (
          <div key={n} className="h-72 animate-pulse rounded-lg bg-slate-200" />
        ))}
        <span className="sr-only">Loading products...</span>
      </div>
    );
  }

  if (isError) {
    return (
      <Card role="alert" className="border-red-200 bg-red-50">
        <CardContent className="p-6 text-red-700">
          Something went wrong: {error?.message ?? "Unknown error."}
        </CardContent>
      </Card>
    );
  }

  if (isEmpty) {
    return (
      <Card>
        <CardContent className="p-6 text-center text-slate-600">{emptyMessage}</CardContent>
      </Card>
    );
  }

  return children;
}
