import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { PerformanceData } from '@/hooks/use-performance-data';

const ORANGE = 'hsl(var(--primary))';
const GOLD = 'hsl(var(--gold))';

export const PerformanceCharts = ({ data }: { data: PerformanceData }) => {
  const byPlatform = data.platforms.map((p) => ({ platform: p.platform, Alcance: p.reach, Interacciones: p.likes + p.comments + p.shares }));

  const perDay = new Map<string, { day: string; Interacciones: number; Alcance: number }>();
  data.daily.forEach((d) => {
    const row = perDay.get(d.day) ?? { day: d.day, Interacciones: 0, Alcance: 0 };
    row.Interacciones += d.interactions;
    row.Alcance += d.reach;
    perDay.set(d.day, row);
  });
  const trend = [...perDay.values()].map((r) => ({ ...r, day: r.day.slice(5).split('-').reverse().join('/') }));

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Por red social</CardTitle>
          <CardDescription>Alcance e interacciones acumulados</CardDescription>
        </CardHeader>
        <CardContent className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={byPlatform}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis dataKey="platform" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />
              <Legend />
              <Bar dataKey="Alcance" fill={GOLD} radius={[4, 4, 0, 0]} />
              <Bar dataKey="Interacciones" fill={ORANGE} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Evolución</CardTitle>
          <CardDescription>Interacciones por día registrado</CardDescription>
        </CardHeader>
        <CardContent className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trend}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis dataKey="day" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />
              <Line type="monotone" dataKey="Interacciones" stroke={ORANGE} strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};
