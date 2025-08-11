import { Types } from "mongoose"
import { IPerson } from "./Person"

export interface IShare_Holder extends Document {
    _id:Types.ObjectId
    person: IPerson
    sharePercentage: number
    acquiredDate: Date
}