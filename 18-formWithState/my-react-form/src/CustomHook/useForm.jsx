import { useRef, useState } from "react";

const useForm = (initialData) => {
  const initialRef = useRef(initialData);
  const [formData, setFormData] = useState(initialData);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleClear = () => {
    setFormData(initialRef.current);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    

    setFormData(initialRef.current);
  };

  return {
    formData,
    handleChange,
    handleClear,
    handleSubmit,
  };
};

export default useForm;