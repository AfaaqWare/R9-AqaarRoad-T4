"use client";

import React, { useState } from "react";
import { ContactData } from "../../utils/data";
import { Button } from "@/shared/components/ui/button";
import { sendContactEmail } from "./sendContactEmail";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    topic: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!formData.topic) {
      setStatus("من فضلك اختار موضوع الرسالة");
      return;
    }

    try {
      setLoading(true);
      setStatus("");

      await sendContactEmail({
        name: formData.name,
        email: formData.email,
        topic: formData.topic,
        message: formData.message,
      });

      setStatus("تم إرسال رسالتك بنجاح!");

      setFormData({
        name: "",
        phone: "",
        email: "",
        topic: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("حدث خطأ أثناء الإرسال، حاول مرة أخرى.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="my-4 flex items-center justify-center p-4">
      <div className="flex w-full p-4 text-black md:w-3xl">
        <form onSubmit={handleSubmit} className="flex w-full flex-col gap-6">
          <h1 className="my-5 text-[18px] font-bold">أرسل لنا رسالة</h1>

          <div className="grid w-full grid-cols-2 gap-6">
            {/* Name */}
            <div className="flex flex-col gap-2">
              <label className="font-bold">الاسم الكامل</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="h-[30] rounded-sm bg-[#e9cd7133] outline-none"
              />
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-2">
              <label className="font-bold">رقم الهاتف</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="h-[30] rounded-sm bg-[#e9cd7133] outline-none"
              />
            </div>
          </div>

          {/* Email */}
          <div className="flex w-full flex-col gap-2">
            <label className="font-bold">البريد الإلكتروني</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="h-[30] min-w-full bg-[#e9cd7133] outline-none"
            />
          </div>

          {/* Topic */}
          <div>
            <div className="my-4 flex flex-col">
              <div className="grid grid-cols-2 justify-items-center gap-2 md:grid-cols-3 lg:flex lg:gap-5">
                {ContactData.map(item => (
                  <button
                    key={item}
                    type="button"
                    onClick={() =>
                      setFormData(prev => ({
                        ...prev,
                        topic: item,
                      }))
                    }
                    className={`min-w-[130] rounded-2xl bg-[#e9cd7133] px-6 py-2 text-center transition-all duration-200 hover:scale-110 md:min-w-[70px] ${
                      formData.topic === item ? "ring-2 ring-[#B9A666]" : ""
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              {/* Message */}
              <label className="mt-6 font-bold">الرسالة</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                className="mt-2 h-40 rounded-md bg-[#e9cd7133] outline-none"
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="m-auto w-[120] bg-[#E0E2E7] p-4 text-[18px] font-bold hover:scale-110 hover:bg-[#c5cde2]"
          >
            {loading ? "جاري الإرسال..." : "إرسال الرسالة"}
          </Button>

          {status && (
            <p className="text-center font-bold" role="status">
              {status}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
