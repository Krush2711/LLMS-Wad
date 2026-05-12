$(document).ready(function(){

  // Array for storing users

  let users = JSON.parse(localStorage.getItem("users")) || [];

  // Display old users

  displayUsers();

  // Register Button

  $("#registerBtn").click(function(){

    let name = $("#name").val();
    let email = $("#email").val();
    let password = $("#password").val();

    // Create Object

    let userData = {

      name:name,
      email:email,
      password:password

    };

    // AJAX POST Method

    $.ajax({

      url:"https://jsonplaceholder.typicode.com/posts",

      type:"POST",

      data:userData,

      success:function(response){

        // Push into Array

        users.push(userData);

        // Store in Local Storage

        localStorage.setItem(
          "users",
          JSON.stringify(users)
        );

        // Display Users

        displayUsers();

        // Clear Inputs

        $("#name").val("");
        $("#email").val("");
        $("#password").val("");

        alert("User Registered Successfully");

      }

    });

  });

  // Function to Display Users

  function displayUsers(){

    $("#userList").html("");

    users.forEach(function(user){

      $("#userList").append(

        "<li>" +
        user.name + " - " +
        user.email +
        "</li>"

      );

    });

  }

});