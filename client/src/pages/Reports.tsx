import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { 
  Bar, 
  BarChart, 
  ResponsiveContainer, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend,
  CartesianGrid
} from "recharts";

const DATA_MOVEMENT = [
  { name: "Mon", in: 40, out: 24 },
  { name: "Tue", in: 30, out: 13 },
  { name: "Wed", in: 20, out: 58 },
  { name: "Thu", in: 27, out: 39 },
  { name: "Fri", in: 18, out: 48 },
  { name: "Sat", in: 23, out: 38 },
  { name: "Sun", in: 34, out: 43 },
];

const DATA_GENRE = [
  { name: "Fiction", value: 400 },
  { name: "Non-Fiction", value: 300 },
  { name: "Sci-Fi", value: 300 },
  { name: "Bio", value: 200 },
];

export default function Reports() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-serif font-bold tracking-tight text-foreground">Reports & Analytics</h2>
        <p className="text-muted-foreground mt-1">Visualize inventory trends and performance.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="col-span-2 shadow-sm">
          <CardHeader>
            <CardTitle>Weekly Stock Movement</CardTitle>
            <CardDescription>Incoming vs Outgoing stock over the last 7 days</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={DATA_MOVEMENT}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="name" 
                    stroke="#888888" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis 
                    stroke="#888888" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    tickFormatter={(value) => `${value}`} 
                  />
                  <Tooltip 
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Legend />
                  <Bar dataKey="in" name="Stock In" fill="hsl(var(--accent-foreground))" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="out" name="Stock Out" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Inventory by Genre</CardTitle>
            <CardDescription>Distribution of titles across categories</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="h-[300px] w-full flex items-center justify-center text-muted-foreground">
               {/* Placeholder for Pie Chart - Keeping it simple with Bar for now as Pie requires more setup */}
               <ResponsiveContainer width="100%" height="100%">
                <BarChart data={DATA_GENRE} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="hsl(var(--border))" />
                  <XAxis type="number" hide />
                  <YAxis 
                    dataKey="name" 
                    type="category" 
                    stroke="#888888" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    width={100}
                  />
                  <Tooltip 
                     cursor={{ fill: 'transparent' }}
                     contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))' }}
                  />
                  <Bar dataKey="value" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} barSize={32} />
                </BarChart>
              </ResponsiveContainer>
             </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Top Suppliers</CardTitle>
            <CardDescription>Based on order volume</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: "Penguin Random House", val: 45, color: "bg-chart-1" },
                { name: "HarperCollins", val: 32, color: "bg-chart-2" },
                { name: "Simon & Schuster", val: 28, color: "bg-chart-3" },
                { name: "Hachette", val: 15, color: "bg-chart-4" },
              ].map((item) => (
                <div key={item.name} className="flex items-center">
                  <div className="w-32 text-sm text-muted-foreground truncate mr-2">{item.name}</div>
                  <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                    <div className={`h-full ${item.color}`} style={{ width: `${item.val}%` }}></div>
                  </div>
                  <div className="w-12 text-right text-sm font-medium">{item.val}%</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
