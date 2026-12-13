import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function NotFoundPage() {
  return (
    <Card className="mx-auto max-w-lg text-center">
      <CardHeader>
        <CardTitle className="text-2xl">Page not found</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-slate-600">There is no page at this address.</p>
        <Button asChild>
          <Link to="/">Back to the shop</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
