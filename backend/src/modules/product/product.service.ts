import { ProductRepository, ProductSortBy } from "./product.repository";
import { CreateProductDto } from "./dto/create-product.dto";
import { UpdateProductDto } from "./dto/update-product.dto";
import { ProductResponseDto } from "./dto/product-response.dto";
import { AppError } from "../../exceptions/app-error";
import { Prisma } from "@prisma/client";
import { PromotionService } from "../promotion/promotion.service";

export class ProductService {
  constructor(
    private productRepository: ProductRepository = new ProductRepository()
  ) {}

  async getAllProducts(params?: {
    page?: number;
    limit?: number;
    categoryId?: string;
    minPrice?: Array<number | undefined>;
    maxPrice?: Array<number | undefined>;
    search?: string;
    promoOnly?: boolean;
    sortBy?: ProductSortBy;
  }): Promise<{ data: ProductResponseDto[]; total: number; page: number; limit: number }> {
    const page = params?.page ?? 1;
    const limit = params?.limit ?? 20;
    const skip = (page - 1) * limit;

    const [products, total] = await Promise.all([
      this.productRepository.findAll({
        skip,
        take: limit,
        categoryId: params?.categoryId,
        minPrice: params?.minPrice,
        maxPrice: params?.maxPrice,
        search: params?.search,
        promoOnly: params?.promoOnly,
        sortBy: params?.sortBy,
      }),
      this.productRepository.count({
        categoryId: params?.categoryId,
        minPrice: params?.minPrice,
        maxPrice: params?.maxPrice,
        search: params?.search,
        promoOnly: params?.promoOnly,
        sortBy: params?.sortBy,
      }),
    ]);

    const pricingByProductId = await PromotionService.resolvePricingForProducts(products);

    return {
      data: products.map(
        (product) =>
          new ProductResponseDto(
            product,
            pricingByProductId.get(product.id) ??
              {
                originalPrice: product.price,
                finalPrice: product.price,
                discountAmount: 0,
                discountPercentage: 0,
                discountLabel: null,
                hasDiscount: false,
                activePromotion: null,
              }
          )
      ),
      total,
      page,
      limit,
    };
  }

  async getProductById(id: string): Promise<ProductResponseDto> {
    const product = await this.productRepository.findById(id);
    if (!product) {
      throw new AppError("Product not found", 404);
    }
    const pricing = await PromotionService.resolvePricingForProduct(product);
    return new ProductResponseDto(product, pricing);
  }

  async createProduct(dto: CreateProductDto): Promise<ProductResponseDto> {
    const existing = await this.productRepository.findBySku(dto.sku);
    if (existing) {
      throw new AppError(`SKU '${dto.sku}' is already in use`, 409);
    }

    const product = await this.productRepository.create(dto);
    const pricing = await PromotionService.resolvePricingForProduct(product);
    return new ProductResponseDto(product, pricing);
  }

  async updateProduct(id: string, dto: UpdateProductDto): Promise<ProductResponseDto> {
    const product = await this.productRepository.findById(id);
    if (!product) {
      throw new AppError("Product not found", 404);
    }

    if (dto.sku && dto.sku !== product.sku) {
      const skuTaken = await this.productRepository.findBySku(dto.sku);
      if (skuTaken) {
        throw new AppError(`SKU '${dto.sku}' is already in use`, 409);
      }
    }

    const updated = await this.productRepository.update(id, dto);
    const pricing = await PromotionService.resolvePricingForProduct(updated);
    return new ProductResponseDto(updated, pricing);
  }

  async deleteProduct(id: string): Promise<void> {
    const product = await this.productRepository.findById(id);
    if (!product) {
      throw new AppError("Product not found", 404);
    }

    const orderItemCount = await this.productRepository.countOrderItems(id);
    if (orderItemCount > 0) {
      throw new AppError(
        "This product cannot be deleted because it is referenced by existing orders",
        409
      );
    }

    try {
      await this.productRepository.delete(id);
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2003"
      ) {
        throw new AppError(
          "This product cannot be deleted because it is still referenced by related records",
          409
        );
      }

      throw error;
    }
  }
}
