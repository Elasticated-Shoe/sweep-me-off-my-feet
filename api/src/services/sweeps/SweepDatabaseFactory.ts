import { SweepDatabaseTypes } from "@sweep/common";
import { ISweepDatabase } from "./ISweepDatabase";
import { TSweepDatabaseOptions } from "src/config/configuration";
import { ConfigService } from "@nestjs/config";
import { MySqlSweepDatabase } from "./MySqlSweepDatabase";

export const SweepDatabaseFactory = async (config: ConfigService): Promise<ISweepDatabase> => {
  const databaseConfig = config.get<TSweepDatabaseOptions>("sweepDatabase")

  let database: ISweepDatabase; 
  switch (databaseConfig.type) {
    case SweepDatabaseTypes.MYSQL:
      database = new MySqlSweepDatabase(databaseConfig)
      break;
    default:
      throw new Error(`Database of type ${databaseConfig.type} not found in factory method`)
  }

  await database.connect()

  return database;
}