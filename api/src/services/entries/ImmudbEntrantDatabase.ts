import { TUserEntry } from "@sweep/common";
import { IEntrantDatabase } from "./IEntrantDatabase";
import { TEntrantDatabaseOptions } from "src/config/configuration";

export class ImmundbEntrantDatabase implements IEntrantDatabase {
  public constructor(private readonly config: TEntrantDatabaseOptions) {
    
  }
  
  public async connect(): Promise<void> {
    throw new Error("Not Implemented");
  }

  public async getEntryForSweep(sweepId: string, userId: string): Promise<TUserEntry> {
    throw new Error("Not Implemented");
  }

  public async addEntryForSweep(sweepId: string, userId: string): Promise<void> {
    throw new Error("Not Implemented");
  }
}