
$(document).ready(function () {



    $("#today").text(new Date().toLocaleDateString());
    $("#year").text(new Date().getFullYear());


  

    var currentPage = window.location.pathname.split("/").pop();

    if (currentPage === "") {
        currentPage = "index.html";
    }

    $(".nav-link").each(function () {
        var linkPage = $(this).attr("href");

        $(this).removeClass("active");

        if (linkPage === currentPage) {
            $(this).addClass("active");
        }
    });



    $("#menuButton").click(function () {
        $("body").toggleClass("menu-open");
    });




    var tasks = JSON.parse(localStorage.getItem("studentTasks") || "[]");

    function showTasks() {

        $("#taskList").empty();

        if (tasks.length === 0) {
            $("#taskList").text("No tasks added yet.");
        }

        tasks.forEach(function (task, index) {

            var item = $("<div class='task'></div>");
            var text = $("<span></span>");

            var taskText = task.name;

            if (task.subject) {
                taskText += " - " + task.subject;
            }

            if (task.date) {
                taskText += " (Due: " + task.date + ")";
            }

            text.text(taskText);

            if (task.done) {
                item.addClass("done");
            }

            var doneButton = $("<button type='button'>Done</button>");
            var deleteButton = $("<button type='button'>Delete</button>");

            doneButton.click(function () {
                tasks[index].done = !tasks[index].done;
                saveTasks();
            });

            deleteButton.click(function () {
                tasks.splice(index, 1);
                saveTasks();
            });

            item.append(text, doneButton, deleteButton);
            $("#taskList").append(item);
        });
    }

    function saveTasks() {
        localStorage.setItem("studentTasks", JSON.stringify(tasks));
        showTasks();
    }

    $("#taskForm").submit(function (event) {

        event.preventDefault();

        var taskName = $("#taskInput").val().trim();

        if (taskName === "") {
            return;
        }

        tasks.push({
            name: taskName,
            date: $("#taskDate").val(),
            done: false
        });

        saveTasks();

        this.reset();
    });

    showTasks();




    var goals = JSON.parse(localStorage.getItem("studentGoals") || "[]");

    function showGoals() {

        $("#goalList").empty();

        if (goals.length === 0) {
            $("#goalList").text("No goals added yet.");
        }

        goals.forEach(function (goal, index) {

            var row = $("<div class='task'></div>");
            var label = $("<span></span>").text(goal.name);

            if (goal.done) {
                row.addClass("done");
            }

            var doneButton = $("<button type='button'>Mark done</button>");
            var deleteButton = $("<button type='button'>Delete</button>");

            doneButton.click(function () {
                goals[index].done = !goals[index].done;
                saveGoals();
            });

            deleteButton.click(function () {
                goals.splice(index, 1);
                saveGoals();
            });

            row.append(label, doneButton, deleteButton);

            $("#goalList").append(row);
        });
    }

    function saveGoals() {
        localStorage.setItem("studentGoals", JSON.stringify(goals));
        showGoals();
    }

    $("#goalForm").submit(function (event) {

        event.preventDefault();

        var goalName = $("#goalInput").val().trim();

        if (goalName === "") {
            return;
        }

        goals.push({
            name: goalName,
            done: false
        });

        saveGoals();

        this.reset();
    });

    showGoals();


  

    var notes = JSON.parse(localStorage.getItem("studentNotes") || "[]");

    function showNotes() {

        $("#notesList").empty();

        if (notes.length === 0) {
            $("#notesList").text("No notes saved yet.");
        }

        notes.forEach(function (note, index) {

            var card = $("<div class='card note-card'></div>");

            var title = $("<h3></h3>").text(note.title);
            var text = $("<p></p>").text(note.text);

            var deleteButton = $("<button class='delete-button' type='button'>Delete note</button>");

            deleteButton.click(function () {

                notes.splice(index, 1);

                localStorage.setItem("studentNotes", JSON.stringify(notes));

                showNotes();
            });

            card.append(title, text, deleteButton);

            $("#notesList").append(card);
        });
    }

    $("#noteForm").submit(function (event) {

        event.preventDefault();

        var noteTitle = $("#noteTitle").val().trim();
        var noteText = $("#noteContent").val().trim();

        if (noteTitle === "" || noteText === "") {
            return;
        }

        notes.push({
            title: noteTitle,
            text: noteText
        });

        localStorage.setItem("studentNotes", JSON.stringify(notes));

        showNotes();

        this.reset();
    });

    showNotes();

});
