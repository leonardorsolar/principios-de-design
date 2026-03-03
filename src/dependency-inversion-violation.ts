// ❌ VIOLANDO o D do SOLID - Dependency Inversion Principle
// A classe depende diretamente de implementações concretas, não de abstrações

// Classe concreta - MySQL
class MySQLDatabaseV {
  connect(): void {
    console.log("Conectando ao MySQL...");
  }

  save(data: string): void {
    console.log(`Salvando no MySQL: ${data}`);
  }
}

// Classe que depende diretamente do MySQL
// ❌ UserRepository está acoplado a MySQLDatabase
class UserRepositoryV {
  private database: MySQLDatabaseV;

  constructor() {
    // ❌ Criando dependência aqui (acoplamento forte)
    this.database = new MySQLDatabaseV();
  }

  saveUser(name: string): void {
    this.database.connect();
    this.database.save(name);
  }
}

// Problema: Se precisar trocar de MySQL para PostgreSQL, tem que modificar UserRepository
// A classe depende de implementações concretas, não de abstrações

const userRepo = new UserRepositoryV();
userRepo.saveUser("João");


//npx ts-node src/dependency-inversion-violation.ts
//npx tsx src/dependency-inversion-violation.ts