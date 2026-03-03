from typing import Optional

from fastapi import APIRouter,Query
from fastapi.requests import Request
from fastapi import status as statusCode







import datetime

from src.mangement.responses import APIResponse
from src.mangement.services import employee as employee_services,attendance as attendance_service,dashboard as dashboard_service
from src.mangement.schemas import Employee_Schema,Employee_Attendacne_Schema


router=APIRouter()



@router.get("/dashboard")
def get_all_employee(request:Request)->APIResponse:
    data= dashboard_service.get_dashboard_data()
    print(data,"data")
    return APIResponse(
        status=statusCode.HTTP_200_OK,
        data=data,
        message="OK"
        )



@router.get("/employee")
def get_all_employee(request:Request)->APIResponse:
    data= employee_services.get_all_employees_with_attendance()
    print(data,"data")
    return APIResponse(
        status=statusCode.HTTP_200_OK,
        data=data,
        message="OK"
        )







@router.post("/employee")
def add_new_employee(request:Request,employee_data:Employee_Schema)->APIResponse:
    data= employee_services.add_new_employee(employee_data)
    return APIResponse(
        status=statusCode.HTTP_201_CREATED,
        data=data,
        message="Employee added sucessfully."
        )
    

@router.delete("/employee")
def delete_employee(request:Request,employee_id:str):
    data=employee_services.delete_employee(employee_id)
    return APIResponse(
        status=statusCode.HTTP_201_CREATED,
        data=data,
        message="Employee deleted sucessfully."
        )





@router.post("/attendance")
def mark_attendance(request:Request,attendace_data:Employee_Attendacne_Schema):
    data=attendance_service.mark_attendance(attendace_data)

    return APIResponse(
        status=statusCode.HTTP_201_CREATED,
        data=data,
        message="Attendance Marked"
        )


@router.get("/attendance")
def get_all_employee_attendance_record(
    request: Request,
    
    start_date: Optional[datetime.datetime] = Query(None, description="Start date for filtering"),
    end_date: Optional[datetime.datetime] = Query(None, description="End date for filtering"),
    status: Optional[str] = Query(None, description="Attendance status: PRESENT or ABSENT"),
    employee_id: Optional[str] = Query(None, description="Filter by Employee ID")
):



    data = attendance_service.get_attendance_records(
        start_date=start_date,
        end_date=end_date,
        status=status,
        employee_id=employee_id
    )

    return APIResponse(
        status=statusCode.HTTP_200_OK,
        data=data,
        message="Attendance fetched successfully"
    )



@router.get("/attendances")
def get_all_employee_attendance_by_date(request:Request,attendance_date:datetime.date):

    attendance_date_val = datetime.datetime.combine(attendance_date, datetime.datetime.min.time())
    data=attendance_service.get_attendace_by_date(attendance_date_val)

    return APIResponse(
        status=statusCode.HTTP_201_CREATED,
        data=data,
        message="Attendance Marked"
        )





@router.get("/employee-attendance")
def get_employee_attendance(request:Request,employee_id:str):
    data=attendance_service.get_employee_attendace(employee_id)

    return APIResponse(
        status=statusCode.HTTP_201_CREATED,
        data=data,
        message="Attendance Marked"
        )


