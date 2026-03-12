import { Injectable, BadGatewayException } from '@nestjs/common';
import axios from 'axios';

const PRODUCT_SERVICE_URL = process.env.PRODUCT_SERVICE_URL || 'http://localhost:3001';

@Injectable()
export class ProductClient {
  async getProductById(id: string): Promise<any> {
    try {
      const res = await axios.get(`${PRODUCT_SERVICE_URL}/products/${id}`);
      return res.data;
    } catch (err) {
      throw new BadGatewayException(`Product service error: ${err.message}`);
    }
  }

  async getProductsByIds(ids: string[]): Promise<any[]> {
    try {
      const res = await axios.post(`${PRODUCT_SERVICE_URL}/products/batch`, { ids });
      return res.data;
    } catch (err) {
      throw new BadGatewayException(`Product service error: ${err.message}`);
    }
  }

  async decreaseStock(productId: string, quantity: number): Promise<any> {
    try {
      const res = await axios.post(`${PRODUCT_SERVICE_URL}/products/${productId}/decrease-stock`, { quantity });
      return res.data;
    } catch (err) {
      throw new BadGatewayException(`Product service stock error: ${err.message}`);
    }
  }
}
