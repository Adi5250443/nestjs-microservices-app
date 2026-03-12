import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { Order, OrderStatus } from './order.entity';
import { CreateOrderDto, UpdateOrderStatusDto } from './order.dto';
import { ProductClient } from './product.client';

@Injectable()
export class OrderService {
  private orders: Order[] = [];

  constructor(private readonly productClient: ProductClient) {}

  findAll(): Order[] {
    return this.orders;
  }

  findById(id: string): Order {
    const order = this.orders.find((o) => o.id === id);
    if (!order) throw new NotFoundException(`Order ${id} not found`);
    return order;
  }

  findByCustomer(customerId: string): Order[] {
    return this.orders.filter((o) => o.customerId === customerId);
  }

  async create(dto: CreateOrderDto): Promise<Order> {
    // Fetch all products from product-service
    const productIds = dto.items.map((i) => i.productId);
    const products = await this.productClient.getProductsByIds(productIds);

    const productMap = new Map(products.map((p) => [p.id, p]));

    // Build order items with product details
    const orderItems = dto.items.map((item) => {
      const product = productMap.get(item.productId);
      if (!product) throw new BadRequestException(`Product ${item.productId} not found`);
      if (!product.isActive) throw new BadRequestException(`Product ${product.name} is not available`);
      if (product.stock < item.quantity) {
        throw new BadRequestException(`Insufficient stock for ${product.name}. Available: ${product.stock}`);
      }
      return {
        productId: product.id,
        productName: product.name,
        quantity: item.quantity,
        unitPrice: product.price,
        subtotal: product.price * item.quantity,
      };
    });

    const totalAmount = orderItems.reduce((sum, item) => sum + item.subtotal, 0);

    // Decrease stock in product-service for each item
    for (const item of dto.items) {
      await this.productClient.decreaseStock(item.productId, item.quantity);
    }

    const order: Order = {
      id: uuidv4(),
      customerId: dto.customerId,
      customerName: dto.customerName,
      customerEmail: dto.customerEmail,
      items: orderItems,
      totalAmount,
      status: 'PENDING',
      shippingAddress: dto.shippingAddress,
      notes: dto.notes,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.orders.push(order);
    return order;
  }

  updateStatus(id: string, dto: UpdateOrderStatusDto): Order {
    const validStatuses: OrderStatus[] = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'];
    if (!validStatuses.includes(dto.status as OrderStatus)) {
      throw new BadRequestException(`Invalid status: ${dto.status}`);
    }
    const index = this.orders.findIndex((o) => o.id === id);
    if (index === -1) throw new NotFoundException(`Order ${id} not found`);
    this.orders[index] = { ...this.orders[index], status: dto.status as OrderStatus, updatedAt: new Date() };
    return this.orders[index];
  }

  delete(id: string): { message: string } {
    const index = this.orders.findIndex((o) => o.id === id);
    if (index === -1) throw new NotFoundException(`Order ${id} not found`);
    this.orders.splice(index, 1);
    return { message: `Order ${id} deleted successfully` };
  }
}
