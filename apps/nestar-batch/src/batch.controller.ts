import { Controller, Get, Logger } from '@nestjs/common';
import { BatchService } from './batch.service';
import { Cron, Timeout } from '@nestjs/schedule';
import { BATCH_ROLLBACK, BATCH_TOP_AGENTS, BATCH_TOP_PROPERTIES } from './lib/config';

@Controller()
export class BatchController {
  private logger: Logger = new Logger('BatchController');

  constructor(private readonly batchService: BatchService) { }

  @Timeout(1000)
  handleTimeout() {
    this.logger.debug('BATCH SERVER READY!');
  }
  @Cron('00 00 01 * * *', { name: BATCH_ROLLBACK }) // 01:00 am
  public async batchRollback() {
    try {
      this.logger['context'] = BATCH_ROLLBACK;
      this.logger.debug('EXECUTED!');
      await this.batchService.batchRollback();
    } catch (err) {
      this.logger.error(err.message, err.stack, BATCH_ROLLBACK);
    }
  }

  @Cron('00 05 01 * * *', { name: BATCH_TOP_PROPERTIES })//01:05:00 am
  public async batchTopProperties() {
    try {
      this.logger['context'] = BATCH_TOP_PROPERTIES;
      this.logger.debug('EXECUTED!');
      await this.batchService.batchTopProperties();
    } catch (err) {
      this.logger.error(err.message, err.stack, BATCH_TOP_PROPERTIES);
    }
  }

  @Cron('00 10 01 * * *', { name: BATCH_TOP_AGENTS }) //01:10:00 am
  public async batchTopAgents() {
    try {
      this.logger['context'] = BATCH_TOP_AGENTS;
      this.logger.debug('EXECUTED!', BATCH_TOP_AGENTS);
      await this.batchService.batchTopAgents();
    } catch (err) {
      this.logger.error(err.message, err.stack, BATCH_TOP_AGENTS);
    }
  }

  @Get()
  getHello(): string {
    return this.batchService.getHello();
  }
}