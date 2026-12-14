
document.addEventListener("DOMContentLoaded", function () {

    const homeworkForm = document.getElementById("homeworkForm");
    const taskList = document.getElementById("taskList");

    // Check if the planner exists on the page
    if (homeworkForm && taskList) {

        homeworkForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const task = document.getElementById("task").value.trim();
            const subject = document.getElementById("subject").value;
            const date = document.getElementById("date").value;

            // Check that all fields are completed
            if (task === "" || subject === "" || date === "") {
                alert("Please fill in all fields!");
                return;
            }

            // Create a new homework task
            const taskItem = document.createElement("article");
            taskItem.className = "task-item";

            const taskTitle = document.createElement("h3");
            taskTitle.textContent = task;

            const taskSubject = document.createElement("p");
            taskSubject.textContent = "Subject: " + subject;

            const taskDate = document.createElement("p");
            taskDate.textContent = "Due date: " + date;

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Remove Task";

            // Remove the task
            deleteButton.addEventListener("click", function () {
                taskItem.remove();
            });

            // Add everything to the page
            taskItem.appendChild(taskTitle);
            taskItem.appendChild(taskSubject);
            taskItem.appendChild(taskDate);
            taskItem.appendChild(deleteButton);

            taskList.appendChild(taskItem);

            // Clear the form
            homeworkForm.reset();
        });
    }

});
