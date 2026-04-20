import { Injectable } from '@nestjs/common';
import { SimulatorDto } from './dto/create-simulator.dto';

@Injectable()
export class SimulatorService {
  private readonly ANNUAL_INTEREST_RATE = 8;
  simulate(dto: SimulatorDto) {
    const { initialAmount, monthlyContribution, months } = dto;

    const tea = this.ANNUAL_INTEREST_RATE / 100;

    const monthlyRate = Math.pow(1 + tea, 1 / 12) - 1;

    let balance = initialAmount;
    let totalContributed = initialAmount;

    for (let i = 1; i <= months; i++) {
      balance *= 1 + monthlyRate;
      balance += monthlyContribution;
      totalContributed += monthlyContribution;
    }

    const interestEarned = balance - totalContributed;

    return {
      totalContributed,
      finalBalance: balance,
      interestEarned,
      months,
      annualInterestRate: this.ANNUAL_INTEREST_RATE,
      monthlyEffectiveRate: monthlyRate,
    };
  }
}
