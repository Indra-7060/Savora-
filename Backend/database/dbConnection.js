import mongoose from "mongoose";

export const dbConnection = () => {
    mongoose.
        connect(process.env.MONGO_URI, {
            dbName: "Restaurant",
        })
        .then(() => {
            console.log("Connected To Database Succesfully....!");
        })
        .catch(err => {
            console.log(`Some Error Occur While Connecting To Database...! ${err}`);
        });
};