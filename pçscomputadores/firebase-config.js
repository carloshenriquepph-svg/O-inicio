// Configuração do Firebase
const firebaseConfig = {
  apiKey: "AIzaSySEU_EXEMPLO_123456",
  authDomain: "techpecas-12345.firebaseapp.com",
  projectId: "techpecas-12345",
  storageBucket: "techpecas-12345.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123def456"
};

// Inicializar Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();