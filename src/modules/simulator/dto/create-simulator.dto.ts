import { IsNumber, Max, Min } from 'class-validator';

export class SimulatorDto {
  @IsNumber()
  @Min(0)
  initialAmount: number;

  @IsNumber()
  @Min(0)
  monthlyContribution: number;

  @IsNumber()
  @Min(1)
  @Max(600)
  months: number;
}
