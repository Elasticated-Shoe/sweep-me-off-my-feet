import { TEvent } from "./TEvent"

export type TSweep = {
  sweepId: string,
  openDate: number,
  name: string,
  events: TEvent[]
}