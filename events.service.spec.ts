import { BadRequestException, ConflictException, NotFoundException } from '@nestjs/common';
import { Types } from 'mongoose';
import { EventsService } from './events.service';

describe('EventsService', () => {
  let service: EventsService;
  let model: any;

  const future = (minutes: number) => new Date(Date.now() + minutes * 60_000);
  const event = (overrides: any = {}) => ({
    _id: new Types.ObjectId(),
    startsAt: future(60),
    endsAt: future(120),
    capacity: 2,
    registrations: [],
    save: jest.fn().mockResolvedValue(undefined),
    ...overrides,
  });

  beforeEach(() => {
    model = {
      create: jest.fn(),
      find: jest.fn().mockReturnValue({ sort: jest.fn().mockReturnValue({ exec: jest.fn() }) }),
      findById: jest.fn(),
    };
    service = new EventsService(model);
  });

  it('creates an event with server-assigned creator and empty registrations', async () => {
    const dto: any = {
      title: 'Community meeting', description: 'Monthly meeting',
      startsAt: future(60).toISOString(), endsAt: future(120).toISOString(),
      location: 'Dagahaley', capacity: 20,
    };
    model.create.mockResolvedValue({ ...dto });
    await service.create(dto, new Types.ObjectId().toString());
    expect(model.create).toHaveBeenCalledWith(expect.objectContaining({
      title: dto.title, registrations: [], createdBy: expect.any(Types.ObjectId),
    }));
  });

  it('rejects events that start in the past', async () => {
    const dto: any = { startsAt: new Date(Date.now() - 1000).toISOString(), endsAt: future(10).toISOString() };
    await expect(service.create(dto, new Types.ObjectId().toString())).rejects.toBeInstanceOf(BadRequestException);
  });

  it('rejects an end time that is not after the start time', async () => {
    const same = future(60).toISOString();
    const dto: any = { startsAt: same, endsAt: same };
    await expect(service.create(dto, new Types.ObjectId().toString())).rejects.toBeInstanceOf(BadRequestException);
  });

  it('returns events ordered by start time', async () => {
    const exec = jest.fn().mockResolvedValue([]);
    const sort = jest.fn().mockReturnValue({ exec });
    model.find.mockReturnValue({ sort });
    await service.findAll();
    expect(sort).toHaveBeenCalledWith({ startsAt: 1 });
  });

  it('returns 404 when an event does not exist', async () => {
    model.findById.mockReturnValue({ exec: jest.fn().mockResolvedValue(null) });
    await expect(service.findOne(new Types.ObjectId().toString())).rejects.toBeInstanceOf(NotFoundException);
  });

  it('prevents duplicate registration', async () => {
    const userId = new Types.ObjectId();
    const existing = event({ registrations: [userId] });
    model.findById.mockReturnValue({ exec: jest.fn().mockResolvedValue(existing) });
    await expect(service.register(existing._id.toString(), userId.toString())).rejects.toBeInstanceOf(ConflictException);
  });

  it('prevents registration when event is full', async () => {
    const existing = event({ capacity: 1, registrations: [new Types.ObjectId()] });
    model.findById.mockReturnValue({ exec: jest.fn().mockResolvedValue(existing) });
    await expect(service.register(existing._id.toString(), new Types.ObjectId().toString())).rejects.toBeInstanceOf(BadRequestException);
  });

  it('adds the signed-in user and saves a valid registration', async () => {
    const existing = event();
    model.findById.mockReturnValue({ exec: jest.fn().mockResolvedValue(existing) });
    const userId = new Types.ObjectId().toString();
    const result = await service.register(existing._id.toString(), userId);
    expect(existing.registrations).toContainEqual(new Types.ObjectId(userId));
    expect(existing.save).toHaveBeenCalled();
    expect(result).toBe(existing);
  });
});
