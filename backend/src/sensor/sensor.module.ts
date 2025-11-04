import { Module } from '@nestjs/common';
import { SensorController } from './sensor.controller';
import { SensorGateway } from 'src/ws/sensor.gateway';

@Module({
  controllers: [SensorController],
  providers: [SensorGateway],
})
export class SensorModule {}
