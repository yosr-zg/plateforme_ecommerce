import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument} from './users.schema';

@Injectable()
export class UsersService {
 constructor(
@InjectModel(User.name) private userModel:
Model<UserDocument>,
) {}
create(data: User) {
return this.userModel.create(data);
}
findAll() {
    return this.userModel.find().exec();
  }
findById(id: string) {
  return this.userModel.findById(id).exec();
}
async update(id: string, updateUserDto: any) {
  return this.userModel.findByIdAndUpdate(
    id,
    updateUserDto,
    { new: true }
  );
}
async remove(id: string) {
  return this.userModel.findByIdAndDelete(id);
}
}
