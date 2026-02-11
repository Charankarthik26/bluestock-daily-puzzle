import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAwjf1Vv5r1v6NntT86r66087NiCjzpYuU",
  authDomain: "bluestock-daily-puzzle.firebaseapp.com",
  projectId: "bluestock-daily-puzzle",
  storageBucket: "bluestock-daily-puzzle.firebasestorage.app",
  messagingSenderId: "887464013332",
  appId: "1:887464013332:web:02ef26b6cdca3e09c54101",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
