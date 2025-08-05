import { Entity, PrimaryColumn, Column, ManyToOne, PrimaryGeneratedColumn } from "typeorm"
import { EventEntity } from "./event.entity"

@Entity()
export class ResultEntity {
    @PrimaryColumn()
    id: number
    
    @Column()
    eventId: string

    @Column()
    participantId: string

    @Column()
    position: number

    @ManyToOne(() => EventEntity, (event) => event.results)
    event: EventEntity
}