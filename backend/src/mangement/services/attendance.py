from fastapi import HTTPException,status


from datetime import datetime,date


from src.mangement.schemas import Employee_Attendacne_Schema
from src.db.collection import Employee_Attenance_Collection,Employee_Collection
from src.mangement.models import Employee_Attendacne



def mark_attendance(data:Employee_Attendacne_Schema):
    is_employee_exist=Employee_Collection.find_one({"Employee_ID":data.Employee_ID})
    if not is_employee_exist:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Employee not found"
        )
    
    attendance_date = datetime.combine(data.date, datetime.min.time())

    Employee_Attenance_Collection.find_one_and_delete({"Employee_ID":data.Employee_ID,"date":attendance_date})
    
    validated_data={**data.model_dump()}
    validated_data["date"]=attendance_date

    new_attendance_model=Employee_Attendacne(**validated_data)
    attendace=Employee_Attenance_Collection.insert_one(new_attendance_model.model_dump())
    if not attendace:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Something went wrong."
        )
    return data



def get_attendace_by_date(attendance_date:datetime):

    employee_attendance=Employee_Collection.aggregate([
        {
        "$lookup":{
            "from":Employee_Attenance_Collection.name,
            "localField":"Employee_ID",
            "foreignField":"Employee_ID",
            "as":"employee_attendance",
            "pipeline":[{
                "$match":{
                    "date":attendance_date
                }
            }]
        }
        },
       { 
        "$unwind":{ 
                    "path": "$employee_attendance",
                    "preserveNullAndEmptyArrays": True
                   }
        }
    ])
    print(list(employee_attendance),"employee_attendance")
    return [{
        "Employee_ID":emp_atte.get("Employee_ID"),
        "Full_Name":emp_atte.get("Full_Name"),
        "Email_Address":emp_atte.get("Email_Address"),
        "Department":emp_atte.get("Department"),

    } for emp_atte in employee_attendance]



def get_employee_attendace(employee_id:str):
    is_employee_exist=Employee_Collection.find_one({"Employee_ID":employee_id})
    if not is_employee_exist:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Employee not found"
        )
    employee_attendances=Employee_Attenance_Collection.find({"Employee_ID":employee_id},{"Employee_ID":0,"_id": 0})
    return {
        "Employee_ID":is_employee_exist.get("Employee_ID"),
        "Full_Name":is_employee_exist.get("Full_Name") or  "",
        "Email_Address":is_employee_exist.get("Email_Address") or  "",
        "Department":is_employee_exist.get("Department") or "",
        "attendances":[{"date":atten.get("date"),"status":atten.get("status"),"created_at":atten.get("created_at")} for atten in list(employee_attendances) ]
    }




def get_attendance_records(
    start_date: datetime | None = None,
    end_date: datetime | None = None,
    status: str | None = None,
    employee_id: str | None = None
):
    query = {}

    if employee_id:
        query["Employee_ID"] = employee_id

    if status:
        query["status"] = status.upper()

    if start_date and end_date:
        query["date"] = {"$gte": start_date, "$lte": end_date}
    elif start_date:
        query["date"] = {"$gte": start_date}
    elif end_date:
        query["date"] = {"$lte": end_date}

    attendances = Employee_Attenance_Collection.find(query, {"_id": 0})

    results = []

    for atten in attendances:
        emp_id = atten.get("Employee_ID")

        employee_info = Employee_Collection.find_one(
            {"Employee_ID": emp_id},
            {"_id": 0}
        )

        if not employee_info:
            continue

        results.append({
            "Employee_ID": emp_id,
            "Full_Name": employee_info.get("Full_Name"),
            "Email_Address": employee_info.get("Email_Address"),
            "Department": employee_info.get("Department"),
            "date": atten.get("date"),
            "status": atten.get("status"),
            "created_at": atten.get("created_at")
        })

    return results