import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type EventDocument = HydratedDocument<Event>;

@Schema({ timestamps: true })
export class Event {
  @Prop({ required: true, trim: true, minlength: 3, maxlength: 100 })
  title: string;

  @Prop({ required: true, trim: true, maxlength: 2000 })
  description: string;

  @Prop({ required: true, type: Date })
  startsAt: Date;

  @Prop({ required: true, type: Date })
  endsAt: Date;

  @Prop({ required: true, trim: true, minlength: 2, maxlength: 120 })
  location: string;

  @Prop({ required: true, min: 1, max: 5000 })
  capacity: number;

  @Prop({ required: true, type: Types.ObjectId, ref: 'User' })
  createdBy: Types.ObjectId;

  @Prop({ type: [{ type: Types.ObjectId, ref: 'User' }], default: [] })
  registrations: Types.ObjectId[];
}

export const EventSchema = SchemaFactory.createForClass(Event);
EventSchema.index({ startsAt: 1 });
EventSchema.index({ createdBy: 1 });
