import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Metadata } from "next";
import doctor from "../../../data/doctor";
import Image from "next/image";
import d1 from "../../../assets/d1.jpeg";
import { H1 } from "@/components/reusable/H1";

export const metadata: Metadata = {
  title: "Doctors",
};

export default function Doctors() {
  return (
    <section className="w-full">
      <H1 title="Trusted Carelytics Specialists" />

      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {doctor.map((item, idx) => (
          <li key={`${item.name}-${idx}`}>
            <Card className="w-full">
              <CardHeader>
                <div className="overflow-hidden border border-red-600">
                  <Image
                    src={item.image || d1}
                    alt="doctor"
                    priority={true}
                    width={500}
                    height={300}
                    className="h-full w-full object-cover"
                  />
                </div>
                <CardTitle>{item.name}</CardTitle>
                <CardDescription>{item.specialization}</CardDescription>
              </CardHeader>
              <CardContent>
                <p>
                  <span>Experience: </span>
                  {item.experience} years
                </p>
                <p>
                  <span>Rating: </span>
                  {item.rating}
                </p>
              </CardContent>
              <CardFooter>
                <p
                  className={`font-medium ${item.availability === "Available" ? "text-green-600" : "text-gray-600"}`}
                >
                  {item.availability}
                </p>
              </CardFooter>
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
