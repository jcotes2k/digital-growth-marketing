import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { type ABTesting } from '@/hooks/use-ab-testing';

export const PerformanceCharts = ({ s }: { s: ABTesting }) => {
  const {
    comparisons,
    COLORS,
  } = s;

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Vistas por Estilo</CardTitle>
            <CardDescription>Comparación de alcance</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={comparisons}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="style" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="avgViews" fill="#C9A227" name="Vistas promedio" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Engagement por Estilo</CardTitle>
            <CardDescription>Tasa de interacción</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={comparisons}
                  dataKey="avgEngagement"
                  nameKey="style"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {comparisons.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </>
  );
};
