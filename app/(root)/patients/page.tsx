import { H1 } from "@/components/reusable/H1";
import { PatientData } from "../../../data/patient";
import { Metadata } from "next";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Patients",
};

export default function Patient() {
  return (
    <section className="space-y-6">
      <H1 title="Patient Records" />

      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PatientData.map((item) => (
          <li key={item.id}>
            <Card className="shadow-md hover:shadow-lg transition">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">
                  {item.name} ({item.age} yrs)
                </CardTitle>
                <CardDescription>{item.condition}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-1 text-sm">
                <p>
                  <span className="font-medium">Doctor ID:</span>{" "}
                  {item.doctorId}
                </p>
                <p>
                  <span className="font-medium">Gender:</span> {item.gender}
                </p>
                <p>
                  <span className="font-medium">Admitted On:</span>{" "}
                  {item.admittedOn}
                </p>
              </CardContent>

              <CardFooter>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    item.status === "Admitted"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-200 text-gray-700"
                  }`}
                >
                  {item.status}
                </span>
              </CardFooter>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
