import { ElementType } from "react";
import { FaUserMd, FaUsers, FaCalendarAlt, FaTachometerAlt } from "react-icons/fa";


interface navItem {
    label: string;
    href: string;
    icon: ElementType
}

export const Navbar : navItem[] = [
    {label: "Dashboard", href: "/dashboard", icon: FaTachometerAlt},
    {label: "Doctors", href: "/doctors", icon: FaUserMd},
    {label: "Patients", href: "/patients", icon: FaUsers},
    {label: "Appointments", href: "/appointments", icon: FaCalendarAlt},
];