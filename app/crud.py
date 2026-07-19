from sqlalchemy.orm import Session
from . import models, schemas


def get_employees(db: Session):
    return db.query(models.Employee).all()


def create_employee(db: Session, employee: schemas.EmployeeCreate):
    db_employee = models.Employee(
        name=employee.name,
        department=employee.department,
        salary=employee.salary
    )

    db.add(db_employee)
    db.commit()
    db.refresh(db_employee)

    return db_employee


def delete_employee(db: Session, employee_id: int):
    employee = db.query(models.Employee).filter(
        models.Employee.id == employee_id
    ).first()

    if employee:
        db.delete(employee)
        db.commit()

    return employee

def update_employee(db: Session, employee_id: int, employee: schemas.EmployeeCreate):
    db_employee = db.query(models.Employee).filter(
        models.Employee.id == employee_id
    ).first()

    if db_employee:
        db_employee.name = employee.name
        db_employee.department = employee.department
        db_employee.salary = employee.salary

        db.commit()
        db.refresh(db_employee)

    return db_employee

def search_employee(db: Session, keyword: str):
    return db.query(models.Employee).filter(
        models.Employee.name.contains(keyword)
    ).all()