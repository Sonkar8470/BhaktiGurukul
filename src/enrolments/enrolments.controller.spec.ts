import { Test, TestingModule } from '@nestjs/testing';
import { EnrolmentsController } from './enrolments.controller';

describe('EnrolmentsController', () => {
  let controller: EnrolmentsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EnrolmentsController],
    }).compile();

    controller = module.get<EnrolmentsController>(EnrolmentsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
