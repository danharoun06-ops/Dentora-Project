/**
 * app/patient/layout.jsx — غلاف كل صفحات /patient/* (الـ Sidebar والـ Topbar).
 */
import PatientShell from "../../components/patient/PatientShell";

export default function PatientLayout({ children }) {
    return <PatientShell>{children}</PatientShell>;
}
