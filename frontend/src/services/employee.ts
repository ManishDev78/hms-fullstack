import routes from "@/config/route";

import axios from "axios";



const add_new_emp = async (data: {
    Employee_ID: string,
    Full_Name: string,
    Email_Address: string,
    Department: string,
}) => {


    const response = await axios.post(routes.empCrud,
        data,
        {
            headers: {
                "Content-Type": "application/json",
            },

        }
    );
    return response
}






const geAllEmployee = async () => {
    try {
        const res = await axios.get(routes.empCrud,
            {
                headers: {
                    "Content-Type": "application/json"
                },
            }
        );
        return res.data.data
    } catch (error) {
        console.log(error)
        return []
    }
}


const delete_employee = async (emp_id: string) => {

    const res = await axios.delete(`${routes.empCrud}?employee_id=${emp_id}`,
        {
            headers: {
                "Content-Type": "application/json"
            },
        }
    );
    return res
}

export {
    geAllEmployee,
    delete_employee,
    add_new_emp
}