$(document).ready(function () {

    $("#addBtn").click(function () {
        let text = $("#newItem").val().trim();
        if (text !== "") {
            $("#todoList").append(`<li>${text} <button class="remove">X</button></li>`);
            $("#newItem").val("");
        }
    });

    $("#newItem").keypress(function (e) {
        if (e.which === 13) {
            $("#addBtn").click();
        }
    });


    $(document).on("click", "li", function (e) {
        if (!$(e.target).hasClass("remove")) {
            $(this).toggleClass("completed");
        }
    });

    $(document).on("click", ".remove", function (e) {
        $(this).parent().fadeOut(200, function () {
            $(this).remove();
        });
        e.stopPropagation();
    });
});
