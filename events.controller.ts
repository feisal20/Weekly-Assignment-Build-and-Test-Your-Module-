import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { EventsService } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';

// These imports follow the shared auth helpers from the Umoja core.
// Adjust the relative path only if your repository stores them elsewhere.
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Public } from '../../common/decorators/public.decorator';

@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Public()
  @Get()
  listEvents() {
    return this.eventsService.findAll();
  }

  @Public()
  @Get(':id')
  getEvent(@Param('id') id: string) {
    return this.eventsService.findOne(id);
  }

  @Post()
  createEvent(@Body() dto: CreateEventDto, @CurrentUser() user: { userId: string }) {
    return this.eventsService.create(dto, user.userId);
  }

  @Post(':id/register')
  registerForEvent(@Param('id') id: string, @CurrentUser() user: { userId: string }) {
    return this.eventsService.register(id, user.userId);
  }
}
