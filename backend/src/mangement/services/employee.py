
from fastapi import HTTPException, status as statusCode

from src.mangement.schemas import Employee_Schema
from src.db.collection import Employee_Attenance_Collection,Employee_Collection

from src.mangement.models import Employee as Employee_Model
from src.mangement.responses import Employee_Response
 
def add_new_employee(data:Employee_Schema):
    employee_id=data.Employee_ID
    exist_employee_id= Employee_Collection.find_one({"Employee_ID":employee_id})
    print(exist_employee_id,"exist_employee_id")

    if exist_employee_id :
        raise HTTPException(status_code=statusCode.HTTP_400_BAD_REQUEST,detail="Employee Id already exist.")
    
    model_validated=Employee_Model(**data.model_dump())
    employee= Employee_Collection.insert_one(model_validated.model_dump())

    return data


def get_all_employees():
    employees= Employee_Collection.find({},{"_id": 0})
    # print(list(employees),"employees"
    return [
        Employee_Response(**employee) 
        for  employee in list(employees)
        ]


def get_all_employees_with_attendance(query: str | None = None):
    pipeline = []

    if query:
        pipeline.append({
            "$match": {
                "$or": [
                    {"Employee_ID": {"$regex": query, "$options": "i"}},
                    {"Full_Name": {"$regex": query, "$options": "i"}},
                    {"Email_Address": {"$regex": query, "$options": "i"}},
                ]
            }
        })

    pipeline.extend([
        {
            "$lookup": {
                "from": "Employee_Attendance_Collection",   
                "localField": "Employee_ID",                
                "foreignField": "Employee_ID",              
                "as": "attendance"
            }
        },
        # {
        #     "$addFields": {
        #         "Present_Days": {
        #             "$ifNull": [
        #                 {
        #                     "$size": {
        #                         "$filter": {
        #                             "input": "$attendance",
        #                             "as": "att",
        #                             "cond": {"$eq": ["$$att.status", "PRESENT"]}
        #                         }
        #                     }
        #                 },
        #                 0
        #             ]
        #         },
        #         "Absent_Days": {
        #             "$ifNull": [
        #                 {
        #                     "$size": {
        #                         "$filter": {
        #                             "input": "$attendance",
        #                             "as": "att",
        #                             "cond": {"$eq": ["$$att.status", "ABSENT"]}
        #                         }
        #                     }
        #                 },
        #                 0
        #             ]
        #         }
        #     }
        # },
        # {
        #     "$project": {
        #         "_id": 0,
        #         "Employee_ID": 1,
        #         "Full_Name": 1,
        #         "Email_Address": 1,
        #         "Department": 1,
        #         "Present_Days": 1,
        #         "Absent_Days": 1
        #     }
        # }
    ])

    employees = list(Employee_Collection.aggregate(pipeline))
    print(employees,"employees")
    return [Employee_Response(**employee) for employee in employees]


def delete_employee(employee_id:str):
    employee=Employee_Collection.find_one_and_delete({"Employee_ID":employee_id})
    if not employee:
        raise HTTPException(
            status_code=statusCode.HTTP_404_NOT_FOUND,
            detail="Employee not found.")
    return {"Employee_ID":employee.get("Employee_ID")}
