import { useState } from "react";
import "./ProductForm.css";

function ProductForm() {
  const [formData, setFormData] = useState({
    name: "",
    image: "",
    price: "",
    description: "",
    email: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.name) {
      newErrors.name = "Name is required.";
    }
    if (!formData.image) {
      newErrors.image = "Image is required.";
    }
    if (!formData.price) {
      newErrors.price = "Price is required.";
    } else if (Number(formData.price) < 0) {
      newErrors.price = "Price cannot be less than 0.";
    }
    if (!formData.description) {
      newErrors.description = "Description is required.";
    }
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      // Logic to handle successful submission
      const submissionData = {
        name: formData.name,
        price: Number(formData.price),
        image: formData.image,
        description: formData.description,
        email: formData.email,
      };
      alert(JSON.stringify(submissionData, null, 2));
    }
  };

  return (
    <div className="form-wrapper">
      <form className="post-form" onSubmit={handleSubmit}>
      <h1>Create Product Form</h1>
      <div className="input-container">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Enter name here"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <p className="error-message">{errors.name}</p>}
      </div>
      <div className="input-container">
        <label htmlFor="image">Image Url</label>
        <input
          id="image"
          name="image"
          type="text"
          placeholder="Enter image url here"
          value={formData.image}
          onChange={handleChange}
        />
        {errors.image && <p className="error-message">{errors.image}</p>}
      </div>
      <div className="input-container">
        <label htmlFor="price">Price</label>
        <input
          id="price"
          name="price"
          type="number"
          placeholder="Enter price here"
          value={formData.price}
          onChange={handleChange}
        />
        {errors.price && <p className="error-message">{errors.price}</p>}
      </div>
      <div className="input-container">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          type="text"
          placeholder="Enter description here"
          value={formData.description}
          onChange={handleChange}
          rows={4}
          cols={30}
        />
        {errors.description && (
          <p className="error-message">{errors.description}</p>
        )}
      </div>
      <div className="input-container">
        <label htmlFor="email">User's email</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="Enter your email here"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <p className="error-message">{errors.email}</p>}
      </div>
      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
      </form>
    </div>
  );
}

export default ProductForm;
