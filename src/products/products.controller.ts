import {
Body, Controller, Delete,
Get, Param, Post, Put,
} from "@nestjs/common";
import { ProductsService } from "./products.service";
import { Product } from "./products.schema";
@Controller("products")
export class ProductsController {
constructor(private readonly productsService: ProductsService) {}
@Post()
create(@Body() body: Product) {
return this.productsService.create(body);
}}
