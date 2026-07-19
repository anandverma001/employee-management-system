from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from fastapi import Query

from .database import get_db
from . import crud, schemas

router = APIRouter()


@router.get("/employees", response_model=list[schemas.Employee])
def get_all_employees(db: Session = Depends(get_db)):
    return crud.get_employees(db)


@router.post("/employees", response_model=schemas.Employee)
def add_employee(
    employee: schemas.EmployeeCreate,
    db: Session = Depends(get_db)
):
    return crud.create_employee(db, employee)


@router.delete("/employees/{employee_id}")
def delete_employee(
    employee_id: int,
    db: Session = Depends(get_db)
):
    crud.delete_employee(db, employee_id)
    return {"message": "Employee Deleted"}

@router.put("/employees/{employee_id}", response_model=schemas.Employee)
def update_employee(
    employee_id: int,
    employee: schemas.EmployeeCreate,
    db: Session = Depends(get_db)
):
    return crud.update_employee(db, employee_id, employee)

@router.get("/search", response_model=list[schemas.Employee])
def search(
    keyword: str = Query(...),
    db: Session = Depends(get_db)
):
    return crud.search_employee(db, keyword)