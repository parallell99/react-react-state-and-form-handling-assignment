import { useState } from "react";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ErrorAlert = ({ message }) => (
  <div style={{
    backgroundColor: "#912727",
    color: "white",
    borderRadius: "15px",
    padding: "12px 18px",
    display: "inline-block",
    fontSize: "22px",
    fontFamily: "Times New Roman, serif",
    fontWeight: "500"
  }}>
    {message}
  </div>
);

function ProductForm() {
  // ✅ useState ต้องอยู่ข้างใน function component
  const [formData, setFormData] = useState({
    name: "",
    image: "",
    price: "",
    description: "",
    email: "",
  });
  const [error, setError] = useState({});

  const checkValidation = () => {
    const errors = {};
    if (formData.name === "") {
      errors.name = "Name is required.";
    }
    if (formData.image === "") {
      errors.image = "Image is required.";
    }
    if (formData.price === "") {
      errors.price = "Price is required.";
    } else if (parseFloat(formData.price) < 0) {
      errors.price = "Price cannot be less than 0.";
    }
    if (formData.description === "") {
      errors.description = "Description is required.";
    }
    if (formData.email === "") {
      errors.email = "Email is required.";
    } else if (!emailRegex.test(formData.email)) {
      errors.email = "Invalid email format.";
    }
    setError(errors);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    checkValidation();
  };

  return (
    <form className="post-form" style={{ color: "black" }}>
      <h1>Create Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            onChange={handleChange}
          />
        </label>
        {error.name && <ErrorAlert message={error.name} />}
      </div>
      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            onChange={handleChange}
          />
        </label>
        {error.image && <ErrorAlert message={error.image} />}
      </div>
      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            onChange={handleChange}
          />
        </label>
        {error.price && <ErrorAlert message={error.price} />}
      </div>
      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            type="text"
            placeholder="Enter description here"
            onChange={handleChange}
            rows={4}
            cols={30}
          />
        </label>
        {error.description && <ErrorAlert message={error.description} />}
      </div>
      <div className="input-container">
        <label>
          User's email
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email here"
            onChange={handleChange}
          />
        </label>
        {error.email && <ErrorAlert message={error.email} />}
      </div>
      <div className="form-actions">
        <button type="submit" onClick={handleSubmit}>Create</button>
      </div>
    </form>
  );
}

export default ProductForm;
