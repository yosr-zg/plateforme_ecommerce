import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { Product, productschema } from './products.schema';
import { MongooseModule } from 'node_modules/@nestjs/mongoose/dist/mongoose.module';

@Module({
  controllers: [ProductsController],
  providers: [ProductsService],
  imports: [MongooseModule.forFeature([{ name: Product.name, schema: productschema }])],
})
export class ProductsModule {}
