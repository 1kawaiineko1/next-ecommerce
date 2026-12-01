const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

export async function getAllCategories() {
  const response = await fetch(`${baseUrl}/api/v1/categories`);
  const data = await response.json();
  return data;
}
export async function getSpecificCategory(categoryId: string) {
  const response = await fetch(`${baseUrl}/api/v1/categories/${categoryId}`);
  const data = await response.json();
  return data;
}

export async function getAllSubCategoriesOnCategory(categoryId: string) {
  const response = await fetch(
    `${baseUrl}/api/v1/categories/${categoryId}/subcategories`,
  );
  const data = await response.json();
  return data;
}

export async function getSpecificSubCategory(subCategoryId: string) {
  const response = await fetch(`${baseUrl}/api/v1/subcategories/${subCategoryId}`);
  const data = await response.json();
  return data;
}
