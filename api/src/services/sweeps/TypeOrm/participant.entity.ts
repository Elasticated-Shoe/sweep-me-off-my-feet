import { Entity, PrimaryColumn, Column, ManyToOne } from "typeorm"
import { EventEntity } from "./event.entity"

@Entity()
export class ParticipantEntity {
    @PrimaryColumn()
    participantId: string

    @Column()
    name: string

    @ManyToOne(() => EventEntity, (event) => event.competitors)
    event: EventEntity
}