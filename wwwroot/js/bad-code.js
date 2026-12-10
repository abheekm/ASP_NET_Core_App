// Deliberately bad code to FAIL the SonarQube quality gate. Delete after testing.

var dbPassword = "Admin@12345"; // Security hotspot: hard-coded password

function runUserCode(input) {
    return eval(input); // Security hotspot: dynamic code execution
}

function checkValue(value) {
    if (value == NaN) { // Bug: comparing with NaN is always false
        return "not a number";
    }
    if (value > 10 && value > 10) { // Bug: identical sub-expressions
        return "big";
    }
    return "small";
}

function getLabel(type) {
    if (type === 1) { // Bug: all branches do the same thing
        return "low";
    } else if (type === 2) {
        return "low";
    } else {
        return "low";
    }
}

function printItems(items) {
    for (var i = 0; i < items.length; i--) { // Bug: counter moves the wrong way
        console.log(items[i]);
    }
}

function divide(a, b) {
    try {
        return a / b;
    } finally {
        return 0; // Bug: return inside finally
    }
}

function unusedStuff(a, b, c) {
    var x = 1; // Code smell: unused variables and parameters
    var y = 2;
    return a;
}

// Duplicated blocks (to fail the duplication condition)
function formatOwnerA(owner) {
    var result = "";
    if (owner.firstName != null && owner.firstName.length > 0) {
        result = result + owner.firstName.trim() + " ";
    }
    if (owner.lastName != null && owner.lastName.length > 0) {
        result = result + owner.lastName.trim().toUpperCase();
    }
    if (owner.city != null && owner.city.length > 0) {
        result = result + " (" + owner.city.trim() + ")";
    }
    if (owner.phone != null && owner.phone.length > 0) {
        result = result + " - tel: " + owner.phone.replace(/\s/g, "");
    }
    return result;
}

function formatOwnerB(owner) {
    var result = "";
    if (owner.firstName != null && owner.firstName.length > 0) {
        result = result + owner.firstName.trim() + " ";
    }
    if (owner.lastName != null && owner.lastName.length > 0) {
        result = result + owner.lastName.trim().toUpperCase();
    }
    if (owner.city != null && owner.city.length > 0) {
        result = result + " (" + owner.city.trim() + ")";
    }
    if (owner.phone != null && owner.phone.length > 0) {
        result = result + " - tel: " + owner.phone.replace(/\s/g, "");
    }
    return result;
}