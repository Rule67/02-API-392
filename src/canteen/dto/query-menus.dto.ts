import { MenuCategory } from '../menu.data.js';

export class QueryMenusDto {
  shop?: string;
  category?: MenuCategory;
  maxPrice?: string;
  page?: string;
  limit?: string;
}
