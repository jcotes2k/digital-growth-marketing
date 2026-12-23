import { useState } from 'react';
import { DollarSign, TrendingDown, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { formatMoney, roi } from '@/lib/metrics';

/** Simulator for a campaign; can start from the totals the user has recorded. */
export const RoiCalculator = ({ investment, revenue }: { investment: number; revenue: number }) => {
  const [inv, setInv] = useState('');
  const [rev, setRev] = useState('');
  const invN = Number(inv);
  const revN = Number(rev);
  const result = inv !== '' && rev !== '' ? roi(invN, revN) : null;
  const positive = result !== null && result >= 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><DollarSign className="h-5 w-5" />Calculadora de ROI</CardTitle>
        <CardDescription>Simula el retorno de una campaña antes de invertir, o parte de tus datos registrados.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="roi-investment">Inversión total (USD)</Label>
            <Input id="roi-investment" type="number" min={0} value={inv} onChange={(e) => setInv(e.target.value)} placeholder="5000" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="roi-revenue">Ingresos generados (USD)</Label>
            <Input id="roi-revenue" type="number" min={0} value={rev} onChange={(e) => setRev(e.target.value)} placeholder="15000" />
          </div>
          {investment > 0 && (
            <Button variant="outline" size="sm" onClick={() => { setInv(String(investment)); setRev(String(revenue)); }}>
              Usar mis datos registrados
            </Button>
          )}
        </div>
        <div className="flex flex-col justify-center">
          {result === null ? (
            <p className="rounded-lg bg-muted p-6 text-center text-sm text-muted-foreground">
              Escribe la inversión (mayor que cero) y los ingresos para ver el retorno. Un ROI de 100% significa que duplicaste lo invertido.
            </p>
          ) : (
            <div className={`rounded-lg border-2 p-6 text-center ${positive ? 'border-primary bg-primary/5' : 'border-destructive bg-destructive/5'}`}>
              {positive ? <TrendingUp className="mx-auto mb-2 h-10 w-10 text-primary" /> : <TrendingDown className="mx-auto mb-2 h-10 w-10 text-destructive" />}
              <p className="font-display text-4xl font-bold" data-testid="roi-result">{result}%</p>
              <p className="mt-1 text-sm text-muted-foreground">{positive ? 'Retorno positivo' : 'Retorno negativo'} · {positive ? 'Ganancia' : 'Pérdida'}: {formatMoney(Math.abs(revN - invN))}</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
