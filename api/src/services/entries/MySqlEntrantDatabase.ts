import { TUserEntry } from "@sweep/common";
import { IEntrantDatabase } from "./IEntrantDatabase";
import { TEntrantDatabaseOptions } from "src/config/configuration";
import { DataSource, Repository } from "typeorm";
import { EntrantEntity } from "./TypeOrm/entrants.entity";

export class MySqlEntrantDatabase implements IEntrantDatabase {
  private appDataSource: DataSource;
  private entrants: Repository<EntrantEntity>;

  public constructor(private readonly config: TEntrantDatabaseOptions) {
    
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
      entities: [EntrantEntity],
      subscribers: [],
      migrations: [],
      dropSchema: true
    })

    await this.appDataSource.initialize();

    this.entrants = this.appDataSource.getRepository(EntrantEntity);

    return;
  }

  public async getEntryForSweep(sweepId: string, userId: string): Promise<TUserEntry> {
    return await this.entrants.findOneBy({
      entryId: `${sweepId}_${userId}`
    }) as TUserEntry
  }

  public async addEntryForSweep(sweepId: string, userId: string): Promise<void> {
    const entry = new EntrantEntity();
    entry.entryId = `${sweepId}_${userId}`;
    entry.sweepId = sweepId;
    entry.userId = userId;

    await this.entrants.save(entry)
  }
}