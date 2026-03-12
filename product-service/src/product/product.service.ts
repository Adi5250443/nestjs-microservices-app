import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { Product } from './product.entity';
import { CreateProductDto, UpdateProductDto } from './product.dto';

@Injectable()
export class ProductService {
  private products: Product[] = [
    {
      id: uuidv4(),
      name: 'Laptop Pro',
      description: 'High-performance laptop for professionals',
      price: 1299.99,
      stock: 50,
      category: 'Electronics',
      sku: 'LAP-001',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: uuidv4(),
      name: 'Wireless Mouse',
      description: 'Ergonomic wireless mouse with long battery life',
      price: 49.99,
      stock: 200,
      category: 'Accessories',
      sku: 'MOU-001',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  findAll(): Product[] {
    return this.products.filter((p) => p.isActive);
  }

  findById(id: string): Product {
    const product = this.products.find((p) => p.id === id);
    if (!product) throw new NotFoundException(`Product ${id} not found`);
    return product;
  }

  findByIds(ids: string[]): Product[] {
    return ids.map((id) => this.findById(id));
  }

  create(dto: CreateProductDto): Product {
    const existing = this.products.find((p) => p.sku === dto.sku);
    if (existing) throw new BadRequestException(`SKU ${dto.sku} already exists`);

    const product: Product = {
      id: uuidv4(),
      ...dto,
      isActive: dto.isActive ?? true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.products.push(product);
    return product;
  }

  update(id: string, dto: UpdateProductDto): Product {
    const index = this.products.findIndex((p) => p.id === id);
    if (index === -1) throw new NotFoundException(`Product ${id} not found`);
    this.products[index] = { ...this.products[index], ...dto, updatedAt: new Date() };
    return this.products[index];
  }

  delete(id: string): { message: string } {
    const index = this.products.findIndex((p) => p.id === id);
    if (index === -1) throw new NotFoundException(`Product ${id} not found`);
    this.products.splice(index, 1);
    return { message: `Product ${id} deleted successfully` };
  }

  decreaseStock(id: string, quantity: number): Product {
    const product = this.findById(id);
    if (product.stock < quantity) {
      throw new BadRequestException(`Insufficient stock for product ${id}`);
    }
    return this.update(id, { stock: product.stock - quantity });
  }
}
