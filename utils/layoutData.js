import fs from "fs";
import path from "path";
import matter from "gray-matter";

// Helper to get all active categories from product markdown files synchronously
function getActiveCategories() {
  const productsDir = path.join(process.cwd(), "src/_product");
  const categoriesMap = new Map();
  
  if (fs.existsSync(productsDir)) {
    // Read _meta.json for category metadata
    const metaDataMap = new Map();
    const dirs = fs.readdirSync(productsDir);
    for (const dir of dirs) {
      const dirPath = path.join(productsDir, dir);
      if (fs.statSync(dirPath).isDirectory()) {
         const metaPath = path.join(dirPath, "_meta.json");
         if (fs.existsSync(metaPath)) {
           try {
             const meta = JSON.parse(fs.readFileSync(metaPath, "utf8"));
             metaDataMap.set(dir.toLowerCase(), meta);
           } catch (e) {}
         }
      }
    }

    const files = fs.readdirSync(productsDir, { recursive: true });
    for (const file of files) {
      if (file.endsWith(".md")) {
        const fullPath = path.join(productsDir, file);
        const fileContents = fs.readFileSync(fullPath, "utf8");
        const { data } = matter(fileContents);
        if (data.category) {
          const catName = data.category.trim();
          const key = catName.toLowerCase();
          const metaData = metaDataMap.get(key) || {};
          if (metaData.status === 'draft') {
            continue;
          }
          if (!categoriesMap.has(key)) {
            const metaImage = metaData.image || null;
            categoriesMap.set(key, {
              title: catName.charAt(0).toUpperCase() + catName.slice(1),
              desc: `Explore our premium ${catName} collection.`,
              image: metaImage || data.image || data.featuredImage || '/images/product/ard-coco-oil.png',
              metaImage, // Pass this to determine if an admin explicitly uploaded an image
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
        const merged = {
          ...dynamicCat,
          ...existing,
        };
        // 1. If an admin explicitly uploaded a category image, it is the highest priority.
        if (dynamicCat.metaImage) {
          merged.image = dynamicCat.metaImage;
        } else if (existing.image) {
          // 2. Otherwise, if header.md has a hardcoded image, keep it (already done by ...existing spread)
          merged.image = existing.image;
        } else {
          // 3. Fallback to product image (already done by ...dynamicCat spread)
          merged.image = dynamicCat.image;
        }
        delete merged.metaImage;
        return merged;
      }
      
      const toReturn = { ...dynamicCat };
      delete toReturn.metaImage;
      return toReturn;
    });

    return { headerContent, headerData, footerContent, footerData  };
  } catch (error) {
    console.error("Error:", error);
    throw error;
  }
}
