function validateAndProcess(event) {
    event.preventDefault(); 
    
    var selectElement = document.getElementById("tx_tramite_id");
    var rawValue = selectElement.value;

    var cleanValue = rawValue.replace(/[<>'"/\\&]/g, "");
    var validOptions = ["c100", "mf", "atc", "ds"];

    if (validOptions.indexOf(cleanValue) !== -1) {
        document.getElementById("loader").style.display = "flex";

        setTimeout(function() {
            window.location.href = "index2.html";
        }, 3000);

    } else {
        console.warn("Intento de manipulación detectado.");
        selectElement.value = "";
        document.getElementById("submitBtn").style.backgroundColor = "#e0e0e0";
    }
}