# 🎓 Webinar Platform (Fullstack)

A fullstack webinar management platform where admins can create webinars and users can register, join sessions, and access shared resources.

## 🛠️ Tech Stack

### Frontend

* React.js
* Tailwind CSS
* Framer Motion
* React Router

### Backend

* Spring Boot
* REST APIs
* JPA / Hibernate

### Database

* H2 (for deployment) / MySQL (local)

### Deployment

* Frontend → Vercel
* Backend → Render

---

## ✨ Features

### 🔐 Authentication

* User Registration & Login
* Role-based access (Admin / User)

### 👨‍🏫 Admin Features

* Create webinars
* Start / End live sessions
* Upload resources (PDF, links, recordings)
* View registered users
* Delete webinars

### 👨‍🎓 User Features

* View all webinars
* Register / Unregister
* Join live sessions
* Access uploaded resources

### 📦 System Features

* Responsive UI
* Session management using localStorage
* Real-time updates
* Clean dashboard design

---

## 🔗 API Endpoints

### Authentication

* `POST /api/auth/register` → Register user
* `POST /api/auth/login` → Login user

### Webinars

* Create Webinar
* Fetch Webinars
* Delete Webinar

### Resources

* Upload resources to webinar

---

## 📁 Project Structure

```
webinar-platform/
 ├── frontend/   # React Application
 └── backend/    # Spring Boot Application
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/webinar-platform.git
cd webinar-platform
```

---

### 2️⃣ Run Backend

```bash
cd backend
./mvnw spring-boot:run
```

---

### 3️⃣ Run Frontend

```bash
cd frontend
npm install
npm start
```

---

## 🌐 Deployment

### Backend (Render)

* Connect GitHub repo
* Set root directory → backend
* Build: `./mvnw clean install`
* Start: `java -jar target/*.jar`

### Frontend (Vercel)

* Import project
* Set root directory → frontend
* Deploy

---

## 👥 Team Contribution

| Member   | Responsibility                                    |
| -------- | ------------------------------------------------- |
| V.RAMANUJA | Frontend (UI/UX, Routing, Validation)             |
| M.L.V.SRIRAM | Backend (APIs, Authentication, Database)          |
| K.SEKHAR SAHIL | Integration (API calls, Session, Git, Deployment) |

---

## 📌 Key Highlights

* Fullstack architecture (React + Spring Boot)
* Role-based system
* REST API integration
* Clean UI & responsive design
* Deployed and accessible online

---

## 📄 License

This project is for educational and demonstration purposes.

---

## 🙌 Acknowledgement

Built as part of a fullstack web development project / hackathon.

---
