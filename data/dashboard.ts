import doctor from "./doctor";
import { PatientData } from "./patient";
import { Appointments } from "./Appointment";

export const DashboardCard = [
  { title: "Available Doctors", value: getAvailableDoctor() },
  { title: "Admitted Patients", value: getAdmittedPatient() },
  { title: "Pending Appointments", value: getPendingAppointment() },
  { title: "Total Appointments", value: Appointments.length },
];

function getAvailableDoctor() {
  let count = 0;
  for (let i = 0; i < doctor.length; i++) {
    if (doctor[i].availability === "Available") {
      count++;
    }
  }
  return count;
}

function getAdmittedPatient() {
  return PatientData.filter((item) => item.status === "Admitted").length;
}

function getPendingAppointment() {
  return Appointments.filter((d) => d.status === "Pending").length;
}
