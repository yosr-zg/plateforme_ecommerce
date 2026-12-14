import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";
 
export type ProductDocument = HydratedDocument<Product>;
 
@Schema({ timestamps: true })
export class Product {
  @Prop({ required: true, unique: true }) name: string;
  @Prop({ required: true }) price: number;
  @Prop({ required: true }) description: string;
  @Prop({ required: true }) stock: number;
  @Prop({ required: true }) category: string;
}
 
export const productschema = SchemaFactory.createForClass(Product);
