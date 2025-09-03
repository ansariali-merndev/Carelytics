import { StaticImageData } from "next/image";
import d1 from "../assets/d1.jpeg";
import d2 from "../assets/d2.jpeg";
import d3 from "../assets/d3.jpeg";
import d4 from "../assets/d4.jpeg";
import d5 from "../assets/d5.jpeg";
import d6 from "../assets/d6.jpeg";
import d7 from "../assets/d7.jpeg";
import d8 from "../assets/d8.jpeg";
import d9 from "../assets/d9.jpeg";
import d10 from "../assets/d10.jpeg";
import d11 from "../assets/d11.jpeg"
import d12 from "../assets/d12.jpeg";
import d13 from "../assets/d13.jpeg";
import d14 from "../assets/d14.jpeg";
import d15 from "../assets/d15.jpeg";

interface Doctor {
  id: number;
  name: string;
  specialization: string;
  patientsTreated: number;
  appointmentsToday: number;
  experience: number;
  rating: number;
  availability: string;
  image?: StaticImageData;
}

const doctors: Doctor[] = [
  {
    id: 1,
    name: "Dr. Neha Sharma",
    specialization: "Cardiology",
    patientsTreated: 120,
    appointmentsToday: 8,
    experience: 12,
    rating: 4.8,
    availability: "Available",
    image: d2,
  },
  {
    id: 2,
    name: "Dr. Arjun Verma",
    specialization: "Orthopedics",
    patientsTreated: 95,
    appointmentsToday: 5,
    experience: 9,
    rating: 4.6,
    availability: "Available",
    image: d1,
  },
  {
    id: 3,
    name: "Dr. Meera Kapoor",
    specialization: "Pediatrics",
    patientsTreated: 140,
    appointmentsToday: 10,
    experience: 15,
    rating: 4.9,
    availability: "Available",
    image: d6,
  },
  {
    id: 4,
    name: "Dr. James Lee",
    specialization: "Neurology",
    patientsTreated: 80,
    appointmentsToday: 3,
    experience: 7,
    rating: 4.5,
    availability: "On Leave",
    image: d4,
  },
  {
    id: 5,
    name: "Dr. Kavita Nair",
    specialization: "Dermatology",
    patientsTreated: 60,
    appointmentsToday: 6,
    experience: 5,
    rating: 4.4,
    availability: "Available",
    image: d11,
  },
  {
    id: 6,
    name: "Dr. Rohan Gupta",
    specialization: "General Surgery",
    patientsTreated: 110,
    appointmentsToday: 7,
    experience: 11,
    rating: 4.7,
    availability: "Available",
    image: d3,
  },
  {
    id: 7,
    name: "Dr. Aisha Khan",
    specialization: "Gynecology",
    patientsTreated: 130,
    appointmentsToday: 9,
    experience: 14,
    rating: 4.9,
    availability: "Available",
    image: d7,
  },
  {
    id: 8,
    name: "Dr. Sanjay Patel",
    specialization: "Oncology",
    patientsTreated: 75,
    appointmentsToday: 4,
    experience: 8,
    rating: 4.6,
    availability: "Available",
    image: d8,
  },
  {
    id: 9,
    name: "Dr. Emily Johnson",
    specialization: "Endocrinology",
    patientsTreated: 90,
    appointmentsToday: 5,
    experience: 10,
    rating: 4.5,
    availability: "Available",
    image: d9,
  },
  {
    id: 10,
    name: "Dr. Rajesh Kumar",
    specialization: "Urology",
    patientsTreated: 85,
    appointmentsToday: 6,
    experience: 9,
    rating: 4.4,
    availability: "On Leave",
    image: d10,
  },
  {
    id: 11,
    name: "Dr. Sophia Thomas",
    specialization: "Psychiatry",
    patientsTreated: 65,
    appointmentsToday: 3,
    experience: 6,
    rating: 4.6,
    availability: "Available",
    "image": d12,
  },
  {
    id: 12,
    name: "Dr. Vinod Mehta",
    specialization: "Pulmonology",
    patientsTreated: 100,
    appointmentsToday: 7,
    experience: 12,
    rating: 4.7,
    availability: "Available",
    "image": d13,
  },
  {
    id: 13,
    name: "Dr. Anjali Deshmukh",
    specialization: "Gastroenterology",
    patientsTreated: 115,
    appointmentsToday: 8,
    experience: 13,
    rating: 4.8,
    availability: "Available",
    "image": d14,
  },
  {
    id: 14,
    name: "Dr. Michael Brown",
    specialization: "Ophthalmology",
    patientsTreated: 70,
    appointmentsToday: 4,
    experience: 7,
    rating: 4.5,
    availability: "Available",
    "image": d5,
  },
  {
    id: 15,
    name: "Dr. Sunita Rao",
    specialization: "Nephrology",
    patientsTreated: 105,
    appointmentsToday: 6,
    experience: 11,
    rating: 4.7,
    availability: "Available",
    "image": d15
  },
];

export default doctors;
