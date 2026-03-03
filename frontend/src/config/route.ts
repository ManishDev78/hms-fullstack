
const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL

const routes = {
    BaseUrl: `${BASE_URL}`,
    empCrud: `${BASE_URL}/admin/employee`,
    dashboard:`${BASE_URL}/admin/dashboard`,
    attendance: {
        get_all_attendance:`${BASE_URL}/admin/attendance`,
        get_emp_attendance: `${BASE_URL}/admin/employee-attendance`,
        markAttendance: `${BASE_URL}/admin/attendance`
    }

}



export default routes