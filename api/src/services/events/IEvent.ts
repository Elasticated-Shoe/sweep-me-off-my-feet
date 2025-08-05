import { TEvent, TEventType } from "@sweep/common";

export interface IEvent {
  readonly eventType: TEventType
  listAvailableEvents: () => Promise<TEvent[]>
  getEvent: (id: string) => Promise<TEvent>
}