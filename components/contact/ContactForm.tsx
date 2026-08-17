"use client";

import { useState } from "react";

export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Here you would typically handle form submission,
        // e.g., send the data to an API endpoint.
        console.log("Form submitted:", formData);
        alert("Thank you for your message! We will get back to you soon.");
        setFormData({ name: "", email: "", subject: "", message: "" });
    };

    return (
        <div className="lg:col-span-2 bg-white p-8 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold text-frexia-dark font-heading mb-6">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                        <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} className="block w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-frexia-blue focus:border-frexia-blue transition" />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                        <input type="email" name="email" id="email" required value={formData.email} onChange={handleChange} className="block w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-frexia-blue focus:border-frexia-blue transition" />
                    </div>
                </div>
                <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                    <input type="text" name="subject" id="subject" required value={formData.subject} onChange={handleChange} className="block w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-frexia-blue focus:border-frexia-blue transition" />
                </div>
                <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                    <textarea name="message" id="message" rows={5} required value={formData.message} onChange={handleChange} className="block w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-frexia-blue focus:border-frexia-blue transition"></textarea>
                </div>
                <div>
                    <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-frexia-blue hover:bg-frexia-blue-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-frexia-blue transition-all duration-300">Send Message</button>
                </div>
            </form>
        </div>
    );
}