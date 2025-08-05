import { TEvent } from "@sweep/common";
import { IEvent } from "./IEvent";
import { Injectable } from "@nestjs/common";
import { HttpService } from "@nestjs/axios";
import { TApiSportsResponse } from "./types/TApiSportsResponse";

@Injectable()
export class ApiSportsEvents implements IEvent {
  public readonly eventType: string = "APISPORTS"
  private savedEvents: TEvent[] = [];

  public constructor(
    private readonly httpService: HttpService
  ) {

  }

  public async listAvailableEvents(): Promise<TEvent[]> {
    if(this.savedEvents.length) {
      console.log("returning previously fetched events")
      return this.savedEvents;
    }

    const response = await this.httpService.get<TApiSportsResponse>("https://v1.formula-1.api-sports.io/races?season=2024", {
      headers: {
        "x-rapidapi-key": ""
      }
    }).toPromise();

    

    this.savedEvents = response.data.response.filter(race => race.status === "Scheduled").map(race => ({
      eventId: `${race.id.toString()}:${race.competition.id.toString()}`,
      name: race.competition.name,
      type: "F1",
      competitors: [],
      startDate: (new Date(race.date)).getTime() / 1000,
      results: null
    }));

    return this.savedEvents;
  }

  public async getEvent(id: string): Promise<TEvent> {
    throw new Error("Not Implemented Exception");
  }
}