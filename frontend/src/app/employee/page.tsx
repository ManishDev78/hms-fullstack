"use client"

import { Button } from "@/components/ui/button"
import {
    Table,
    TableBody,
    TableCaption,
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
    DialogTrigger,
} from "@/components/ui/dialog"

import { UseAlert } from "@/hooks/alert"

import { geAllEmployee, delete_employee, add_new_emp } from "@/services/employee"
import { CircleSlash, Delete, TrashIcon, User } from "lucide-react"
import { useEffect, useState } from "react"
import DashNav from "@/components/dah-nav"


export default function Employee() {
    const { showAlert } = UseAlert()
    const [EmployeeList, setEmployeeList] = useState<{
        Employee_ID: string,
        Full_Name: string,
        Email_Address: string,
        Department: string

    }[]>([])

    const [loading, setLoading] = useState(true)

    const [deletedId, setDeletedId] = useState<string | null>(null)
    const [isAdding, setadding] = useState(false)

    const [isAddingProcess, setAddingProcess] = useState(false)

    const [employee_details, setEmployeeDetails] = useState({
        Employee_ID: "",
        Full_Name: "",
        Email_Address: "",
        Department: "",
    })


    useEffect(() => {
        const fetchEmp = async () => {
            const employoyees = await geAllEmployee()
            setEmployeeList(employoyees || [])
            setLoading(false)
        }
        fetchEmp()
    }, [])



    const deleteEmplpoyee = (emp_id: string) => {
        setDeletedId(emp_id)
        delete_employee(emp_id).then(() => {
            showAlert("SUCCESS", "Employee deleted successfully.")
            const new_list = EmployeeList.filter((emp) => emp.Employee_ID !== emp_id)
            setEmployeeList(new_list)
        }).catch((error) => {
            showAlert("ERROR", "Error in deleting.")
        }).finally(() => {
            setDeletedId(null)
        })
    }


    const add_new_employe_request = async (e: any) => {
        e.preventDefault()

        if (!(employee_details?.Department) || employee_details?.Department?.length < 2) {
            showAlert("ERROR", "Please enter department name.")
            return
        }
        if (!employee_details?.Email_Address || employee_details?.Email_Address?.length < 2) {
            showAlert("ERROR", "Please enter correct email.")
            return

        } if (!employee_details.Department || employee_details?.Department?.length < 2) {
            showAlert("ERROR", "Please enter department name.")
            return

        } if (!employee_details.Employee_ID || employee_details?.Employee_ID?.length < 2) {
            showAlert("ERROR", "Please enter correct employee id.")
            return

        }

        setAddingProcess(true)
        add_new_emp(employee_details).then(() => {
            showAlert("SUCCESS", 'Employee addedd successfully')
            setadding(false)
            const newList = [...EmployeeList]
            newList.push(employee_details)
            setEmployeeList(() => newList)
        }).catch((error) => {
            console.log(error, "error")
            showAlert("ERROR", error?.response?.data?.detail)

        }).finally(() => {
            setAddingProcess(false)


        })



    }




    return (

        <>
            <DashNav currentTab={"Employee"} />


            <div className="w-full flex justify-center px-4 lg:px-8 py-8 bg-gradient-to-br from-secondary/20 to-background min-h-screen">
                <div className="w-full max-w-6xl">





                    {isAdding && (
                        <Dialog open={isAdding} onOpenChange={setadding}>
                            <DialogContent className="sm:max-w-md">
                                <DialogHeader>
                                    <DialogTitle>Add New Employee</DialogTitle>
                                    <DialogDescription>
                                        Enter the employee details to add them to the system.
                                    </DialogDescription>
                                </DialogHeader>

                                <form className="space-y-4" onSubmit={add_new_employe_request}>
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Employee ID</label>
                                        <input
                                            type="text"
                                            className="w-full px-3 py-2 border border-border rounded-lg bg-secondary/30 focus:outline-none focus:ring-2 focus:ring-primary"
                                            placeholder="E123"
                                            onChange={(e) => {
                                                setEmployeeDetails((prev) => ({
                                                    ...prev,
                                                    Employee_ID: e.target.value,
                                                }))
                                            }}
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-1">Full Name</label>
                                        <input
                                            type="text"
                                            className="w-full px-3 py-2 border border-border rounded-lg bg-secondary/30 focus:outline-none focus:ring-2 focus:ring-primary"
                                            placeholder="Mannia"
                                            onChange={(e) => {
                                                setEmployeeDetails((prev) => ({
                                                    ...prev,
                                                    Full_Name: e.target.value,
                                                }))
                                            }}
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-1">Email Address</label>
                                        <input
                                            type="email"
                                            className="w-full px-3 py-2 border border-border rounded-lg bg-secondary/30 focus:outline-none focus:ring-2 focus:ring-primary"
                                            placeholder="myemail@domain.com"
                                            onChange={(e) => {
                                                setEmployeeDetails((prev) => ({
                                                    ...prev,
                                                    Email_Address: e.target.value,
                                                }))
                                            }}
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-1">Department</label>
                                        <input
                                            type="text"
                                            className="w-full px-3 py-2 border border-border rounded-lg bg-secondary/30 focus:outline-none focus:ring-2 focus:ring-primary"
                                            placeholder="HR"
                                            onChange={(e) => {
                                                setEmployeeDetails((prev) => ({
                                                    ...prev,
                                                    Department: e.target.value,
                                                }))
                                            }}
                                        />
                                    </div>

                                    <div className="flex gap-3 pt-2">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            className="flex-1"
                                            onClick={() => setadding(false)}
                                        >
                                            Cancel
                                        </Button>
                                        <Button
                                            type="submit"
                                            disabled={isAddingProcess}
                                            className="flex-1 bg-primary hover:bg-primary/90"
                                        >
                                            {isAddingProcess ? "Saving..." : "Save Employee"}
                                        </Button>
                                    </div>
                                </form>
                            </DialogContent>
                        </Dialog>
                    )}







                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-10">
                        <div>
                            <h1 className="text-4xl font-bold text-foreground">Employees</h1>
                            <p className="text-muted-foreground mt-2 text-base">Manage and add new employees to your organization.</p>
                        </div>
                        <Button
                            onClick={() => setadding(true)}
                            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-6 py-2 rounded-lg shadow-md hover:shadow-lg transition-shadow h-10"
                        >
                            + Add Employee
                        </Button>
                    </div>

                    {!loading && EmployeeList.length <= 0 && (
                        <div className="flex flex-col items-center justify-center py-20 bg-gradient-to-br from-secondary/30 to-secondary/10 rounded-2xl border-2 border-dashed border-border">
                            <div className="w-20 h-20 bg-gradient-to-br from-amber-50 to-amber-100 rounded-2xl flex items-center justify-center mb-6">
                                <User className="w-10 h-10 text-amber-600" />
                            </div>
                            <h3 className="text-2xl font-bold text-foreground">No Employees Yet</h3>
                            <p className="text-muted-foreground text-base mt-2 text-center max-w-sm">Get started by adding your first employee to the system.</p>
                            <Button
                                onClick={() => setadding(true)}
                                className="mt-6 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-6 py-2 rounded-lg shadow-md hover:shadow-lg transition-shadow"
                            >
                                Add Your First Employee
                            </Button>
                        </div>
                    )}

                    {EmployeeList?.length > 0 && (
                        <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                            <div className="p-6 border-b border-border">
                                <h2 className="text-xl font-bold text-foreground">All Employees</h2>
                            </div>
                            <div className="overflow-x-auto">
                                <Table>
                                    <TableHeader>
                                        <TableRow className="border-border hover:bg-transparent bg-secondary/30">
                                            <TableHead className="font-bold text-foreground text-xs px-6 py-4">Employee ID</TableHead>
                                            <TableHead className="font-bold text-foreground text-xs px-6 py-4">Name</TableHead>
                                            <TableHead className="font-bold text-foreground text-xs px-6 py-4">Department</TableHead>
                                            <TableHead className="font-bold text-foreground text-xs px-6 py-4">Email</TableHead>
                                            <TableHead className="font-bold text-foreground text-xs px-6 py-4 text-right">Action</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {EmployeeList?.map((item, ind) => (
                                            <TableRow key={ind} className="border-border hover:bg-secondary/20 transition-colors">
                                                <TableCell className="font-semibold text-sm px-6 py-4">{item?.Employee_ID}</TableCell>
                                                <TableCell className="text-sm px-6 py-4 font-medium">{item?.Full_Name}</TableCell>
                                                <TableCell className="text-sm px-6 py-4 text-muted-foreground">{item?.Department}</TableCell>
                                                <TableCell className="text-sm px-6 py-4 text-muted-foreground">{item?.Email_Address}</TableCell>
                                                <TableCell className="text-right px-6 py-4">
                                                    {deletedId === item?.Employee_ID ? (
                                                        <div className="flex justify-end">
                                                            <div className="h-5 w-5 rounded-full border-2 border-red-500 border-t-transparent animate-spin"></div>
                                                        </div>
                                                    ) : (
                                                        <Button
                                                            onClick={() => deleteEmplpoyee(item?.Employee_ID)}
                                                            variant="ghost"
                                                            size="sm"
                                                            className="text-red-600 hover:bg-red-50 hover:text-red-700 rounded-lg transition-colors font-medium"
                                                        >
                                                            <TrashIcon className="w-4 h-4" />
                                                            Delete
                                                        </Button>
                                                    )}
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </div>
                    )}
                    {loading && (
                        <div className="flex flex-col items-center justify-center py-12">
                            <div className="w-10 h-10 rounded-full border-4 border-primary/20 border-t-primary animate-spin"></div>
                            <p className="text-muted-foreground mt-4 text-sm">Loading employees...</p>
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}
