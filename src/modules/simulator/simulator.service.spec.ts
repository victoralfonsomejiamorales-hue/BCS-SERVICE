import { Test, TestingModule } from '@nestjs/testing';
import { SimulatorService } from './simulator.service';
import { SimulatorDto } from './dto/create-simulator.dto';

describe('SimulatorService', () => {
  let service: SimulatorService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SimulatorService],
    }).compile();

    service = module.get<SimulatorService>(SimulatorService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('simulate', () => {
    it('should calculate compound interest correctly', () => {
      const dto: SimulatorDto = {
        initialAmount: 1000,
        monthlyContribution: 100,
        months: 12,
      };

      const result = service.simulate(dto);

      expect(result).toBeDefined();
      expect(result.totalContributed).toBe(2200); // 1000 + (100 * 12)
      expect(result.months).toBe(12);
      expect(result.annualInterestRate).toBe(8);
      expect(result.finalBalance).toBeGreaterThan(result.totalContributed);
      expect(result.interestEarned).toBeGreaterThan(0);
    });

    it('should calculate with zero monthly contribution', () => {
      const dto: SimulatorDto = {
        initialAmount: 5000,
        monthlyContribution: 0,
        months: 6,
      };

      const result = service.simulate(dto);

      expect(result.totalContributed).toBe(5000);
      expect(result.finalBalance).toBeGreaterThan(5000);
      expect(result.interestEarned).toBeGreaterThan(0);
    });

    it('should calculate with zero initial amount', () => {
      const dto: SimulatorDto = {
        initialAmount: 0,
        monthlyContribution: 200,
        months: 12,
      };

      const result = service.simulate(dto);

      expect(result.totalContributed).toBe(2400); // 200 * 12
      expect(result.finalBalance).toBeGreaterThan(2400);
    });

    it('should calculate monthly effective rate correctly', () => {
      const dto: SimulatorDto = {
        initialAmount: 1000,
        monthlyContribution: 0,
        months: 1,
      };

      const result = service.simulate(dto);

      // Monthly rate should be (1 + 0.08)^(1/12) - 1 ≈ 0.006434
      const expectedRate = Math.pow(1.08, 1 / 12) - 1;
      expect(result.monthlyEffectiveRate).toBeCloseTo(expectedRate, 6);
    });

    it('should handle maximum months (600)', () => {
      const dto: SimulatorDto = {
        initialAmount: 1000,
        monthlyContribution: 100,
        months: 600,
      };

      const result = service.simulate(dto);

      expect(result.months).toBe(600);
      expect(result.totalContributed).toBe(61000); // 1000 + (100 * 600)
      expect(result.finalBalance).toBeGreaterThan(result.totalContributed);
    });
  });
});
