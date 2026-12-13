/**
 * app/dentist/layout.jsx — غلاف كل صفحات /dentist/* (الـ Sidebar والـ Topbar).
 */
import DentistShell from "../../components/dentist/DentistShell";

export default function DentistLayout({ children }) {
    return <DentistShell>{children}</DentistShell>;
}