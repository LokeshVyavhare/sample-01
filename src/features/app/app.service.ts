import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    //add logger here
    console.log("logger expected")
    return 'Hello World!';
  }
}
