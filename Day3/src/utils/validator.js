const validator = require("validator");


const validate = (data) => {
    const mandatoryField = ["firstName", "emailId", "password"];
    const IsAllowed = mandatoryField.every((k) => Object.keys(data).includes(k));
    if(!IsAllowed){
        throw new Error("Missing mandatory fields");
    }
    if(!validator.isEmail(data.emailId)){
        throw new Error("Invalid Email ID");
    }
    // if(!validator.isStrongPassword(data.password)){
    //     throw new Error("Password is not strong enough");
    // }
    if(data.password.length < 8){
        throw new Error("Password must be at least 8 characters long");
    }
    return true;


}

module.exports = validate