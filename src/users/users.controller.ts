import {
Body, Controller, Delete,
Get, Param, Post, Put,
} from "@nestjs/common";
import { UsersService } from "./users.service";
import { User } from "./users.schema";
@Controller("users")
export class UsersController {
constructor(private readonly usersService: UsersService) {}
@Post()
create(@Body() body: User) {
return this.usersService.create(body);
}
@Get()
  findAll() {
    return this.usersService.findAll();
  }
  @Get(':id')
findById(@Param('id') id: string) {
  return this.usersService.findById(id);
}
@Put(':id')
update(
  @Param('id') id: string,
  @Body() updateUserDto: any
) {
  return this.usersService.update(id, updateUserDto);
}
@Delete(':id')
remove(@Param('id') id: string) {
  return this.usersService.remove(id);
}
}
