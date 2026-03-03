from typing import Literal
from pydantic import BaseModel,EmailStr
import datetime


class Employee_Schema(BaseModel):
    Employee_ID :str
    Full_Name:str
    Email_Address:EmailStr
    Department:str


class Employee_Attendacne_Schema(BaseModel):
    Employee_ID :str
    status:Literal["PRESENT","ABSENT"]
    date:datetime.date

    class Config:
        json_encoders = {
            datetime.date: lambda v: datetime.datetime.combine(v, datetime.datetime.min.time())
        }

