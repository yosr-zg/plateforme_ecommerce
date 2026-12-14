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
}
@Get()
  findAll() {
    return this.productsService.findAll();
  }
@Get(':id')
findById(@Param('id') id: string) {
  return this.productsService.findById(id);
}
@Put(':id')
update(
  @Param('id') id: string,
  @Body() updateProductDto: any
) {
  return this.productsService.update(id, updateProductDto);
}
@Delete(':id')
remove(@Param('id') id: string) {
  return this.productsService.remove(id);
}
}