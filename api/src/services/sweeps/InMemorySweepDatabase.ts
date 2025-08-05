import { TSweepDatabaseOptions } from "src/config/configuration";
import { ISweepDatabase } from "./ISweepDatabase";
import { TSweep, SweepDatabaseTypes } from "@sweep/common";

export class InMemorySweepDatabase implements ISweepDatabase {
  private sweeps: TSweep[] = [];

  public type: SweepDatabaseTypes = SweepDatabaseTypes.INMEMORY;

  public constructor(private readonly config: TSweepDatabaseOptions) {
    
  }
  
  public async getSweepById(id: string): Promise<TSweep> {
    return this.sweeps.find(sweep => sweep.sweepId === id);
  }

  public async getSweeps(): Promise<TSweep[]> {
    return this.sweeps;
  }

  public async createSweep(sweep: TSweep): Promise<void> {
    this.sweeps.push({
      sweepId: "id",
      openDate: sweep.openDate,
      name: sweep.name,
      events: sweep.events.length ? sweep.events : []
    })
  }

  public async updateSweep(sweep: TSweep): Promise<void> {
    const existingSweep = this.sweeps.findIndex(sweep => sweep.sweepId === sweep.sweepId);
    if(existingSweep === -1) {
      throw new Error("Sweep does not exist")
    }

    this.sweeps[existingSweep] = sweep
  }
  
  public async connect(): Promise<void> {
    return;
  }
}