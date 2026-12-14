import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User, userschema } from './users.schema';  
import { MongooseModule } from 'node_modules/@nestjs/mongoose/dist/mongoose.module';

@Module({
  controllers: [UsersController],
  providers: [UsersService],
  imports: [MongooseModule.forFeature([{ name: User.name, schema: userschema }])],
})
export class UsersModule {}
