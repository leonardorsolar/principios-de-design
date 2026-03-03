// ❌ VIOLANDO o S do SOLID - Single Responsibility Principle
// Esta classe tem múltiplas responsabilidades

class User {
  private name: string;
  private email: string;
  private password: string;

  constructor(name: string, email: string, password: string) {
    this.name = name;
    this.email = email;
    this.password = password;
  }

  // Responsabilidade 1: Gerenciar dados do usuário
  getName(): string {
    return this.name;
  }

  getEmail(): string {
    return this.email;
  }

  // Responsabilidade 2: Validar dados
  validateEmail(): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(this.email);
  }

  validatePassword(): boolean {
    return this.password.length >= 8;
  }

  // Responsabilidade 3: Salvar no banco de dados
  saveToDatabase(): void {
    console.log(`Salvando usuário ${this.name} no banco de dados...`);
    // Lógica de persistência
  }

  // Responsabilidade 4: Enviar email
  sendWelcomeEmail(): void {
    console.log(`Enviando email de boas-vindas para ${this.email}...`);
    // Lógica de envio de email
  }

  // Responsabilidade 5: Gerar hash de senha
  hashPassword(): string {
    console.log(`Gerando hash para a senha...`);
    return `hashed_${this.password}`;
  }

  // Responsabilidade 6: Fazer log
  logUserCreation(): void {
    console.log(`[LOG] Usuário criado: ${this.name} - ${new Date().toISOString()}`);
  }
}

export default User;

