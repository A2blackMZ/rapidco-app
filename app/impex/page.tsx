"use client";

import React, { useState } from "react";
import { jsPDF } from "jspdf";

const InvoiceQuotePage = () => {
  const [templateType, setTemplateType] = useState<"invoice" | "quote">("invoice");
  const [formData, setFormData] = useState({
    clientName: "",
    clientAddress: "",
    date: "",
    items: [{ description: "", quantity: 1, price: 0 }],
    notes: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, index?: number) => {
    const { name, value } = e.target;
    if (name.startsWith("item-") && index !== undefined) {
      const updatedItems = [...formData.items];
      const field = name.split("-")[1];
      updatedItems[index] = { ...updatedItems[index], [field]: value };
      setFormData({ ...formData, items: updatedItems });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const addItem = () => {
    setFormData({ ...formData, items: [...formData.items, { description: "", quantity: 1, price: 0 }] });
  };

  const removeItem = (index: number) => {
    const updatedItems = formData.items.filter((_, i) => i !== index);
    setFormData({ ...formData, items: updatedItems });
  };

  const generatePDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text(templateType === "invoice" ? "Invoice" : "Quote", 10, 10);
    doc.setFontSize(12);
    doc.text(`Client Name: ${formData.clientName}`, 10, 20);
    doc.text(`Client Address: ${formData.clientAddress}`, 10, 30);
    doc.text(`Date: ${formData.date}`, 10, 40);

    let y = 50;
    doc.text("Items:", 10, y);
    formData.items.forEach((item, index) => {
      y += 10;
      doc.text(`${index + 1}. ${item.description} - Qty: ${item.quantity} - Price: $${item.price}`, 10, y);
    });

    y += 10;
    doc.text(`Notes: ${formData.notes}`, 10, y);

    doc.save(`${templateType}-${formData.clientName}.pdf`);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>{templateType === "invoice" ? "Invoice Template" : "Quote Template"}</h1>
      <div>
        <button onClick={() => setTemplateType("invoice")}>Invoice</button>
        <button onClick={() => setTemplateType("quote")}>Quote</button>
      </div>
      <form style={{ marginTop: "20px" }}>
        <div>
          <label>Client Name:</label>
          <input
            type="text"
            name="clientName"
            value={formData.clientName}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label>Client Address:</label>
          <textarea
            name="clientAddress"
            value={formData.clientAddress}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <label>Date:</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleInputChange}
          />
        </div>
        <div>
          <h3>Items</h3>
          {formData.items.map((item, index) => (
            <div key={index} style={{ marginBottom: "10px" }}>
              <input
                type="text"
                name="item-description"
                placeholder="Description"
                value={item.description}
                onChange={(e) => handleInputChange(e, index)}
              />
              <input
                type="number"
                name="item-quantity"
                placeholder="Quantity"
                value={item.quantity}
                onChange={(e) => handleInputChange(e, index)}
              />
              <input
                type="number"
                name="item-price"
                placeholder="Price"
                value={item.price}
                onChange={(e) => handleInputChange(e, index)}
              />
              <button type="button" onClick={() => removeItem(index)}>
                Remove
              </button>
            </div>
          ))}
          <button type="button" onClick={addItem}>
            Add Item
          </button>
        </div>
        <div>
          <label>Notes:</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleInputChange}
          />
        </div>
        <button type="button" onClick={generatePDF}>
          Generate PDF
        </button>
      </form>
    </div>
  );
};

export default InvoiceQuotePage;