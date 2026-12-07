\# Task Manager



A simple task management web application built with HTML, CSS, JavaScript, Flask, and MySQL. The application supports creating, viewing, completing, and deleting tasks.



\## 1. Technologies



\- \*\*Frontend:\*\* HTML, CSS, JavaScript, Nginx

\- \*\*Backend:\*\* Python, Flask, Flask-CORS

\- \*\*Database:\*\* MySQL 8.0

\- \*\*Containerization:\*\* Docker, Docker Compose

\- \*\*Automation:\*\* GitHub Actions



\## 2. Project Architecture



The application consists of three main services:



\- \*\*Frontend:\*\* Provides the user interface and sends API requests to the backend.

\- \*\*Backend:\*\* Handles task-related operations through REST API endpoints.

\- \*\*Database:\*\* Stores task information in MySQL.



Docker Compose manages the three services and their communication.



\## 3. Project Structure



```text

MIS2001-Assignment3-Task-Manager/

├── .github/

│   └── workflows/

│       └── ci.yml

├── backend/

│   ├── app.py

│   ├── requirements.txt

│   └── Dockerfile

├── database/

│   └── init.sql

├── frontend/

│   ├── index.html

│   ├── style.css

│   ├── script.js

│   ├── nginx.conf

│   └── Dockerfile

└── docker-compose.yml

```



\## 4. Prerequisites



Make sure the following software is installed:



\- Docker Desktop

\- Docker Compose



\## 5. Run the Application



1\. Clone the repository:



```bash

git clone https://github.com/audrey-dev412/MIS2001-Assignment3-Task-Manager.git

```



2\. Navigate to the project directory:



```bash

cd MIS2001-Assignment3-Task-Manager

```



3\. Build and start all services:



```bash

docker compose up -d --build

```



4\. Open the application in your browser:



```text

http://localhost:8080

```



\## 6. Stop the Application



To stop and remove the containers:



```bash

docker compose down

```



The MySQL data is stored in a Docker named volume (`mysql\_data`), so stopping the containers does not remove the stored task data.



To remove the containers and database volume:



```bash

docker compose down -v

```



\*\*Warning:\*\* The `-v` option deletes the persisted database data.



\## 7. REST API Endpoints



| Method | Endpoint | Description |

|---|---|---|

| GET | `/api/tasks` | Retrieve all tasks |

| POST | `/api/tasks` | Create a new task |

| PUT | `/api/tasks/{id}` | Update task completion status |

| DELETE | `/api/tasks/{id}` | Delete a task |



\## 8. GitHub Actions



The project uses GitHub Actions for Continuous Integration (CI).



The workflow is triggered by:



\- Pushes to the `main` branch.

\- Pull requests targeting the `main` branch.



The workflow automatically:



1\. Checks out the repository.

2\. Validates the Docker Compose configuration.

3\. Builds the Docker images.



This helps identify configuration and image-building issues before changes are merged into the main branch.



\## 9. Features



\- Add new tasks.

\- View all tasks.

\- Mark tasks as completed.

\- Delete tasks.

\- Persist task data using MySQL.

\- Run the application using Docker Compose.

