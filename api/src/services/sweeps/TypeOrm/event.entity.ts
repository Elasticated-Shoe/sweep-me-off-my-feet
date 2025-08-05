import { Entity, PrimaryColumn, Column, ManyToMany, OneToMany } from "typeorm"
import { SweepEntity } from "./sweep.entity"
import { ParticipantEntity } from "./participant.entity"
import { ResultEntity } from "./result.entity"

@Entity()
export class EventEntity {
    @PrimaryColumn()
    eventId: string

    @Column()
    name: string

    @Column()
    type: string

    @Column()
    startDate: number

    @ManyToMany(() => SweepEntity, (sweep) => sweep.events)
    sweeps: SweepEntity[]

    @OneToMany(() => ParticipantEntity, (event) => event.event)
    competitors: ParticipantEntity[]

    @OneToMany(() => ResultEntity, (event) => event.event)
    results: ResultEntity[]
}