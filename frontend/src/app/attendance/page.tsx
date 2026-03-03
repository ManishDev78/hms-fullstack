"use client"

import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

import { Button } from "@/components/ui/button"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"

import { UseAlert } from "@/hooks/alert"
import { geAllEmployee } from "@/services/employee"
import { useEffect, useState } from "react"
import { get_employee_attendance, get_employees_attendances, mark_employee_attendace } from "@/services/attendance"
import DashNav from "@/components/dah-nav"

export default function Employee_Attendance() {
    const { showAlert } = UseAlert()

    const [EmployeeList, setEmployeeList] = useState<{
        Employee_ID: string
        Full_Name: string
        Email_Address: string
        Department: string
    }[]>([])

    const [loading, setLoading] = useState(true)
    const [isMarking, setMarking] = useState(false)
    const [markOpen, setMarkOpen] = useState(false)
    const [isFetching, setFetching] = useState(false)

    const [emp_attend, setEmpAttendances] = useState<{
            "Employee_ID": "mans",
            "Full_Name": "manish",
            "Email_Address": "amisnis@g.com",
            "Department": "IT",
            "date": "2026-02-10T00:00:00",
            "status": "PRESENT",
            "created_at": "2026-02-25T13:26:02.590000"
    }[]>([])

    const [filters, setFilters] = useState({
        start_date: "",
        end_date: "",
        status: "",
        employee_id: "",
    })

    const [attendace_details, setAttendaceDetails] = useState({
        Employee_ID: "",
        date: "",
        status: "PRESENT",
    })

    useEffect(() => {
        const fetchEmp = async () => {
            const employoyees = await geAllEmployee()
            setEmployeeList(employoyees || [])
            setLoading(false)
        }
        fetchEmp()
    }, [])

    const markAttendance = async (e: any) => {
        e.preventDefault()
        try {
            setMarking(true)
            await mark_employee_attendace(attendace_details)
            showAlert("SUCCESS", "Attendance marked successfully")
            setAttendaceDetails({
                Employee_ID: "",
                date: "",
                status: "PRESENT",
            })
            setMarkOpen(false)
        } catch (error: any) {
            showAlert("ERROR", error?.response?.data?.detail || "Error in marking")
        } finally {
            setMarking(false)
        }
    }

    useEffect(() => {
        const fetchFilteredData = async () => {
            try {
                setFetching(true)
                const data = await get_employees_attendances({
                    start_date: filters.start_date || undefined,
                    end_date: filters.end_date || undefined,
                    status: filters.status || undefined,
                    employee_id: filters.employee_id || undefined,
                })
                setEmpAttendances(data || [])
            } catch {
                showAlert("ERROR", "Failed to fetch attendance")
            } finally {
                setFetching(false)
            }
        }


            fetchFilteredData()
        
    }, [filters])

    const isFilterActive =
        filters.start_date ||
        filters.end_date ||
        filters.status ||
        filters.employee_id

    return (
        <>
            <DashNav currentTab={"Attendance"} />

            <div className="w-full flex justify-center px-4 lg:px-8 py-8 bg-gradient-to-br from-secondary/20 to-background min-h-screen">
                <div className="w-full max-w-6xl">

                    {markOpen && (
                        <Dialog open={markOpen} onOpenChange={setMarkOpen}>
                            <DialogContent className="sm:max-w-md">
                                <DialogHeader>
                                    <DialogTitle>Mark Attendance</DialogTitle>
                                    <DialogDescription>
                                        Select an employee and mark their attendance status for the specified date.
                                    </DialogDescription>
                                </DialogHeader>

                                <form onSubmit={markAttendance} className="space-y-4">
                                    <div>
                                        <label className="text-sm font-medium block mb-1">Select Employee</label>
                                        <Select
                                            value={attendace_details.Employee_ID}
                                            onValueChange={(value) =>
                                                setAttendaceDetails((prev) => ({
                                                    ...prev,
                                                    Employee_ID: value,
                                                }))
                                            }
                                        >
                                            <SelectTrigger className="bg-secondary/30 border-border">
                                                <SelectValue placeholder="Select employee" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectGroup>
                                                    <SelectLabel>Employees</SelectLabel>
                                                    {EmployeeList.map((item, ind) => (
                                                        <SelectItem key={ind} value={item.Employee_ID}>
                                                            {item.Full_Name} ({item.Employee_ID})
                                                        </SelectItem>
                                                    ))}
                                                </SelectGroup>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div>
                                        <label className="text-sm font-medium block mb-1">Select Date</label>
                                        <input
                                            type="date"
                                            value={attendace_details.date}
                                            onChange={(e) =>
                                                setAttendaceDetails((prev) => ({
                                                    ...prev,
                                                    date: e.target.value,
                                                }))
                                            }
                                            className="w-full px-3 py-2 border border-border rounded-lg bg-secondary/30 focus:outline-none focus:ring-2 focus:ring-primary"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium block">Status</label>
                                        <div className="flex gap-2">
                                            <Button
                                                type="button"
                                                className={`flex-1 ${
                                                    attendace_details.status === "PRESENT"
                                                        ? "bg-green-600 hover:bg-green-700"
                                                        : "bg-secondary hover:bg-secondary/80 text-foreground"
                                                }`}
                                                onClick={() =>
                                                    setAttendaceDetails((prev) => ({
                                                        ...prev,
                                                        status: "PRESENT",
                                                    }))
                                                }
                                            >
                                                Present
                                            </Button>

                                            <Button
                                                type="button"
                                                className={`flex-1 ${
                                                    attendace_details.status === "ABSENT"
                                                        ? "bg-red-600 hover:bg-red-700"
                                                        : "bg-secondary hover:bg-secondary/80 text-foreground"
                                                }`}
                                                onClick={() =>
                                                    setAttendaceDetails((prev) => ({
                                                        ...prev,
                                                        status: "ABSENT",
                                                    }))
                                                }
                                            >
                                                Absent
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="flex gap-3 pt-2">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            className="flex-1"
                                            onClick={() => setMarkOpen(false)}
                                        >
                                            Cancel
                                        </Button>
                                        <Button
                                            type="submit"
                                            disabled={isMarking}
                                            className="flex-1 bg-primary hover:bg-primary/90"
                                        >
                                            {isMarking ? "Saving..." : "Mark Attendance"}
                                        </Button>
                                    </div>
                                </form>
                            </DialogContent>
                        </Dialog>
                    )}

                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-10">
                        <div>
                            <h1 className="text-4xl font-bold text-foreground">Attendance</h1>
                            <p className="text-muted-foreground mt-2 text-base">Track and manage employee attendance records.</p>
                        </div>
                        <Button
                            onClick={() => setMarkOpen(true)}
                            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-6 py-2 rounded-lg shadow-md hover:shadow-lg transition-shadow h-10"
                        >
                            + Mark Attendance
                        </Button>
                    </div>

                    <div className="bg-card border border-border rounded-2xl p-6 mb-8 shadow-sm hover:shadow-md transition-shadow">
                        <h3 className="text-lg font-bold text-foreground mb-6">Filter Records</h3>
                        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
                            <div>
                                <label className="text-sm font-medium block mb-1">Start Date</label>
                                <input
                                    type="date"
                                    value={filters.start_date}
                                    onChange={(e) =>
                                        setFilters((prev) => ({
                                            ...prev,
                                            start_date: e.target.value,
                                        }))
                                    }
                                    className="w-full px-3 py-2 border border-border rounded-lg bg-secondary/30 focus:outline-none focus:ring-2 focus:ring-primary"
                                />
                            </div>

                            <div>
                                <label className="text-sm font-medium block mb-1">End Date</label>
                                <input
                                    type="date"
                                    value={filters.end_date}
                                    onChange={(e) =>
                                        setFilters((prev) => ({
                                            ...prev,
                                            end_date: e.target.value,
                                        }))
                                    }
                                    className="w-full px-3 py-2 border border-border rounded-lg bg-secondary/30 focus:outline-none focus:ring-2 focus:ring-primary"
                                />
                            </div>

                            <div>
                                <label className="text-sm font-medium block mb-1">Status</label>
                                <Select
                                    value={filters.status}
                                    onValueChange={(value) =>
                                        setFilters((prev) => ({ ...prev, status: value }))
                                    }
                                >
                                    <SelectTrigger className="bg-secondary/30 border-border">
                                        <SelectValue placeholder="All Status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="PRESENT">Present</SelectItem>
                                        <SelectItem value="ABSENT">Absent</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div>
                                <label className="text-sm font-medium block mb-1">Employee</label>
                                <Select
                                    value={filters.employee_id}
                                    onValueChange={(value) =>
                                        setFilters((prev) => ({
                                            ...prev,
                                            employee_id: value,
                                        }))
                                    }
                                >
                                    <SelectTrigger className="bg-secondary/30 border-border">
                                        <SelectValue placeholder="All Employees" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {EmployeeList.map((emp, i) => (
                                            <SelectItem key={i} value={emp.Employee_ID}>
                                                {emp.Full_Name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            {isFilterActive && (
                                <Button
                                    variant="outline"
                                    className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
                                    onClick={() =>
                                        setFilters({
                                            start_date: "",
                                            end_date: "",
                                            status: "",
                                            employee_id: "",
                                        })
                                    }
                                >
                                    Clear Filters
                                </Button>
                            )}
                        </div>
                    </div>

                    <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                        <div className="p-6 border-b border-border">
                            <h2 className="text-xl font-bold text-foreground">Attendance Records</h2>
                        </div>
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow className="border-border hover:bg-transparent bg-secondary/30">
                                        <TableHead className="font-bold text-foreground text-xs px-6 py-4">Employee ID</TableHead>
                                        <TableHead className="font-bold text-foreground text-xs px-6 py-4">Name</TableHead>
                                        <TableHead className="font-bold text-foreground text-xs px-6 py-4">Date</TableHead>
                                        <TableHead className="font-bold text-foreground text-xs px-6 py-4">Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {isFetching && (
                                        <TableRow>
                                            <TableCell colSpan={4} className="text-center py-10">
                                                <div className="flex justify-center">
                                                    <div className="w-6 h-6 rounded-full border-3 border-primary/20 border-t-primary animate-spin"></div>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    )}

                                    {!isFetching && emp_attend.length === 0 && (
                                        <TableRow>
                                            <TableCell colSpan={4} className="text-center py-10 text-muted-foreground text-base">
                                                No attendance records found
                                            </TableCell>
                                        </TableRow>
                                    )}

                                    {!isFetching &&
                                        emp_attend.map((item, ind) => (
                                            <TableRow key={ind} className="border-border hover:bg-secondary/20 transition-colors">
                                                <TableCell className="font-semibold text-sm px-6 py-4">{item.Employee_ID}</TableCell>
                                                <TableCell className="text-sm px-6 py-4 font-medium">{item.Full_Name}</TableCell>
                                                <TableCell className="text-sm px-6 py-4 text-muted-foreground">
                                                    {new Date(item.date).toLocaleDateString()}
                                                </TableCell>
                                                <TableCell className="px-6 py-4">
                                                    <span
                                                        className={`px-4 py-2 rounded-full text-xs font-bold ${
                                                            item.status === "PRESENT"
                                                                ? "bg-green-100 text-green-700"
                                                                : "bg-red-100 text-red-700"
                                                        }`}
                                                    >
                                                        {item.status}
                                                    </span>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                </TableBody>
                            </Table>
                        </div>
                    </div>


                </div>
            </div>
        </>
    )
}
