$("#ContactUsFormSubmit").click(function(e) {
        e.preventdefualt(); 
    var $name = $("#name");
    var $email = $("#email");
    var $subject = $("#subject");
    var $message = $("#message");  

    var emailInput = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    var LettersOnlyInput = /^[a-zA-Z]+(?:\s[a-zA-Z]+)*$/;
    var FormValid = true;


    if (!$name.val()) {
        $("#nameValidation").html("(Your name is required)");
        $("#name").css('background-color', '#ffcccb');
        FormValid = false;
    } else if (!$name.val().match(LettersOnlyInput)) {
        $("#nameValidation").html("(You can only use letters for your name)");
        $("#name").css('background-color', '#ffcccb');
        FormValid = false;
    } else {
        $("#name").css('background-color', ''); // Removed green color
        $("#nameValidation").html("");
    }


    if (!$email.val()) {
        $("#emailValidation").html("(Your email is required)");
        $("#email").css('background-color', '#ffcccb');
        FormValid = false;
    } else if (!$email.val().match(emailInput)) {
        $("#emailValidation").html("(Email needs to be in email format)");
        $("#email").css('background-color', '#ffcccb');
        FormValid = false;
    } else {
        $("#email").css('background-color', ''); 
        $("#emailValidation").html("");
    }


    if(!$subject.val()) {
        $("#subjectValidation").html("(Your subject is required)");
        $("#subject").css('background-color', '#ffcccb');
        FormValid = false;
    } else if (!$subject.val().match(LettersOnlyInput)) {
        $("#subjectValidation").html("(You can only use letters for your subject)");
        $("#subject").css('background-color', '#ffcccb');
        FormValid = false;
    } else {
        $("#subject").css('background-color', ''); 
        $("#subjectValidation").html("");
    }


    if(!$message.val()) {
        $("#messageValidation").html("(Message is required)");
        $("#message").css('background-color', '#ffcccb');
        FormValid = false;
    } else {
        $("#message").css('background-color', ''); 
        $("#messageValidation").html("");
    }

    if(FormValid) {
        $.ajax({
            type: "POST",
            url: "sendContactForm.php",
            data: {
                name: $("#name").val(),
                email: $("#email").val(),
                subject: $("#subject").val(),
                message: $("#message").val()
            },
            success: function(data) {
                $("#FormStatus").html(data); 
                resetForm(); 
            },
            error: (jqXHR, textStatus, errorThrown) => {
                $("#FormStatus").html("There was an error in submitting your form please try again later:"); // Inform user there's been an issue
            }
        });
    }

    function resetForm() {
        $("#contactUsForm")[0].reset();
        $(".inputDetails, .MainMessage").css('background-color', '');
        $(".validation-message").html(""); 
    }
    return FormValid;
});

  
    $("#reset").click(function() {
    $("#name").css('background-color','');
    $("#email").css('background-color', '');
    $("#subject").css('background-color', '');
    $("#message").css('background-color', '');
    $("#nameValidation").html(""); 
    $("#emailValidation").html(""); 
    $("#subjectValidation").html(""); 
    $("#messageValidation").html("");   
});

document.getElementById("bookNowBtn").addEventListener("click", function () {
    window.location.href = "booking.html"; 
});