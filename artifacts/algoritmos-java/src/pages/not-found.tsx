import { Card, CardContent } from '@/components/ui/card';
import { AlertCircle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-[70dvh] w-full items-center justify-center">
      <Card className="w-full max-w-md mx-4">
        <CardContent className="pt-6">
          <div className="flex mb-4 gap-2">
            <AlertCircle className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold">
              Página no encontrada
            </h1>
          </div>

          <p className="mt-4 text-sm text-muted-foreground">
            Esta página todavía no existe en el cuaderno.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
