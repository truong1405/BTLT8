$(document).ready(function() {
    $("#datepicker").datepicker();

    $(".add-row").click(function() {
        const newRow = {
            name: $("#name").val(),
            email: $("#email").val(),
            birthdate: $("#datepicker").val()
        };
        
        $("table tbody").append(`
            <tr>
                <td><input type="checkbox"></td>
                <td>${newRow.name}</td>
                <td>${newRow.email}</td>
                <td>${newRow.birthdate}</td>
            </tr>
        `);
        $("#name").val("");
        $("#email").val("");
        $("#datepicker").val("");
    });

    $(".delete-row").click(function() {
        $("table tbody input[type='checkbox']:checked").each(function() {
            $(this).closest("tr").remove();
        });
    });
});
