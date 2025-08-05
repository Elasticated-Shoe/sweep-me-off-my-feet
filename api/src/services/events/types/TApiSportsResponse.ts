import { TApiSportsEvent } from "./TApiSportsEvent"

export type TApiSportsResponse = {
  errors: string[],
  response: TApiSportsEvent[]
}