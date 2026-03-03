// ✅ RESPEITANDO o D do SOLID - Dependency Inversion Principle
// As classes dependem de abstrações (interfaces), não de implementações concretas

// Interface abstrata
interface IDatabase {
  connect(): void;
  save(data: string): void;
}

// Implementação concreta - MySQL
class MySQLDatabase implements IDatabase {
  connect(): void {
    console.log("Conectando ao MySQL...");
  }

  save(data: string): void {
    console.log(`Salvando no MySQL: ${data}`);
  }
}

// Implementação concreta - PostgreSQL
class PostgreSQLDatabase implements IDatabase {
  connect(): void {
    console.log("Conectando ao PostgreSQL...");
  }

  save(data: string): void {
    console.log(`Salvando no PostgreSQL: ${data}`);
  }
}

// UserRepository depende da abstração (IDatabase), não da implementação concreta
// ✅ Injeção de dependência pelo construtor
class UserRepository {
  private database: IDatabase;

  constructor(database: IDatabase) {
    // ✅ Recebe a dependência de fora (inversão de controle)
    this.database = database;
  }

  saveUser(name: string): void {
    this.database.connect();
    this.database.save(name);
  }
}

// Agora é fácil trocar de banco de dados sem modificar UserRepository
const mysqlDb = new MySQLDatabase();
const userRepoMySQL = new UserRepository(mysqlDb);
userRepoMySQL.saveUser("João");

console.log("\n---\n");

const postgresDb = new PostgreSQLDatabase();
const userRepoPostgres = new UserRepository(postgresDb);
userRepoPostgres.saveUser("Maria");
