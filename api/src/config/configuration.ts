import { SweepDatabaseTypes, EntrantDatabaseTypes } from "@sweep/common";

export type TDatabaseOptions<T> = {
  type: T,
  host: string,
  port: number,
  username: string,
  password: string
}

export type TAuthOptions = {
  jwksUri: string
  disable: boolean
}

export type TSweepDatabaseOptions = TDatabaseOptions<SweepDatabaseTypes>
export type TEntrantDatabaseOptions = TDatabaseOptions<EntrantDatabaseTypes>

export type TConfig = {
  port: number,
  auth: TAuthOptions
  sweepDatabase: TSweepDatabaseOptions,
  entrantDatabase: TEntrantDatabaseOptions,
}

const validateDatabaseType = <T>(database: string, databaseTypes): T => {
  if(Object.values<string>(databaseTypes).includes(database)) {
    return database as T
  }

  throw new Error(`Database of type: ${database} is unsupported`);
}

const validateAuthOption = (auth: string, environment): boolean => {
  const disabled = auth === "true";
  if(disabled && environment !== "development") {
    throw new Error("Cannot disable auth in environment that is not 'development'")
  }

  return disabled;
}

export default (): TConfig => ({
  port: parseInt(process.env.PORT) || 3000,
  auth: {
    jwksUri: process.env.JWKS_URI,
    disable: validateAuthOption(process.env.AUTH_DISABLE, process.env.NODE_ENV)
  },
  sweepDatabase: {
    type: validateDatabaseType<SweepDatabaseTypes>(process.env.SWEEP_DATABASE, SweepDatabaseTypes),
    host: process.env.SWEEP_DATABASE_HOST,
    port: parseInt(process.env.SWEEP_DATABASE_PORT),
    username: process.env.SWEEP_DATABASE_USERNAME,
    password: process.env.SWEEP_DATABASE_PASSWORD
  },
  entrantDatabase: {
    type: validateDatabaseType<EntrantDatabaseTypes>(process.env.ENTRANT_DATABASE, EntrantDatabaseTypes),
    host: process.env.ENTRANT_DATABASE_HOST,
    port: parseInt(process.env.ENTRANT_DATABASE_PORT),
    username: process.env.ENTRANT_DATABASE_USERNAME,
    password: process.env.ENTRANT_DATABASE_PASSWORD
  }
});