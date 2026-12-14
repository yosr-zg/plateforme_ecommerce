import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product, ProductDocument} from './products.schema';

@Injectable()
export class ProductsService {
 constructor(
@InjectModel(Product.name) private productModel:
Model<ProductDocument>,
) {}
create(data: Product) {
return this.productModel.create(data);
}
findAll() {
    return this.productModel.find().exec();
  }
findById(id: string) {
  return this.productModel.findById(id).exec();
}
async update(id: string, updateProductDto: any) {
  return this.productModel.findByIdAndUpdate(
    id,
    updateProductDto,
    { new: true }
  );
}
async remove(id: string) {
  return this.productModel.findByIdAndDelete(id);
}
}
