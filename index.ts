import User from "./src/User";

// Usando a classe com múltiplas responsabilidades
const user = new User("João Silva", "joao@email.com", "senha123456");
user.validateEmail();
user.validatePassword();
user.hashPassword();
user.saveToDatabase();
user.sendWelcomeEmail();
user.logUserCreation();