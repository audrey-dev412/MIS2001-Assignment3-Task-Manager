
import os
import time

from flask import Flask, jsonify, request
from flask_cors import CORS
import mysql.connector
from mysql.connector import Error

app = Flask(__name__)
CORS(app)

# Database configuration
DB_CONFIG = {
    "host": os.getenv("DB_HOST", "127.0.0.1"),
    "port": int(os.getenv("DB_PORT", "3306")),
    "user": os.getenv("DB_USER", "root"),
    "password": os.getenv("DB_PASSWORD", "rootpassword"),
    "database": os.getenv("DB_NAME", "task_manager")
}

# Connect to MySQL with retry
def get_db_connection():
    for attempt in range(10):
        try:
            connection = mysql.connector.connect(**DB_CONFIG)
            return connection
        except Error:
            if attempt == 9:
                raise
            time.sleep(3)


# GET: Retrieve all tasks
@app.route("/api/tasks", methods=["GET"])
def get_tasks():
    connection = get_db_connection()
    cursor = connection.cursor(dictionary=True)

    cursor.execute(
        "SELECT id, title, completed FROM tasks ORDER BY id"
    )
    tasks = cursor.fetchall()

    cursor.close()
    connection.close()

    for task in tasks:
        task["completed"] = bool(task["completed"])

    return jsonify(tasks)


# POST: Add a new task
@app.route("/api/tasks", methods=["POST"])
def add_task():
    data = request.get_json(silent=True) or {}
    title = data.get("title", "").strip()

    if not title:
        return jsonify({"error": "Task title is required"}), 400

    connection = get_db_connection()
    cursor = connection.cursor()

    cursor.execute(
        "INSERT INTO tasks (title, completed) VALUES (%s, FALSE)",
        (title,)
    )
    connection.commit()

    new_id = cursor.lastrowid

    cursor.close()
    connection.close()

    return jsonify({
        "id": new_id,
        "title": title,
        "completed": False
    }), 201


# PUT: Toggle task completion status
@app.route("/api/tasks/<int:task_id>", methods=["PUT"])
def update_task(task_id):
    connection = get_db_connection()
    cursor = connection.cursor()

    cursor.execute(
        "UPDATE tasks SET completed = NOT completed WHERE id = %s",
        (task_id,)
    )

    updated = cursor.rowcount
    connection.commit()

    cursor.close()
    connection.close()

    if updated == 0:
        return jsonify({"error": "Task not found"}), 404

    return jsonify({"message": "Task updated"})


# DELETE: Remove a task
@app.route("/api/tasks/<int:task_id>", methods=["DELETE"])
def delete_task(task_id):
    connection = get_db_connection()
    cursor = connection.cursor()

    cursor.execute(
        "DELETE FROM tasks WHERE id = %s",
        (task_id,)
    )

    deleted = cursor.rowcount
    connection.commit()

    cursor.close()
    connection.close()

    if deleted == 0:
        return jsonify({"error": "Task not found"}), 404

    return jsonify({"message": "Task deleted"})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
