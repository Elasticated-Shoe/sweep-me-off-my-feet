import { TApiSportsCompetition } from "./TApiSportsCompetition"

export type TApiSportsEvent = {
  id: number,
  competition: TApiSportsCompetition
  date: string
  status: "Completed" | "Scheduled"
}