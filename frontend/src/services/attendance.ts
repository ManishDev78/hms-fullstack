import routes from "@/config/route";
import axios from "axios";

const mark_employee_attendace = async (data: any) => {
    const response = await axios.post(routes.attendance.markAttendance,
        data,
        {
            headers: {
                "Content-Type": "application/json",
            },

        }
    );
    return response
}






const get_employee_attendance = async (employee_id:string) => {
   
    try {
        const response = await axios.get(`${routes.attendance.get_emp_attendance}?employee_id=${employee_id}`,

            {
                headers: {
                    "Content-Type": "application/json",
                    
                },

            }
        );
        return response.data.data
    } catch (error) {
        return []
    }
}



const get_employees_attendances = async (filters: {
    start_date?: string
    end_date?: string
    status?: string
    employee_id?: string
}) => {
    try {

        const formatDate = (date?: string) =>
            date ? new Date(date).toISOString() : undefined

        const params = new URLSearchParams()

        if (filters.start_date)
            params.append("start_date", formatDate(filters.start_date)!)

        if (filters.end_date)
            params.append("end_date", formatDate(filters.end_date)!)

        if (filters.status)
            params.append("status", filters.status)

        if (filters.employee_id)
            params.append("employee_id", filters.employee_id)

        const response = await axios.get(
            `${routes.attendance.get_all_attendance}?${params.toString()}`,
            {
                headers: {
                    "Content-Type": "application/json",
                },
            }
        )

        return response.data.data

    } catch (error) {
        return []
    }
}

export {
    mark_employee_attendace,
    get_employee_attendance,
    get_employees_attendances
}

