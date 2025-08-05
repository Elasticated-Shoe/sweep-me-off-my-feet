import { Entity, PrimaryColumn, Column, OneToMany, JoinTable, ManyToMany, PrimaryGeneratedColumn } from "typeorm"
import { EventEntity } from "./event.entity"

@Entity()
export class SweepEntity {
    @PrimaryGeneratedColumn("uuid")
    sweepId: string

    @Column()
    openDate: number

    @Column()
    name: string

    @ManyToMany(() => EventEntity, (event) => event.sweeps)
    @JoinTable()
    events: EventEntity[]
}