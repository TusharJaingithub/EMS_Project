import {app} from '../../../config/firebase-config'
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";

const auth = getAuth(app)

//register a user

export const registerUser = async(email, password) => {
    try {
        const userCredential = await createUserWithEmailAndPassword(auth,email, password);
        const user = userCredential.user;
        console.log("User registered successfully:", user);
        alert("User registered successfully");
    }
    catch (error) {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.error("Error registering user:", errorCode, errorMessage);  
    }
}

//login a user

export const loginUser = async(email, password) => {
    try {
        const userCredential = await signInWithEmailAndPassword(auth,email, password);
        const user = userCredential.user;
        return user.reloadUserInfo.email;
    }
    catch (error) {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.error("Error logging in user:", errorCode, errorMessage);  
    }
}

//Logout a user
export const logoutUser = async() => {
    try {
        await signOut(auth);
        console.log("User logged out successfully");
        alert("User logged out successfully");
    }
    catch (error) {
        console.error("Error logging out user:", error);
    }
}