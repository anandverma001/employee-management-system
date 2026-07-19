from pydantic import BaseModel


class EmployeeBase(BaseModel):
    name: str
    department: str
    salary: int


class EmployeeCreate(EmployeeBase):
    pass


class Employee(EmployeeBase):
    id: int

    class Config:
        from_attributes = True