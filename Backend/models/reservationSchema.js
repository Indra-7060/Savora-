import mongoose from "mongoose";
import validator from "validator";

const reservationSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        minLength: [3, "First Name Must Contain At Least 3 Characters....!"],
        maxLength: [30, "First Name Must Contain At Least 30 Characters....!"],
    },
    lastName: {
        type: String,
        required: true,
        minLength: [3, "Last Name Must Contain At Least 3 Characters....!"],
        maxLength: [30, "Last Name Must Contain At Least 30 Characters....!"],
    },
    email: {
        type: String,
        required: true,
        validate: [validator.isEmail, "Provide a Valid Email"]
    },
    phone: {
        type: String,
        required: true,
        minLength: [10, "Phone Number Must Contain Only 10 Digits....!"],
        maxLength: [10, "Phone Number Must Contain Only 10 Digits....!"],
    },
    time: {
        type: String,
        required: true,
    },
    date: {
        type: String,
        required: true,
    },
});

export const Reservation = mongoose.model("Reservation", reservationSchema)