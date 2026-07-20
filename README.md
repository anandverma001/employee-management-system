# 👨‍💼 Employee Management System

A full-stack Employee Management System built using **FastAPI, SQLite, HTML, CSS, and JavaScript**. The application allows users to manage employee records through a clean and responsive web interface.

## 🌐 Live Demo

**Application:** http://dynamic

---

## 📌 Features

- ➕ Add Employee
- 📋 View Employee List
- ✏️ Update Employee Details
- ❌ Delete Employee
- 🔍 Search Employee by Name
- 💾 Store Data in SQLite Database
- 📱 Responsive User Interface
- 🐳 Dockerized Application
- ☁️ Deployed on AWS EC2

---

## 🛠️ Technologies Used

### Backend
- Python
- FastAPI

### Frontend
- HTML5
- CSS3
- JavaScript

### Database
- SQLite

### DevOps & Cloud
- Docker
- Docker Compose
- AWS EC2
- Git
- GitHub

---

## 📂 Project Structure

```
employee-management-system/
│
├── app/
│   ├── main.py
│   ├── database.py
│   ├── models.py
│   ├── schemas.py
│   └── crud.py
│
├── static/
│   ├── style.css
│   └── script.js
│
├── templates/
│   └── index.html
│
├── Dockerfile
├── docker-compose.yml
├── requirements.txt
├── employee.db
└── README.md
```

---

## 🚀 Features Overview

The application allows users to:

- Add new employees
- View all employees
- Update employee information
- Delete employee records
- Search employees instantly
- Manage employee data through an easy-to-use interface

---

## ⚙️ Installation

### Clone the Repository

```bash
git clone https://github.com/anandverma001/employee-management-system.git
```

### Navigate to the Project

```bash
cd employee-management-system
```

### Create Virtual Environment

```bash
python -m venv venv
```

### Activate Virtual Environment

**Windows**

```bash
venv\Scripts\activate
```

**Linux / macOS**

```bash
source venv/bin/activate
```

### Install Dependencies

```bash
pip install -r requirements.txt
```

### Run the Application

```bash
uvicorn app.main:app --reload
```

Open your browser:

```
http://127.0.0.1:8000
```

---

# 🐳 Run Using Docker

## Build Docker Image

```bash
docker build -t employee-app .
```

## Run Container

```bash
docker run -d -p 8000:8000 employee-app
```

Open:

```
http://localhost:8000
```

---

## ☁️ Deployment

The application has been deployed on an **AWS EC2 Ubuntu Instance** using **Docker**.

Deployment steps:

- Launch EC2 Instance
- Install Docker
- Clone GitHub Repository
- Build Docker Image
- Run Docker Container
- Configure Security Group
- Access the application using the EC2 Public IP

---

## 📈 Future Improvements

- User Authentication
- Role-Based Access
- MySQL/PostgreSQL Support
- Export Employee Data
- Pagination
- Dashboard with Charts
- Email Notifications

---

## 👨‍💻 Author

**Anand Verma**

GitHub:

https://github.com/anandverma001

Project Repository:

https://github.com/anandverma001/employee-management-system

---

## ⭐ If you like this project

Give it a ⭐ on GitHub.

---

## 📄 License

This project is created for learning, portfolio, and demonstration purposes.
