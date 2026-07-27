import fs from "fs";
import path from "path";
import matter from "gray-matter";

// Helper to get all active categories from product markdown files synchronously
function getActiveCategories() {
  const productsDir = path.join(process.cwd(), "src/_product");
  const categoriesMap = new Map();
  
  if (fs.existsSync(productsDir)) {
    const files = fs.readdirSync(productsDir, { recursive: true });
    for (const file of files) {
      if (file.endsWith(".md")) {
        const fullPath = path.join(productsDir, file);
        const fileContents = fs.readFileSync(fullPath, "utf8");
        const { data } = matter(fileContents);
        if (data.category) {
          const catName = data.category.trim();
          const key = catName.toLowerCase();
          if (!categoriesMap.has(key)) {
            categoriesMap.set(key, {
              title: catName.charAt(0).toUpperCase() + catName.slice(1),
              desc: `Explore our premium ${catName} collection.`,
              image: data.image || '/images/product/ard-coco-oil.png',
              link: `/product#${key.replace(/\s+/g, '-')}`
            });
          }
        }
      }
    }
  }
  return Array.from(categoriesMap.values());
}

export function getLayoutData() {
  const headerFilePath = path.join(process.cwd(), "src/_layout/header.md");
  const footerFilePath = path.join(process.cwd(), "src/_layout/footer.md");

  try {
    const headerFileContents = fs.readFileSync(headerFilePath, "utf8");
    const footerFileContents = fs.readFileSync(footerFilePath, "utf8");

    const { content: headerContent, data: headerData } = matter(headerFileContents);
    const { content: footerContent, data: footerData } = matter(footerFileContents);

    // Auto-generate categories from products
    const dynamicCategories = getActiveCategories();
    
    // Merge dynamically discovered categories with any custom configs from header.md
    const existingMegaMenu = headerData?.megaMenu || [];
    
    // Specifically handle mapping for different casing/naming in header.md vs product category
    const mapMegaMenuToCategory = {
      "Coconut Oil": "coconut oil",
      "Fresh Coconut": "coconut",
      "Cocopeat": "cocopeat",
      "Vermi Compost": "vermi compost"
    };

    headerData.megaMenu = dynamicCategories.map(dynamicCat => {
      // Find if we have a custom entry in header.md for this category
      const existing = existingMegaMenu.find(e => {
        const mapped = mapMegaMenuToCategory[e.title] || e.title.toLowerCase();
        return mapped === dynamicCat.title.toLowerCase();
      });

      // If we have a custom entry, use it, but fallback to dynamic data
      if (existing) {
        return {
          ...dynamicCat,
          ...existing,
        };
      }
      return dynamicCat;
    });

    return { headerContent, headerData, footerContent, footerData  };
  } catch (error) {
    console.error("Error:", error);
    throw error;
  }
}
