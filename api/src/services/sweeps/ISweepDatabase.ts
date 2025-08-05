import { TSweep, SweepDatabaseTypes } from "@sweep/common"

export interface ISweepDatabase {
  // can't define static on an interface but please implement as such
  readonly  type: SweepDatabaseTypes
  connect(): Promise<void>
  getSweepById: (id: string) => Promise<TSweep | null>
  getSweeps: () => Promise<TSweep[]>
  createSweep: (sweep: TSweep) => Promise<void>
  updateSweep: (sweep: TSweep) => Promise<void>
}

export const ISweepDatabase = Symbol("ISweepDatabase");