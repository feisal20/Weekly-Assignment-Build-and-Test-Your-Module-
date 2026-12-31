import {
  IsDateString, IsInt, IsString, Max, MaxLength, Min, MinLength,
} from 'class-validator';

export class CreateEventDto {
  @IsString()
  @MinLength(3)
  @MaxLength(100)
  title: string;

  @IsString()
  @MinLength(1)
  @MaxLength(2000)
  description: string;

  @IsDateString()
  startsAt: string;

  @IsDateString()
  endsAt: string;

  @IsString()
  @MinLength(2)
  @MaxLength(120)
  location: string;

  @IsInt()
  @Min(1)
  @Max(5000)
  capacity: number;
}
