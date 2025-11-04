import { Body, Controller, Post } from '@nestjs/common';
import { SensorGateway } from 'src/ws/sensor.gateway';
import { SensorDto } from './sensor.dto';

@Controller('sensor')
export class SensorController {
  constructor(private readonly sensGateway: SensorGateway) {}

  @Post('endpoint1')
  receive(@Body() body: SensorDto) {
    const payload = sanitize(body);
    this.sensGateway.broadcast(payload, 'endpoint1');
    console.log(`тута: ${body}`);

    return { ok: true };
  }

  @Post('endpoint2')
  receive2(@Body() body: SensorDto) {
    const payload = sanitize(body);
    this.sensGateway.broadcast(payload, 'endpoint2');
    return { ok: true };
  }
}

function sanitize(body: any) {
  const now = new Date().toISOString();
  return {
    valueA: Number(body?.valueA ?? 0),
    valueB: Number(body?.valueB ?? 0),
    valueC: Number(body?.valueC ?? 0),
    timestamp: body?.timestamp ?? now,
  };
}
