from typing import Literal
from pydantic import BaseModel,Field
from datetime import date, datetime
from datetime import timezone


class Employee(BaseModel):
    Employee_ID :str
    Full_Name:str
    Email_Address:str
    Department:str
    created_at:datetime=Field(...,default_factory=lambda:datetime.now(timezone.utc))




class Employee_Attendacne(BaseModel):
    Employee_ID :str
    status:Literal["PRESENT","ABSENT"]
    date:datetime
    created_at:datetime=Field(...,default_factory=lambda:datetime.now(timezone.utc))