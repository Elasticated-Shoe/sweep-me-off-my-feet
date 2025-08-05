import { TUserEntry } from "@sweep/common";

export interface IEntrantDatabase {
  connect(): Promise<void>
  getEntryForSweep: (sweepId: string, userId: string) => Promise<TUserEntry | null>
  addEntryForSweep: (sweepId: string, userId: string) => Promise<void>
}

export const IEntrantDatabase = Symbol("IEntrantDatabase");