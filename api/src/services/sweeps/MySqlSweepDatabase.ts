import { ISweepDatabase } from "./ISweepDatabase";
import { Injectable } from "@nestjs/common";
import { TSweepDatabaseOptions } from "src/config/configuration";
import { DataSource, Repository } from "typeorm";
import { SweepEntity } from "./TypeOrm/sweep.entity";
import { ParticipantEntity } from "./TypeOrm/participant.entity";
import { ResultEntity } from "./TypeOrm/result.entity";
import { EventEntity } from "./TypeOrm/event.entity";
import { TEvent, TEventParticipants, SweepDatabaseTypes, TSweep } from "@sweep/common";

@Injectable()
export class MySqlSweepDatabase implements ISweepDatabase {
  public readonly type: SweepDatabaseTypes = SweepDatabaseTypes.MYSQL;
  
  private appDataSource: DataSource;
  private sweeps: Repository<SweepEntity>;
  private events: Repository<EventEntity>;
  private participants: Repository<ParticipantEntity>;

  public constructor(private readonly config: TSweepDatabaseOptions) {
    
  }

  public async connect(): Promise<void> {
    this.appDataSource = new DataSource({
      type: "mysql",
      host: this.config.host,
      port: this.config.port,
      username: this.config.username,
      password: this.config.password,
      database: "sweeps",
      synchronize: true,
      logging: true,
      entities: [SweepEntity, ParticipantEntity, ResultEntity, EventEntity],
      subscribers: [],
      migrations: [],
      dropSchema: true
    })

    await this.appDataSource.initialize();

    this.sweeps = this.appDataSource.getRepository(SweepEntity);
    this.events = this.appDataSource.getRepository(EventEntity);
    this.participants = this.appDataSource.getRepository(ParticipantEntity);

    return;
  }

  public async getSweepById(id: string): Promise<TSweep> {
    return (await this.sweeps.findOne({
      where: {
        sweepId: id,
      },
      relations: {
        events: {
          competitors: true,
          results: true
        }
      },
    })) as unknown as TSweep
  }

  public async getSweeps(): Promise<TSweep[]> {
    return (await this.sweeps.find({
      relations: {
        events: {
          competitors: true,
          results: true
        },
      }
    })) as unknown as TSweep[]
  }

  public async createSweep(sweep: TSweep): Promise<void> {
    console.log(sweep)
    const events = [];
    for(const event of sweep.events) {
      const participants = []
      for(const participant of event.competitors) {
        const participantEntity = this.competitorToEntity(participant)

        participants.push(participantEntity);
        await this.participants.manager.save(participantEntity);
      }

      const eventEntity = this.eventToEntity(event, participants);
      
      events.push(eventEntity);
      await this.events.manager.save(eventEntity)
    }

    const sweepEntity = this.sweepToEntity(sweep, events);

    await this.sweeps.save(sweepEntity)
  }

  public async updateSweep(sweep: TSweep): Promise<void> {
    const eventEntities = [];
    for(const event of sweep.events) {
      const competitorEntities = []
      for(const competitor of event.competitors) {
        let competitorEntity = await this.participants.findOneBy({
          participantId: competitor.participantId
        });
        competitorEntity = competitorEntity ? this.competitorToEntity(competitor, competitorEntity) : this.competitorToEntity(competitor);
        competitorEntities.push(competitorEntity);
        await this.participants.manager.save(competitorEntities);
      }

      let eventEntity = await this.events.findOneBy({
        eventId: event.eventId
      });
      eventEntity = eventEntity ? this.eventToEntity(event, competitorEntities, eventEntity) : this.eventToEntity(event, competitorEntities)
      eventEntities.push(eventEntity);
      await this.events.manager.save(eventEntity);
    }

    let sweepEntity = await this.sweeps.findOneBy({
      sweepId: sweep.sweepId
    });
    sweepEntity = sweepEntity ? this.sweepToEntity(sweep, eventEntities, sweepEntity) : this.sweepToEntity(sweep, eventEntities)
    await this.sweeps.manager.save(sweepEntity);
  }

  private competitorToEntity(competitor: TEventParticipants, participantEntity = new ParticipantEntity()): ParticipantEntity {
    participantEntity.name = competitor.name;
    participantEntity.participantId = competitor.participantId

    return participantEntity; 
  }

  private eventToEntity(event: TEvent, competitorEntities: ParticipantEntity[], eventEntity = new EventEntity()): EventEntity {
    eventEntity.eventId = event.eventId
    eventEntity.name = event.name;
    eventEntity.startDate = event.startDate;
    eventEntity.type = event.type;

    eventEntity.competitors = competitorEntities;

    return eventEntity;
  }

  private sweepToEntity(sweep: TSweep, eventEntities: EventEntity[], sweepEntity = new SweepEntity()): SweepEntity {
    sweepEntity.name = sweep.name;
    sweepEntity.openDate = sweep.openDate
    
    sweepEntity.events = eventEntities;

    return sweepEntity
  }
}