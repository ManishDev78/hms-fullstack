from .client import DB

__all__=[
    "Employee_Collection"
    "Employee_Attenance_Collection"
    ]


Employee_Collection=DB.get_collection("employees")
Employee_Attenance_Collection=DB.get_collection("employee_attendance")


