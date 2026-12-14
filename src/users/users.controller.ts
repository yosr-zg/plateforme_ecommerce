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
}}
