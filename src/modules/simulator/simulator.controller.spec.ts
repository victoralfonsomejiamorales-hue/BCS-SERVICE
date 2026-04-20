import { Test, TestingModule } from '@nestjs/testing';
import { SimulatorController } from './simulator.controller';
import { SimulatorService } from './simulator.service';

describe('SimulatorController', () => {
  let controller: SimulatorController;
  let service: SimulatorService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SimulatorController],
      providers: [SimulatorService],
    }).compile();

    controller = module.get<SimulatorController>(SimulatorController);
    service = module.get<SimulatorService>(SimulatorService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('simulate', () => {
    it('should call service.simulate with correct dto', () => {
      const dto = {
        initialAmount: 1000,
        monthlyContribution: 100,
        months: 12,
      };

      const spy = jest.spyOn(service, 'simulate');
      controller.simulate(dto);

      expect(spy).toHaveBeenCalledWith(dto);
      expect(spy).toHaveBeenCalledTimes(1);
    });

    it('should return the result from service', () => {
      const dto = {
        initialAmount: 1000,
        monthlyContribution: 100,
        months: 12,
      };

      const expectedResult = {
        totalContributed: 2200,
        finalBalance: 2300,
        interestEarned: 100,
        months: 12,
        annualInterestRate: 8,
        monthlyEffectiveRate: 0.006434,
      };

      jest.spyOn(service, 'simulate').mockReturnValue(expectedResult);

      const result = controller.simulate(dto);

      expect(result).toEqual(expectedResult);
    });
  });
});
