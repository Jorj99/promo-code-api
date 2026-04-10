import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

@Injectable()
export class ErrorService {
  throw404(message: string): never {
    throw new NotFoundException(message);
  }

  throw400(message: string): never {
    throw new BadRequestException(message);
  }

  throw409(message: string): never {
    throw new ConflictException(message);
  }
}
