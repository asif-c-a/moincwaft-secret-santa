import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyCNdEtZTWFwy49Ac0DlCPMw64T-sMfa2bc",
    authDomain: "moincwaft-secret-santa.firebaseapp.com",
    projectId: "moincwaft-secret-santa",
    storageBucket: "moincwaft-secret-santa.firebasestorage.app",
    messagingSenderId: "206307648916",
    appId: "1:206307648916:web:9f74bcd65d50c4b43b1b81"
};

const STORAGE_KEY = "secret_santa_submitted_name";

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

const sendbutton = document.querySelector(".inputs button");
const sendbuttonImg = document.querySelector(".inputs button img");
const namebox = document.querySelector(".inputs input");

function lockForm(savedName) {
    if (namebox) {
        namebox.value = savedName || "";
        namebox.disabled = true;
    }
    if (sendbutton) {
        sendbutton.disabled = true;
    }
    if (sendbuttonImg) {
        sendbuttonImg.src = "assets/sent.png";
    }
}

const alreadySubmitted = localStorage.getItem(STORAGE_KEY);
if (alreadySubmitted) {
    lockForm(alreadySubmitted);
}

sendbutton?.addEventListener("click", async () => {
    if (localStorage.getItem(STORAGE_KEY)) {
        alert("You have already submitted a name.");
        return;
    }

    const name = namebox?.value.trim() || "";

    if (!name) {
        alert("Insert your name.");
        return;
    }

    sendbutton.disabled = true;

    try {
        await registerName(name);
        localStorage.setItem(STORAGE_KEY, name);
        lockForm(name);
    } catch (err) {
        console.error("Failed to save name:", err);
        alert("Could not save your name. Please try again.");
        sendbutton.disabled = false;
    }
});

async function registerName(name) {
    const docRef = await addDoc(collection(db, "santas-names"), {
        name
    });
    return docRef.id;
}