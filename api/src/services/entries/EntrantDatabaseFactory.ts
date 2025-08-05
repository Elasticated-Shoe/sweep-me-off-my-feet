import { EntrantDatabaseTypes } from "@sweep/common";
import { TEntrantDatabaseOptions } from "src/config/configuration";
import { ConfigService } from "@nestjs/config";
import { IEntrantDatabase } from "./IEntrantDatabase";
import { InMemoryEntrantDatabase } from "./InMemoryEntrantDatabase";
import { MySqlEntrantDatabase } from "./MySqlEntrantDatabase";
import { ImmundbEntrantDatabase } from "./ImmudbEntrantDatabase";

export const EntrantDatabaseFactory = async (config: ConfigService): Promise<IEntrantDatabase> => {
  const databaseConfig = config.get<TEntrantDatabaseOptions>("entrantDatabase")

  let database: IEntrantDatabase; 
  switch (databaseConfig.type) {
    case EntrantDatabaseTypes.INMEMORY:
        database = new InMemoryEntrantDatabase(databaseConfig)
        break;
    case EntrantDatabaseTypes.MYSQL:
        database = new MySqlEntrantDatabase(databaseConfig)
        break;
    case EntrantDatabaseTypes.IMMUDB:
        database = new ImmundbEntrantDatabase(databaseConfig)
        break;
    default:
      throw new Error(`Database of type ${databaseConfig.type} not found in factory method`)
  }

  await database.connect()

  return database;
}