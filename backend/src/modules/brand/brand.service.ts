import { AppError } from "../../exceptions/app-error";
import { BrandRepository } from "./brand.repository";
import { BrandResponseDto } from "./dto/brand-response.dto";
import { CreateBrandDto } from "./dto/create-brand.dto";
import { UpdateBrandDto } from "./dto/update-brand.dto";
import { ChatbotService } from "../chatbot/chatbot.service";

export class BrandService {
  private chatbotService = new ChatbotService();

  constructor(private brandRepository: BrandRepository = new BrandRepository()) {}

  async getAllBrands(): Promise<BrandResponseDto[]> {
    const brands = await this.brandRepository.findAll();
    return brands.map((brand) => new BrandResponseDto(brand));
  }

  async getBrandById(id: string): Promise<BrandResponseDto> {
    const brand = await this.brandRepository.findById(id);
    if (!brand) {
      throw new AppError("Brand not found", 404);
    }

    return new BrandResponseDto(brand);
  }

  async createBrand(dto: CreateBrandDto): Promise<BrandResponseDto> {
    const existing = await this.brandRepository.findByName(dto.name);
    if (existing) {
      throw new AppError(`Brand '${dto.name}' already exists`, 409);
    }

    const brand = await this.brandRepository.create(dto);
    return new BrandResponseDto(brand);
  }

  async updateBrand(id: string, dto: UpdateBrandDto): Promise<BrandResponseDto> {
    const brand = await this.brandRepository.findById(id);
    if (!brand) {
      throw new AppError("Brand not found", 404);
    }

    if (dto.name && dto.name !== brand.name) {
      const nameTaken = await this.brandRepository.findByName(dto.name);
      if (nameTaken) {
        throw new AppError(`Brand '${dto.name}' already exists`, 409);
      }
    }

    const updated = await this.brandRepository.update(id, dto);
    return new BrandResponseDto(updated);
  }

  async deleteBrand(id: string): Promise<void> {
    const brand = await this.brandRepository.findById(id);
    if (!brand) {
      throw new AppError("Brand not found", 404);
    }

    await this.brandRepository.delete(id);
  }

  async generateBrandDescription(name: string): Promise<{ description: string }> {
    const prompt = `Generate a professional, compelling, and engaging brand profile/description for a PC and technology manufacturer named "${name}".
Requirements:
- Describe the brand's reputation, focus, and history in the computer/tech industry.
- Make it professional and commercially appealing for an e-commerce PC & tech store.
- Do NOT output HTML or markdown headers, just clean formatted text. Keep it around 100-150 words.`;

    try {
      const reply = await this.chatbotService.generateText({
        prompt,
        system: "You are a professional copywriter for a premium PC and tech e-commerce store.",
      });

      return {
        description: reply.response,
      };
    } catch (e) {
      console.error("AI brand description generation failed, returning fallback:", e);
      return {
        description: `${name} is a leading manufacturer in the PC and tech industry, known for delivering high-quality products and innovative solutions to tech enthusiasts and professionals worldwide.`,
      };
    }
  }
}
