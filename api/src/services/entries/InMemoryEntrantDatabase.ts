import { TUserEntry } from "@sweep/common";
import { IEntrantDatabase } from "./IEntrantDatabase";
import { TEntrantDatabaseOptions } from "src/config/configuration";

export class InMemoryEntrantDatabase implements IEntrantDatabase {
  private entrants: TUserEntry[] = []

  public constructor(private readonly config: TEntrantDatabaseOptions) {
    
  }
  
  public async connect(): Promise<void> {
    return;
  }

  public async getEntryForSweep(sweepId: string, userId: string): Promise<TUserEntry> {
    return this.entrants.find(entrant => entrant.sweepId === sweepId && entrant.userId === userId)
  }

  public async addEntryForSweep(sweepId: string, userId: string): Promise<void> {
    const exists = this.entrants.find(entrant => entrant.sweepId === sweepId && entrant.userId === userId)
    if(exists) {
      throw new Error("Entrant Exists Already")
    }

    this.entrants.push({
      entryId: "test",
      userId: userId,
      sweepId: sweepId,
      entered: true,
      eventAllocations: []
    })
  }
}