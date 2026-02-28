import { create } from "zustand";

export const useProductStore = create((setter) => ({
  products: [],
  // ⏺ Set all products manually (optional utility)
  setProducts: (products) => setter({ products }),

  //fetch product / get all the present products from databases
  fetchProducts: async () => {
    const res = await fetch("/api/product/Allproducts");
    const data = await res.json();
    console.log(data);
    setter({ products: data.productData });
  },
  // ➕ Create a new product
  createProduct: async (newProduct) => {
    // ✅ Validation
    if (!newProduct.name || !newProduct.price || !newProduct.image) {
      return {
        success: false,
        message: "Please Provide all details of product.",
      };
    }
    try {
      const res = await fetch(
        // "http://localhost:5000/api/product/Createproduct",
        "/api/product/Createproduct",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newProduct),
        }
      );
      if (!res.ok) {
        throw new Error("Failed to create product");
      }
      // console.log(res);

      const data = await res.json();
      console.log(data.productData);

      setter((state) => ({
        products: [...state.products, data.productData],
      }));
      return { success: "success", message: "Product created successfully." };
    } catch (error) {
      console.error("Error creating product:", error);
      return {
        success: false,
        message:
          error.message || "Something went wrong while creating product.",
      };
    }
  },

  //delete product
  deleteProduct: async (productId) => {
    const res = await fetch(`/api/product/Deleteproduct/${productId}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (!data.success) {
      return { success: false, message: "Failed to delete product" };
    }

    // update the ui immediately, without needed tto refresh the page
    setter((state) => ({
      products: state.products.filter((product) => product._id !== productId),
    }));
    return { success: true, message: data.message };
  },

  // update Product
  updateProduct: async (productIdValue, updatedProduct) => {
    const res = await fetch(`/api/product/updateProduct/${productIdValue}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedProduct),
    });
    const data = await res.json();
    console.log(data);

    if (!data.success) {
      return { success: false, message: data.message };
    }
    // setter((state) => ({
    //   products: state.products.map((eachProduct) => {
    //     return eachProduct._id === productIdValue
    //     ?{ data.productData}
    //       : eachProduct;
    //   }),
    // }));
    setter((state) => ({
      products: state.products.map((eachProduct) => {
        return eachProduct._id === productIdValue
          ? { ...data.productData }
          : eachProduct;
      }),
    }));
    return { success: true, message: "Product updated successfully!" };
  },
}));
