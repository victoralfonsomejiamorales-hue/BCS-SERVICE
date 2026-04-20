import { Body, Controller, Post } from '@nestjs/common';
import { SimulatorService } from './simulator.service';
import { SimulatorDto } from './dto/create-simulator.dto';

@Controller('simulator')
export class SimulatorController {
  constructor(private readonly simulatorService: SimulatorService) {}
  @Post()
  simulate(@Body() dto: SimulatorDto) {
    return this.simulatorService.simulate(dto);
  }
}
