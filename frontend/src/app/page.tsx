"use client"

import Link from "next/link"


import { useRouter } from "next/navigation"

import { useSidebar } from "@/components/ui/sidebar"
import DashNav from "@/components/dah-nav"
import { MoveRight, TrashIcon, User } from "lucide-react"
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import { getDashBoardStat } from "@/services/dashboard"
import { geAllEmployee } from "@/services/employee"


export default function Admin() {


     const [EmployeeList, setEmployeeList] = useState<{
        Employee_ID: string,
        Full_Name: string,
        Email_Address: string,
        Department: string

    }[]>([])


    const [stats, SetStats] = useState<{
        "employee": number,
        "presents": number,
        "absents": number
    }>({
        "employee": 0,
        "presents": 0,
        "absents": 0
    })


    const [loading, setLoading] = useState(true)


    useEffect(()=>{
        const fetchStat=async ()=>{
           const data=await getDashBoardStat()
           SetStats(data)
        }
        fetchStat()
         const fetchEmp = async () => {
            const employoyees = await geAllEmployee()
            setEmployeeList(employoyees || [])
            setLoading(false)
        }
        fetchEmp()
    },[])




    const router = useRouter()

    const {
        setOpen,
        open,
        setOpenMobile
    } = useSidebar()
    return (
        <>

            <DashNav currentTab={"Dashboard"} />

            <div className="px-4 lg:px-8 py-8 bg-gradient-to-br from-secondary/20 to-background min-h-screen">
                <div className="flex flex-col gap-2 mb-10">
                    <h1 className="text-4xl font-bold text-foreground">Dashboard</h1>
                    <p className="text-muted-foreground text-lg">Welcome back! Here's your HR overview.</p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
                  <div className="bg-card border border-border rounded-xl p-7 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground mb-2">Total Employees</p>
                        <h3 className="text-4xl font-bold text-foreground">{stats?.employee}</h3>
                      </div>
                      <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4">
                        <User className="w-7 h-7 text-blue-600" />
                      </div>
                    </div>
                  </div>

                  <div className="bg-card border border-border rounded-xl p-7 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground mb-2">Present Today</p>
                        <h3 className="text-4xl font-bold text-foreground">{stats?.presents}</h3>
                      </div>
                      <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4">
                        <User className="w-7 h-7 text-green-600" />
                      </div>
                    </div>
                  </div>

                  <div className="bg-card border border-border rounded-xl p-7 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground mb-2">Absent Today</p>
                        <h3 className="text-4xl font-bold text-foreground">{stats?.absents}</h3>
                      </div>
                      <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-4">
                        <User className="w-7 h-7 text-red-600" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Employees Table */}
                  <div className="lg:col-span-2 bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <div className="p-7 border-b border-border">
                      <div className="flex items-center justify-between">
                        <div>
                          <h2 className="text-xl font-bold text-foreground">Recent Employees</h2>
                          <p className="text-sm text-muted-foreground mt-1">Your latest team members</p>
                        </div>
                        <Link href="/employee" className="text-sm font-semibold text-primary hover:text-primary/80 transition-colors">View All →</Link>
                      </div>
                    </div>

                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow className="border-border hover:bg-transparent bg-secondary/30">
                            <TableHead className="text-xs font-bold text-foreground px-7 py-4">ID</TableHead>
                            <TableHead className="text-xs font-bold text-foreground px-7 py-4">Name</TableHead>
                            <TableHead className="text-xs font-bold text-foreground px-7 py-4">Department</TableHead>
                            <TableHead className="text-xs font-bold text-foreground px-7 py-4">Email</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {EmployeeList?.slice(0, 5).map((item, ind) => (
                            <TableRow key={ind} className="border-border hover:bg-secondary/20 transition-colors">
                              <TableCell className="font-semibold text-sm px-7 py-4">{item?.Employee_ID}</TableCell>
                              <TableCell className="text-sm px-7 py-4 font-medium">{item?.Full_Name}</TableCell>
                              <TableCell className="text-sm px-7 py-4 text-muted-foreground">{item?.Department}</TableCell>
                              <TableCell className="text-sm px-7 py-4 text-muted-foreground">{item?.Email_Address}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="bg-card border border-border rounded-xl p-7 shadow-sm hover:shadow-md transition-shadow h-fit">
                    <h2 className="text-xl font-bold text-foreground mb-6">Quick Actions</h2>
                    <div className="space-y-4">
                      <button
                        onClick={() => router.push("/employee")}
                        className="w-full bg-gradient-to-br from-blue-50 to-blue-100/50 hover:from-blue-100 hover:to-blue-150 border border-blue-200 rounded-xl p-5 text-left transition-all group shadow-sm hover:shadow-md"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1">
                            <p className="font-bold text-foreground text-sm">Manage Employees</p>
                            <p className="text-xs text-muted-foreground mt-2">Add, edit, or remove employees</p>
                          </div>
                          <MoveRight className="w-5 h-5 text-blue-600 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </button>

                      <button
                        onClick={() => router.push("/attendance")}
                        className="w-full bg-gradient-to-br from-green-50 to-green-100/50 hover:from-green-100 hover:to-green-150 border border-green-200 rounded-xl p-5 text-left transition-all group shadow-sm hover:shadow-md"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1">
                            <p className="font-bold text-foreground text-sm">Mark Attendance</p>
                            <p className="text-xs text-muted-foreground mt-2">Record daily attendance</p>
                          </div>
                          <MoveRight className="w-5 h-5 text-green-600 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </button>
                    </div>
                  </div>
                </div>

                {/* <div className="mt-5">
                    <p>
                        <Link href={"/attendance"} className="text-blue-600"> Attendance </Link>
                    </p>

                    <p>

                        <Link href={"/employee"} className="text-blue-600"> Employees </Link>
                    </p>




                </div> */}

            </div>

        </>
    )
}
