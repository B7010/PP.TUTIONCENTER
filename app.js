// app.js — Teacher Login & Registration Logic
import { auth, db } from "./firebase-config.js";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-auth.js";
import { doc, setDoc, getDoc, getDocs, collection } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-firestore.js";

const loginBtn    = document.getElementById("loginBtn");
const registerBtn = document.getElementById("registerBtn");

// ── REGISTER ──
if (registerBtn) {
    registerBtn.addEventListener("click", async () => {
        const email    = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        if (!email || !password) return alert("Please fill both email and password.");

        try {
            const snapshot    = await getDocs(collection(db, "teachers"));
            const isFirstUser = snapshot.empty;

            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            const role   = isFirstUser ? "Master Admin" : "Teacher";
            const status = isFirstUser ? "Approved"     : "Pending";

            await setDoc(doc(db, "teachers", user.uid), {
                email: user.email,
                role,
                status,
                createdAt: new Date().toISOString()
            });

            if (isFirstUser) {
                alert("✅ Master Admin setup complete! Welcome.");
                window.location.href = "teacherdashboard.html";
            } else {
                alert("✅ Registration submitted. Awaiting Master Admin approval.");
                auth.signOut();
            }
        } catch (error) {
            alert("Registration Failed: " + error.message);
        }
    });
}

// ── LOGIN ──
if (loginBtn) {
    loginBtn.addEventListener("click", async () => {
        const email    = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        if (!email || !password) return alert("Please fill both email and password.");

        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            const userDoc = await getDoc(doc(db, "teachers", user.uid));
            if (userDoc.exists()) {
                const data = userDoc.data();
                if (data.status === "Approved") {
                    window.location.href = "teacherdashboard.html";
                } else {
                    alert("⏳ Login Denied: Your account is awaiting Master Admin approval.");
                    auth.signOut();
                }
            } else {
                alert("❌ No account record found. Please register first.");
                auth.signOut();
            }
        } catch (error) {
            alert("Login Failed: " + error.message);
        }
    });
}
