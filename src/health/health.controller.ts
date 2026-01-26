import { Controller, Get, Req, Res } from '@nestjs/common';
import type { Response, Request } from 'express';

@Controller()
export class HealthController {
    @Get('/')
    index(@Req() request: Request, @Res() response: Response) {
        return response.status(200).json({
            message: 'Hello World! The API is healthy.',
        });
    }
    
}
