import { MyChart } from "@/components/reusable/Chart";
import { H1 } from "@/components/reusable/H1";
import DoctorCharts from "@/components/reusable/PatientChart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DashboardCard } from "@/data/dashboard";

export const metadata = {
  title: "Dashboard",
};

export default function Dashboard() {
  return (
    <section>
      <H1 title="Dashboard Overview" />
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 px-3">
        {DashboardCard.map((item, idx) => (
          <Card key={idx}>
            <CardHeader>
              <CardTitle>{item.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{item.value}</p>
            </CardContent>
          </Card>
        ))}
      </ul>
      <MyChart />
      <DoctorCharts />
    </section>
  );
}
