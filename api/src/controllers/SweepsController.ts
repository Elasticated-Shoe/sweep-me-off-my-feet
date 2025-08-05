import { Body, Controller, Get, Inject, Param, Patch, Post, Put, Req } from '@nestjs/common';
import { Public } from 'src/guards/Public';
import { Role, Roles } from 'src/guards/roles/role';
import { IEntrantDatabase } from 'src/services/entries/IEntrantDatabase';
import { ISweepDatabase } from 'src/services/sweeps/ISweepDatabase';
import { TSweep, TUserEntry } from "@sweep/common";

@Controller("sweeps")
export class SweepsController {
  constructor(
    @Inject(ISweepDatabase) private readonly sweeps: ISweepDatabase,
    @Inject(IEntrantDatabase) private readonly entrants: IEntrantDatabase,
  ) {}

  @Public()
  @Get("all")
  @Roles(Role.Admin)
  public async getAllSweeps(): Promise<TSweep[]> {
    return this.sweeps.getSweeps()
  }

  @Put()
  @Roles(Role.Admin)
  public async createASweep(@Body() requestBody): Promise<void> {
    await this.sweeps.createSweep(requestBody)
  }

  @Patch()
  @Roles(Role.Admin)
  public async updateASweep(@Body() requestBody): Promise<void> {
    await this.sweeps.updateSweep(requestBody)
  }

  @Public()
  @Get(':sweepId')
  public async getSweepById(@Param('sweepId') sweepId: string, @Req() request: Request): Promise<TSweep & TUserEntry> {
    const userId = request["user"]?.sub;
    const sweep = await this.sweeps.getSweepById(sweepId);
    const entry = await this.entrants.getEntryForSweep(sweepId, userId);

    return {
      ...sweep,
      ...entry
    }
  }

  @Post(':sweepId')
  public async addUserToSweep(@Param('sweepId') sweepId: string, @Req() request: Request): Promise<void> {
    const userId = request["user"]?.sub;
    return await this.entrants.addEntryForSweep(sweepId, userId);
  }
}
