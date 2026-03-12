import { Controller, Get, Post, Put, Delete, Body, Param, Query } from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductDto, UpdateProductDto } from './product.dto';

@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Get()
  findAll() {
    return this.productService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productService.findById(id);
  }

  // Internal endpoint for order-service to fetch multiple products
  @Post('batch')
  findByIds(@Body('ids') ids: string[]) {
    return this.productService.findByIds(ids);
  }

  @Post()
  create(@Body() dto: CreateProductDto) {
    return this.productService.create(dto);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateProductDto) {
    return this.productService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productService.delete(id);
  }

  // Internal: decrease stock when order is placed
  @Post(':id/decrease-stock')
  decreaseStock(@Param('id') id: string, @Body('quantity') quantity: number) {
    return this.productService.decreaseStock(id, quantity);
  }
}
