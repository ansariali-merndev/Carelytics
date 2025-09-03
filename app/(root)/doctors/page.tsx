import { Metadata } from "next";
import doctor from "../../../data/doctor";
import Image from "next/image";
import d1 from "../../../assets/d2.jpeg";

export const metadata: Metadata = {
  title: "Doctors",
};

export default function Doctors() {
  return (
    <section className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-600 dark:text-zinc-200">Our Medical Experts</h2>
      <ul className="grid grid-cols-1 gap-12 z-10">
        {doctor.map((item, idx) => (
          <li
            key={`${item.id}-${idx}-${item.name}`}
            className="p-4 border rounded-md flex items-center relative"
          >
            <Image
              src={item.image || d1}
              alt={item.name}
              className="rounded-full object-cover w-16 h-16 md:w-32 md:h-32"
              priority
            />
            <div className="px-6">
                <h3 className="font-bold text-gray-600 dark:text-gray-400 text-sm md:text-xl">{item.name}</h3>
                <p className="text-xs md:text-sm font-medium dark:text-gray-400">{item.specialization}</p>
            </div>

            <div className="hidden md:block px-6">
                <p>
                    <span className="font-medium text-gray-600 dark:text-gray-400">Patients Treated:</span>{" "}
                    {item.patientsTreated}
                </p>
                <p>
                    <span className="font-medium text-gray-600 dark:text-gray-400">Appointments Today:</span>{" "}
                    {item.appointmentsToday}
              </p>
            </div>

            <div className="text-xs md:text-base">
                <p className="">
                    <span className="font-medium text-gray-600 dark:text-gray-400">Experience: </span>
                    {item.experience} years
                </p>
                <p>
                    <span className="font-medium text-gray-600 dark:text-gray-400">Rating:</span> ⭐ {item.rating}
                </p>
            </div>
            <p className={`pl-6 font-medium absolute -top-5 right-0 ${item.availability === "Available" ? "text-green-600" : "text-neutral-800"}`}>{item.availability}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
