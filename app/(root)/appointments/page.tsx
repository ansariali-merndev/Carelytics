import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Appointments } from "@/data/Appointment";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Appointments",
};

export default function Appointment() {
  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">Appointments</h2>
      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Appointments.map((item, idx) => (
          <li key={`${item.patientName}-${idx}`}>
            <Card className="shadow-md">
              <CardHeader>
                <CardTitle>{item.patientName}</CardTitle>
                <CardDescription>
                  Appointment with {item.doctorName}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p>
                  <strong>Date:</strong> {item.date}
                </p>
                <p>
                  <strong>Time:</strong> {item.time}
                </p>
                <p>
                  <strong>Type:</strong> {item.type}
                </p>
              </CardContent>
              <CardFooter>
                <p
                  className={`font-semibold ${
                    item.status === "Completed"
                      ? "text-green-600"
                      : item.status === "Pending"
                        ? "text-yellow-600"
                        : item.status === "Cancelled"
                          ? "text-red-600"
                          : "text-blue-600"
                  }`}
                >
                  {item.status}
                </p>
              </CardFooter>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
