import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { addProduct } from "../store/slices/productsSlice";
import { v4 as uuidv4 } from "uuid";
import { useNavigate } from "react-router-dom";

export default function AddProduct() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm();
  const items = useSelector((s) => s.products.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmit = (data) => {
    if (items.some((p) => p.sku.toLowerCase() === data.sku.toLowerCase())) {
      setError("sku", { type: "manual", message: "SKU already exists" });
      return;
    }

    const product = {
      id: uuidv4(),
      sku: data.sku,
      name: data.name,
      size: data.size || "",
      color: data.color || "",
      category: data.category,
      price: Number(data.price),
      quantity: Number(data.quantity),
      status: data.status,
    };

    dispatch(addProduct(product));
    navigate("/products");
  };

  return (
    <div className="container-fluid py-4 bg-light" style={{ minHeight: "100vh" }}>
      {/* Breadcrumb */}
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><a href="#" className="text-muted">Dashboard</a></li>
          <li className="breadcrumb-item"><a href="#" className="text-muted">Product</a></li>
          <li className="breadcrumb-item"><a href="#" className="text-muted">Sneakers</a></li>
          <li className="breadcrumb-item active text-primary" aria-current="page">Add Product</li>
        </ol>
      </nav>

      <div className="row g-5">
        {/* Left Column - Product Information */}
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm  w-100 rounded-4">
            <div className="card-body p-5">
              <h3 className="fw-semibold mb-2">Product Information</h3>
              <p className="text-muted small mb-4">
                Lorem ipsum dolor sit amet consectetur. Non ac nulla aliquam aenean in velit mattis.
              </p>

              <form onSubmit={handleSubmit(onSubmit)}>
                {/* SKU */}
                <div className="mb-4">
                  <label className="form-label fw-medium">SKU</label>
                  <input
                    {...register("sku", { required: "SKU is required" })}
                    className={`form-control form-control-lg rounded-3 ${errors.sku ? "is-invalid" : ""}`}
                    placeholder="Input no SKU"
                  />
                  {errors.sku && <div className="invalid-feedback">{errors.sku.message}</div>}
                </div>

                {/* Product Name */}
                <div className="mb-4">
                  <label className="form-label fw-medium">Product Name</label>
                  <input
                    {...register("name", { required: "Name is required" })}
                    className={`form-control form-control-lg rounded-3 ${errors.name ? "is-invalid" : ""}`}
                    placeholder="Input product name"
                  />
                  {errors.name && <div className="invalid-feedback">{errors.name.message}</div>}
                </div>

                {/* Size & Color */}
                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <label className="form-label fw-medium">Size</label>
                    <input
                      {...register("size")}
                      className="form-control form-control-lg rounded-3"
                      placeholder="Input Price"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-medium">Color</label>
                    <input
                      {...register("color")}
                      className="form-control form-control-lg rounded-3"
                      placeholder="Color"
                    />
                  </div>
                </div>

                {/* Category & Price */}
                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <label className="form-label fw-medium">Product Category</label>
                    <select
                      {...register("category", { required: true })}
                      className="form-select form-select-lg rounded-3"
                    >
                      <option>Select product category</option>
                      <option>Sneakers</option>
                      <option>Boots</option>
                      <option>Sandals</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-medium">Price</label>
                    <input
                      type="number"
                      step="0.01"
                      {...register("price", { required: true })}
                      className="form-control form-control-lg rounded-3"
                      placeholder="Input Price"
                    />
                  </div>
                </div>

                {/* Quantity */}
                <div className="mb-4">
                  <label className="form-label fw-medium">Quantity</label>
                  <input
                    type="number"
                    {...register("quantity", { required: true, min: 0 })}
                    className="form-control form-control-lg rounded-3"
                    placeholder="Input stock"
                  />
                </div>

                {/* Status */}
                <div className="mb-4">
                  <label className="form-label fw-medium">Status Product</label>
                  <select
                    {...register("status")}
                    className="form-select form-select-lg rounded-3"
                  >
                    <option>Select status product</option>
                    <option value="Available">Available</option>
                    <option value="Out of Stock">Out of Stock</option>
                    <option value="Coming Soon">Coming Soon</option>
                  </select>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Right Column - Image Upload */}
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm w-100 rounded-4">
            <div className="card-body p-5">
              <h4 className="fw-semibold mb-2">Image Product</h4>
              <p className="text-muted small mb-4">
                Note : Format photos SVG, PNG, or JPG (Max size 4mb)
              </p>

              <div className="row g-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="col-6">
                    <label className="border border-2 border-dashed border-secondary-subtle rounded-3 d-flex flex-column align-items-center justify-content-center text-muted"
                      style={{ height: "140px", cursor: "pointer" }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" className="bi bi-plus" viewBox="0 0 16 16">
                        <path d="M8 4a.5.5 0 0 1 .5.5v4h4a.5.5 0 0 1 0 1h-4v4a.5.5 0 0 1-1 0v-4h-4a.5.5 0 0 1 0-1h4v-4A.5.5 0 0 1 8 4z"/>
                      </svg>
                      <small className="mt-2">Photo {i}</small>
                      <input type="file" className="d-none" />
                    </label>
                  </div>
                ))}
              </div>

              {/* Save Button - exactly like the design */}
              <div className="mt-5 text-end">
                <button
                  onClick={handleSubmit(onSubmit)}
                  className="btn btn-primary btn-lg rounded-pill px-5 shadow"
                  style={{ backgroundColor: "#2563eb", border: "none" }}
                >
                  Save Product
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}