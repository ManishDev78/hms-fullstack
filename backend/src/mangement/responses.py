from typing import Literal
from pydantic import BaseModel
from datetime import date





from typing import Annotated,Any, Optional
from pydantic import BaseModel, Field, conint

StatusCodeType = Annotated[int, Field(ge=200, le=599)]  


# class PaginationReponse(BaseModel):
#     page_no:int=1
#     page_size:int=10
#     has_next:bool=False



class APIResponse(BaseModel):
    status: StatusCodeType
    message:  Annotated[str, Field(example="Success")] 
    data:dict|list|str|Any|None = None  
    # pagination: Optional[PaginationReponse]=None



class Employee_Response(BaseModel):
    Employee_ID: str
    Full_Name: str
    Email_Address: str
    Department: str
    Present_Days: int | None = None
    Absent_Days: int | None = None


class Employee_Attendacne(BaseModel):
    Employee_ID :str
    status:Literal["PRESENT","ABSENT"]
    date:date