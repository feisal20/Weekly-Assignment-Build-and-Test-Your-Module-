import {
  BadRequestException, ConflictException, Injectable, NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Event, EventDocument } from './schemas/event.schema';
import { CreateEventDto } from './dto/create-event.dto';

@Injectable()
export class EventsService {
  constructor(
    @InjectModel(Event.name) private readonly eventModel: Model<EventDocument>,
  ) {}

  async create(dto: CreateEventDto, userId: string) {
    const startsAt = new Date(dto.startsAt);
    const endsAt = new Date(dto.endsAt);
    if (!Number.isFinite(startsAt.getTime()) || !Number.isFinite(endsAt.getTime())) {
      throw new BadRequestException('Event dates must be valid.');
    }
    if (startsAt.getTime() <= Date.now()) {
      throw new BadRequestException('Event must start in the future.');
    }
    if (endsAt.getTime() <= startsAt.getTime()) {
      throw new BadRequestException('Event end must be after its start.');
    }
    return this.eventModel.create({
      ...dto,
      startsAt,
      endsAt,
      createdBy: new Types.ObjectId(userId),
      registrations: [],
    });
  }

  async findAll() {
    return this.eventModel.find().sort({ startsAt: 1 }).exec();
  }

  async findOne(id: string) {
    if (!Types.ObjectId.isValid(id)) throw new NotFoundException('Event not found.');
    const event = await this.eventModel.findById(id).exec();
    if (!event) throw new NotFoundException('Event not found.');
    return event;
  }

  async register(id: string, userId: string) {
    const event = await this.findOne(id);
    if (event.startsAt.getTime() <= Date.now()) {
      throw new BadRequestException('Registration is closed for past events.');
    }
    const userObjectId = new Types.ObjectId(userId);
    if (event.registrations.some((registeredId) => registeredId.equals(userObjectId))) {
      throw new ConflictException('You are already registered for this event.');
    }
    if (event.registrations.length >= event.capacity) {
      throw new BadRequestException('Event is full.');
    }
    event.registrations.push(userObjectId);
    await event.save();
    return event;
  }
}
