import { TEventType } from "./TEventType";
import { TEventParticipantsResults } from "./TEventParticipantResults";
import { TEventParticipants } from "./TEventParticipants";

export type TEvent = {
  eventId: string,
  name: string,
  type: TEventType,
  competitors: TEventParticipants[] | null,
  startDate: number
  results: TEventParticipantsResults[] | null
}