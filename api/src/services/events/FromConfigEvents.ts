import { TEvent } from "@sweep/common";
import { IEvent } from "./IEvent";
import { Injectable } from "@nestjs/common";
import { HttpService } from "@nestjs/axios";

@Injectable()
export class FromConfigEvents implements IEvent {
  public readonly eventType: string = "CONFIG"

  public constructor(
    private readonly httpService: HttpService
  ) {

  }

  public async listAvailableEvents(): Promise<TEvent[]> {
    throw new Error("Not Implemented Exception");
  }

  public async getEvent(id: string): Promise<TEvent> {
    throw new Error("Not Implemented Exception");
  }
}