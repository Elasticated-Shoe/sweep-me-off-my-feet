import { Entity, PrimaryColumn, Column } from "typeorm"

@Entity()
export class EntrantEntity {
    @PrimaryColumn()
    entryId: string

    @Column()
    userId: string

    @Column()
    sweepId: string
}